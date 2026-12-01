import{n as e}from"./vendor-react-DsnQMmpI.js";var t=e();function n(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`AI CLI 확장 기능 이해`}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:`Skills`}),`는 지침과 자료를 묶고, **MCP(Model Context Protocol)**는 도구와 자료를 연결하는 규약입니다. Skill에도 선택 실행 파일이 포함될 수 있어 제공 기능이 겹칠 수 있습니다. Codex, Antigravity, Claude는 모두 확장 개념을 제공하지만, 명령 이름, 설정 위치, 지원 범위는 도구별로 다릅니다.`]}),`
`,(0,t.jsx)(a,{items:[`절차 지침, 서버 등록, 연결 성공을 구분한다.`]}),`
`,(0,t.jsx)(n.h2,{id:`skills-vs-mcp-vs-프로젝트-설명`,"data-toc-id":`skills-vs-mcp-vs-프로젝트-설명`,"data-toc-slug":`skills-vs-mcp-vs-프로젝트-설명`,"data-toc-depth":`0`,children:`Skills vs MCP vs 프로젝트 설명`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-mermaid`,children:`flowchart TD
  accTitle: 지침과 외부 연결의 역할
  accDescr: 프로젝트 문서는 기본 맥락을 주고 스킬은 반복 절차를 알려 준다. MCP 서버는 구성에 따라 외부 데이터와 도구를 제공한다.
  AI[AI CLI] --> Config[프로젝트 설명<br/>AGENTS.md / 도구별 지침]
  AI --> Skills[Skills<br/>작업 절차·학습 루틴]
  AI --> MCP[MCP<br/>외부 도구·시스템 연결]
  Skills --> Workflow[Check → Plan → Act → Verify]
  MCP --> FS[Filesystem<br/>파일 읽기/쓰기]
  MCP --> Fetch[Fetch<br/>웹/API 요청]
  MCP --> DB[Memory<br/>장기 기억]
`})}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`항목`}),(0,t.jsx)(n.th,{children:`무엇을 담나`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Skills`}),(0,t.jsx)(n.td,{children:`지침과 자료, 필요에 따른 실행 파일`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`MCP`}),(0,t.jsx)(n.td,{children:`외부 capability, 시스템 연결`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`프로젝트 설명`}),(0,t.jsx)(n.td,{children:`코드 스타일, 선호 출력, 자주 사용하는 명령`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Plugin/Hook`}),(0,t.jsx)(n.td,{children:`도구별 확장 묶음 또는 실행 전후 강제 규칙`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`한 줄로: `,(0,t.jsx)(n.strong,{children:`Skills`}),`는 어떻게 반복할지, `,(0,t.jsx)(n.strong,{children:`MCP`}),`는 무엇을 연결할지, `,(0,t.jsx)(n.strong,{children:`프로젝트 설명`}),`은 어떤 맥락을 기본값으로 둘지입니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`반복-가능한-작업-흐름-4단계`,"data-toc-id":`반복-가능한-작업-흐름-4단계`,"data-toc-slug":`반복-가능한-작업-흐름-4단계`,"data-toc-depth":`0`,children:`반복 가능한 작업 흐름 (4단계)`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`단계`}),(0,t.jsx)(n.th,{children:`핵심 질문`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Check`}),(0,t.jsx)(n.td,{children:`현재 맥락과 입력 자료는 무엇인가`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Plan`}),(0,t.jsx)(n.td,{children:`어떤 순서로 결과를 만들 것인가`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Act`}),(0,t.jsx)(n.td,{children:`최소 단위로 실행했는가`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Verify`}),(0,t.jsx)(n.td,{children:`출력과 실행 결과가 기대와 일치하는가`})]})]})]}),`
`,(0,t.jsx)(r,{variant:`tip`,title:`실전 반복성`,children:(0,t.jsx)(n.p,{children:`좋은 Skill은 "이번에만 잘한 요령"을 다음 작업에서도 재사용할 수 있는 절차로 바꿉니다.`})}),`
`,(0,t.jsx)(n.h2,{id:`mcp-model-context-protocol`,"data-toc-id":`mcp-model-context-protocol`,"data-toc-slug":`mcp-model-context-protocol`,"data-toc-depth":`0`,children:`MCP(Model Context Protocol)`}),`
`,(0,t.jsx)(n.p,{children:`MCP는 클라이언트와 서버가 도구, 자료, 프롬프트 등을 주고받는 공개 규약입니다. 양쪽이 지원하는 기능과 전송 방식이 맞으면 여러 앱에서 같은 서버를 사용할 수 있습니다. 서버 등록, 연결, 개별 도구 사용 권한은 각각 확인합니다.`}),`
`,(0,t.jsx)(n.h3,{id:`자주-사용하는-mcp-서버`,"data-toc-id":`자주-사용하는-mcp-서버`,"data-toc-slug":`자주-사용하는-mcp-서버`,"data-toc-depth":`1`,children:`자주 사용하는 MCP 서버`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`서버`}),(0,t.jsx)(n.th,{children:`용도`}),(0,t.jsx)(n.th,{children:`패키지`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`Filesystem`})}),(0,t.jsx)(n.td,{children:`프로젝트 파일 읽기/쓰기`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`@modelcontextprotocol/server-filesystem`})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`Fetch`})}),(0,t.jsx)(n.td,{children:`HTTP 요청, 웹 페이지 읽기`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`mcp-server-fetch`}),` (Python 배포, `,(0,t.jsx)(n.code,{children:`uvx`}),` 실행)`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`Memory`})}),(0,t.jsx)(n.td,{children:`세션 넘어 지식·규칙 저장`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`@modelcontextprotocol/server-memory`})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`Playwright`})}),(0,t.jsx)(n.td,{children:`브라우저 자동화, UI 테스트`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`@playwright/mcp`})})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.strong,{children:`Sequential Thinking`})}),(0,t.jsx)(n.td,{children:`단계별 추론·계획 수립`}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`@modelcontextprotocol/server-sequential-thinking`})})]})]})]}),`
`,(0,t.jsxs)(n.blockquote,{children:[`
`,(0,t.jsx)(n.p,{children:`설정 방법은 CLI별 섹션(Codex/Antigravity/Claude)에서 확인하세요. 도구마다 MCP, Skills, plugin, hook 관리 방식이 다를 수 있습니다.`}),`
`]}),`
`,(0,t.jsx)(r,{variant:`tip`,title:`헷갈리기 쉬운 경계`,children:(0,t.jsx)(n.p,{children:`Skill은 지침과 자료의 묶음이고 MCP는 연결 규약입니다. 기능이 겹칠 수 있으므로 실제 제공 도구와 권한을 확인하세요.`})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`이 절차를 읽는 데 새 서버를 설치해야 하나요?`}),`
`,(0,t.jsx)(n.p,{children:`예시 기록`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`문서: 리뷰할 때 읽을 파일 순서
목록 예시: 등록한 MCP 서버 0개
`})}),`
`,(0,t.jsxs)(`details`,{children:[(0,t.jsx)(`summary`,{children:`판정과 근거 보기`}),(0,t.jsx)(n.p,{children:`문서에 적힌 절차는 그대로 읽을 수 있습니다. 서버 0개는 등록 상태에 관한 결과입니다. 외부 데이터나 도구 연결이 필요할 때만 해당 서버의 기능과 권한을 검토합니다.`})]}),`
`,(0,t.jsx)(n.h2,{id:`완료-기준`,"data-toc-id":`완료-기준`,"data-toc-slug":`완료-기준`,"data-toc-depth":`0`,children:`완료 기준`}),`
`,(0,t.jsx)(n.p,{children:`서버가 없어도 진행할 수 있는 단계와 서버가 필요한 단계를 구분한다.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsx)(n.p,{children:`절차 지침, 서버 등록, 연결 성공을 구분한다.`})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};