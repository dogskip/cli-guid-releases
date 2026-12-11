import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{LearningObjective:r,SummaryBox:a}=n;return r||i(`LearningObjective`,!0),a||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`Claude Code 시작하기`}),`
`,(0,t.jsxs)(n.p,{children:[`Anthropic Claude Code(`,(0,t.jsx)(n.code,{children:`claude`}),`)는 공식 네이티브 설치기로 깔면 별도 런타임 설정 없이 가장 깔끔하게 돌아갑니다. 이 장에서는 설치 직후 경로 확인과 로그인, 그리고 파일을 건드리지 않는 계획 모드 첫 세션까지 차분히 이어가 보겠습니다.`]}),`
`,(0,t.jsx)(r,{items:["운영체제에 맞는 권장 네이티브 경로로 Claude Code를 설치하고 `claude doctor`로 상태를 살핀다","계정 로그인 뒤 `--permission-mode plan`으로 부담 없는 첫 대화를 시작한다","설치 방식에 따른 업데이트 방법(`claude update`와 패키지 매니저)을 구분한다"]}),`
`,(0,t.jsx)(n.h2,{id:`1단계-사전-준비`,"data-toc-id":`1단계-사전-준비`,"data-toc-slug":`1단계-사전-준비`,"data-toc-depth":`0`,children:`1단계: 사전 준비`}),`
`,(0,t.jsx)(n.p,{children:`설치를 시작하기 전에 현재 터미널(macOS, Linux, Windows PowerShell, WSL)에서 Git이 잘 동작하는지, 지금 서 있는 폴더가 맞는지 먼저 확인해 둡니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`git --version
pwd
`})}),`
`,(0,t.jsx)(n.h2,{id:`2단계-설치`,"data-toc-id":`2단계-설치`,"data-toc-slug":`2단계-설치`,"data-toc-depth":`0`,children:`2단계: 설치`}),`
`,(0,t.jsxs)(n.p,{children:[`공식 네이티브 설치기를 가장 권장합니다. 사내 표준 때문에 Homebrew나 WinGet, npm을 써야 한다면 아래 대체 경로를 쓰셔도 괜찮습니다(npm 설치 시에는 요구 Node.js 버전을 먼저 확인하고, 권한 오류를 피하려고 `,(0,t.jsx)(n.code,{children:`sudo npm install -g`}),`를 쓰지 않는 편이 좋습니다).`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`# macOS / Linux (권장 — 안정 채널을 원하면 끝에 \`-s stable\` 추가)
curl -fsSL https://claude.ai/install.sh | bash

# Windows PowerShell
# irm https://claude.ai/install.ps1 | iex

# 대체 경로 (Homebrew / WinGet)
# brew install --cask claude-code
# winget install Anthropic.ClaudeCode
`})}),`
`,(0,t.jsxs)(n.p,{children:[`설치 직후 `,(0,t.jsx)(n.code,{children:`claude: command not found`}),`가 떠도 당황하지 마세요. 터미널을 닫고 새 화면을 연 뒤 아래 세 줄로 실행 경로와 진단 상태를 확인해 보면 대부분 바로 잡힙니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`command -v claude
claude --version
claude doctor
`})}),`
`,(0,t.jsx)(n.h2,{id:`3단계-인증`,"data-toc-id":`3단계-인증`,"data-toc-slug":`3단계-인증`,"data-toc-depth":`0`,children:`3단계: 인증`}),`
`,(0,t.jsxs)(n.p,{children:[`프로젝트 루트에서 `,(0,t.jsx)(n.code,{children:`claude`}),`를 처음 열면 로그인 화면이 안내되며, 대화 도중에 다시 인증해야 할 때는 `,(0,t.jsx)(n.code,{children:`/login`}),`을 입력해 계정을 연결할 수 있습니다. 버전이 잘 나오는 것(`,(0,t.jsx)(n.code,{children:`--version`}),`)과 계정 로그인이 끝난 것은 별개 단계이니 각각 확인해 두시면 좋습니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`4단계-안전한-첫-세션과-업데이트`,"data-toc-id":`4단계-안전한-첫-세션과-업데이트`,"data-toc-slug":`4단계-안전한-첫-세션과-업데이트`,"data-toc-depth":`0`,children:`4단계: 안전한 첫 세션과 업데이트`}),`
`,(0,t.jsxs)(n.p,{children:[`처음에는 코드를 바로 고치지 않고 계획부터 제안받도록 `,(0,t.jsx)(n.code,{children:`--permission-mode plan`}),`으로 열어 보시는 편이 마음 편합니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`cd path/to/your-project
git status --short
claude --permission-mode plan
`})}),`
`,(0,t.jsxs)(n.p,{children:[`나중에 새 버전이 나오면 네이티브 설치본은 `,(0,t.jsx)(n.code,{children:`claude update`}),`로 올리고, Homebrew나 WinGet으로 깔았다면 각 패키지 매니저의 upgrade 명령으로 업데이트하시면 됩니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`설치 상태를 확인한 뒤, 계획 모드로 파일을 바꾸지 않는 첫 요약을 부탁해 보세요.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`claude --version
claude doctor
claude --permission-mode plan
`})}),`
`,(0,t.jsx)(n.p,{children:`세션이 열리면 아래 문장을 그대로 입력해 봅니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`이 프로젝트의 주요 폴더, 실행 명령, 테스트 명령을 요약해줘. 파일은 수정하지 마.
`})}),`
`,(0,t.jsxs)(n.p,{children:[`버전과 `,(0,t.jsx)(n.code,{children:`claude doctor`}),` 진단이 정상으로 나오고, 프로젝트 파일 근거를 담은 요약만 깔끔하게 돌아오면 성공입니다. 대화를 마친 뒤 `,(0,t.jsx)(n.code,{children:`git status --short`}),`에 새로운 변경이 없는지 한 번 확인하고 다음 장으로 넘어가세요.`]}),`
`,(0,t.jsx)(a,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`공식 네이티브 설치기로 `,(0,t.jsx)(n.code,{children:`claude`}),`를 설치한 뒤 새 터미널에서 `,(0,t.jsx)(n.code,{children:`claude --version`}),`과 `,(0,t.jsx)(n.code,{children:`claude doctor`}),`로 점검합니다`]}),`
`,(0,t.jsxs)(n.li,{children:[`첫 대화는 프로젝트 루트에서 `,(0,t.jsx)(n.code,{children:`claude --permission-mode plan`}),`으로 열어 안전하게 구조를 파악합니다`]}),`
`,(0,t.jsxs)(n.li,{children:[`업데이트는 네이티브 설치본이면 `,(0,t.jsx)(n.code,{children:`claude update`}),`, 패키지 매니저 설치본이면 해당 매니저로 올립니다`]}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};