import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{LearningObjective:r,LearningStart:a,SummaryBox:o}=n;return r||i(`LearningObjective`,!0),a||i(`LearningStart`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`처음 시작하기 전에: 학습 지도`}),`
`,(0,t.jsx)(n.p,{children:`AI 도구가 너무 빨리 늘어나다 보니 막상 터미널에서 시작하려 하면 무엇부터 읽어야 할지 막막해지기 쉽습니다. 이 안내서는 처음 접하는 분도 부담 없이 따라오실 수 있도록 공통 기초 7장과 선택한 도구(Codex, Antigravity, Claude) 실전 5장, 모두 12장으로 덜어냈습니다.`}),`
`,(0,t.jsx)(n.p,{children:`상단 도구 선택기에서 관심 있는 CLI를 고르면 같은 공통 기초 뒤에 해당 도구의 5장만 이어서 보입니다. 이미 익숙한 기초가 있다면 처음부터 억지로 다 읽지 마시고, 지금 당장 걸리는 장으로 건너뛰셔도 괜찮습니다.`}),`
`,(0,t.jsx)(a,{}),`
`,(0,t.jsx)(r,{items:[`공통 기초 7장과 도구별 실전 5장의 전체 흐름을 파악한다`,`내 경험에 맞는 첫 장과 연습할 AI CLI를 고른다`]}),`
`,(0,t.jsx)(n.h2,{id:`전체-학습-흐름`,"data-toc-id":`전체-학습-흐름`,"data-toc-slug":`전체-학습-흐름`,"data-toc-depth":`0`,children:`전체 학습 흐름`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-mermaid`,children:`flowchart LR
  accTitle: 공통 기초에서 도구별 실전까지
  accDescr: 공통 기초 7장에서 AI 원리, 터미널, 요청 작성, 안전한 작업 순서, 확장을 익힌 뒤 선택한 AI CLI의 5장 실전으로 이어진다.
  A["1~2. AI 원리 · 터미널"] --> B["3~4. 요청 작성 · 안전 순서"]
  B --> C["5~6. 도구 고르기 · 확장 개념"]
  C --> D["7~11. 선택한 도구 5장 실전"]
`})}),`
`,(0,t.jsx)(n.h2,{id:`어디서부터-읽으면-좋을까요`,"data-toc-id":`어디서부터-읽으면-좋을까요`,"data-toc-slug":`어디서부터-읽으면-좋을까요`,"data-toc-depth":`0`,children:`어디서부터 읽으면 좋을까요`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`AI와 에이전트 개념이 아직 낯설다면 `,(0,t.jsx)(n.a,{href:`?chapter=what-is-ai`,children:`AI는 무엇인가`}),`부터 가볍게 읽어 보세요.`]}),`
`,(0,t.jsxs)(n.li,{children:[`까만 터미널 화면과 폴더 경로가 부담스럽다면 `,(0,t.jsx)(n.a,{href:`?chapter=terminal-cli-basics`,children:`터미널과 CLI 기초`}),`에서 자리부터 잡으면 마음이 놓입니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[`질문을 어떻게 써야 원하는 답이 나오는지 고민된다면 `,(0,t.jsx)(n.a,{href:`?chapter=prompt-context-token`,children:`프롬프트, 컨텍스트, 토큰`}),`이 도움이 됩니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[`실제 프로젝트 파일이 망가질까 걱정된다면 `,(0,t.jsx)(n.a,{href:`?chapter=safe-ai-cli-workflow`,children:`안전한 AI CLI 작업 순서`}),`를 먼저 살펴보세요.`]}),`
`,(0,t.jsxs)(n.li,{children:[`세 도구 가운데 무엇을 고를지 아직 못 정했다면 `,(0,t.jsx)(n.a,{href:`?chapter=common-cli-basics`,children:`CLI 공통 시작하기`}),`에서 비교한 뒤 넘어가시면 됩니다.`]}),`
`,(0,t.jsxs)(n.li,{children:[`MCP나 Skills 이야기를 듣고 오셨다면 `,(0,t.jsx)(n.a,{href:`?chapter=mcp-skills-common`,children:`AI CLI 확장 기능 이해`}),`에서 큰 그림을 먼저 잡을 수 있습니다.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`본격적으로 읽기 전에 1분만 들여 내 출발점을 정해 둡시다.`}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsx)(n.li,{children:`위 목록에서 지금 가장 헷갈리는 주제 하나를 마음속으로 고릅니다.`}),`
`,(0,t.jsxs)(n.li,{children:[`화면 위쪽 도구 선택기를 열어 `,(0,t.jsx)(n.code,{children:`Codex`}),`, `,(0,t.jsx)(n.code,{children:`Antigravity`}),`, `,(0,t.jsx)(n.code,{children:`Claude`}),` 가운데 당장 써 보고 싶은 도구를 선택합니다.`]}),`
`,(0,t.jsx)(n.li,{children:`왼쪽 목차 아래쪽 5개 장이 선택한 도구에 맞춰 바뀌는지 눈으로 한 번 확인한 뒤, 고른 장으로 이동합니다.`}),`
`]}),`
`,(0,t.jsx)(n.p,{children:`목차가 선택한 도구 이름으로 바뀌어 보이면 준비가 끝난 것입니다. 아직 어떤 도구를 쓸지 정하지 못하셨더라도 괜찮으니, 기본 선택 그대로 다음 장을 천천히 읽어 보세요.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`공통 기초 7장과 도구별 실전 5장, 모두 12장으로 구성되어 있습니다`}),`
`,(0,t.jsx)(n.li,{children:`이미 아는 기초는 건너뛰고 필요한 장부터 읽어도 흐름이 끊기지 않습니다`}),`
`,(0,t.jsx)(n.li,{children:`상단 선택기로 Codex, Antigravity, Claude 실전 장을 언제든 바꿔 볼 수 있습니다`}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};