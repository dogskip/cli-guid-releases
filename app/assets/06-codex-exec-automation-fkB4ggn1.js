import{n as e}from"./vendor-react-DsnQMmpI.js";var t=e();function n(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,...e.components},{Callout:r,LearningObjective:a,SummaryBox:o}=n;return r||i(`Callout`,!0),a||i(`LearningObjective`,!0),o||i(`SummaryBox`,!0),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)(n.h1,{children:`Codex 비대화형 실행과 자동화`}),`
`,(0,t.jsxs)(n.p,{children:[`대화형 `,(0,t.jsx)(n.code,{children:`codex`}),`는 사람이 화면을 보며 승인하는 방식입니다. `,(0,t.jsx)(n.code,{children:`codex exec`}),`는 그 반대로, `,(0,t.jsx)(n.strong,{children:`사람이 지켜보지 않는 자리에서 한 번 실행하고 결과만 남기는 방식`}),`입니다. 스크립트, 파이프, CI가 여기에 해당합니다.`]}),`
`,(0,t.jsx)(a,{items:[`새 실행과 이전 세션 재개의 권한을 구분한다.`]}),`
`,(0,t.jsx)(n.h2,{id:`두-실행-방식의-차이`,"data-toc-id":`두-실행-방식의-차이`,"data-toc-slug":`두-실행-방식의-차이`,"data-toc-depth":`0`,children:`두 실행 방식의 차이`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-mermaid`,children:`flowchart LR
  accTitle: 대화형 세션과 단발 실행
  accDescr: 대화형 세션은 여러 번 대화하고 exec는 한 번의 작업 결과를 출력해 후속 처리를 할 수 있다.
  Start[실행할 작업] --> Q{사람이 중간에<br/>승인할 수 있나?}
  Q -->|가능| TUI[codex<br/>대화형]
  Q -->|불가능| Exec[codex exec<br/>비대화형]
  TUI --> Review[화면에서 단계별 확인]
  Exec --> Out[stdout 최종 메시지]
  Exec --> Err[stderr 진행 상황]
`})}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`구분`}),(0,t.jsx)(n.th,{children:(0,t.jsx)(n.code,{children:`codex`})}),(0,t.jsx)(n.th,{children:(0,t.jsx)(n.code,{children:`codex exec`})})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`승인`}),(0,t.jsx)(n.td,{children:`화면에서 사람이 판단`}),(0,t.jsx)(n.td,{children:`미리 정한 정책으로 진행`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`대화`}),(0,t.jsx)(n.td,{children:`여러 번 주고받음`}),(0,t.jsx)(n.td,{children:`한 번 실행하고 종료`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`출력`}),(0,t.jsx)(n.td,{children:`터미널 화면`}),(0,t.jsx)(n.td,{children:`stdout으로 파이프 가능`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`적합한 자리`}),(0,t.jsx)(n.td,{children:`탐색, 설계, 수정 작업`}),(0,t.jsx)(n.td,{children:`요약, 검토, 리포트, CI 작업`})]})]})]}),`
`,(0,t.jsx)(n.h2,{id:`기본-실행`,"data-toc-id":`기본-실행`,"data-toc-slug":`기본-실행`,"data-toc-depth":`0`,children:`기본 실행`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`codex exec "이 저장소 구조를 요약하고 위험해 보이는 곳 3군데를 알려줘"
`})}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`codex exec`}),`는 실행 중 진행 상황을 `,(0,t.jsx)(n.strong,{children:`stderr`}),`로 흘리고, 최종 메시지만 `,(0,t.jsx)(n.strong,{children:`stdout`}),`으로 출력합니다. 그래서 다음처럼 결과만 파일로 보낼 수 있습니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`codex exec "최근 변경을 릴리스 노트 형식으로 정리해줘" > release-notes.md
`})}),`
`,(0,t.jsx)(r,{variant:`info`,title:`stdout과 stderr를 나눈 이유`,children:(0,t.jsxs)(n.p,{children:[`진행 로그와 결과가 같은 곳으로 나오면 파이프로 이어붙일 때 결과가 오염됩니다. 두 통로를 나눠 두었기 때문에 `,(0,t.jsx)(n.code,{children:`>`}),`나 `,(0,t.jsx)(n.code,{children:`|`}),`를 붙여도 최종 메시지만 다음 단계로 넘어갑니다.`]})}),`
`,(0,t.jsx)(n.h2,{id:`파이프로-입력-넘기기`,"data-toc-id":`파이프로-입력-넘기기`,"data-toc-slug":`파이프로-입력-넘기기`,"data-toc-depth":`0`,children:`파이프로 입력 넘기기`}),`
`,(0,t.jsxs)(n.p,{children:[`프롬프트를 인자로 주지 않거나 `,(0,t.jsx)(n.code,{children:`-`}),`를 주면 stdin에서 지시를 조회합니다. 프롬프트와 stdin을 함께 주면 stdin이 `,(0,t.jsx)(n.code,{children:`<stdin>`}),` 블록으로 덧붙습니다.`]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`git diff main | codex exec "이 diff에서 보안상 위험한 변경만 골라줘"
`})}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`tail -200 app.log | codex exec "이 로그의 핵심 오류 원인을 한 문단으로 요약해줘"
`})}),`
`,(0,t.jsx)(n.h2,{id:`출력-형식-고정하기`,"data-toc-id":`출력-형식-고정하기`,"data-toc-slug":`출력-형식-고정하기`,"data-toc-depth":`0`,children:`출력 형식 고정하기`}),`
`,(0,t.jsxs)(n.p,{children:[`자동화에서는 사람이 읽는 문장보다 `,(0,t.jsx)(n.strong,{children:`다음 단계가 파싱할 수 있는 형식`}),`이 중요합니다.`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`옵션`}),(0,t.jsx)(n.th,{children:`결과`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`(기본)`}),(0,t.jsx)(n.td,{children:`최종 메시지를 평문으로 stdout에 출력`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`--json`})}),(0,t.jsx)(n.td,{children:`실행 중 발생한 이벤트를 JSONL(한 줄에 하나)로 출력`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`-o`}),`, `,(0,t.jsx)(n.code,{children:`--output-last-message <FILE>`})]}),(0,t.jsx)(n.td,{children:`최종 메시지를 지정한 파일에도 기록`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`--output-schema <FILE>`})}),(0,t.jsx)(n.td,{children:`최종 응답이 따라야 할 JSON Schema 파일 지정`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`--color <always|never|auto>`})}),(0,t.jsx)(n.td,{children:`색 코드 출력 방식 지정`})]})]})]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`codex exec --json "테스트 실패 원인을 분류해줘" > events.jsonl
codex exec -o summary.md "이번 주 변경 사항을 요약해줘"
`})}),`
`,(0,t.jsx)(r,{variant:`tip`,title:`로그 저장이 목적이면 --json`,children:(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`--json`}),`은 최종 답변만이 아니라 중간 이벤트까지 남깁니다. 무엇을 읽고 어떤 명령을 실행했는지 사후에 확인해야 하는 CI 작업에 적합합니다.`]})}),`
`,(0,t.jsx)(n.h2,{id:`권한과-sandbox`,"data-toc-id":`권한과-sandbox`,"data-toc-slug":`권한과-sandbox`,"data-toc-depth":`0`,children:`권한과 sandbox`}),`
`,(0,t.jsx)(n.p,{children:`쓰기 허용 범위와 프로젝트 신뢰는 별개입니다. 신뢰 설정은 이후 대화에도 영향을 줄 수 있으므로 기본 실습에서 변경하지 않습니다.`}),`
`,(0,t.jsxs)(n.p,{children:[`비대화형 실행은 승인 프롬프트가 없으므로 `,(0,t.jsx)(n.strong,{children:`권한을 미리 정해 두는 것이 곧 안전 장치`}),`입니다.`]}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`옵션`}),(0,t.jsx)(n.th,{children:`용도`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`-s read-only`})}),(0,t.jsx)(n.td,{children:`읽기 전용 샌드박스. 이 교재에서 새 읽기 작업에 지정하는 값`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`-s workspace-write`})}),(0,t.jsx)(n.td,{children:`작업 폴더 중심으로 쓰기 허용. 실제 허용 경로는 상태에서 확인`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`-s danger-full-access`})}),(0,t.jsx)(n.td,{children:`제한 없음. 외부에서 이미 격리된 환경에서만 검토`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`--add-dir <DIR>`})}),(0,t.jsx)(n.td,{children:`workspace 외에 추가로 수정 허용할 폴더`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`-C`}),`, `,(0,t.jsx)(n.code,{children:`--cd <DIR>`})]}),(0,t.jsx)(n.td,{children:`작업 기준 폴더 지정`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`--skip-git-repo-check`})}),(0,t.jsx)(n.td,{children:`Git 저장소 밖에서 실행 허용`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`--ephemeral`})}),(0,t.jsx)(n.td,{children:`세션 파일을 디스크에 남기지 않음`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`--ignore-user-config`})}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`$CODEX_HOME/config.toml`}),`을 불러오지 않음`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`--ignore-rules`})}),(0,t.jsxs)(n.td,{children:[`사용자·프로젝트 execpolicy `,(0,t.jsx)(n.code,{children:`.rules`}),` 파일을 불러오지 않음`]})]})]})]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`codex exec -s read-only "README에서 프로젝트 이름과 테스트 명령을 찾아줘"
`})}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`자동화일수록 기본값을 좁게`,children:(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.code,{children:`--dangerously-bypass-approvals-and-sandbox`}),`는 승인과 sandbox를 모두 건너뜁니다. 실행 환경 자체가 이미 격리되어 있고, 삭제·배포·외부 호출을 다른 장치로 막을 수 있을 때만 검토합니다. 읽기만 필요한 작업은 `,(0,t.jsx)(n.code,{children:`-s read-only`}),`로 고정하세요.`]})}),`
`,(0,t.jsx)(n.h2,{id:`이어서-실행하기`,"data-toc-id":`이어서-실행하기`,"data-toc-slug":`이어서-실행하기`,"data-toc-depth":`0`,children:`이어서 실행하기`}),`
`,(0,t.jsx)(n.p,{children:`0.172.0에서 이전 세션을 재개하면 따로 지정하지 않은 작업 폴더와 샌드박스 권한을 복원합니다. 읽기 연습은 새 세션에서 시작하세요. 이전 세션을 이어갈 때는 세션 ID와 이전 작업 범위를 먼저 확인하세요.`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`codex exec resume --help
`})}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`하위 명령`}),(0,t.jsx)(n.th,{children:`용도`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`codex exec resume`})}),(0,t.jsxs)(n.td,{children:[`이전 세션을 id로 지정하거나 `,(0,t.jsx)(n.code,{children:`--last`}),`로 최근 세션 이어가기`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`codex exec fork`})}),(0,t.jsx)(n.td,{children:`이전 세션을 분기해 새 세션으로 진행`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:(0,t.jsx)(n.code,{children:`codex exec review`})}),(0,t.jsx)(n.td,{children:`현재 저장소를 대상으로 코드 검토 실행`})]})]})]}),`
`,(0,t.jsx)(n.p,{children:`공식 GitHub Action의 안전 방식은 sandbox 설정과 별도이므로 연결 문서에서 함께 확인합니다.`}),`
`,(0,t.jsx)(n.h2,{id:`ci에서-실행하기`,"data-toc-id":`ci에서-실행하기`,"data-toc-slug":`ci에서-실행하기`,"data-toc-depth":`0`,children:`CI에서 실행하기`}),`
`,(0,t.jsxs)(n.table,{children:[(0,t.jsx)(n.thead,{children:(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.th,{children:`항목`}),(0,t.jsx)(n.th,{children:`기준`})]})}),(0,t.jsxs)(n.tbody,{children:[(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`자격 증명`}),(0,t.jsxs)(n.td,{children:[(0,t.jsx)(n.code,{children:`CODEX_API_KEY`}),`를 해당 단계에만 전달. 발급과 교체가 쉬운 쪽이 자동화에 적합`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`GitHub Actions`}),(0,t.jsxs)(n.td,{children:[`직접 설치하고 키를 셸 단계로 넘기는 대신 공식 `,(0,t.jsx)(n.code,{children:`openai/codex-action`}),` 사용`]})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`위험 지점`}),(0,t.jsx)(n.td,{children:`외부 기여 코드를 검사하는 workflow에서 API 키를 job 전체 환경변수로 두지 않기`})]}),(0,t.jsxs)(n.tr,{children:[(0,t.jsx)(n.td,{children:`권한`}),(0,t.jsxs)(n.td,{children:[`검토·요약 작업은 `,(0,t.jsx)(n.code,{children:`-s read-only`}),`, 수정이 필요할 때만 `,(0,t.jsx)(n.code,{children:`-s workspace-write`})]})]})]})]}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`codex exec --json -s read-only "열려 있는 버그 리포트를 분류해줘"
`})}),`
`,(0,t.jsx)(r,{variant:`warning`,title:`키가 노출되는 경로를 먼저 차단`,children:(0,t.jsx)(n.p,{children:`외부에서 온 코드를 검사하는 workflow에서 API 키를 job 수준 환경변수로 두면, 그 코드가 실행되는 순간 키에 닿을 수 있습니다. 키는 실제로 필요한 단계에만 전달하고, 가능하면 공식 action이 제공하는 프록시 경로를 사용합니다.`})}),`
`,(0,t.jsx)(n.h2,{id:`실습`,"data-toc-id":`실습`,"data-toc-slug":`실습`,"data-toc-depth":`0`,children:`실습`}),`
`,(0,t.jsx)(n.p,{children:`요약 실습에 어떤 실행을 고르겠나요?`}),`
`,(0,t.jsx)(n.p,{children:`예시 기록`}),`
`,(0,t.jsx)(n.pre,{children:(0,t.jsx)(n.code,{className:`language-text`,children:`세션 A 저장 시: workspace-write
다음 요청: README 요약만 필요
선택: 세션 A 재개 / 새 read-only 실행
`})}),`
`,(0,t.jsxs)(`details`,{children:[(0,t.jsx)(`summary`,{children:`판정과 근거 보기`}),(0,t.jsx)(n.p,{children:`새 읽기 전용 실행을 선택합니다. 0.172.0의 exec resume은 별도 지정이 없으면 저장된 작업 폴더와 샌드박스 권한을 복원하므로 재개만으로 읽기 전용이 되지 않습니다.`})]}),`
`,(0,t.jsx)(n.h2,{id:`완료-기준`,"data-toc-id":`완료-기준`,"data-toc-slug":`완료-기준`,"data-toc-depth":`0`,children:`완료 기준`}),`
`,(0,t.jsx)(n.p,{children:`선택한 실행과 그 권한의 근거를 설명한다.`}),`
`,(0,t.jsx)(o,{title:`핵심 요약`,children:(0,t.jsx)(n.p,{children:`새 실행과 이전 세션 재개의 권한을 구분한다.`})})]})}function r(e={}){let{wrapper:r}=e.components||{};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}function i(e,t){throw Error(`Expected `+(t?`component`:`object`)+" `"+e+"` to be defined: you likely forgot to import, pass, or provide it.")}export{r as default};