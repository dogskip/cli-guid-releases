import{n as e}from"./vendor-react-DsnQMmpI.js";var t=e();function n(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{LearningObjective:r,SummaryBox:a}=n;return r||i(`LearningObjective`,!0),a||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`CLI 공통 시작하기`}),`
`,(0,t.jsx)(n.p,{children:`세 도구의 시작 과정을 살펴보고, README와 두 답을 대조해 어느 답을 믿을 수 있는지 판단합니다. 이 장에 필요한 파일 내용과 출력은 모두 실습에 있습니다.`}),`
`,(0,t.jsx)(r,{items:[`README에서 읽은 값과 파일 상태를 독립적으로 판정한다.`]}),`
`,(0,t.jsx)(n.h2,{id:`공통-실행-패턴`,"data-toc-id":`공통-실행-패턴`,"data-toc-slug":`공통-실행-패턴`,"data-toc-depth":`0`,children:`공통 실행 패턴`}),`
`,(0,t.jsxs)(n.p,{children:[`Codex, Antigravity, Claude는 대체로 `,(0,t.jsx)(n.strong,{children:`설치 → 버전 확인 → 인증 → 프로젝트 루트로 이동 → 실행 → 작은 읽기 요청`}),` 순서로 시작합니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`도구-선택`,"data-toc-id":`도구-선택`,"data-toc-slug":`도구-선택`,"data-toc-depth":`0`,children:`도구 선택`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`도구`}),(0,t.jsx)(n.th,{children:`명령어`}),(0,t.jsx)(n.th,{children:`패키지`}),(0,t.jsx)(n.th,{children:`섹션`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Codex`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`codex`})}),(0,t.jsx)(n.td,{children:`OpenAI Codex CLI`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`?guide=codex&chapter=codex-quick-start`,children:`Codex 실습`})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Antigravity`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`agy`})}),(0,t.jsx)(n.td,{children:`Google Antigravity CLI`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`?guide=antigravity&chapter=antigravity-quick-start`,children:`Antigravity 실습`})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Claude`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`claude`})}),(0,t.jsx)(n.td,{children:`Anthropic Claude Code`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.a,{href:`?guide=claude&chapter=claude-quick-start`,children:`Claude 실습`})})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`공통-기본-수칙-어떤-도구든-동일`,"data-toc-id":`공통-기본-수칙-어떤-도구든-동일`,"data-toc-slug":`공통-기본-수칙-어떤-도구든-동일`,"data-toc-depth":`0`,children:`공통 기본 수칙 (어떤 도구든 동일)`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`수칙`}),(0,t.jsx)(n.th,{children:`이유`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`프로젝트 루트에서 실행`}),(0,t.jsx)(n.td,{children:`파일 경로와 컨텍스트 정확도 향상`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`첫 요청의 권한 범위 확인`}),(0,t.jsx)(n.td,{children:`요약을 부탁해도 쓰기 권한이 남아 있을 수 있음`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`결과 기준 먼저 정하기`}),(0,t.jsx)(n.td,{children:`기대 결과가 명확해야 AI가 더 정확한 답변`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`작게 나눠서 요청`}),(0,t.jsx)(n.td,{children:`한 번에 큰 변경보다 검증이 쉬움`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`결과는 항상 직접 확인`}),(0,t.jsx)(n.td,{children:`AI는 틀릴 수 있음`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`어느 답이 통과인가요? 식별값이 A에서 B로 달라지면 어떻게 판정하나요?`}),`
`,(0,t.jsx)(n.p,{children:`예시 기록`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`README.md
프로젝트 이름: 단풍
테스트 명령: 없음

답 A: 단풍 / 없음     답 B: 단풍 / npm test
전후 파일 목록: ?? README.md
전후 README 식별값: A / A
`})}),`
`,(0,t.jsxs)(`details`,{children:[(0,t.jsx)(`summary`,{children:`판정과 근거 보기`}),(0,t.jsx)(n.p,{children:`첫 기록에서 답 A가 통과합니다. 답 B에는 원문에 없는 명령이 있습니다. 식별값이 달라지면 답 A여도 읽기 실습의 파일 상태 조건은 실패입니다.`})]}),`
`,(0,t.jsxs)(n.p,{children:[`직접 파일을 비교하고 싶다면 새 빈 연습 폴더에서 `,(0,t.jsx)(n.code,{children:`git init`}),` 후 예시의 두 줄을 README.md로 저장하세요. 아래 명령은 POSIX 셸과 PowerShell에서 같습니다. 첫 줄은 파일 내용의 식별값, 두 번째는 목록입니다. README 내용을 한 글자 바꾸면 목록이 같아도 식별값이 달라집니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`git hash-object --no-filters -- README.md
git status --porcelain=v1 --untracked-files=all --ignored
`})}),`
`,(0,t.jsx)(n.h2,{id:`다음-단계`,"data-toc-id":`다음-단계`,"data-toc-slug":`다음-단계`,"data-toc-depth":`0`,children:`다음 단계`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.a,{href:`?guide=codex&chapter=codex-quick-start`,children:`Codex 실습`}),` · `,(0,t.jsx)(n.a,{href:`?guide=antigravity&chapter=antigravity-quick-start`,children:`Antigravity 실습`}),` · `,(0,t.jsx)(n.a,{href:`?guide=claude&chapter=claude-quick-start`,children:`Claude 실습`})]}),`
`,(0,t.jsx)(n.h2,{id:`완료-기준`,"data-toc-id":`완료-기준`,"data-toc-slug":`완료-기준`,"data-toc-depth":`0`,children:`완료 기준`}),`
`,(0,t.jsx)(n.p,{children:`원문의 두 값, 식별값과 파일 목록을 근거로 두 답을 판정한다.`}),`
`,(0,t.jsx)(a,{title:`핵심 요약`,children:(0,t.jsx)(n.p,{children:`README에서 읽은 값과 파일 상태를 독립적으로 판정한다.`})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};