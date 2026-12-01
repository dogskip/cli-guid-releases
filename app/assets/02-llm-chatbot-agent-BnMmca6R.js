import{n as e}from"./vendor-react-DsnQMmpI.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`LLM, 챗봇, 에이전트`}),`
`,(0,t.jsx)(n.p,{children:`LLM은 문장을 이해하고 생성하는 AI 모델입니다. 챗봇은 LLM을 대화 형태로 사용하는 방식이고, 에이전트는 LLM이 도구를 사용해 실제 작업을 진행하는 방식입니다.`}),`
`,(0,t.jsx)(a,{items:[`요청과 도구의 실제 사용 기록을 구분한다.`]}),`
`,(0,t.jsx)(n.h2,{id:`관계-한눈에-보기`,"data-toc-id":`관계-한눈에-보기`,"data-toc-slug":`관계-한눈에-보기`,"data-toc-depth":`0`,children:`관계 한눈에 보기`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-mermaid`,children:`flowchart TD
  accTitle: 모델과 도구 사용의 관계
  accDescr: 챗봇은 대화로 답한다. 에이전트는 연결된 도구로 파일 읽기, 수정, 실행을 수행하고 결과를 보고할 수 있다.
  AI[AI] --> LLM[LLM]
  LLM --> Chatbot[챗봇]
  LLM --> Agent[에이전트]
  Chatbot --> Answer[질문에 답함]
  Agent --> Plan[작업 계획]
  Agent --> Read[파일 읽기]
  Agent --> Edit[파일 수정]
  Agent --> Run[명령 실행]
  Agent --> Report[결과 보고]
`})}),`
`,(0,t.jsx)(n.h2,{id:`llm`,"data-toc-id":`llm`,"data-toc-slug":`llm`,"data-toc-depth":`0`,children:`LLM`}),`
`,(0,t.jsx)(n.p,{children:`LLM은 Large Language Model의 줄임말입니다. 아주 많은 텍스트 패턴을 학습한 뒤, 사용자가 입력한 문장과 현재 맥락을 바탕으로 다음에 올 내용을 생성합니다.`}),`
`,(0,t.jsx)(n.p,{children:`LLM은 "정답 데이터베이스"가 아닙니다. 질문에 대해 가장 그럴듯한 설명이나 코드를 만들 수 있지만, 실제 프로젝트 파일이나 최신 상황을 확인하지 않으면 틀릴 수 있습니다.`}),`
`,(0,t.jsx)(n.h2,{id:`챗봇`,"data-toc-id":`챗봇`,"data-toc-slug":`챗봇`,"data-toc-depth":`0`,children:`챗봇`}),`
`,(0,t.jsx)(n.p,{children:`챗봇은 LLM을 대화 화면에서 사용하는 형태입니다. 사용자가 질문하면 답하고, 다시 질문하면 이어서 답합니다. 보통 설명, 비교, 요약, 아이디어 정리에 적합합니다.`}),`
`,(0,t.jsx)(n.p,{children:`대화 화면에서도 연결된 도구와 권한에 따라 실제 파일이나 명령을 다룰 수 있습니다. 화면 형태만으로 작업 가능 범위를 판단하지 말고 연결 기능과 권한을 확인합니다.`}),`
`,(0,t.jsx)(n.h2,{id:`에이전트`,"data-toc-id":`에이전트`,"data-toc-slug":`에이전트`,"data-toc-depth":`0`,children:`에이전트`}),`
`,(0,t.jsx)(n.p,{children:`에이전트는 목표를 받고 여러 단계를 진행하는 AI 사용 방식입니다. 에이전트는 필요한 정보를 찾고, 파일을 읽고, 수정하고, 명령을 실행하고, 결과를 보고할 수 있습니다.`}),`
`,(0,t.jsx)(n.p,{children:`AI CLI의 핵심은 에이전트 방식입니다. 터미널 안에서 프로젝트를 대상으로 일하기 때문에, "질문에 답하기"보다 "작업을 단계적으로 진행하기"가 중요합니다.`}),`
`,(0,t.jsx)(n.h2,{id:`비교`,"data-toc-id":`비교`,"data-toc-slug":`비교`,"data-toc-depth":`0`,children:`비교`}),`
`,(0,t.jsx)(n.p,{children:`다음 표는 전형적인 사용 방식의 예시이며 제품별 기능을 절대적으로 구분하지 않습니다.`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`구분`}),(0,t.jsx)(n.th,{children:`챗봇`}),(0,t.jsx)(n.th,{children:`에이전트`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`중심`}),(0,t.jsx)(n.td,{children:`대화와 답변`}),(0,t.jsx)(n.td,{children:`목표 달성과 작업`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`입력`}),(0,t.jsx)(n.td,{children:`질문, 설명 요청`}),(0,t.jsx)(n.td,{children:`목표, 범위, 검증 기준`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`출력`}),(0,t.jsx)(n.td,{children:`답변, 예시, 코드 조각`}),(0,t.jsx)(n.td,{children:`변경 파일, 실행 결과, 보고`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`주의점`}),(0,t.jsx)(n.td,{children:`틀린 설명`}),(0,t.jsx)(n.td,{children:`실제 파일 변경과 명령 실행`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`좋은 사용법`}),(0,t.jsx)(n.td,{children:`물어보고 이해하기`}),(0,t.jsx)(n.td,{children:`작게 맡기고 검증하기`})]})]})]}),`
`,(0,t.jsx)(r,{variant:`tip`,title:`실무 감각`,children:(0,t.jsx)(n.p,{children:`챗봇에게는 "이게 뭔지 설명해줘"가 잘 맞고, 에이전트에게는 "이 범위 안에서 수정하고 이 테스트로 검증해줘"가 잘 맞습니다.`})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`어느 기록이 파일을 직접 읽었다는 증거인가요?`}),`
`,(0,t.jsx)(n.p,{children:`예시 기록`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`기록 A: 메시지에 붙인 README를 요약함. 기록 B: Read(README.md) 성공 후 요약함.
`})}),`
`,(0,t.jsxs)(`details`,{children:[(0,t.jsx)(`summary`,{children:`판정과 근거 보기`}),(0,t.jsx)(n.p,{children:`B의 Read 성공 기록입니다. A에서도 요약은 가능하지만 파일 시스템을 읽었다는 증거는 없습니다.`})]}),`
`,(0,t.jsx)(n.h2,{id:`완료-기준`,"data-toc-id":`완료-기준`,"data-toc-slug":`완료-기준`,"data-toc-depth":`0`,children:`완료 기준`}),`
`,(0,t.jsx)(n.p,{children:`같은 답을 생성해도 어떤 입력을 사용했는지 기록에서 확인한다.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsx)(n.p,{children:`요청과 도구의 실제 사용 기록을 구분한다.`})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};