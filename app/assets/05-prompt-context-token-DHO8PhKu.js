import{n as e}from"./vendor-react-DsnQMmpI.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`프롬프트, 컨텍스트, 토큰`}),`
`,(0,t.jsx)(n.p,{children:`프롬프트는 AI에게 주는 요청입니다. 컨텍스트는 AI가 참고하는 배경 정보입니다. 토큰은 AI가 글을 처리하는 작은 조각 단위입니다.`}),`
`,(0,t.jsx)(a,{items:[`목표·자료·검증 조건이 있는 요청을 작성한다.`]}),`
`,(0,t.jsx)(n.h2,{id:`세-개념의-관계`,"data-toc-id":`세-개념의-관계`,"data-toc-slug":`세-개념의-관계`,"data-toc-depth":`0`,children:`세 개념의 관계`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-mermaid`,children:`flowchart LR
  accTitle: 모델이 받는 입력과 내는 출력
  accDescr: 프롬프트와 파일, 로그, 대화 기록이 입력 맥락이 된다. 입력과 생성한 응답이 모두 토큰 사용량에 영향을 준다.
  Prompt[프롬프트] --> Model[AI 모델]
  Context[컨텍스트] --> Model
  Files[파일 내용] --> Context
  Logs[명령 결과] --> Context
  History[이전 대화] --> Context
  Model --> Answer[응답 또는 작업]
  Context -.사용량.-> Token[토큰]
  Answer -.사용량.-> Token
`})}),`
`,(0,t.jsx)(n.h2,{id:`프롬프트`,"data-toc-id":`프롬프트`,"data-toc-slug":`프롬프트`,"data-toc-depth":`0`,children:`프롬프트`}),`
`,(0,t.jsx)(n.p,{children:`프롬프트는 AI에게 주는 질문이나 지시문입니다. AI CLI에서는 단순 질문보다 작업 계약에 가깝게 작성하는 것이 좋습니다.`}),`
`,(0,t.jsx)(n.p,{children:`나쁜 프롬프트는 모호합니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`이거 고쳐줘.
`})}),`
`,(0,t.jsx)(n.p,{children:`좋은 프롬프트는 목표, 범위, 검증 기준을 포함합니다.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`목표: 로그인 버튼에 로딩 상태를 추가
범위: LoginButton 컴포넌트만 수정
검증: 기존 테스트 통과 확인
`})}),`
`,(0,t.jsx)(n.h2,{id:`컨텍스트`,"data-toc-id":`컨텍스트`,"data-toc-slug":`컨텍스트`,"data-toc-depth":`0`,children:`컨텍스트`}),`
`,(0,t.jsx)(n.p,{children:`컨텍스트는 AI가 답변하거나 작업할 때 참고하는 정보입니다. 현재 대화, 사용자가 붙여준 설명, AI가 읽은 파일, 명령 실행 결과가 모두 컨텍스트가 됩니다.`}),`
`,(0,t.jsx)(n.p,{children:`AI가 프로젝트 전체를 자동으로 완벽히 아는 것은 아닙니다. 필요한 파일을 읽게 하고, 중요한 제약 조건을 명시해야 합니다.`}),`
`,(0,t.jsx)(n.h2,{id:`토큰`,"data-toc-id":`토큰`,"data-toc-slug":`토큰`,"data-toc-depth":`0`,children:`토큰`}),`
`,(0,t.jsx)(n.p,{children:`토큰은 AI가 텍스트를 처리하는 작은 단위입니다. 한국어 한 글자, 영어 단어 일부, 기호 등이 토큰으로 쪼개질 수 있습니다.`}),`
`,(0,t.jsx)(n.p,{children:`토큰이 중요한 이유는 세 가지입니다.`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`이유`}),(0,t.jsx)(n.th,{children:`영향`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`입력 한도`}),(0,t.jsx)(n.td,{children:`너무 긴 파일이나 대화는 한 번에 다 못 볼 수 있음`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`속도`}),(0,t.jsx)(n.td,{children:`토큰이 많을수록 느려질 수 있음`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`비용`}),(0,t.jsx)(n.td,{children:`사용 환경에 따라 비용과 연결될 수 있음`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`좋은-요청-구조`,"data-toc-id":`좋은-요청-구조`,"data-toc-slug":`좋은-요청-구조`,"data-toc-depth":`0`,children:`좋은 요청 구조`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`요소`}),(0,t.jsx)(n.th,{children:`질문`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`목표`}),(0,t.jsx)(n.td,{children:`무엇이 끝나야 하는가`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`맥락`}),(0,t.jsx)(n.td,{children:`왜 필요한가, 어떤 배경이 있는가`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`범위`}),(0,t.jsx)(n.td,{children:`어디까지 수정해도 되는가`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`검증`}),(0,t.jsx)(n.td,{children:`무엇으로 성공을 확인할 것인가`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`보고`}),(0,t.jsx)(n.td,{children:`완료 후 무엇을 알려줘야 하는가`})]})]})]}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`긴 로그를 줄이는 습관`,children:(0,t.jsx)(n.p,{children:`긴 로그 전체를 붙이기보다 실패한 명령, 핵심 에러 메시지, 재현 조건을 먼저 전달하세요. 필요하면 AI에게 추가 로그를 읽게 하면 됩니다.`})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`‘프로젝트 좀 봐줘’를 어떻게 고칠까요?`}),`
`,(0,t.jsx)(n.p,{children:`예시 기록`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`자료는 README 두 줄이다. 알고 싶은 것은 프로젝트 이름과 테스트 명령이다.
`})}),`
`,(0,t.jsxs)(`details`,{children:[(0,t.jsx)(`summary`,{children:`판정과 근거 보기`}),(0,t.jsx)(n.p,{children:`예시 요청은 ‘README의 두 줄에서 프로젝트 이름과 테스트 명령을 그대로 인용해 줘. 값이 없으면 없다고 써 줘’입니다. 입력 범위, 결과 항목, 누락 시 처리가 정해집니다.`})]}),`
`,(0,t.jsx)(n.h2,{id:`완료-기준`,"data-toc-id":`완료-기준`,"data-toc-slug":`완료-기준`,"data-toc-depth":`0`,children:`완료 기준`}),`
`,(0,t.jsx)(n.p,{children:`예시와 다른 표현으로도 세 조건을 모두 담을 수 있다.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsx)(n.p,{children:`목표·자료·검증 조건이 있는 요청을 작성한다.`})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};