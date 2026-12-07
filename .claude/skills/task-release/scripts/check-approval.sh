#!/usr/bin/env bash
# PR 승인 → 버전업 판단을 design-approved-release.yml과 같은 규칙으로 로컬에서 확인한다.
#
# workflow와 같은 순서로 확인한다:
#   0) PR 찾기 (feature/<티켓키> → main, 열린 PR)
#   1) 리뷰 승인 — 저장소 멤버가 PR 최신 커밋을 Approve했는지
#   2) 이미 버전업됐는지 (버전업 커밋 + changeset 소비됨 → 머지만 하면 배포)
#   3) 버전업 전 확인 (changeset 존재, 필수 CI 통과)
#   4) 버전업 — 기본은 실행하지 않고 명령만 출력 (--execute 를 줘야 실제 실행)
#
# 사용:
#   .claude/skills/task-release/scripts/check-approval.sh <PR번호> [--execute]
#
# 필요: gh auth login (Claude Code 샌드박스 밖에서 실행)
# workflow(.github/workflows/design-approved-release.yml)의 규칙을 바꾸면 이 스크립트도 같이 바꾼다.
set -uo pipefail

REPO="${REPO:-shopl/shoplflow}"
NUMBER="${1:-}"
EXECUTE="${2:-}"
WF_JOB_NAME="PR 승인 → 버전업"

ok()   { printf '  \033[32m✔\033[0m %s\n' "$*"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$*"; }
fail() { printf '  \033[31m✘\033[0m %s\n' "$*"; }
step() { printf '\n\033[1m%s\033[0m\n' "$*"; }

if ! [[ "$NUMBER" =~ ^[0-9]+$ ]]; then
  echo "사용: $0 <PR번호> [--execute]"
  exit 2
fi

# ── 0) PR 찾기 ──────────────────────────────────────────────────
step "0) PR 확인"
PR_JSON=$(gh pr view "$NUMBER" -R "$REPO" --json number,state,baseRefName,headRefName,headRefOid,isCrossRepository,url,mergedAt) \
  || { fail "PR #$NUMBER 을 찾지 못했어요."; exit 1; }
STATE=$(echo "$PR_JSON" | jq -r .state)
BRANCH=$(echo "$PR_JSON" | jq -r .headRefName)
HEAD=$(echo "$PR_JSON" | jq -r .headRefOid)
ok "PR #$NUMBER  $BRANCH  ($(echo "$PR_JSON" | jq -r .url))"
if [ "$STATE" = "MERGED" ]; then
  ok "이미 머지됐어요 → main push의 Release job이 배포해요. task-release ②로 결과를 확인하세요."
  exit 0
fi
if [ "$STATE" != "OPEN" ]; then
  fail "열린 PR이 아니에요 ($STATE)"
  exit 1
fi
if [ "$(echo "$PR_JSON" | jq -r .baseRefName)" != "main" ] || [ "$(echo "$PR_JSON" | jq -r .isCrossRepository)" = "true" ]; then
  fail "같은 저장소의 main 대상 PR이 아니에요 → workflow는 건너뜀"
  exit 0
fi
KEY=$(echo "$BRANCH" | grep -oE '[A-Z][A-Z0-9]+-[0-9]+' | head -1 || true)
if [[ "$BRANCH" != feature/* || -z "$KEY" ]]; then
  fail "feature/<티켓키> 브랜치가 아니에요 → workflow는 건너뜀"
  exit 0
fi
ok "티켓 키: $KEY"

# ── 1) 리뷰 승인 ────────────────────────────────────────────────
step "1) 리뷰 승인 (PR 최신 커밋 ${HEAD::7} 기준)"
# 리뷰어별 마지막 리뷰만 본다 (승인 뒤 '변경 요청'을 남겼으면 그게 최종)
REVIEWS=$(gh api "repos/$REPO/pulls/$NUMBER/reviews?per_page=100" \
  --jq '[.[] | select(.state != "COMMENTED")] | group_by(.user.login) | map(max_by(.submitted_at)) | map({user: .user.login, state, commit_id, assoc: .author_association})')
echo "$REVIEWS" | jq -r '.[] | "     \(.state)\t\(.user)\t\(.commit_id[0:7])\t\(.assoc)"'
APPROVED_HEAD=$(echo "$REVIEWS" | jq -r --arg h "$HEAD" \
  '[.[] | select(.state == "APPROVED" and .commit_id == $h and (.assoc == "OWNER" or .assoc == "MEMBER" or .assoc == "COLLABORATOR")) | .user] | join(", ")')
APPROVED_OLD=$(echo "$REVIEWS" | jq -r --arg h "$HEAD" \
  '[.[] | select(.state == "APPROVED" and .commit_id != $h) | .user] | join(", ")')
APPROVED=""
if [ -n "$APPROVED_HEAD" ]; then
  ok "최신 커밋 승인: $APPROVED_HEAD"
  APPROVED=1
elif [ -n "$APPROVED_OLD" ]; then
  fail "승인 후 커밋이 추가됐어요 (이전 커밋 승인: $APPROVED_OLD) → 최신 커밋을 다시 Approve해야 해요"
else
  warn "아직 승인이 없어요. 리뷰어에게 Approve를 요청하세요. (아래는 로직 확인으로 계속 진행)"
fi

# ── 2) 이미 버전업됐는지 ───────────────────────────────────────
step "2) 버전업 상태"
FILES=$(gh pr diff "$NUMBER" -R "$REPO" --name-only)
CHANGESETS=$(echo "$FILES" | grep -E '^\.changeset/.+\.md$' | grep -v '^\.changeset/README\.md$' || true)
BUMPED=$(gh pr view "$NUMBER" -R "$REPO" --json commits \
  --jq '[.commits[] | select(.messageHeadline | test("version packages"))] | length')
if [ -z "$CHANGESETS" ] && [ "$BUMPED" != "0" ]; then
  ok "이미 버전업됐어요 → PR을 머지하면 바로 npm에 배포돼요."
  MERGEABLE=$(gh pr view "$NUMBER" -R "$REPO" --json mergeable -q .mergeable)
  [ "$MERGEABLE" = "CONFLICTING" ] && fail "그런데 main과 충돌이 있어요 → 다른 배포가 먼저 머지된 경우(E9). task-workflow E9 참고"
  exit 0
fi
ok "아직 버전업 전 (changeset: $(echo "$CHANGESETS" | tr '\n' ' '))"

# ── 3) 버전업 전 확인 ──────────────────────────────────────────
step "3) 버전업 전 확인"
BLOCK=""
if [ -z "$CHANGESETS" ]; then
  fail "changeset(.changeset/*.md)이 PR에 없어요"
  BLOCK="changeset 없음"
fi

CHECKS=$(gh pr checks "$NUMBER" -R "$REPO" --json name,bucket \
  --jq "[.[] | select(.name != \"UI Review\" and .name != \"$WF_JOB_NAME\")]" 2>/dev/null || true)
[ -z "$CHECKS" ] && CHECKS='[]'
# workflow와 같은 규칙: 막는 건 BLOCKING_CHECKS만, 나머지 실패는 경고
BLOCKING_CHECKS='["build-test","check"]'
echo "$CHECKS" | jq -r --argjson b "$BLOCKING_CHECKS" \
  '.[] | "     \(.bucket)\t\(.name)\(if (.name as $n | $b | index($n)) then "  (필수)" else "" end)"'
PENDING=$(echo "$CHECKS" | jq -r --argjson b "$BLOCKING_CHECKS" \
  '[.[] | select(.bucket == "pending" and (.name as $n | $b | index($n))) | .name] | join(", ")')
BAD=$(echo "$CHECKS" | jq -r --argjson b "$BLOCKING_CHECKS" \
  '[.[] | select(.bucket != "pass" and .bucket != "skipping" and .bucket != "pending" and (.name as $n | $b | index($n))) | .name] | join(", ")')
MISSING=$(echo "$CHECKS" | jq -r --argjson b "$BLOCKING_CHECKS" \
  '[$b[] as $n | select([.[].name] | index($n) | not) | $n] | join(", ")')
OTHER_BAD=$(echo "$CHECKS" | jq -r --argjson b "$BLOCKING_CHECKS" \
  '[.[] | select((.bucket == "fail" or .bucket == "cancel") and (.name as $n | $b | index($n) | not)) | .name] | join(", ")')
[ -n "$OTHER_BAD" ] && warn "막지 않는 체크 실패: $OTHER_BAD"
if [ -n "$BAD" ]; then
  fail "필수 CI 실패: $BAD"
  BLOCK="${BLOCK:+$BLOCK, }필수 CI 실패"
elif [ -n "$PENDING" ]; then
  warn "필수 CI 진행 중: $PENDING (실제 workflow는 최대 30분 기다린 뒤 판단)"
  BLOCK="${BLOCK:+$BLOCK, }필수 CI 진행 중"
elif [ -n "$MISSING" ]; then
  fail "필수 CI 체크가 PR에 없어요: $MISSING"
  BLOCK="${BLOCK:+$BLOCK, }필수 CI 없음"
else
  ok "필수 CI 통과 (build-test, check)"
fi

# ── 4) 버전업 ──────────────────────────────────────────────────
step "4) 버전업"
CMD=(gh workflow run changesets-workflow.yml -R "$REPO" --ref main -f "branch=$BRANCH" -f "sha=$HEAD")
if [ -n "$BLOCK" ]; then
  fail "버전업 안 함 — $BLOCK"
  exit 1
fi
echo "  실행할 명령: ${CMD[*]}"
if [ -z "$APPROVED" ]; then
  warn "최신 커밋 승인이 없어서 실행하지 않아요. Approve를 받은 뒤 다시 확인하세요."
  exit 1
fi
if [ "$EXECUTE" != "--execute" ]; then
  ok "드라이런 — 실제로는 실행하지 않았어요. (실행하려면 --execute)"
  exit 0
fi

echo
echo "  ⚠ $BRANCH 에 main을 합치고 버전업 커밋을 push해요. (머지·npm 배포는 그 뒤 사람이 PR을 머지할 때)"
read -r -p "  진행하려면 'bump' 입력: " ANSWER
if [ "$ANSWER" != "bump" ]; then
  echo "  취소했어요."
  exit 0
fi
"${CMD[@]}" && ok "changesets-workflow.yml 실행 요청 완료 — gh run list --workflow=changesets-workflow.yml 로 확인"
