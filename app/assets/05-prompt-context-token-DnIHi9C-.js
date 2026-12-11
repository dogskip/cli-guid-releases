import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`프롬프트, 컨텍스트, 토큰`}),`
`,(0,t.jsxs)(n.p,{children:[`같은 AI 도구를 사용해도 어떤 분은 한 번에 원하는 결과를 얻고, 어떤 분은 몇 번씩 되묻게 됩니다. 대부분 모델 성능 차이보다 `,(0,t.jsx)(n.strong,{children:`AI에게 건넨 요청이 얼마나 구체적이고 깔끔했는지`}),`에서 갈립니다. 이 장에서는 글솜씨가 없어도 누구나 또렷하게 부탁할 수 있는 간단한 틀을 익힙니다.`]}),`
`,(0,t.jsx)(a,{items:[`프롬프트, 컨텍스트, 토큰 세 개념이 결과 품질과 어떻게 이어지는지 이해한다`,`목표, 범위, 확인 방법을 담아 오해 없는 요청을 작성한다`,`Markdown 제목, 목록, 코드블록으로 요청과 규칙 문서를 깔끔하게 정리한다`]}),`
`,(0,t.jsx)(n.h2,{id:`프롬프트-컨텍스트-토큰`,"data-toc-id":`프롬프트-컨텍스트-토큰`,"data-toc-slug":`프롬프트-컨텍스트-토큰`,"data-toc-depth":`0`,children:`프롬프트, 컨텍스트, 토큰`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`개념`}),(0,t.jsx)(n.th,{children:`쉬운 뜻`}),(0,t.jsx)(n.th,{children:`작업할 때 체감되는 점`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`프롬프트`}),(0,t.jsx)(n.td,{children:`내가 AI에게 건네는 부탁 문장`}),(0,t.jsx)(n.td,{children:`애매하게 적으면 AI가 추측해서 여러 파일을 넓게 건드림`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`컨텍스트`}),(0,t.jsx)(n.td,{children:`요청문 + AI가 읽은 파일 + 이전 대화 + 실행 결과 전체`}),(0,t.jsx)(n.td,{children:`관련 없는 로그가 많이 쌓이면 앞에서 정한 규칙을 놓치기 쉬움`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`토큰`}),(0,t.jsx)(n.td,{children:`AI가 글을 쪼개어 계산하는 단위 (입력 한도와 비용 기준)`}),(0,t.jsx)(n.td,{children:`대화가 너무 길어져 한도에 가까워지면 앞쪽 맥락이 흐려짐`})]})]})]}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`긴 에러 로그는 전부 붙여 넣지 않으셔도 됩니다`,children:(0,t.jsx)(n.p,{children:`수천 줄짜리 로그를 통째로 복사해 넣으면 정작 중요한 핵심 문장이 묻히고 토큰도 금방 소모됩니다. 먼저 실패한 명령 한 줄, 맨 아래 핵심 에러 10줄 안팎, 관련 파일 경로만 알려 주세요. 더 봐야 할 부분이 있으면 AI가 필요한 파일만 직접 열어 읽는 편이 훨씬 정확합니다.`})}),`
`,(0,t.jsx)(n.h2,{id:`markdown-세-서식으로-오해-없는-요청-쓰기`,"data-toc-id":`markdown-세-서식으로-오해-없는-요청-쓰기`,"data-toc-slug":`markdown-세-서식으로-오해-없는-요청-쓰기`,"data-toc-depth":`0`,children:`Markdown 세 서식으로 오해 없는 요청 쓰기`}),`
`,(0,t.jsxs)(n.p,{children:[`"로그인 좀 고쳐줘"처럼 짧게 부탁하면 AI 입장에서는 어떤 파일을 바꿔도 되는지, 어디까지 고쳐야 끝인지 알기 어렵습니다. 동료에게 업무를 부탁하듯 `,(0,t.jsx)(n.strong,{children:`무엇을 바꿀지(요구사항), 어디만 건드릴지(범위), 끝난 뒤 무엇으로 확인할지(검증)`}),` 세 덩어리로만 나눠 적어도 결과가 눈에 띄게 달라집니다.`]}),`
`,(0,t.jsxs)(n.p,{children:[`이때 Markdown의 제목(`,(0,t.jsx)(n.code,{children:`##`}),`), 목록(`,(0,t.jsx)(n.code,{children:`-`}),`), 코드블록(`,(0,t.jsx)(n.code,{children:"```"}),`) 세 문법만 알면 충분합니다. 나중에 프로젝트 규칙 파일(`,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`, `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`)을 적을 때도 똑같은 형식을 그대로 사용합니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-markdown`,children:`## 요구사항
- 로그인에 실패했을 때 이메일 형식 안내 문구를 한국어로 보여줘.

## 범위
- 수정할 파일: \`src/auth/login.ts\`, \`src/auth/login.test.ts\`
- 그 밖의 파일이나 패키지 설정은 건드리지 마.

## 검증
- \`pnpm test:run src/auth/login.test.ts\`를 돌려 통과 결과를 알려줘.
`})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsxs)(n.p,{children:[`아래처럼 막연하게 적은 부탁을 위의 세 제목(`,(0,t.jsx)(n.code,{children:`요구사항`}),`, `,(0,t.jsx)(n.code,{children:`범위`}),`, `,(0,t.jsx)(n.code,{children:`검증`}),`)으로 나눠 다시 써 보세요. 메모장에 적어도 좋고, 머릿속으로 항목만 채워 보셔도 충분합니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`바꾸기 전: "README가 너무 길어서 좀 정리해줘"
`})}),`
`,(0,t.jsx)(n.p,{children:`예를 들어 아래처럼 정리하면 AI가 꼭 필요한 설치 명령을 실수로 지우는 일을 미리 막을 수 있습니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`- 요구사항: README의 설치 안내를 5줄 안으로 간결하게 줄여줘.
- 범위: README.md만 수정하고 다른 문서는 건드리지 마.
- 검증: 수정한 뒤 git diff를 보여 주고 빠진 필수 명령이 없는지 함께 확인해줘.
`})}),`
`,(0,t.jsx)(n.p,{children:`내 요청 안에 "무엇을 바꿀지", "건드리지 말아야 할 선", "끝났는지 확인할 방법"이 들어갔다면 아주 훌륭합니다. 처음부터 완벽하게 적으려 부담 갖지 마시고, 이 세 줄만 떠올리는 습관부터 가볍게 시작해 보세요.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`프롬프트는 내가 건네는 부탁, 컨텍스트는 AI가 한 번에 보는 전체 맥락, 토큰은 그 크기 단위입니다`}),`
`,(0,t.jsx)(n.li,{children:`긴 로그를 통째로 붙이기보다 실패한 명령과 핵심 에러, 파일 경로부터 전하는 편이 정확합니다`}),`
`,(0,t.jsx)(n.li,{children:`Markdown 제목과 목록으로 요구사항, 범위, 검증을 나눠 적으면 AI가 엉뚱한 파일을 건드리지 않습니다`}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};