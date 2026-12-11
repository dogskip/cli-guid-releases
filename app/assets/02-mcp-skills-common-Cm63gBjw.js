import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`AI CLI 확장 기능 이해`}),`
`,(0,t.jsx)(n.p,{children:`AI CLI를 조금씩 익히다 보면 곧 "Skills를 써라", "MCP를 연결해라", "Hook을 걸어라" 같은 말이 쏟아져서 막막해집니다. 처음부터 이걸 다 챙길 필요는 전혀 없습니다. 먼저 각각의 역할만 한 번 구분해 두면 나중에 꼭 필요할 때 필요한 것만 꺼내 쓸 수 있습니다.`}),`
`,(0,t.jsx)(a,{items:[`프로젝트 설명, Skills, MCP, Plugin과 Hook의 역할 경계를 구분한다`,`확장을 한꺼번에 늘리지 않고 최소 권한으로 시작해야 하는 이유를 이해한다`]}),`
`,(0,t.jsx)(n.h2,{id:`skills-vs-mcp-vs-프로젝트-설명`,"data-toc-id":`skills-vs-mcp-vs-프로젝트-설명`,"data-toc-slug":`skills-vs-mcp-vs-프로젝트-설명`,"data-toc-depth":`0`,children:`Skills vs MCP vs 프로젝트 설명`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`수단`}),(0,t.jsx)(n.th,{children:`무엇을 담아 두나`}),(0,t.jsx)(n.th,{children:`이럴 때 꺼내면 좋습니다`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[`프로젝트 설명 (`,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`, `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`)`]}),(0,t.jsx)(n.td,{children:`저장소 전역 규칙, 테스트 명령, 금지할 일`}),(0,t.jsx)(n.td,{children:`매번 대화를 열 때마다 항상 지켜야 할 기본 약속`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[`Skills (`,(0,t.jsx)(n.code,{children:`SKILL.md`}),`)`]}),(0,t.jsx)(n.td,{children:`반복해서 따라 할 작업 절차와 지침 묶음`}),(0,t.jsx)(n.td,{children:`코드 리뷰, 배포 전 점검, 문서 정리처럼 정해진 절차가 있을 때`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`MCP (Model Context Protocol)`}),(0,t.jsx)(n.td,{children:`외부 도구와 데이터를 연결하는 표준 규약`}),(0,t.jsx)(n.td,{children:`Jira, GitHub, DB, 브라우저처럼 내 폴더 밖 시스템과 소통할 때`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Plugin / Hook`}),(0,t.jsx)(n.td,{children:`확장 묶음 배포 또는 실행 전후 강제 규칙`}),(0,t.jsx)(n.td,{children:`코드 포맷터 자동 실행이나 위험 명령 차단을 확실히 걸고 싶을 때`})]})]})]}),`
`,(0,t.jsx)(n.p,{children:`쉽게 비유하면 프로젝트 설명은 우리 팀 생활 수칙, Skills는 업무 매뉴얼, MCP는 외부 서비스로 나가는 전화선, Hook은 꼭 지켜야 할 자동 잠금장치에 가깝습니다.`}),`
`,(0,t.jsx)(r,{variant:`tip`,title:`확장은 꼭 필요한 한두 개부터 천천히 붙이세요`,children:(0,t.jsx)(n.p,{children:`MCP 서버를 한꺼번에 많이 연결해 두면 도구 설명만으로도 컨텍스트(토큰)를 꽤 잡아먹고, 실수로 외부 서비스에 접근할 위험도 커집니다. 처음에는 프로젝트 설명 파일 하나만 잘 써 두고, 정말 자주 반복되는 일이 생길 때 Skill이나 MCP를 하나씩 더해 보세요.`})}),`
`,(0,t.jsx)(n.h2,{id:`반복-가능한-작업-흐름-4단계`,"data-toc-id":`반복-가능한-작업-흐름-4단계`,"data-toc-slug":`반복-가능한-작업-흐름-4단계`,"data-toc-depth":`0`,children:`반복 가능한 작업 흐름 (4단계)`}),`
`,(0,t.jsxs)(n.p,{children:[`외부 도구와 확장을 켰을 때도 기본 작업 흐름은 `,(0,t.jsx)(n.strong,{children:`Check → Plan → Act → Verify`}),` 네 단계를 따르면 안정적입니다.`]}),`
`,(0,t.jsxs)(n.ol,{children:[`
`,(0,t.jsx)(n.li,{children:`Check 단계에서 지금 켜져 있는 MCP와 Skill, 허용 권한 범위를 먼저 확인합니다.`}),`
`,(0,t.jsx)(n.li,{children:`Plan 단계에서 어떤 외부 도구와 파일을 읽고 고칠지 AI와 먼저 합의합니다.`}),`
`,(0,t.jsx)(n.li,{children:`Act 단계에서는 꼭 필요한 최소 범위만 실행하고, 쓰기나 외부 전송 요청이 뜨면 내용을 보고 승인합니다.`}),`
`,(0,t.jsxs)(n.li,{children:[`Verify 단계에서 실행 결과와 `,(0,t.jsx)(n.code,{children:`git diff`}),`를 직접 대조해 마무리합니다.`]}),`
`]}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsxs)(n.p,{children:[`아래 세 상황에서 `,(0,t.jsx)(n.strong,{children:`프로젝트 설명, Skills, MCP`}),` 가운데 무엇을 고르면 좋을지 한 번 맞춰 보세요.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`1. "이 저장소는 언제나 TypeScript strict 설정과 pnpm을 사용해"
2. "매주 릴리즈 노트를 우리 팀 양식에 맞춰 정리하는 절차를 재사용하고 싶어"
3. "AI가 Jira 이슈 상태를 직접 조회하고 코멘트를 읽어 오면 좋겠어"
`})}),`
`,(0,t.jsxs)(n.p,{children:[`1번은 매 세션 항상 지켜야 할 기본 약속이니 `,(0,t.jsx)(n.strong,{children:`프로젝트 설명`}),`, 2번은 필요할 때 꺼내 따르는 반복 절차이니 `,(0,t.jsx)(n.strong,{children:`Skills`}),`, 3번은 내 컴퓨터 밖 외부 시스템과 연결해야 하니 `,(0,t.jsx)(n.strong,{children:`MCP`}),`가 가장 잘 맞습니다. 혹시 2번과 3번이 살짝 헷갈리셨다면 "내 폴더 안에서 따를 절차면 Skill, 바깥 도구와 연결해야 하면 MCP"라고만 기억해 두시면 충분합니다.`]}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`전역 기본 규칙은 프로젝트 설명, 반복 업무 절차는 Skills, 외부 시스템 연결은 MCP가 맡습니다`}),`
`,(0,t.jsx)(n.li,{children:`실행 전후에 강제로 막거나 자동화할 규칙은 Hook과 Plugin으로 다룹니다`}),`
`,(0,t.jsx)(n.li,{children:`확장은 적게 시작하고, 켤 때도 Check → Plan → Act → Verify 순서로 권한을 살핍니다`}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};