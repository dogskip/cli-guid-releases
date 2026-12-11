import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`Codex 설치 커리큘럼`}),`
`,(0,t.jsx)(n.p,{children:`터미널에서 OpenAI Codex CLI를 처음 설치할 때는 경로(PATH)나 로그인 단계에서 사소하게 막히는 경우가 잦습니다. 이 장에서는 막히기 쉬운 지점을 미리 짚어 가며 설치, 인증, 안전한 첫 대화까지 차분히 마쳐 보겠습니다.`}),`
`,(0,t.jsx)(a,{items:[`운영체제에 맞는 공식 경로로 Codex CLI를 설치하고 실행 상태를 점검한다`,"`codex login`으로 계정을 연결한 뒤 읽기 전용으로 첫 대화를 열어 본다","자주 찾게 되는 실행 옵션과 `config.toml` 기본 구성을 익힌다"]}),`
`,(0,t.jsx)(n.h2,{id:`1단계-사전-준비`,"data-toc-id":`1단계-사전-준비`,"data-toc-slug":`1단계-사전-준비`,"data-toc-depth":`0`,children:`1단계: 사전 준비`}),`
`,(0,t.jsx)(n.p,{children:`설치를 시작하기 전에 지금 열려 있는 터미널이 어떤 환경(macOS, Linux, Windows PowerShell, WSL2)인지, Git이 깔려 있는지 가볍게 확인해 둡니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`uname -a
git --version
pwd
`})}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`Windows와 WSL은 한쪽 환경으로 맞춰 주세요`,children:(0,t.jsx)(n.p,{children:`작업 파일이 WSL 안에 있다면 WSL 터미널에서 Linux용 설치 명령을 사용하세요. PowerShell 네이티브 Codex와 WSL2 Codex를 섞어 두면 파일 경로와 로그인 상태가 서로 어긋나 고생할 수 있습니다.`})}),`
`,(0,t.jsx)(n.h2,{id:`2단계-설치`,"data-toc-id":`2단계-설치`,"data-toc-slug":`2단계-설치`,"data-toc-depth":`0`,children:`2단계: 설치`}),`
`,(0,t.jsx)(n.p,{children:`macOS와 Linux에서는 공식 standalone installer를 가장 권장합니다. Windows PowerShell이나 npm, Homebrew 경로도 선택할 수 있습니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`# macOS / Linux (권장)
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# Windows PowerShell
# irm https://chatgpt.com/codex/install.ps1 | iex

# 대체 경로 (npm / Homebrew)
# npm i -g @openai/codex
# brew install --cask codex
`})}),`
`,(0,t.jsxs)(n.p,{children:[`설치가 끝났다고 바로 `,(0,t.jsx)(n.code,{children:`codex`}),`를 입력했는데 `,(0,t.jsx)(n.code,{children:`command not found`}),`가 떠서 놀라는 분들이 정말 많습니다. 대부분 설치가 실패한 게 아니라 지금 열려 있는 터미널이 새로 추가된 경로를 아직 못 읽었을 뿐입니다. 터미널을 닫고 새 화면을 연 뒤 아래 세 줄로 차분히 확인해 보세요.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`command -v codex
codex --version
codex doctor
`})}),`
`,(0,t.jsx)(n.h2,{id:`3단계-인증`,"data-toc-id":`3단계-인증`,"data-toc-slug":`3단계-인증`,"data-toc-depth":`0`,children:`3단계: 인증`}),`
`,(0,t.jsx)(n.p,{children:`Codex는 ChatGPT 계정 로그인과 API 키 인증을 모두 지원합니다. 버전이 잘 나와도 로그인이 되어 있지 않을 수 있으니 두 상태를 따로 확인해 두면 헷갈리지 않습니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`codex login          # 브라우저 OAuth 로그인 안내
codex login status   # 현재 계정 연결 상태 확인
`})}),`
`,(0,t.jsxs)(n.p,{children:[`나중에 새 버전으로 올릴 때는 standalone 설치본이면 `,(0,t.jsx)(n.code,{children:`codex update`}),`, npm이나 Homebrew로 설치했다면 각 패키지 매니저의 업데이트 명령을 사용하시면 됩니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`4단계-첫-세션과-자주-찾는-실행-옵션`,"data-toc-id":`4단계-첫-세션과-자주-찾는-실행-옵션`,"data-toc-slug":`4단계-첫-세션과-자주-찾는-실행-옵션`,"data-toc-depth":`0`,children:`4단계: 첫 세션과 자주 찾는 실행 옵션`}),`
`,(0,t.jsxs)(n.p,{children:[`첫 대화는 혹시 모를 수정을 막아 두기 위해 프로젝트 루트에서 읽기 전용(`,(0,t.jsx)(n.code,{children:`-s read-only`}),`)으로 열어 보는 편이 마음 편합니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`cd path/to/your-project
git status --short
codex -s read-only
`})}),`
`,(0,t.jsxs)(n.p,{children:[`처음부터 옵션을 다 외울 필요는 없고, 아래 여섯 개만 손에 익혀 두신 뒤 필요한 옵션은 `,(0,t.jsx)(n.code,{children:`codex --help`}),`로 찾아보시면 충분합니다.`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`명령 · 옵션`}),(0,t.jsx)(n.th,{children:`하는 일`}),(0,t.jsx)(n.th,{children:`이럴 때 꺼내 보세요`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`-s read-only`}),` / `,(0,t.jsx)(n.code,{children:`-s workspace-write`})]}),(0,t.jsx)(n.td,{children:`읽기 전용 / 작업 폴더 쓰기 격리`}),(0,t.jsxs)(n.td,{children:[`첫 탐색은 `,(0,t.jsx)(n.code,{children:`read-only`}),`, 수정할 때만 `,(0,t.jsx)(n.code,{children:`workspace-write`})]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`-m`}),`, `,(0,t.jsx)(n.code,{children:`--model <MODEL>`})]}),(0,t.jsx)(n.td,{children:`이번 대화에 사용할 모델 지정`}),(0,t.jsx)(n.td,{children:`특정 모델로 바꿔 시험하고 싶을 때`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`-C`}),`, `,(0,t.jsx)(n.code,{children:`--cd <DIR>`})]}),(0,t.jsx)(n.td,{children:`작업 기준 폴더 지정`}),(0,t.jsx)(n.td,{children:`다른 폴더에 있는 저장소를 바로 열어 볼 때`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`codex resume`}),` / `,(0,t.jsx)(n.code,{children:`codex fork`})]}),(0,t.jsx)(n.td,{children:`이전 대화 이어가기 / 분기`}),(0,t.jsx)(n.td,{children:`어제 하던 작업을 이어서 보거나 다른 방법을 시험할 때`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`codex exec`})}),(0,t.jsx)(n.td,{children:`대화 화면 없이 1회 실행`}),(0,t.jsxs)(n.td,{children:[`스크립트나 CI 자동화 (`,(0,t.jsx)(n.a,{href:`?chapter=codex-exec-automation`,children:`자동화 챕터`}),`)`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`codex doctor`})}),(0,t.jsx)(n.td,{children:`설치·설정·인증 상태 진단`}),(0,t.jsx)(n.td,{children:`무언가 이상하게 안 될 때 가장 먼저 원인 짚기`})]})]})]}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`승인 확인이 조금 번거로워도 우회 옵션은 아껴 두세요`,children:(0,t.jsxs)(n.p,{children:[`확인 창이 자주 뜨면 `,(0,t.jsx)(n.code,{children:`--dangerously-bypass-approvals-and-sandbox`}),`를 써 보고 싶어집니다. 하지만 처음 익힐 때는 몇 초 더 걸리더라도 `,(0,t.jsx)(n.code,{children:`-s read-only`}),`나 기본 승인 흐름을 그대로 두는 편이 훨씬 안심됩니다.`]})}),`
`,(0,t.jsxs)(n.h2,{id:`5단계-기본-config-toml`,"data-toc-id":`5단계-기본-config-toml`,"data-toc-slug":`5단계-기본-config-toml`,"data-toc-depth":`0`,children:[`5단계: 기본 `,(0,t.jsx)(n.code,{children:`config.toml`})]}),`
`,(0,t.jsxs)(n.p,{children:[`당장 설정 파일을 만들지 않아도 기본값으로 잘 돌아갑니다. 매번 옵션을 치기 번거로워질 때쯤 `,(0,t.jsx)(n.code,{children:`config.toml`}),`을 두면 편합니다. 우선순위는 CLI 플래그, 신뢰한 프로젝트의 `,(0,t.jsx)(n.code,{children:`.codex/config.toml`}),`, 프로필, 개인 `,(0,t.jsx)(n.code,{children:`~/.codex/config.toml`}),`, 기본값 순입니다.`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`설정 키`}),(0,t.jsx)(n.th,{children:`예시 값`}),(0,t.jsx)(n.th,{children:`역할`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`model`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`"<model-id>"`})}),(0,t.jsxs)(n.td,{children:[`기본으로 사용할 모델 (`,(0,t.jsx)(n.code,{children:`/model`}),`로 목록 확인)`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`model_provider`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`"openai"`})}),(0,t.jsx)(n.td,{children:`모델 제공자`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`approval_policy`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`"on-request"`})}),(0,t.jsx)(n.td,{children:`명령 실행 승인 정책`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`sandbox_mode`})}),(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`"workspace-write"`})}),(0,t.jsx)(n.td,{children:`기본 격리 범위`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`프로젝트 규칙 파일은 `,(0,t.jsx)(n.a,{href:`?chapter=codex-agents-md`,children:`AGENTS.md 챕터`}),`, 외부 도구 연결은 `,(0,t.jsx)(n.a,{href:`?chapter=codex-mcp-skills`,children:`MCP & Skills 챕터`}),`에서 이어서 살펴봅니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`설치와 로그인 상태를 먼저 확인한 뒤, 프로젝트 루트에서 파일을 건드리지 않는 첫 질문을 해 보세요.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`codex --version
codex login status
codex -s read-only
`})}),`
`,(0,t.jsx)(n.p,{children:`세션이 열리면 아래 문장을 그대로 붙여 넣어 보세요.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`이 프로젝트의 주요 폴더, 실행 명령, 테스트 명령을 요약해줘. 파일은 수정하지 마.
`})}),`
`,(0,t.jsxs)(n.p,{children:[`버전 문자열과 로그인 완료 표시가 나오고, 이어서 파일 근거를 담은 요약만 깔끔하게 돌아오면 성공입니다. 대화를 마친 뒤 `,(0,t.jsx)(n.code,{children:`git status --short`}),`에 바뀐 파일이 없다면 안심하고 다음 장으로 넘어가세요. 만약 로그인 상태에서 실패가 뜬다면 `,(0,t.jsx)(n.code,{children:`codex doctor`}),` 출력에 적힌 항목부터 하나씩 확인해 보시면 금방 원인이 잡힙니다.`]}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`공식 설치기로 설치한 뒤 터미널을 새로 열어 `,(0,t.jsx)(n.code,{children:`codex --version`}),`, `,(0,t.jsx)(n.code,{children:`codex doctor`}),`, `,(0,t.jsx)(n.code,{children:`codex login status`}),`로 상태를 확인합니다`]}),`
`,(0,t.jsxs)(n.li,{children:[`첫 대화는 프로젝트 루트에서 `,(0,t.jsx)(n.code,{children:`codex -s read-only`}),`로 열어 마음 놓고 구조를 살펴보세요`]}),`
`,(0,t.jsxs)(n.li,{children:[`반복해서 붙이는 옵션은 개인 `,(0,t.jsx)(n.code,{children:`~/.codex/config.toml`}),`이나 신뢰한 프로젝트 `,(0,t.jsx)(n.code,{children:`.codex/config.toml`}),`에 차차 옮겨 두면 편합니다`]}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};