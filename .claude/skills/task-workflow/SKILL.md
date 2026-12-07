---
name: task-workflow
description: shoplflow Jira 티켓(SHF) 단위 작업 허브. 티켓이 없으면 SHF 에픽과 [Design]/[DEV]/[QA] 작업을 먼저 만들고, 티켓 키를 받아 `tasks/<KEY>/meta.yaml`로 진행 단계를 확인하고, 컴포넌트 추가·수정과 PR(리뷰어 지정)은 task-component, PR 승인·머지 후 배포 확인·티켓 완료는 task-release로 넘긴다. Use when 사용자가 SHF 티켓 작업, task workflow, 다음 단계, 진행 상황 확인, 배포까지 처리, 또는 /task-workflow를 요청할 때.
---

# Task Workflow (shoplflow 허브)

shoplflow 컴포넌트 작업을 **Jira 티켓 하나 = 브랜치 하나 = PR 하나** 단위로 처리한다.
허브는 단계 확인과 라우팅만 하고, 실제 작업은 owner skill이 한다.

```
(ticket) → intake → spec → build → verify → pr → approve → bump → merge → release → done
 허브      └──────────── task-component ────────────┘   └──────── 자동 + task-release ────────┘
```

`(ticket)`은 티켓이 없을 때만 한다 (아래 **0. 티켓 생성**).

| 단계 | 누가 | Jira 상태 |
|------|------|-----------|
| intake ~ pr | `task-component` (로컬). PR 만들 때 프론트엔드 리뷰어를 고른다 | 진행 중 → (PR 후) 에픽·[DEV] 검토 중 |
| approve | 리뷰어가 GitHub PR에서 **Approve** (머지는 아직 안 누름) | — |
| bump | **자동** — `design-approved-release.yml` → `changesets-workflow.yml`이 PR 브랜치에 버전업 커밋을 push하고 PR에 "이제 머지하세요" 댓글 | — |
| merge | 사람(리뷰어 또는 작성자)이 PR 머지 | — |
| release | **자동** — main push → `changesets-workflow.yml` Release job이 바로 npm 배포 | — |
| done | `task-release` (로컬) — 결과 확인 + Jira 정리 | 완료 (실패 시 검토 중 유지) |

**PR은 하나뿐이다.** 버전업을 PR 안에서 끝내므로 "Version Packages" PR은 생기지 않는다. 버전업 전에 머지되면 Release job은 배포도, Version Packages PR 생성도 하지 않고 Slack으로 알리기만 한다 (E10).
크로매틱은 화면 미리보기용이다 (배포 조건 아님). 크로매틱 업로드와 Jira는 로컬 Claude가 한다 (GitHub Secrets 추가 없음).

### 프론트엔드 리뷰어

PR 리뷰어는 아래 중에서 사용자가 고른다 (여러 명 가능). 작성자 본인은 자기 PR을 Approve할 수 없으니 목록에서 뺀다.

| 이름 | GitHub |
|------|--------|
| ayaan | `ayaan0209` |
| kevin | `shopl-kevin` |
| velo | `velo-kim` |
| eunseo | `Eunseo-jo` |

(2026-12 기준. 팀이 바뀌면 이 표를 고친다. 저장소 멤버의 Approve만 버전업을 시작한다.)

## 준비물 (사용자별 1회)

- **Atlassian(Jira) MCP 로그인** — 티켓 조회·상태 변경·댓글
- **`gh auth login`** — PR 생성, 배포 workflow 실행
- 외부 서버, API 토큰, Jira Automation 설정은 **필요 없다**.

MCP가 연결되어 있지 않으면 진행하지 말고 연결 방법만 안내하고 멈춘다.

## Hard rules

1. **티켓 키 필수** (`[A-Z][A-Z0-9]+-\d+`, 보통 `SHF-123`). URL이 오면 키를 추출한다. 키가 없으면 먼저 기존 티켓이 있는지 묻고, 없다고 하면 **0. 티켓 생성**으로 만든 뒤 진행한다. 하위 티켓 키면 상위 에픽 키로 바꿔서 진행한다 (`tasks/<에픽 키>/`, 브랜치 `feature/<에픽 키>`).
2. 시작할 때 항상 `tasks/<KEY>/meta.yaml`을 먼저 읽는다. 없으면 [templates/meta.yaml](templates/meta.yaml)로 만든다.
3. 단계를 건너뛰지 않는다. 앞 단계 산출물이 없으면 그 단계부터 진행한다.
4. `tasks/`는 **로컬 기록**(gitignore)이다. 다른 사람이 이어받으면 meta.yaml이 없을 수 있으므로, owner skill은 티켓·브랜치·PR에서 상태를 다시 읽어 복원한다.
5. 되돌리기 어려운 작업(티켓 생성, 브랜치 push, PR 생성·리뷰어 지정, 버전업 실행, Jira 완료 처리)은 실행 직전에 사용자에게 확인한다.
6. 비밀번호·토큰은 meta.yaml, 커밋, Jira 댓글 어디에도 남기지 않는다.

## Workflow

```
- [ ] 0. (티켓이 없을 때만) Jira 티켓 생성
- [ ] 1. 티켓 키 확보
- [ ] 2. tasks/<KEY>/meta.yaml 읽기 (없으면 생성)
- [ ] 3. 현재 단계 판단 (아래 표)
- [ ] 4. owner skill 실행 또는 다음 할 일 안내
- [ ] 5. 단계가 끝나면 meta.yaml 갱신 (stage, updated_at, decisions)
```

### 0. 티켓 생성 (티켓이 없을 때만)

사용자가 키 없이 "Tag에 XXS 사이즈 추가해줘"처럼 요청하고 **기존 티켓이 없다고 답했을 때만** 한다. 먼저 비슷한 티켓이 이미 있는지 찾아본다 (중복 생성 방지):

```
JQL: project = SHF AND issuetype = 에픽 AND summary ~ "<컴포넌트>" ORDER BY created DESC
```

진행 중인 에픽이 있으면 그걸 쓸지 먼저 묻는다.

**SHF 티켓 구조** (2026-12 기준, SHF-192 `[shoplflow] ComboBox v2.0`과 같은 형태):

| 티켓 | 유형 | 제목 | 담당자 |
|------|------|------|--------|
| 상위 | `에픽` | `[shoplflow] <컴포넌트> v<버전>` | 디자이너 |
| 하위 | `작업` (parent = 에픽) | `[Design] <컴포넌트> v<버전>` | 디자이너 |
| 하위 | `작업` (parent = 에픽) | `[DEV] <컴포넌트> v<버전>` | 개발자 (보통 현재 사용자) |
| 하위 | `작업` (parent = 에픽) | `[QA] <컴포넌트> v<버전>` | 디자이너 |

`하위 작업`(subtask) 유형은 QA 중 나온 수정 요청을 `[QA]` 아래에 달 때 쓰는 것이므로, 여기서는 만들지 않는다.

순서:

1. **필요한 값을 모은다.** 추측하지 않고 모르는 값은 묻는다.
   - **컴포넌트**: 코드 기준 이름. `packages/base/src/components/**/<Name>/`에서 확인한다 (새 컴포넌트면 사용자가 정한 이름).
   - **버전**: 해당 stories 파일 changelog 첫 항목의 `version`을 읽고 다음 버전을 **제안만** 한다 (예: 현재 `2.1` → `2.2`, 큰 변경이면 `3.0`). 최종 값은 사용자가 정한다. 새 컴포넌트면 `1.0`을 제안한다. 이 버전이 이후 changelog 버전이 된다 (`task-component` ① 참고).
   - **설명**: 무엇을 바꾸는지 사용자 요청을 그대로 정리한다. Figma 링크가 있으면 넣는다. 없는 내용은 지어내지 않는다.
   - **디자이너**: 사용자에게 묻는다. 기본값 제안은 가장 최근 SHF 에픽의 `[Design]` 담당자로 하되, 이름만 보여 주고 확인받는다. accountId는 Jira에서 조회한 값만 쓴다.
2. **초안을 보여 주고 승인받는다.** 생성은 되돌리기 어려운 외부 작업이다.

   ```
   생성할 티켓 (SHF)
   - 에픽  [shoplflow] Tag v1.1   담당: <디자이너>
     - 작업 [Design] Tag v1.1    담당: <디자이너>
     - 작업 [DEV] Tag v1.1       담당: <나>
     - 작업 [QA] Tag v1.1        담당: <디자이너>
   설명: Tag에 XXS 사이즈 추가 (Figma: <링크 또는 "없음">)
   ```

3. 승인 후 Atlassian MCP `createJiraIssue`로 **에픽을 먼저** 만들고, 반환된 에픽 키를 `parent`로 넣어 하위 작업 3개를 만든다. 프로젝트 키 `SHF`, 유형 이름은 위 표 그대로 (`에픽`, `작업`). 실패하면 이미 만든 티켓 키를 알려 주고 멈춘다 (임의로 지우지 않는다).
4. 상태는 기본값(`해야 할 일`) 그대로 둔다. 진행 중 전환은 `task-component` ①에서 한다.
5. 만든 키를 사용자에게 링크로 알려 주고, 에픽 키로 **1. 티켓 키 확보**부터 이어간다. meta.yaml `decisions`에 `"티켓 생성: <에픽 키> (+ 하위 3개)"`를 남긴다.

아이콘·토큰 변경, 문서만 바꾸는 작업처럼 이 워크플로우 대상이 아닌 요청이면 티켓을 만들지 않는다 (Non-goals).

### 3. 현재 단계 판단

meta.yaml이 없거나 오래됐으면 실제 상태로 판단한다.

| 확인 결과 | 단계 | 다음 |
|-----------|------|------|
| 브랜치 없음 | intake | `task-component` |
| 브랜치 있음, PR 없음 | build / verify | `task-component` (이어서) |
| PR open, CI 진행 중·실패 | pr | `task-component`의 PR 단계에서 CI 확인·수정 |
| PR open, CI 통과, 최신 커밋 Approve 없음 | approve | 리뷰어 승인 대기 안내 (Approve하면 자동 버전업) |
| PR open, Approve됨, 버전업 커밋 없음 | bump | 자동 버전업 진행 중이거나 막힘. `task-release`로 확인 (PR의 ⛔ 댓글) |
| PR open, 버전업 커밋 있음 | merge | "PR을 머지하면 바로 배포돼요" 안내 (머지는 사람이 함) |
| PR merged, Jira 미완료 | release | `task-release` (결과 확인 + 티켓 정리) |
| PR merged, Jira 완료 | done | 종료 |

확인 명령:

```bash
git ls-remote --heads origin "*<KEY>*"
gh pr list --state all --search "<KEY>" --json number,state,headRefName,url
```

### 4. 라우팅

| 사용자 요청 | 실행 |
|-------------|------|
| "Tag에 XXS 추가해줘" (티켓 키 없음) | 기존 티켓 확인 → 없으면 **0. 티켓 생성** → `task-component` |
| "SHF-123 작업해줘", "컴포넌트 수정" | `task-component` |
| "SHF-123 배포해줘", "승인됐어", "머지했어" | `task-release` |
| "SHF-123 어디까지 했어?" | 3번 표로 판단 후 요약만 |
| "리뷰어가 수정 요청했어", "배포가 안 돼" | 아래 예외 표로 판단 → 해당 skill |

## 예외 상황 (E1~E10)

정상 흐름: `티켓 읽기 → 코드·검사 → PR(리뷰어 지정) → 리뷰어 Approve → 버전업 전 확인(최신 커밋 승인, changeset, CI) → PR 브랜치에 버전업 커밋 → 사람이 머지 → main push로 npm 배포 → 결과 확인·Jira 완료`

**공통 규칙: 승인 뒤 코드가 바뀌어 새 커밋이 생기면 이전 승인은 무효로 본다.** 최신 커밋을 다시 Approve받는다. (GitHub 승인은 커밋 단위로 남아서, 크로매틱처럼 승인이 자동으로 이어 붙지 않는다.)

| # | 상황 | 어떻게 알게 되나 | 돌아갈 단계 | 할 일 | skill |
|---|------|-----------------|-------------|-------|-------|
| E1 | 리뷰어 수정 요청 (Request changes·댓글) | PR 리뷰 | **코드·검사** | 수정 → push → 리뷰어에게 재리뷰 요청 → 재승인 | task-component |
| E3 | 버전업 전 확인 실패 (changeset 없음, 필수 CI 실패) | PR에 ⛔ 댓글 | **코드·검사** | 고쳐서 push → 재승인 | task-component |
| E3' | 필수 CI가 30분 안에 안 끝남 / CI가 안 돎 | PR에 ⛔ 댓글 | **버전업** | 코드 그대로. CI 끝난 뒤 다시 Approve하거나 `check-approval.sh <PR> --execute` | task-release |
| E4 | 승인 후 커밋 추가 | PR에 ⛔ 댓글, 또는 버전업 workflow "승인된 커밋인지 확인" 실패 | **PR** | 최신 커밋 재리뷰 → 재승인 | task-component |
| E6 | 버전업 실패 / 배포 실패 | Slack ❌ + PR 실패 댓글 | 머지 전: **코드·검사** / 머지 후: **배포** | 버전업(머지 전) 실패면 원인 고친 뒤 재승인. 배포(머지 후) 실패면 npm 버전 확인 후 Release job 재실행. Jira는 검토 중 유지 | task-release |
| E7 | 배포 후 수정 필요 | 사용자 요청 | **처음부터 (새 PR)** | `feature/<KEY>-fix` 새 브랜치 → 새 PR. 컴포넌트 버전은 티켓 제목 버전, changeset 종류는 사용자에게 확인 | task-component |
| E9 | 버전업 뒤 다른 배포가 먼저 머지돼 충돌 | PR이 conflict, `check-approval.sh`의 E9 안내 | **버전업** | 버전업 커밋을 되돌리고(`git revert <버전업 커밋>`) main을 합쳐 push → changeset이 돌아오면 재승인 → 다시 버전업 | task-release |
| E10 | 버전업 전에 머지됨 | Slack ⚠️ "버전업 없이 머지됨", Release job 경고 | **배포** | 배포·Version Packages PR 모두 건너뛴 상태. 남은 changeset은 다음 PR 버전업 때 같이 배포된다. 지금 배포가 필요하면 사용자에게 알리고 개발자에게 요청 (main 보호로 직접 버전업 push 불가) | task-release |

(E2·E5·E8은 크로매틱 승인 배포 때의 예외라 없어졌다. 번호는 기존 기록과 맞추려고 그대로 둔다.)

- **버전업 커밋이 붙기 전에는 머지하지 않는다** (E10 예방). 리뷰어에게도 "Approve만 누르고, ✅ 버전업 댓글이 달리면 머지"라고 안내한다.
- **버전업 뒤에는 머지할 때까지 그 브랜치에 push하지 않는다.** (E4·E9 예방)
- 승인을 받기 **전에** main을 따라잡아야 하면 그때 rebase한다. 버전업 workflow도 main을 합친 뒤 버전업한다.
- 수동 버전업(`--execute`)은 항상 사용자 확인 후, 사용자가 직접 실행하게 안내한다.

## Non-goals

- 컴포넌트 구현 세부 → `task-component`
- 버전업·배포 확인·Jira 완료 처리 → `task-release`
- 아이콘·토큰 변경은 기존 자동화(`icon-automation.yml`, `token-update-workflow.yml`)를 쓴다. 이 워크플로우 대상이 아니다.
