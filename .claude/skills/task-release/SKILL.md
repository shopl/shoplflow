---
name: task-release
description: PR 승인·머지 후 SHF 티켓의 버전업·배포 결과를 확인하고 Jira 티켓을 정리한다. 리뷰어가 GitHub PR을 Approve하면 GitHub Actions(design-approved-release.yml → changesets-workflow.yml)가 PR 브랜치에 버전업 커밋을 올리고, 사람이 머지하면 main push로 바로 npm에 배포된다 (Version Packages PR 없음). 이 skill은 버전업·머지·npm 버전을 확인하고 Jira MCP로 상위·하위 티켓을 완료(실패 시 검토 중 유지 + 댓글) 처리한다. 자동 버전업이 안 됐을 때는 gh로 버전업을 직접 실행할 수 있다. Use when "SHF-123 배포됐어?", "승인됐어", "머지했어", "배포하고 티켓 닫아줘", 또는 task-workflow가 approve~done 단계로 넘겼을 때.
---

# Task Release (approve → done)

```
리뷰어: GitHub PR에서 Approve
   ↓ 자동 (GitHub Actions — 토큰 설정 없음)
design-approved-release.yml → changesets-workflow.yml → PR 브랜치에 버전업 커밋 + "이제 머지하세요" 댓글
   ↓ 사람
PR 머지
   ↓ 자동
main push → changesets-workflow.yml Release job → npm 배포
   ↓ 로컬 (이 skill)
① 상태 확인 → ② 결과 확인 → ③ Jira 정리
          └ 자동 버전업이 안 됐으면 ④ 직접 버전업
```

**CI 파일은 바꾸지 않는다.** Jira는 Atlassian MCP로만 다룬다 (GitHub에 Jira 토큰 없음).

---

## ① 상태 확인

티켓 키로 상태를 복원한다. meta.yaml이 없어도 동작해야 한다 (다른 사람이 만든 PR일 수 있음).
하위 티켓 키를 받았으면 상위 에픽 키로 진행한다.

PR이 열려 있으면 먼저 승인 확인 스크립트를 돌린다. workflow와 같은 규칙으로 PR, 최신 커밋 Approve, 이미 버전업됐는지, changeset, 필수 CI(`build-test`, `check`)를 확인하고 버전업 명령만 출력한다 (드라이런).

```bash
chmod +x .claude/skills/task-release/scripts/check-approval.sh   # 처음 한 번
.claude/skills/task-release/scripts/check-approval.sh <PR번호>
```

나머지 상태는 아래로 본다.

```bash
gh pr list --state all --search "<KEY>" --json number,state,headRefName,headRefOid,url,mergedAt
gh pr checks <번호>
gh run list --workflow=design-approved-release.yml --limit 10 --json databaseId,status,conclusion,createdAt,headSha,url
gh run list --workflow=changesets-workflow.yml --limit 5 --json databaseId,event,status,conclusion,createdAt,url
```

### E9 처리 (버전업 뒤 충돌)

버전업 커밋의 버전이 이미 다른 PR 배포로 쓰였거나 `package.json`·`CHANGELOG.md`가 충돌한다. 사용자 확인 후:

```bash
git switch feature/<KEY> && git pull
git revert --no-edit <버전업 커밋>      # changeset이 되돌아온다
git merge origin/main                    # 충돌 나면 main 쪽 버전 파일을 받는다
git push
```

그 뒤 리뷰어에게 최신 커밋 재승인을 요청한다 → 자동으로 다시 버전업된다.

| 상태 | 판단 | 다음 |
|------|------|------|
| PR merged | 배포가 실행됐다 (버전업 전에 머지됐으면 E10) | ② |
| PR open, 최신 커밋 Approve 없음 | 리뷰 대기 | 안내하고 종료. 리뷰어 재요청: `gh pr edit <번호> --add-reviewer <아이디>` |
| PR open, Approve됨, 버전업 run 없음 | `design-approved-release.yml`이 이 브랜치의 merge ref에 없음(main 합치기 전 브랜치) 또는 동작 안 함 | main을 합쳐 push 후 재승인, 또는 ④ 직접 버전업 (스크립트에 `--execute`) |
| PR open, Approve됨, 버전업 run 진행 중 | 버전업 중 | `gh run watch <id> --exit-status`를 백그라운드로 기다린 뒤 다시 확인 |
| PR open, Approve됨, 승인 run 실패 | 버전업 전 확인에서 막힘. PR에 ⛔ 댓글이 있다 | 댓글의 이유로 판단: CI 30분 초과·CI 안 돎(E3') → CI 끝난 뒤 재승인 또는 ④ / changeset·CI 실패(E3)·승인 후 커밋(E4) → `task-component`로 넘김 |
| PR open, changesets-workflow 실패 | 승인 커밋 불일치(E4) 또는 빌드 실패(E6) | 로그(`gh run view <id> --log-failed`)로 판단. E4 → 재승인, E6 → `task-component`로 고친 뒤 재승인 |
| PR open, 버전업 커밋 있음, 충돌 없음 | 머지 대기 | "PR을 머지하면 바로 배포돼요" 안내. 머지는 사람이 한다 (Claude가 대신 머지하지 않는다) |
| PR open, 버전업 커밋 있음, 충돌 | 다른 배포가 먼저 머지됨 (E9) | 아래 **E9 처리** |

## ② 결과 확인

- 머지 후 main push로 돈 `changesets-workflow` run의 `Release` job이 성공해야 한다.

  ```bash
  gh run list --workflow=changesets-workflow.yml --event=push --limit 3 --json databaseId,headSha,conclusion,url
  gh run view <run_id> --json jobs --jq '.jobs[] | {name, conclusion}'
  ```

  run 로그에 "버전업 없이 머지된 changeset이 있어요" 경고가 있으면 배포를 건너뛴 것이다 (E10) → 실패로 보고 사용자에게 알린다.

- **npm 배포 확인 — 버전이 올라간 패키지 전부**
  base만 보면 안 된다. `pnpm version`이 base 배포 시 `@shoplflow/mcp` changeset을 자동으로 추가하고(`packages/mcp/scripts/ensure-release-changeset.cjs`), base에 의존하는 `@shoplflow/templates` 등도 같이 올라갈 수 있다. 버전 범프 커밋에서 바뀐 `package.json`을 모두 찾아 npm과 비교한다.

  ```bash
  git fetch origin main
  # 이 PR 안의 버전 범프 커밋 (배포 workflow가 브랜치에 만든 커밋)
  VCOMMIT=$(gh pr view <PR번호> --json commits \
    --jq '[.commits[] | select(.messageHeadline | test("version packages"))][-1].oid')
  for f in $(git show --name-only --format= "$VCOMMIT" | grep -E '^packages/[^/]+/package\.json$'); do
    NAME=$(git show "$VCOMMIT:$f" | jq -r .name)
    VER=$(git show "$VCOMMIT:$f" | jq -r .version)   # 범프 커밋 기준 (그 뒤 다른 배포가 있어도 안 섞임)
    NPM=$(npm view "$NAME@$VER" version 2>/dev/null || echo "없음")
    echo "$NAME  배포 버전=$VER  npm=$NPM"
  done
  ```

  - `VCOMMIT`이 비면 버전 범프가 안 된 것이다 (changeset 없음 등) → 실패로 보고 원인을 확인한다.
  - 모든 줄이 `배포 버전=X npm=X`이면 배포 완료다. `npm=없음`이 있으면 그 패키지는 아직 안 올라간 것이다 (몇 분 늦게 보일 수 있으니 잠시 뒤 한 번 더 확인).
  - 확인한 목록을 meta `release.published`와 Jira 완료 댓글에 그대로 쓴다 (예: `@shoplflow/base@0.49.5`, `@shoplflow/mcp@0.1.7`).
  - `@shoplflow/extension`은 배포 대상이 아니다 (CLAUDE.md).
- main push로 `Release` job이 한 번 더 돌 수 있다. 같은 버전이 이미 배포돼 있으면 그 job이 실패해도 배포는 된 것이다. 판단 기준은 npm 버전이다.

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
   - **머지 전 실패** (`PR 승인 — 버전업 커밋` job): 승인 커밋 불일치면 E4(재승인), 빌드 실패면 `task-component`로 고친 뒤 재승인.
   - **머지 후 실패** (`Release` job): npm 버전을 먼저 확인한다. 아직 안 올라갔으면 사용자 확인 후 `gh run rerun <run_id> --failed`.
   - **버전업 전에 머지됨** (E10): 배포·Version Packages PR 모두 건너뛴 상태다. 남은 changeset은 다음 PR이 버전업될 때 같이 배포된다. 지금 배포가 필요하면 사용자에게 알리고 개발자에게 요청한다 (main은 보호 브랜치라 직접 버전업 push가 막힌다).
4. meta: `release.result: failure`

## ④ 직접 버전업 (자동 버전업이 안 됐을 때만)

PR이 최신 커밋 기준으로 Approve됐는데 자동 workflow가 버전업하지 않았을 때 실행한다. 머지와 npm 배포는 여전히 사람이 PR을 머지할 때 일어난다.

쓰는 경우 (예외 정의는 `task-workflow`):

| 예외 | 상황 | 주의 |
|------|------|------|
| E3' | 필수 CI가 30분 넘게 걸렸거나 안 돌았음 | CI가 통과한 뒤 실행. 승인은 그대로 유효 |
| — | 브랜치가 `design-approved-release.yml` 변경 전에 갈라져 승인 workflow가 안 돎 | 승인 확인 후 실행 (또는 main을 합쳐 push 후 재승인) |

1. 확인: `check-approval.sh <PR번호>`가 "드라이런" 까지 통과, stories changelog 첫 버전 == 티켓 버전
2. 버전업 내용을 보여 주고 확인받는다.
3. 실행 — 사용자가 직접 실행하게 안내한다 (`bump` 입력 확인이 있다):

   ```bash
   .claude/skills/task-release/scripts/check-approval.sh <PR번호> --execute
   ```

   직접 실행해야 하면 `gh workflow run changesets-workflow.yml --ref main -f branch=<브랜치> -f sha=<승인된 커밋>`.
   `sha`를 넘기면 workflow가 브랜치 최신 커밋이 그 커밋일 때만 버전업한다.

4. PR에 "✅ 버전업 커밋을 올렸어요" 댓글이 달리면 머지 안내 → 머지 후 ②로 이어간다.

## 하지 않는 것

- CI workflow 수정, Secrets 추가 (workflow를 바꿔야 하면 사용자에게 제안만 한다)
- PR 대신 머지하기 (머지는 리뷰어·작성자가 한다)
- 사용자 확인 없이 직접 버전업·Jira 완료 처리
- Slack 메시지 직접 전송 (workflow가 기존 Webhook으로 보낸다)
