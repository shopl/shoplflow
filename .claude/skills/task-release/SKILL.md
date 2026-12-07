---
name: task-release
description: PR 머지 후 SHF 티켓의 버전업·npm 배포 결과를 확인하고 Jira 티켓을 정리한다. PR이 머지되면 GitHub Actions(changesets-workflow.yml Release job)가 main에서 버전업 커밋을 만들어 직접 push하고(막히면 자동 PR을 만들어 즉시 머지) 바로 npm에 배포한다 (Version Packages PR을 사람이 머지할 일 없음). 이 skill은 그 결과(버전업 커밋·npm 버전)를 확인하고 Jira MCP로 상위·하위 티켓을 완료(실패 시 검토 중 유지 + 댓글) 처리한다. 배포가 실패했으면 사용자 확인 후 다시 실행한다. Use when "SHF-123 배포됐어?", "머지했어", "배포하고 티켓 닫아줘", 또는 task-workflow가 merge~done 단계로 넘겼을 때.
---

# Task Release (merge → done)

```
리뷰어: GitHub PR Approve → 사람이 머지
   ↓ 자동 (GitHub Actions — 토큰 설정 없음)
changesets-workflow.yml Release job
  최신 main에서 pnpm run version → 버전업 커밋
  ├ A) main에 직접 push
  └ B) 막히면 자동 PR(changeset-release/auto-<run>) → 즉시 자동 머지
  → 빌드 → npm 배포 → Slack 알림
   ↓ 로컬 (이 skill)
① 상태 확인 → ② 결과 확인 → ③ Jira 정리
          └ 배포가 실패했으면 ④ 다시 실행
```

**CI 파일은 바꾸지 않는다.** Jira는 Atlassian MCP로만 다룬다 (GitHub에 Jira 토큰 없음).

---

## ① 상태 확인

티켓 키로 상태를 복원한다. meta.yaml이 없어도 동작해야 한다 (다른 사람이 만든 PR일 수 있음).
하위 티켓 키를 받았으면 상위 에픽 키로 진행한다.

```bash
gh pr list --state all --search "<KEY>" --json number,state,headRefName,url,mergedAt,reviewDecision
gh pr checks <번호>
gh run list --workflow=changesets-workflow.yml --limit 5 --json databaseId,event,status,conclusion,createdAt,url
```

| 상태 | 판단 | 다음 |
|------|------|------|
| PR open, Approve 없음 | 리뷰 대기 | 안내하고 종료. 리뷰어 재요청: `gh pr edit <번호> --add-reviewer <아이디>` |
| PR open, Approve됨 | 머지 대기 | "PR을 머지하면 자동으로 버전업·배포돼요" 안내. 머지는 리뷰어·작성자가 한다 (Claude가 대신 머지하지 않는다). 머지 전 changeset·필수 CI를 한 번 더 확인 |
| PR merged, Release run 진행 중 | 배포 중 | `gh run watch <id> --exit-status`를 백그라운드로 기다린 뒤 ② |
| PR merged, Release run 성공 | 배포됨 | ② |
| PR merged, Release run 실패 | E6 | ② 확인 후 ③ 실패 처리, 필요하면 ④ |
| PR merged, Release run 없음 | PR이 `packages/**`·`.changeset/**`를 안 건드렸거나 workflow 문제 | 변경 파일 확인. 배포 대상이면 ④ |

## ② 결과 확인

- 머지 후 main push로 돈 `changesets-workflow` run의 `Release` job이 성공해야 한다.

  ```bash
  gh run list --workflow=changesets-workflow.yml --limit 3 --json databaseId,event,headSha,conclusion,url
  gh run view <run_id> --log | grep -E "main에 버전업 커밋을 직접 push|자동 PR을 머지|처리할 changeset이 없어요"
  ```

  - `main에 버전업 커밋을 직접 push했어요` → A 경로 (meta `release.mode: direct`)
  - `자동 PR을 머지했어요` → B 경로. main 직접 push가 막혀 있다는 뜻 (meta `release.mode: pr`)
  - `처리할 changeset이 없어요` → 이 PR에 changeset이 없었거나 앞 run이 이미 처리했다. 버전업 커밋을 찾아 확인한다.

- **npm 배포 확인 — 버전이 올라간 패키지 전부**
  base만 보면 안 된다. `pnpm version`이 base 배포 시 `@shoplflow/mcp` changeset을 자동으로 추가하고(`packages/mcp/scripts/ensure-release-changeset.cjs`), base에 의존하는 `@shoplflow/templates` 등도 같이 올라갈 수 있다. 버전 범프 커밋에서 바뀐 `package.json`을 모두 찾아 npm과 비교한다.

  ```bash
  git fetch origin main
  # 이 PR 머지 뒤 main에 생긴 버전업 커밋 (Release job이 만든 커밋)
  MERGED=$(gh pr view <PR번호> --json mergeCommit -q .mergeCommit.oid)
  VCOMMIT=$(git log --format=%H --reverse --grep '^ci(changesets): version packages' "$MERGED"..origin/main | head -1)
  for f in $(git show --name-only --format= "$VCOMMIT" | grep -E '^packages/[^/]+/package\.json$'); do
    NAME=$(git show "$VCOMMIT:$f" | jq -r .name)
    VER=$(git show "$VCOMMIT:$f" | jq -r .version)   # 범프 커밋 기준 (그 뒤 다른 배포가 있어도 안 섞임)
    NPM=$(npm view "$NAME@$VER" version 2>/dev/null || echo "없음")
    echo "$NAME  배포 버전=$VER  npm=$NPM"
  done
  ```

  - `VCOMMIT`이 비면 버전업이 안 된 것이다 (changeset 없음, Release job 실패 등) → 실패로 보고 원인을 확인한다.
  - 머지가 연달아 있었으면 한 버전업 커밋에 여러 PR의 changeset이 같이 들어갈 수 있다. 이 PR의 패키지가 그 커밋에 있는지 본다.
  - 모든 줄이 `배포 버전=X npm=X`이면 배포 완료다. `npm=없음`이 있으면 그 패키지는 아직 안 올라간 것이다 (몇 분 늦게 보일 수 있으니 잠시 뒤 한 번 더 확인).
  - 확인한 목록을 meta `release.published`와 Jira 완료 댓글에 그대로 쓴다 (예: `@shoplflow/base@0.49.5`, `@shoplflow/mcp@0.1.7`).
  - `@shoplflow/extension`은 배포 대상이 아니다 (CLAUDE.md).
- 판단 기준은 npm 버전이다. job 표시가 실패여도 npm에 그 버전이 있으면 배포는 된 것이다.

## ③ Jira 정리 (MCP)

### 성공

1. 하위 티켓을 조회한다 (JQL `parent = <KEY>`).
2. **완료되지 않은 티켓 목록을 보여 주고 확인받는다.** 기본값은 전부 완료다.
3. 하위 티켓 → 상위 티켓 순서로 `transitionJiraIssue`(`transitionName: "완료"`).
4. 상위 티켓에 댓글:

   ```
   배포 완료: @shoplflow/base@0.49.0, @shoplflow/mcp@0.1.7
   컴포넌트 버전: Tag 1.1
   PR: <PR 링크>
   ```

5. **Code Connect 반영 안내** — 이번 PR에서 `*.figma.tsx`가 바뀌었으면 (`gh pr diff <번호> --name-only | grep '\.figma\.tsx$'`) 사용자에게 Figma 반영을 안내한다. Figma 토큰이 필요해서 Claude가 대신 실행하지 않는다.

   ```bash
   # main 최신으로 받은 뒤, Figma 개인 토큰(FIGMA_ACCESS_TOKEN)이 있는 사람이 실행
   pnpm --filter @shoplflow/base figma:publish
   ```

6. meta: `release.result: success`, `release.published`, `stage: done`

### 실패

1. 티켓 상태는 **검토 중 그대로** 둔다.
2. 상위 티켓에 실패 댓글: 실패한 job 이름, run 링크, 로그 핵심 한두 줄
3. 사용자에게 원인과 다음 행동을 알려 준다 (E6).
   - **버전업 단계 실패** (main push도 자동 PR도 실패): 로그를 보고 사용자에게 알린다. 다시 시도는 사용자 확인 후 `gh workflow run changesets-workflow.yml --ref main`.
   - **배포 단계 실패** (버전업 커밋은 main에 있음): npm 버전을 먼저 확인한다. 아직 안 올라갔으면 사용자 확인 후 `gh run rerun <run_id> --failed` 또는 `gh workflow run changesets-workflow.yml --ref main` (changeset이 이미 소비됐으므로 publish만 한다).
   - **빌드 실패**: 코드 문제다. `task-component` E7처럼 새 PR로 고친다.
4. meta: `release.result: failure`

## ④ 다시 실행 (배포가 실패했을 때만)

1. ②로 실제 상태를 확인한다 (버전업 커밋이 main에 있는지, npm에 어떤 버전이 있는지).
2. 무엇을 다시 할지 보여 주고 사용자에게 확인받는다 (npm 배포는 되돌리기 어렵다).
3. 실행:

   ```bash
   gh run rerun <run_id> --failed                      # 같은 run의 실패한 job만
   gh workflow run changesets-workflow.yml --ref main   # 최신 main 기준으로 새로 (남은 changeset이 있으면 버전업부터)
   ```

4. ②로 이어간다.

## 하지 않는 것

- CI workflow 수정, Secrets 추가 (workflow를 바꿔야 하면 사용자에게 제안만 한다)
- PR 대신 머지하기 (머지는 리뷰어·작성자가 한다)
- 사용자 확인 없이 배포 재실행·Jira 완료 처리
- Slack 메시지 직접 전송 (workflow가 기존 Webhook으로 보낸다)
