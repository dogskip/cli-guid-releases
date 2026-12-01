import{n as e}from"./vendor-react-DsnQMmpI.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`효율적인 AI CLI 작업 루틴`}),`
`,(0,t.jsx)(n.p,{children:`AI CLI는 목표가 작고 맥락이 분명할수록 결과가 좋아집니다. 효율적인 사용의 핵심은 작은 작업 단위, 명확한 출력 기준, 반복 개선입니다.`}),`
`,(0,t.jsx)(a,{items:[`같은 상태 표시 뒤의 내용 변경을 발견한다.`]}),`
`,(0,t.jsx)(n.h2,{id:`기본-루프`,"data-toc-id":`기본-루프`,"data-toc-slug":`기본-루프`,"data-toc-depth":`0`,children:`기본 루프`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-mermaid`,children:`flowchart TD
  accTitle: 작업을 확인하는 순서
  accDescr: 현재 상태와 작업 범위를 확인하고 관련 파일을 읽는다. 작은 변경 후 테스트와 차이를 확인하고 결과를 보고한다.
  A[현재 상태 확인] --> B[목표와 범위 지정]
  B --> C[관련 파일 읽기]
  C --> D[작은 변경]
  D --> E[테스트 또는 빌드]
  E --> F[diff 확인]
  F --> G[결과 보고]
  G --> H{다음 작업?}
  H -->|예| B
  H -->|아니오| I[종료]
`})}),`
`,(0,t.jsx)(n.h2,{id:`1-현재-상태-확인`,"data-toc-id":`1-현재-상태-확인`,"data-toc-slug":`1-현재-상태-확인`,"data-toc-depth":`0`,children:`1. 현재 상태 확인`}),`
`,(0,t.jsx)(n.p,{children:`작업 전에는 현재 프로젝트 상태를 확인합니다. AI가 같은 파일을 반복해서 다시 읽지 않아도 되도록 현재 위치와 변경사항을 먼저 정리합니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`git status --short
`})}),`
`,(0,t.jsx)(n.h2,{id:`2-목표와-범위-지정`,"data-toc-id":`2-목표와-범위-지정`,"data-toc-slug":`2-목표와-범위-지정`,"data-toc-depth":`0`,children:`2. 목표와 범위 지정`}),`
`,(0,t.jsx)(n.p,{children:`AI에게는 넓은 목표보다 작은 작업 계약이 좋습니다. 목표, 범위, 출력 형식, 확인 방법을 함께 주면 결과가 빨리 안정됩니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`목표: 검색 결과 클릭 시 해당 섹션으로 이동하게 해줘.
범위: 검색 관련 컴포넌트와 테스트만 수정해줘.
검증: 관련 테스트를 실행하고 결과를 알려줘.
출력: 변경 파일, 핵심 변경, 확인 결과 순서로 정리해줘.
`})}),`
`,(0,t.jsx)(n.h2,{id:`3-관련-파일-읽기`,"data-toc-id":`3-관련-파일-읽기`,"data-toc-slug":`3-관련-파일-읽기`,"data-toc-depth":`0`,children:`3. 관련 파일 읽기`}),`
`,(0,t.jsx)(n.p,{children:`AI가 바로 수정하기 전에 관련 파일을 읽게 하는 것이 좋습니다. 어떤 파일을 읽었고 왜 관련이 있는지 먼저 설명하게 하면 잘못된 추측을 줄일 수 있습니다.`}),`
`,(0,t.jsx)(n.h2,{id:`4-작은-변경`,"data-toc-id":`4-작은-변경`,"data-toc-slug":`4-작은-변경`,"data-toc-depth":`0`,children:`4. 작은 변경`}),`
`,(0,t.jsx)(n.p,{children:`한 번에 큰 기능 전체를 맡기지 말고, 검증 가능한 작은 단위로 나눕니다.`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`나쁜 단위`}),(0,t.jsx)(n.th,{children:`좋은 단위`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`로그인 시스템 전체 고쳐줘`}),(0,t.jsx)(n.td,{children:`로그인 버튼 로딩 상태만 추가해줘`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`성능 개선해줘`}),(0,t.jsx)(n.td,{children:`검색 결과 렌더링이 느린 원인만 찾아줘`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`UI 예쁘게 바꿔줘`}),(0,t.jsx)(n.td,{children:`헤더의 브랜드 아이콘 크기만 정리해줘`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`5-테스트-또는-빌드`,"data-toc-id":`5-테스트-또는-빌드`,"data-toc-slug":`5-테스트-또는-빌드`,"data-toc-depth":`0`,children:`5. 테스트 또는 빌드`}),`
`,(0,t.jsx)(n.p,{children:`변경 후에는 성공 기준을 명령으로 확인합니다. 테스트가 없으면 빌드, 타입 체크, 수동 확인 기준이라도 필요합니다.`}),`
`,(0,t.jsx)(n.h2,{id:`6-diff-확인`,"data-toc-id":`6-diff-확인`,"data-toc-slug":`6-diff-확인`,"data-toc-depth":`0`,children:`6. diff 확인`}),`
`,(0,t.jsx)(n.p,{children:`AI가 바꾼 내용을 사람이 확인합니다. diff를 보면 요청과 무관한 변경이 섞였는지, 설명과 실제 변경이 일치하는지 알 수 있습니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`git diff --stat
git diff
`})}),`
`,(0,t.jsx)(n.h2,{id:`7-결과-보고`,"data-toc-id":`7-결과-보고`,"data-toc-slug":`7-결과-보고`,"data-toc-depth":`0`,children:`7. 결과 보고`}),`
`,(0,t.jsx)(n.p,{children:`완료 보고에는 최소 네 가지가 있어야 합니다.`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`항목`}),(0,t.jsx)(n.th,{children:`이유`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`변경 파일`}),(0,t.jsx)(n.td,{children:`영향 범위를 확인`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`실행한 검증`}),(0,t.jsx)(n.td,{children:`성공 기준 확인`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`생략한 검증`}),(0,t.jsx)(n.td,{children:`추가 확인 필요 여부 판단`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`다음 개선점`}),(0,t.jsx)(n.td,{children:`이어서 할 작업 판단`})]})]})]}),`
`,(0,t.jsx)(r,{variant:`success`,title:`가장 중요한 습관`,children:(0,t.jsx)(n.p,{children:`AI CLI는 "한 번에 끝내는 도구"가 아니라 "작게 맡기고 결과를 비교하며 개선하는 도구"로 써야 합니다.`})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`읽기만 하기로 한 실습이 통과했나요?`}),`
`,(0,t.jsx)(n.p,{children:`예시 기록`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`작업 전: ?? README.md / 파일 식별값 A
작업 후: ?? README.md / 파일 식별값 B
`})}),`
`,(0,t.jsxs)(`details`,{children:[(0,t.jsx)(`summary`,{children:`판정과 근거 보기`}),(0,t.jsx)(n.p,{children:`실패입니다. 파일 목록은 같아도 README 내용의 식별값이 다릅니다. 답변과 파일의 최종 상태를 별도로 확인합니다.`})]}),`
`,(0,t.jsx)(n.h2,{id:`완료-기준`,"data-toc-id":`완료-기준`,"data-toc-slug":`완료-기준`,"data-toc-depth":`0`,children:`완료 기준`}),`
`,(0,t.jsx)(n.p,{children:`상태 표시가 같을 때에도 실패 판정을 내릴 근거를 찾는다.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsx)(n.p,{children:`같은 상태 표시 뒤의 내용 변경을 발견한다.`})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};