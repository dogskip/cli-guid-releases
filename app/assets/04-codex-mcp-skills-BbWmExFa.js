import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`Codex MCP & Skills 설정`}),`
`,(0,t.jsxs)(n.p,{children:[`Skills와 MCP가 어떻게 다른지는 `,(0,t.jsx)(n.a,{href:`?chapter=mcp-skills-common`,children:`AI CLI 확장 기능 이해`}),`에서 큰 그림을 잡았습니다. 이제 실제로 Codex에 MCP 서버를 붙여 보고, 우리 팀의 반복 절차를 Skill로 불러다 사용하는 방법까지 차근차근 살펴봅니다.`]}),`
`,(0,t.jsx)(a,{items:["`codex mcp` 명령과 `config.toml`로 로컬 STDIO·원격 HTTP MCP 서버를 등록한다",`인증 토큰을 파일에 직접 적지 않고 환경변수 이름으로 안전하게 참조한다`,"`.agents/skills` 경로와 `/skills`, `/plugins`로 확장을 확인한다"]}),`
`,(0,t.jsxs)(n.h2,{id:`mcp-서버-등록하기-codex-mcp`,"data-toc-id":`mcp-서버-등록하기-codex-mcp`,"data-toc-slug":`mcp-서버-등록하기-codex-mcp`,"data-toc-depth":`0`,children:[`MCP 서버 등록하기 (`,(0,t.jsx)(n.code,{children:`codex mcp`}),`)`]}),`
`,(0,t.jsxs)(n.p,{children:[`혼자 사용하는 개인 MCP는 터미널에서 `,(0,t.jsx)(n.code,{children:`codex mcp add`}),`로 등록하면 `,(0,t.jsx)(n.code,{children:`~/.codex/config.toml`}),`에 깔끔하게 들어갑니다. 팀원과 함께 쓸 프로젝트 전용 MCP는 신뢰할 수 있는 저장소의 `,(0,t.jsx)(n.code,{children:`.codex/config.toml`}),`에 적어 공유합니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`codex mcp list
codex mcp add <server-name> --env API_KEY=VALUE -- <command> <args...>
codex mcp login <server-name>    # OAuth 원격 서버 로그인
codex mcp remove <server-name>
`})}),`
`,(0,t.jsx)(n.p,{children:`설정을 직접 손봐야 할 때는 로컬 실행(STDIO)과 원격 주소 연결(Streamable HTTP) 두 형태만 알아 두시면 충분합니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-toml`,children:`# 1) 로컬에서 프로세스를 띄워 연결하는 STDIO 서버
[mcp_servers.docs_local]
command = "npx"
args = ["-y", "<mcp-package>"]

# 2) 원격 주소로 연결하는 Streamable HTTP 서버
[mcp_servers.docs_remote]
url = "https://example.com/mcp"
bearer_token_env_var = "DOCS_MCP_TOKEN"
http_headers = { "X-Region" = "us-east-1" }
`})}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`토큰 원문 대신 환경변수 이름만 적어 두세요`,children:(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`config.toml`}),`에 실제 토큰 값을 바로 적어 두면 커밋이나 화면 공유 중에 그대로 노출될 수 있습니다. `,(0,t.jsx)(n.code,{children:`bearer_token_env_var`}),`나 `,(0,t.jsx)(n.code,{children:`env_vars`}),`처럼 환경변수 이름만 적고, 남이 만든 저장소의 `,(0,t.jsx)(n.code,{children:`.codex/config.toml`}),`은 어떤 명령을 실행하는지 먼저 눈으로 읽어 본 뒤 신뢰하세요.`]})}),`
`,(0,t.jsx)(n.h2,{id:`연결-상태-점검과-plugins`,"data-toc-id":`연결-상태-점검과-plugins`,"data-toc-slug":`연결-상태-점검과-plugins`,"data-toc-depth":`0`,children:`연결 상태 점검과 Plugins`}),`
`,(0,t.jsxs)(n.p,{children:[`설정을 마쳤다고 바로 도구가 잘 붙는다고 단정하기보다, 세션 안에서 `,(0,t.jsx)(n.code,{children:`/mcp`}),`(자세히 보려면 `,(0,t.jsx)(n.code,{children:`/mcp verbose`}),`)를 눌러 실제로 서버와 도구 목록이 올라왔는지 확인해 보세요. 연결이 안 되면 터미널에서 `,(0,t.jsx)(n.code,{children:`codex mcp list`}),`와 `,(0,t.jsx)(n.code,{children:`codex doctor`}),`를 함께 돌려 보면 원인을 짚기 쉽습니다.`]}),`
`,(0,t.jsxs)(n.p,{children:[`Codex Plugins는 Skills, 앱 연결, MCP 서버를 한 묶음으로 설치하는 기능입니다. 터미널에서는 `,(0,t.jsx)(n.code,{children:`codex plugin --help`}),`, 세션 안에서는 `,(0,t.jsx)(n.code,{children:`/plugins`}),`로 상태를 살펴볼 수 있습니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`skills-두고-불러오기`,"data-toc-id":`skills-두고-불러오기`,"data-toc-slug":`skills-두고-불러오기`,"data-toc-depth":`0`,children:`Skills 두고 불러오기`}),`
`,(0,t.jsxs)(n.p,{children:[`Codex에서 반복 작업 절차를 담아 두는 Skills는 프로젝트의 `,(0,t.jsx)(n.code,{children:`.agents/skills/<이름>/SKILL.md`}),` 또는 개인 홈 폴더의 `,(0,t.jsx)(n.code,{children:`~/.agents/skills/<이름>/SKILL.md`}),`에 놓습니다. `,(0,t.jsx)(n.code,{children:`SKILL.md`}),` 파일에는 최소한 `,(0,t.jsx)(n.code,{children:`name`}),`과 `,(0,t.jsx)(n.code,{children:`description`}),`을 적어 두면, Codex가 처음부터 모든 문서를 다 읽지 않고 필요한 순간에만 본문을 열어 토큰을 아껴 줍니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`/skills          # 지금 사용할 수 있는 Skill 목록 보기
$skill-name      # 대화 중에 특정 Skill을 직접 지목해 호출
`})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`지금 내 컴퓨터에 어떤 MCP 서버와 Skill이 잡혀 있는지 가볍게 조회해 보세요. 아무것도 설치하지 않으셨더라도 빈 목록이 나오는 정상 동작을 확인하는 것만으로 충분합니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`codex mcp list
`})}),`
`,(0,t.jsx)(n.p,{children:`이어서 Codex 세션을 열고 아래 두 명령을 입력해 보세요.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`/mcp
/skills
`})}),`
`,(0,t.jsxs)(n.p,{children:[`등록해 둔 서버나 Skill이 있다면 이름이 뜨고, 아직 없다면 빈 목록이 에러 없이 보입니다. 만약 등록한 서버가 `,(0,t.jsx)(n.code,{children:`/mcp`}),`에 안 보인다면 `,(0,t.jsx)(n.code,{children:`~/.codex/config.toml`}),`의 오타 여부와 필요한 환경변수가 셸에 설정되어 있는지부터 확인해 보시면 됩니다.`]}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`개인 MCP는 `,(0,t.jsx)(n.code,{children:`codex mcp add`}),`로, 팀 공유 MCP는 신뢰한 저장소의 `,(0,t.jsx)(n.code,{children:`.codex/config.toml`}),`로 등록합니다`]}),`
`,(0,t.jsx)(n.li,{children:`토큰 원문은 설정 파일에 적지 않고 환경변수 이름으로만 참조해 안전하게 지킵니다`}),`
`,(0,t.jsxs)(n.li,{children:[`Skills는 `,(0,t.jsx)(n.code,{children:`.agents/skills`}),`와 `,(0,t.jsx)(n.code,{children:`~/.agents/skills`}),`에 두며 `,(0,t.jsx)(n.code,{children:`/skills`}),`와 `,(0,t.jsx)(n.code,{children:`$이름`}),`으로 필요할 때 꺼내 씁니다`]}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};