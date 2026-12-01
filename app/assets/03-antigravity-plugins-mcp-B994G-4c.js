import{n as e}from"./vendor-react-DsnQMmpI.js";var t=e();function n(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`Antigravity Plugins와 MCP`}),`
`,(0,t.jsxs)(n.p,{children:[`Skills와 MCP의 개념 자체는 `,(0,t.jsx)(n.a,{href:`?chapter=mcp-skills-common`,children:`AI CLI 확장 기능 이해`}),`에서 다룹니다. 이 챕터는 Antigravity CLI의 `,(0,t.jsx)(n.strong,{children:`plugin 명령과 확장 관리 흐름`}),`에 집중합니다.`]}),`
`,(0,t.jsx)(a,{items:[`플러그인과 MCP 서버의 상태를 각각 확인한다.`]}),`
`,(0,t.jsx)(n.h2,{id:`plugin-명령-확인`,"data-toc-id":`plugin-명령-확인`,"data-toc-slug":`plugin-명령-확인`,"data-toc-depth":`0`,children:`Plugin 명령 확인`}),`
`,(0,t.jsx)(n.p,{children:`현재 설치된 Antigravity CLI가 지원하는 plugin 명령은 help로 확인합니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`agy plugin --help
agy plugin list
`})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`list`}),`는 설치 목록을 보여 줍니다. 도움말에 `,(0,t.jsx)(n.code,{children:`install`}),`이 있어도 설치됐다는 증거는 아닙니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`plugin-관리-흐름`,"data-toc-id":`plugin-관리-흐름`,"data-toc-slug":`plugin-관리-흐름`,"data-toc-depth":`0`,children:`Plugin 관리 흐름`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`명령`}),(0,t.jsx)(n.th,{children:`목적`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`agy plugin list`})}),(0,t.jsx)(n.td,{children:`import 또는 설치된 plugin 확인`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`agy plugin import <source>`})}),(0,t.jsx)(n.td,{children:`다른 도구나 위치에서 plugin 가져오기`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`agy plugin install <name>`})}),(0,t.jsx)(n.td,{children:`plugin 설치`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`agy plugin enable <name>`})}),(0,t.jsx)(n.td,{children:`비활성 plugin 활성화`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`agy plugin disable <name>`})}),(0,t.jsx)(n.td,{children:`plugin 비활성화`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`agy plugin uninstall <name>`})}),(0,t.jsx)(n.td,{children:`plugin 제거`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`agy plugin validate [path]`})}),(0,t.jsx)(n.td,{children:`plugin 구조 검증`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`공식 목록 `,(0,t.jsx)(n.code,{children:`antigravity-plugins-official`}),`뿐 아니라 GitHub와 로컬 경로도 설치 출처가 될 수 있습니다. 정확한 인자와 지원 범위는 버전에 따라 달라질 수 있으므로 `,(0,t.jsx)(n.code,{children:`agy plugin --help`}),`를 먼저 확인합니다.`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`agy plugin list`}),`가 비어 있어도 실패는 아닙니다. 아직 가져오거나 설치한 plugin이 없다는 정상 상태일 수 있습니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`mcp-서버-관리`,"data-toc-id":`mcp-서버-관리`,"data-toc-slug":`mcp-서버-관리`,"data-toc-depth":`0`,children:`MCP 서버 관리`}),`
`,(0,t.jsxs)(n.p,{children:[`1.5.20의 `,(0,t.jsx)(n.code,{children:`agy mcp list`}),`는 등록된 서버 목록을 보여 줍니다. 세션 안에서는 `,(0,t.jsx)(n.code,{children:`/mcp`}),`로 관리자를 열 수 있습니다. 목록에 이름이 있어도 실제 도구 호출 성공 여부는 별도 기록이 필요합니다. 설정 위치는 사용자 `,(0,t.jsx)(n.code,{children:`~/.gemini/config/mcp_config.json`}),`과 프로젝트 `,(0,t.jsx)(n.code,{children:`.agents/mcp_config.json`}),`입니다. 실행 명령을 사용하는 stdio 방식과 Streamable HTTP 원격 주소 방식은 설정이 다릅니다. 공식 문서와 설치본의 설정을 확인합니다. 서버 설치, 활성화, 외부 계정 인증은 각각 별도 단계입니다. 빈 목록은 아직 서버가 없다는 뜻일 수 있으며 인증 대기 상태와 구분합니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`mcp와의-경계`,"data-toc-id":`mcp와의-경계`,"data-toc-slug":`mcp와의-경계`,"data-toc-depth":`0`,children:`MCP와의 경계`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`항목`}),(0,t.jsx)(n.th,{children:`역할`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Plugin`}),(0,t.jsx)(n.td,{children:`Antigravity CLI에 묶어 사용하는 확장 묶음`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`MCP 서버`}),(0,t.jsx)(n.td,{children:`외부 도구와 시스템을 연결하는 표준 인터페이스`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Skill`}),(0,t.jsxs)(n.td,{children:[`반복 작업 절차. 세션에서 `,(0,t.jsx)(n.code,{children:`/skills`}),`로 확인`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`Project instruction`}),(0,t.jsx)(n.td,{children:`프로젝트별 작업 규칙과 출력 방식`})]})]})]}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`확장 설치 전 확인`,children:(0,t.jsx)(n.p,{children:`Plugin이나 MCP 서버는 파일, 브라우저, 외부 API 같은 권한을 넓힐 수 있습니다. 출처, 실행 명령, 환경변수를 확인한 뒤 설치하세요.`})}),`
`,(0,t.jsx)(n.h2,{id:`검증-루틴`,"data-toc-id":`검증-루틴`,"data-toc-slug":`검증-루틴`,"data-toc-depth":`0`,children:`검증 루틴`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`agy plugin --help
agy plugin list
agy plugin validate <plugin-path>
`})}),`
`,(0,t.jsx)(n.p,{children:`예상 결과는 현재 설치본이 지원하는 plugin 하위 명령과 설치된 plugin 목록입니다. 실패하면 현재 버전이 해당 하위 명령을 지원하는지 먼저 확인합니다.`}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`formatter가 켜졌으므로 외부 서버 인증도 끝났나요?`}),`
`,(0,t.jsx)(n.p,{children:`예시 기록`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`플러그인 목록: formatter / 사용
MCP 서버 목록: 비어 있음
`})}),`
`,(0,t.jsxs)(`details`,{children:[(0,t.jsx)(`summary`,{children:`판정과 근거 보기`}),(0,t.jsx)(n.p,{children:`확인한 것은 플러그인의 활성 상태입니다. 서버 등록과 인증을 보여 주는 기록은 없습니다. 이 결과만으로도 목록 판독 실습은 끝납니다.`})]}),`
`,(0,t.jsx)(n.h2,{id:`완료-기준`,"data-toc-id":`완료-기준`,"data-toc-slug":`완료-기준`,"data-toc-depth":`0`,children:`완료 기준`}),`
`,(0,t.jsx)(n.p,{children:`각 목록이 증명하는 상태를 한 문장씩 말한다.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsx)(n.p,{children:`플러그인과 MCP 서버의 상태를 각각 확인한다.`})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};