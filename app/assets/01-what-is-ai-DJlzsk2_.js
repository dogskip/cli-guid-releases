import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`AI는 무엇인가`}),`
`,(0,t.jsx)(n.p,{children:`AI를 개발에 처음 써 보면 깜짝 놀랄 만큼 정확하게 코드를 고쳐 주다가도, 어느 날은 프로젝트에 있지도 않은 파일 이름을 천연덕스럽게 지어내서 당황스러울 때가 있습니다. 이 차이를 미리 이해해 두면 AI가 실수해도 당황하지 않고 어디를 확인해야 할지 금방 감이 옵니다.`}),`
`,(0,t.jsx)(n.p,{children:`요즘 만나는 생성형 AI는 정답을 보관해 둔 사전과 다릅니다. 지금까지 읽은 문맥 뒤에 이어질 가장 그럴듯한 글자나 코드를 계산해 한 조각씩 이어 붙이는 소프트웨어입니다. 그래서 문맥이 충분하면 무척 영리하게 답하지만, 빈틈이 있으면 자연스러운 말투로 그럴듯한 오답을 채워 넣기도 합니다.`}),`
`,(0,t.jsx)(a,{items:[`AI가 문맥에서 다음 내용을 예측해 생성하는 원리와 검증이 필요한 까닭을 이해한다`,`LLM, 웹 챗봇, 에이전트(AI CLI)가 실제로 할 수 있는 일의 차이를 구분한다`]}),`
`,(0,t.jsx)(n.h2,{id:`llm-챗봇-에이전트는-어떻게-다른가요`,"data-toc-id":`llm-챗봇-에이전트는-어떻게-다른가요`,"data-toc-slug":`llm-챗봇-에이전트는-어떻게-다른가요`,"data-toc-depth":`0`,children:`LLM, 챗봇, 에이전트는 어떻게 다른가요`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`구분`}),(0,t.jsx)(n.th,{children:`맡은 역할`}),(0,t.jsx)(n.th,{children:`실제로 할 수 있는 일`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`LLM (대규모 언어 모델)`}),(0,t.jsx)(n.td,{children:`입력을 읽고 다음 문장이나 코드를 생성하는 핵심 엔진`}),(0,t.jsx)(n.td,{children:`혼자서는 내 컴퓨터의 파일을 열거나 명령을 실행하지 못함`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`웹 챗봇`}),(0,t.jsx)(n.td,{children:`LLM을 대화 화면으로 감싼 웹·앱 서비스`}),(0,t.jsx)(n.td,{children:`질문을 주고받는 데 편하지만 프로젝트 폴더 전체를 직접 보지는 못함`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`에이전트 (AI CLI)`}),(0,t.jsx)(n.td,{children:`LLM에 파일 읽기·수정·터미널 실행 도구를 붙인 환경`}),(0,t.jsx)(n.td,{children:`내 저장소 파일을 직접 열어 확인하고 수정과 테스트까지 이어서 처리함`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`ai-cli에서의-의미`,"data-toc-id":`ai-cli에서의-의미`,"data-toc-slug":`ai-cli에서의-의미`,"data-toc-depth":`0`,children:`AI CLI에서의 의미`}),`
`,(0,t.jsx)(n.p,{children:`웹 챗봇에 에러 메시지 한 줄만 복사해 넣으면, AI가 내 폴더 구조와 버전 정보를 몰라 엉뚱한 해결책을 권할 때가 많습니다. 반대로 AI CLI는 터미널에서 프로젝트 폴더를 직접 들여다보고 실제 테스트 결과를 확인하면서 답을 고칩니다. 덕분에 복사해 옮기는 수고가 줄고, 우리 프로젝트에 맞는 답이 나올 확률이 크게 높아집니다.`}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`AI의 답은 든든한 초안으로 받아 두세요`,children:(0,t.jsxs)(n.p,{children:[`AI가 자신 있게 대답했다고 해서 코드가 저절로 맞아떨어지지는 않습니다. 중요한 수정일수록 마지막에는 꼭 테스트를 돌려 보고 `,(0,t.jsx)(n.code,{children:`git diff`}),`로 바뀐 줄을 직접 훑어보는 습관이 가장 안전합니다.`]})}),`
`,(0,t.jsx)(n.h2,{id:`어떤-작업에-잘-맞는가`,"data-toc-id":`어떤-작업에-잘-맞는가`,"data-toc-slug":`어떤-작업에-잘-맞는가`,"data-toc-depth":`0`,children:`어떤 작업에 잘 맞는가`}),`
`,(0,t.jsx)(n.p,{children:`AI CLI는 코드 구조를 훑어 요약하거나, 반복되는 틀을 잡거나, 긴 에러 원인을 짚어 내고 테스트 초안을 만드는 일에서 시간을 크게 아껴 줍니다. 작은 범위의 코드 정리도 무척 잘 돕습니다.`}),`
`,(0,t.jsx)(n.p,{children:`반면 파일을 지우거나 서버에 배포하는 결정, 보안 권한을 여는 일, 서비스 정책을 최종 확정하는 판단은 반드시 사람이 직접 확인해야 합니다. AI에게 초안을 맡기고 최종 결정권은 내가 쥔다고 생각하시면 부담이 훨씬 줄어듭니다.`}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`잠시 눈으로만 비교해 보세요. 아래 두 질문 가운데 웹 대화창보다 AI CLI에게 부탁할 때 훨씬 유리한 쪽은 어느 쪽일까요?`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`A. "HTTP 401과 403 상태 코드의 차이를 쉽게 설명해줘"
B. "지금 이 저장소에서 로그인 테스트가 왜 깨지는지 원인 파일과 줄 번호를 찾아줘"
`})}),`
`,(0,t.jsx)(n.p,{children:`B를 고르셨다면 감을 정확히 잡으신 것입니다. A처럼 일반 지식은 웹 대화창에 물어봐도 충분하지만, B처럼 내 컴퓨터의 실제 파일과 테스트 결과를 직접 열어 봐야 풀리는 일에서 AI CLI가 진가를 발휘합니다. 여기까지 고개가 끄덕여지셨다면 다음 장으로 넘어가셔도 좋습니다.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsx)(n.li,{children:`AI는 정답 사전이 아니라 문맥에 이어질 가장 그럴듯한 답을 생성하는 도구입니다`}),`
`,(0,t.jsx)(n.li,{children:`AI CLI는 모델에 파일 읽기와 터미널 실행 도구를 붙여 내 프로젝트를 직접 살필 수 있게 만든 에이전트입니다`}),`
`,(0,t.jsxs)(n.li,{children:[`결과는 언제나 초안으로 보고, 테스트 실행과 `,(0,t.jsx)(n.code,{children:`git diff`}),`로 내 눈으로 한 번 더 확인합니다`]}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};