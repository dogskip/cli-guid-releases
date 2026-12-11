import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`AGENTS.md로 프로젝트 규칙 설정`}),`
`,(0,t.jsxs)(n.p,{children:[`새 대화를 열 때마다 "한국어로 답해줘", "테스트는 `,(0,t.jsx)(n.code,{children:`pnpm test:run`}),`으로 돌려줘", "배포 명령은 절대 치지 마"라고 매번 다시 적다 보면 금방 지칩니다. `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`는 이런 반복 약속을 프로젝트 폴더에 한 번만 적어 두는 파일입니다. Codex가 세션을 열 때 자동으로 읽어 들입니다.`]}),`
`,(0,t.jsx)(a,{items:["전역, 프로젝트 루트, 하위 폴더의 `AGENTS.md`와 `AGENTS.override.md`가 어떤 순서로 읽히는지 이해한다","`/init`이나 직접 작성으로 부담 없는 첫 `AGENTS.md`를 만들고 반영 여부를 확인한다","`AGENTS.md`와 `config.toml`에 나눠 담을 내용과 비밀값 보호 원칙을 익힌다"]}),`
`,(0,t.jsxs)(n.h2,{id:`codex가-agents-md를-찾는-순서`,"data-toc-id":`codex가-agents-md를-찾는-순서`,"data-toc-slug":`codex가-agents-md를-찾는-순서`,"data-toc-depth":`0`,children:[`Codex가 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`를 찾는 순서`]}),`
`,(0,t.jsx)(n.p,{children:`규칙을 분명히 적었는데도 Codex가 못 알아듣는 것 같을 때가 있습니다. 그럴 때는 문장을 고치기 전에 파일 위치와 우선순위부터 살펴보시면 원인이 금방 보입니다. Codex는 세션을 시작할 때 위에서 아래로 지침을 이어 붙이므로, 작업 폴더에 가까운 파일이 뒤쪽에 붙어 더 강한 힘을 가집니다.`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`위치 범위`}),(0,t.jsx)(n.th,{children:`파일 경로`}),(0,t.jsx)(n.th,{children:`어떤 규칙을 두나요`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`개인 전역`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`~/.codex/AGENTS.override.md`}),` 또는 `,(0,t.jsx)(n.code,{children:`AGENTS.md`})]}),(0,t.jsx)(n.td,{children:`내가 다루는 모든 프로젝트 공통 습관`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`프로젝트 루트`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`<repo>/AGENTS.md`}),` 또는 `,(0,t.jsx)(n.code,{children:`AGENTS.override.md`})]}),(0,t.jsx)(n.td,{children:`팀원 모두가 함께 지킬 저장소 규칙`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`하위 폴더`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`<repo>/<subdir>/AGENTS.md`})}),(0,t.jsx)(n.td,{children:`특정 모듈이나 폴더에서만 따로 지킬 규칙`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`같은 폴더 안에 비어 있지 않은 `,(0,t.jsx)(n.code,{children:`AGENTS.override.md`}),`가 함께 있으면 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`보다 우선 적용되며, 한 폴더에서는 파일 하나만 읽습니다. 합쳐진 지침 크기에는 기본 `,(0,t.jsx)(n.code,{children:`32 KiB`}),`(`,(0,t.jsx)(n.code,{children:`project_doc_max_bytes`}),`) 한도가 있으므로, 장황한 설명보다 꼭 지켜야 할 항목만 짧게 적어 두는 편이 잘리지 않고 효과도 좋습니다. 내용을 고친 뒤에는 캐시를 지울 필요 없이 Codex 세션만 새로 열면 바로 반영됩니다.`]}),`
`,(0,t.jsxs)(n.h2,{id:`agents-md와-config-toml-어디에-무엇을-적을까요`,"data-toc-id":`agents-md와-config-toml-어디에-무엇을-적을까요`,"data-toc-slug":`agents-md와-config-toml-어디에-무엇을-적을까요`,"data-toc-depth":`0`,children:[(0,t.jsx)(n.code,{children:`AGENTS.md`}),`와 `,(0,t.jsx)(n.code,{children:`config.toml`}),`, 어디에 무엇을 적을까요`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`담고 싶은 내용`}),(0,t.jsx)(n.th,{children:(0,t.jsx)(n.code,{children:`AGENTS.md`})}),(0,t.jsx)(n.th,{children:(0,t.jsx)(n.code,{children:`config.toml`})})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`응답 언어, 코딩 약속, 테스트 명령, 금지할 작업`}),(0,t.jsx)(n.td,{children:`여기에 적기`}),(0,t.jsx)(n.td,{children:`해당 없음`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[`사용할 모델, 승인 정책(`,(0,t.jsx)(n.code,{children:`approval_policy`}),`), 격리 모드, MCP 서버`]}),(0,t.jsx)(n.td,{children:`해당 없음`}),(0,t.jsx)(n.td,{children:`여기에 적기`})]})]})]}),`
`,(0,t.jsxs)(n.h2,{id:`부담-없이-시작하는-작성법-init-또는-직접-만들기`,"data-toc-id":`부담-없이-시작하는-작성법-init-또는-직접-만들기`,"data-toc-slug":`부담-없이-시작하는-작성법-init-또는-직접-만들기`,"data-toc-depth":`0`,children:[`부담 없이 시작하는 작성법 (`,(0,t.jsx)(n.code,{children:`/init`}),` 또는 직접 만들기)`]}),`
`,(0,t.jsxs)(n.p,{children:[`처음부터 빈 화면에 다 쓰려 하면 막막할 수 있습니다. 세션 안에서 `,(0,t.jsx)(n.code,{children:`/init`}),`을 입력하면 Codex가 저장소를 먼저 훑어 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` 초안을 만들어 주니, 그 초안에서 우리 팀에 맞는 줄만 남기시면 훨씬 수월합니다. 직접 적으실 때는 아래처럼 10줄 안팎으로 시작해 보세요.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-markdown`,children:`# Project Guide

## 응답 언어
- 한국어로 답한다

## 기술 스택
- Frontend: React 19, TypeScript
- Test: Vitest, Playwright
- Package manager: pnpm

## 작업 규칙
- 수정 전 관련 파일을 먼저 읽고 짧은 계획을 제안한다
- 완료 보고에 변경 파일과 실행한 테스트 결과를 포함한다

## 금지 명령
- 삭제, 배포, 원격 push, 외부 서비스 호출은 실행 전 반드시 확인을 받는다
`})}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`API 키나 비밀번호는 절대 적지 마세요`,children:(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`AGENTS.md`}),`는 Git 저장소에 올라가고 매 대화마다 모델로 전달되는 일반 문서입니다. 비밀번호, 개인 토큰, 외부에 나가면 안 되는 사내 비밀 주소는 실수로라도 넣지 않도록 조심해 주세요.`]})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsxs)(n.p,{children:[`연습 중인 저장소 루트에 응답 언어, 테스트 명령, 금지 명령 딱 세 항목만 담은 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`를 만들어 본 뒤 Codex를 새로 열어 확인해 보세요.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`codex -s read-only
`})}),`
`,(0,t.jsx)(n.p,{children:`세션이 열리면 아래처럼 물어봅니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`이 프로젝트의 기술 구성과 금지 명령을 AGENTS.md 근거와 함께 알려줘.
`})}),`
`,(0,t.jsxs)(n.p,{children:[`방금 적은 파일 경로와 항목을 짚어 한국어로 답해 주면 정상 적용된 것입니다. 혹시 엉뚱한 답이 나온다면 파일 이름이 정확히 대문자 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`인지, 지금 터미널 위치가 프로젝트 루트가 맞는지 두 가지만 먼저 살펴보시면 대부분 해결됩니다.`]}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`Codex는 전역, 프로젝트 루트, 하위 폴더 순서로 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`를 읽어 세션을 시작합니다`]}),`
`,(0,t.jsxs)(n.li,{children:[`팀 작업 약속은 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`, 모델과 권한·MCP 설정은 `,(0,t.jsx)(n.code,{children:`config.toml`}),`로 나눠 관리하면 깔끔합니다`]}),`
`,(0,t.jsxs)(n.li,{children:[`처음에는 `,(0,t.jsx)(n.code,{children:`/init`}),` 초안이나 10줄 안팎의 핵심 규칙으로 가볍게 시작하고 비밀값은 절대 넣지 않습니다`]}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};