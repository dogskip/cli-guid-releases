import{n as e}from"./vendor-react-DsnQMmpI.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`파일, 폴더, 프로젝트 루트`}),`
`,(0,t.jsx)(n.p,{children:`AI CLI를 제대로 쓰려면 프로젝트가 파일과 폴더로 구성되어 있고, 그 시작점이 프로젝트 루트라는 사실을 이해해야 합니다.`}),`
`,(0,t.jsx)(a,{items:[`현재 폴더와 Git 저장소의 최상위를 구분한다.`]}),`
`,(0,t.jsx)(n.h2,{id:`프로젝트는-폴더-구조입니다`,"data-toc-id":`프로젝트는-폴더-구조입니다`,"data-toc-slug":`프로젝트는-폴더-구조입니다`,"data-toc-depth":`0`,children:`프로젝트는 폴더 구조입니다`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-mermaid`,children:`flowchart TD
  accTitle: 프로젝트 폴더의 예
  accDescr: 루트에는 README와 설정이 있고 src와 tests 같은 하위 폴더에 코드와 테스트가 있다.
  Root[프로젝트 루트]
  Root --> Readme[README.md]
  Root --> Package[package.json]
  Root --> Src[src/]
  Root --> Tests[테스트 파일]
  Root --> Docs[docs/]
  Src --> App[앱 코드]
  Tests --> Spec[검증 코드]
`})}),`
`,(0,t.jsx)(n.h2,{id:`파일`,"data-toc-id":`파일`,"data-toc-slug":`파일`,"data-toc-depth":`0`,children:`파일`}),`
`,(0,t.jsx)(n.p,{children:`파일은 실제 내용이 들어 있는 단위입니다. 코드 파일, 문서 파일, 설정 파일, 테스트 파일이 모두 파일입니다.`}),`
`,(0,t.jsxs)(n.p,{children:[`예를 들어 `,(0,t.jsx)(n.code,{children:`README.md`}),`는 프로젝트를 설명하는 문서 파일이고, `,(0,t.jsx)(n.code,{children:`package.json`}),`은 JavaScript 프로젝트의 의존성과 실행 명령을 담는 설정 파일입니다.`]}),`
`,(0,t.jsx)(n.h2,{id:`폴더`,"data-toc-id":`폴더`,"data-toc-slug":`폴더`,"data-toc-depth":`0`,children:`폴더`}),`
`,(0,t.jsx)(n.p,{children:`폴더는 파일을 묶는 공간입니다. 프로젝트는 보통 역할에 따라 폴더를 나눕니다.`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`폴더`}),(0,t.jsx)(n.th,{children:`흔한 역할`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`src/`})}),(0,t.jsx)(n.td,{children:`실제 앱 코드`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`docs/`})}),(0,t.jsx)(n.td,{children:`문서`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`test/`}),`, `,(0,t.jsx)(n.code,{children:`tests/`}),`, `,(0,t.jsx)(n.code,{children:`e2e/`})]}),(0,t.jsx)(n.td,{children:`테스트`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`scripts/`})}),(0,t.jsx)(n.td,{children:`자동화 스크립트`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`public/`})}),(0,t.jsx)(n.td,{children:`정적 자산`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`경로`,"data-toc-id":`경로`,"data-toc-slug":`경로`,"data-toc-depth":`0`,children:`경로`}),`
`,(0,t.jsx)(n.p,{children:`경로는 파일이나 폴더의 위치입니다. AI CLI에게 작업을 맡길 때 경로를 정확히 말하면 불필요한 탐색과 실수를 줄일 수 있습니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`src/components/Header.tsx
docs/getting-started.md
package.json
`})}),`
`,(0,t.jsx)(n.h2,{id:`프로젝트-루트`,"data-toc-id":`프로젝트-루트`,"data-toc-slug":`프로젝트-루트`,"data-toc-depth":`0`,children:`프로젝트 루트`}),`
`,(0,t.jsxs)(n.p,{children:[`프로젝트 루트는 프로젝트의 가장 바깥 폴더입니다. `,(0,t.jsx)(n.code,{children:`README.md`}),`, `,(0,t.jsx)(n.code,{children:`package.json`}),` 같은 파일은 단서일 뿐입니다. Git 저장소에서는 `,(0,t.jsx)(n.code,{children:`git rev-parse --show-toplevel`}),`로 최상위 경로를 확인합니다.`]}),`
`,(0,t.jsx)(n.p,{children:`프로젝트 루트에서 시작하면 설정·문서·코드의 상대 경로를 같은 기준으로 해석할 수 있습니다. 실제로 읽을 수 있는 파일은 도구와 권한 설정에 따릅니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-mermaid`,children:`flowchart LR
  accTitle: 루트와 하위 폴더에서 시작하는 차이
  accDescr: 루트에서 시작하면 저장소 전체 구조를 파악하기 쉽다. 작업 범위는 실제 도구 설정에 따라 달라진다.
  Sub[하위 폴더에서 실행] --> Local[그 폴더를 기준으로 상대 경로 해석]
  Right[프로젝트 루트에서 실행] --> Full[문서, 설정, 코드, 테스트를 함께 파악]
`})}),`
`,(0,t.jsx)(r,{variant:`tip`,title:`좋은 첫 요청`,children:(0,t.jsx)(n.p,{children:`프로젝트 루트에서 AI CLI를 연 뒤 "먼저 README, package.json, 테스트 설정을 읽고 실행 명령을 요약해줘"라고 요청하면 출발점이 안정됩니다.`})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`최상위 폴더를 알려주는 줄은 무엇인가요?`}),`
`,(0,t.jsx)(n.p,{children:`예시 기록`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`현재 폴더: /work/maple/src
git rev-parse --show-toplevel: /work/maple
git status --short: 출력 없음
`})}),`
`,(0,t.jsxs)(`details`,{children:[(0,t.jsx)(`summary`,{children:`판정과 근거 보기`}),(0,t.jsx)(n.p,{children:`두 번째 줄입니다. /work/maple/src는 하위 폴더입니다. git status의 빈 출력은 이 경우 표시할 변경이 없다는 뜻이며 위치를 증명하지 않습니다.`})]}),`
`,(0,t.jsx)(n.h2,{id:`완료-기준`,"data-toc-id":`완료-기준`,"data-toc-slug":`완료-기준`,"data-toc-depth":`0`,children:`완료 기준`}),`
`,(0,t.jsx)(n.p,{children:`루트 경로와 하위 경로를 정확히 짚는다.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsx)(n.p,{children:`현재 폴더와 Git 저장소의 최상위를 구분한다.`})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};