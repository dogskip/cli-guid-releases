import{t as e}from"./vendor-react-DZhFMPlP.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`CLAUDE.md와 메모리`}),`
`,(0,t.jsxs)(n.p,{children:[`Claude Code는 새 세션을 열면 어제 나눈 대화 전체를 그대로 들고 오지는 않습니다. 대신 `,(0,t.jsxs)(n.strong,{children:[`사람이 정리해 둔 `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`와 `,(0,t.jsx)(n.code,{children:`.claude/rules/`})]}),`, 그리고 `,(0,t.jsx)(n.strong,{children:`Claude가 작업 중 기록해 두는 auto memory`}),`로 꼭 필요한 맥락만 가볍게 이어 갑니다.`]}),`
`,(0,t.jsx)(a,{items:["`CLAUDE.md`, `CLAUDE.local.md`, `.claude/rules/`, auto memory에 각각 무엇을 두면 좋은지 구분한다","`/init`과 `@path` import로 `AGENTS.md`와 중복 없이 규칙을 관리한다",`지침(메모리)과 실제 실행을 막는 권한·hooks·CI 통제의 차이를 이해한다`]}),`
`,(0,t.jsx)(n.h2,{id:`네-곳의-지침과-메모리-자리`,"data-toc-id":`네-곳의-지침과-메모리-자리`,"data-toc-slug":`네-곳의-지침과-메모리-자리`,"data-toc-depth":`0`,children:`네 곳의 지침과 메모리 자리`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`파일 또는 기능`}),(0,t.jsx)(n.th,{children:`누가 적나요`}),(0,t.jsx)(n.th,{children:`담아 두면 좋은 내용`}),(0,t.jsx)(n.th,{children:`커밋 여부`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`, `,(0,t.jsx)(n.code,{children:`.claude/CLAUDE.md`})]}),(0,t.jsx)(n.td,{children:`사람`}),(0,t.jsx)(n.td,{children:`팀 공통 규칙, 기술 구성, 빌드·테스트 명령`}),(0,t.jsx)(n.td,{children:`커밋`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`CLAUDE.local.md`})}),(0,t.jsx)(n.td,{children:`사람`}),(0,t.jsx)(n.td,{children:`개인 로컬 환경, 임시 테스트 주소 등 나만의 메모`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`.gitignore`}),` 권장`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`.claude/rules/*.md`})}),(0,t.jsx)(n.td,{children:`사람`}),(0,t.jsxs)(n.td,{children:[`주제별·경로별 세부 규칙 (`,(0,t.jsx)(n.code,{children:`paths`}),` 조건 지원)`]}),(0,t.jsx)(n.td,{children:`커밋`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`auto memory`}),(0,t.jsx)(n.td,{children:`Claude`}),(0,t.jsx)(n.td,{children:`대화 중 파악한 사용자 선호와 프로젝트 참고 위치`}),(0,t.jsx)(n.td,{children:`로컬 저장`})]})]})]}),`
`,(0,t.jsxs)(n.p,{children:[`처음부터 빈 `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`를 채우기 막막하다면 세션 안에서 `,(0,t.jsx)(n.code,{children:`/init`}),`을 쳐 보세요. 저장소를 훑어 초안을 만들어 줍니다. 규칙이 점점 길어지면 `,(0,t.jsx)(n.code,{children:`.claude/rules/`}),` 아래에 파일별로 나누고, `,(0,t.jsx)(n.code,{children:`paths`}),` frontmatter를 붙여 두면 해당 폴더를 건드릴 때만 규칙이 불려 와 토큰을 아낄 수 있습니다.`]}),`
`,(0,t.jsxs)(n.h2,{id:`path로-불러오기와-agents-md-함께-쓰기`,"data-toc-id":`path로-불러오기와-agents-md-함께-쓰기`,"data-toc-slug":`path로-불러오기와-agents-md-함께-쓰기`,"data-toc-depth":`0`,children:[(0,t.jsx)(n.code,{children:`@path`}),`로 불러오기와 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` 함께 쓰기`]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`CLAUDE.md`}),` 안에 `,(0,t.jsx)(n.code,{children:`@상대경로`}),`를 적으면 다른 파일 내용을 그대로 불러올 수 있습니다(불러오지 않고 경로 이름만 적고 싶을 때는 백틱으로 `,(0,t.jsx)(n.code,{children:"`@README`"}),`처럼 감싸 주세요). 팀에서 Codex와 Claude를 함께 사용하고 있다면, 같은 규칙을 두 파일에 복사해 두면 어느새 내용이 어긋나기 쉽습니다. 공통 원칙은 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),` 한 곳에 두고 `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`에서 아래처럼 불러오는 편이 관리하기 훨씬 편합니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-markdown`,children:`# Claude Project Guide
- @AGENTS.md

## Claude 전용 규칙
- 검증 명령: \`pnpm test:run\`
- 수정 후 \`git diff --stat\`를 함께 보고한다
`})}),`
`,(0,t.jsx)(n.h2,{id:`auto-memory-확인하고-끄기`,"data-toc-id":`auto-memory-확인하고-끄기`,"data-toc-slug":`auto-memory-확인하고-끄기`,"data-toc-depth":`0`,children:`Auto memory 확인하고 끄기`}),`
`,(0,t.jsxs)(n.p,{children:[`auto memory는 로컬 세션에서 기본으로 켜져 있습니다. 세션 안에서 `,(0,t.jsx)(n.code,{children:`/memory`}),`를 열면 지금 어떤 파일과 메모리가 읽히고 있는지 한눈에 보고 수정할 수 있습니다. 자동 메모리를 원하지 않는다면 `,(0,t.jsx)(n.code,{children:`settings.json`}),`에 아래 한 줄을 넣어 끌 수 있습니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-json`,children:`{
  "autoMemoryEnabled": false
}
`})}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`메모리에 적은 금지 문구만으로 실행이 차단되지는 않습니다`,children:(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`나 auto memory에 "배포하지 마"라고 적어 두는 것은 어디까지나 안내입니다. 정말로 실수가 나면 안 되는 삭제·배포 같은 작업은 반드시 권한 규칙(`,(0,t.jsx)(n.code,{children:`permissions`}),`), hooks, CI 게이트처럼 실행 자체를 막는 장치와 함께 두세요.`]})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsxs)(n.p,{children:[`연습 저장소 루트에 응답 언어와 테스트 명령, 주의할 작업 세 줄만 담은 `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`를 만든 뒤 새 세션에서 `,(0,t.jsx)(n.code,{children:`/memory`}),`로 확인해 보세요.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-bash`,children:`claude --permission-mode plan
`})}),`
`,(0,t.jsxs)(n.p,{children:[`세션이 열리면 `,(0,t.jsx)(n.code,{children:`/memory`}),`를 입력합니다. 화면에 방금 만든 `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),` 경로와 auto memory 상태가 나란히 보이면 잘 연결된 것입니다. 혹시 목록에 안 보인다면 파일 이름이 대문자 `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`로 맞는지, 현재 터미널 위치가 프로젝트 루트인지 확인해 보세요.`]}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`팀 규칙은 `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`와 `,(0,t.jsx)(n.code,{children:`.claude/rules/`}),`, 개인 로컬 메모는 `,(0,t.jsx)(n.code,{children:`CLAUDE.local.md`}),`, Claude의 자동 기록은 auto memory로 나눕니다`]}),`
`,(0,t.jsxs)(n.li,{children:[`여러 AI 도구를 함께 사용하는 저장소에서는 공통 규칙을 `,(0,t.jsx)(n.code,{children:`AGENTS.md`}),`에 두고 `,(0,t.jsx)(n.code,{children:`CLAUDE.md`}),`에서 `,(0,t.jsx)(n.code,{children:`@AGENTS.md`}),`로 불러옵니다`]}),`
`,(0,t.jsx)(n.li,{children:`메모리는 약속이고 강제 차단이 아니므로, 위험한 명령은 권한 규칙과 hooks, CI로 함께 막아 둡니다`}),`
`]})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};