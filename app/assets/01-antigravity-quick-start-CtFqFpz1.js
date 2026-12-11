import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...e.components},{LearningObjective:r,SummaryBox:a}=n;return r||i(`LearningObjective`,!0),a||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`Antigravity CLI 시작하기`}),`
`,(0,t.jsxs)(n.p,{children:[`Google Antigravity CLI(`,(0,t.jsx)(n.code,{children:`agy`}),`)를 처음 깔아 보실 때는 설치 스크립트 실행 뒤 터미널 경로 반영과 프로젝트 폴더 신뢰 화면에서 잠깐 멈칫하기 쉽습니다. 하나씩 차분히 짚어 가며 첫 읽기 요청까지 마쳐 보겠습니다.`]}),`
`,(0,t.jsx)(r,{items:["운영체제별 공식 스크립트로 `agy`를 설치하고 실행 경로를 확인한다",`계정 로그인과 로컬 프로젝트 신뢰 판단이 별개 단계임을 이해한다`,"대화형 `agy`와 1회성 `agy --print`를 상황에 맞게 나눠 사용한다"]}),`
`,(0,t.jsx)(n.h2,{id:`1단계-설치`,"data-toc-id":`1단계-설치`,"data-toc-slug":`1단계-설치`,"data-toc-depth":`0`,children:`1단계: 설치`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`# macOS / Linux (기본 설치 위치: ~/.local/bin/agy)
curl -fsSL https://antigravity.google/cli/install.sh | bash

# Windows PowerShell (기본 설치 위치: %LOCALAPPDATA%\\agy\\bin)
# irm https://antigravity.google/cli/install.ps1 | iex
`})}),`
`,(0,t.jsx)(n.h2,{id:`2단계-설치-확인`,"data-toc-id":`2단계-설치-확인`,"data-toc-slug":`2단계-설치-확인`,"data-toc-depth":`0`,children:`2단계: 설치 확인`}),`
`,(0,t.jsxs)(n.p,{children:[`설치가 끝난 뒤 `,(0,t.jsx)(n.code,{children:`agy: command not found`}),`가 떠도 당황하지 마세요. 방금 추가된 설치 경로를 지금 열려 있는 터미널이 아직 못 읽었을 가능성이 높습니다. 터미널을 새로 연 뒤 아래 세 줄로 설치 확인을 해 보세요. Windows PowerShell에서는 첫 줄 대신 `,(0,t.jsx)(n.code,{children:`Get-Command agy -CommandType Application`}),`을 사용합니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`command -v agy
agy --version
agy --help
`})}),`
`,(0,t.jsxs)(n.p,{children:[`실행 경로와 버전이 잘 나오면 설치가 깔끔하게 끝난 것입니다. 나중에 버전을 올릴 때는 `,(0,t.jsx)(n.code,{children:`agy update`}),` 한 줄이면 됩니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`3단계-첫-실행과-인증`,"data-toc-id":`3단계-첫-실행과-인증`,"data-toc-slug":`3단계-첫-실행과-인증`,"data-toc-depth":`0`,children:`3단계: 첫 실행과 인증`}),`
`,(0,t.jsxs)(n.p,{children:[`프로젝트 루트에서 `,(0,t.jsx)(n.code,{children:`agy`}),`를 처음 실행하면 계정 로그인 안내와 작업 폴더 신뢰 확인이 순서대로 뜹니다.`]}),`
`,(0,t.jsxs)(n.p,{children:[`먼저 브라우저 로그인이나 화면에 안내되는 인증 코드로 계정을 연결합니다. 그다음 나오는 작업 폴더 신뢰 질문에서는 지금 `,(0,t.jsx)(n.code,{children:`pwd`}),`가 정말 내가 신뢰하는 프로젝트 폴더인지 꼭 한 번 더 눈으로 확인한 뒤 승인해 주세요. 출처가 불분명한 외부 폴더에서는 그대로 중단하는 편이 안전합니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`4단계-부담-없는-첫-요청과-1회성-실행`,"data-toc-id":`4단계-부담-없는-첫-요청과-1회성-실행`,"data-toc-slug":`4단계-부담-없는-첫-요청과-1회성-실행`,"data-toc-depth":`0`,children:`4단계: 부담 없는 첫 요청과 1회성 실행`}),`
`,(0,t.jsxs)(n.p,{children:[`여러 번 대화를 주고받으며 코드를 고칠 때는 `,(0,t.jsx)(n.code,{children:`agy`}),`를, 지금처럼 짧게 구조만 요약해 보거나 스크립트에서 한 번만 결과를 받을 때는 `,(0,t.jsx)(n.code,{children:`agy --print`}),`(짧게 `,(0,t.jsx)(n.code,{children:`-p`}),`, `,(0,t.jsx)(n.code,{children:`--prompt`}),`)를 사용합니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`cd path/to/your-project
git status --short
agy --print "이 프로젝트의 주요 폴더와 실행 명령을 요약해줘. 파일은 수정하지 마."
`})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`설치 확인을 마친 뒤, 파일을 건드리지 않는 1회성 요약 요청을 직접 돌려 보세요.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`command -v agy
agy --version
agy --print "이 프로젝트의 주요 폴더와 테스트 명령을 3줄로 요약해줘"
`})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`~/.local/bin/agy`}),` 같은 설치 경로와 버전 문자열이 나오고, 이어서 프로젝트 요약 3줄이 출력된 뒤 프롬프트로 돌아오면 첫 실행이 성공한 것입니다. 혹시 로그인 화면이 반복해서 뜬다면 원격 SSH 환경인지, 안내된 인증 URL이 브라우저에서 완료됐는지부터 살펴보세요.`]}),`
`,(0,t.jsx)(a,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`공식 스크립트로 `,(0,t.jsx)(n.code,{children:`agy`}),`를 설치한 뒤 새 터미널에서 `,(0,t.jsx)(n.code,{children:`command -v agy`}),`와 `,(0,t.jsx)(n.code,{children:`agy --version`}),`으로 설치 확인을 마칩니다`]}),`
`,(0,t.jsx)(n.li,{children:`계정 로그인과 로컬 폴더 신뢰 판단은 별개의 확인 단계이므로 신뢰할 수 있는 폴더에서만 승인합니다`}),`
`,(0,t.jsxs)(n.li,{children:[`여러 턴 작업은 `,(0,t.jsx)(n.code,{children:`agy`}),`, 짧은 1회 확인은 `,(0,t.jsx)(n.code,{children:`agy --print`}),`로 가볍게 나눠 사용합니다`]}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};