const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-terminal-CBTpblh7.js","assets/rolldown-runtime-COiEfhsA.js","assets/vendor-terminal-BrP-ENHg.css"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{i as t,n}from"./vendor-react-DsnQMmpI.js";import{c as r}from"./vendor-mermaid-parser-B5xpGlJO.js";import{H as i,J as a,K as o,_ as s,a as c,c as l,d as u,et as d,f,g as p,i as m,l as h,n as g,o as _,p as v,r as y,s as b,t as ee,u as te}from"./index-C5xxA3wS.js";import"./vendor-terminal-CBTpblh7.js";var ne=d(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),x=e(t(),1),S=n();function C(e){return e.replace(/\u001b\[200~/g,``).replace(/\u001b\[201~/g,``)}function w(){return Promise.all([r(()=>import(`./vendor-terminal-CBTpblh7.js`).then(e=>e.t),__vite__mapDeps([0,1,2])),r(()=>import(`./vendor-terminal-CBTpblh7.js`).then(e=>e.n),__vite__mapDeps([0,1,2]))]).then(([e,t])=>{let n=e.Terminal,r=t.FitAddon,i=new n({convertEol:!1,disableStdin:!0,fontFamily:`var(--font-mono)`,theme:{background:`#12151e`,foreground:`#e8ecf2`,cursor:`#74c0fc`,cursorAccent:`#12151e`,selectionBackground:`rgba(116, 192, 252, 0.25)`,selectionForeground:`#ffffff`,black:`#1a1d29`,red:`#ff6b6b`,green:`#69db7c`,yellow:`#ffd43b`,blue:`#74c0fc`,magenta:`#da77f2`,cyan:`#66d9e8`,white:`#e8ecf2`,brightBlack:`#5a6078`,brightRed:`#ff8787`,brightGreen:`#8ce99a`,brightYellow:`#ffe066`,brightBlue:`#a5d8ff`,brightMagenta:`#e599f7`,brightCyan:`#99e9f2`,brightWhite:`#ffffff`}}),a=new r;return i.loadAddon(a),{terminal:i,fitAddon:a}})}function re({sessionId:e,initialOutput:t,outputResetToken:n,fontSize:r,onInput:i,onResize:a,onReadyChange:o,onError:s,onStreamReady:c}){let l=(0,x.useRef)(null),[u,d]=(0,x.useState)(null),f=(0,x.useRef)(null),p=(0,x.useRef)(null),m=(0,x.useRef)(t),h=(0,x.useRef)(n),g=(0,x.useRef)(t),_=(0,x.useRef)(null),[v,y]=(0,x.useState)(0);m.current=t;let b=(0,x.useCallback)(e=>{l.current=e,e&&d(e)},[]);return(0,x.useEffect)(()=>{let e=!1;if(u)return w().then(({terminal:t,fitAddon:n})=>{if(e||!l.current)t.dispose();else if(f.current=t,p.current=n,t.options.fontSize=r,t.open(l.current),n.fit(),a?.(t.cols,t.rows),o?.(!0),m.current&&t.write(m.current),g.current=m.current,y(e=>e+1),typeof ResizeObserver<`u`){let e=new ResizeObserver(()=>{n.fit(),a?.(t.cols,t.rows)});e.observe(l.current),_.current=e}}).catch(e=>{o?.(!1),s?.(e)}),()=>{e=!0,_.current?.disconnect(),_.current=null,p.current=null,f.current?.dispose(),f.current=null,c?.(null),o?.(!1)}},[u,s,o,a,c]),(0,x.useEffect)(()=>{f.current&&(f.current.options.fontSize=r,p.current?.fit(),a?.(f.current.cols,f.current.rows))},[r,a]),(0,x.useEffect)(()=>{f.current&&h.current!==n&&(h.current=n,f.current.reset(),m.current&&f.current.write(m.current),g.current=m.current)},[n,v]),(0,x.useEffect)(()=>{if(!f.current)return;if(e){g.current=t;return}if(g.current===t)return;if(!t.startsWith(g.current)){f.current.reset(),t&&f.current.write(t),g.current=t;return}let n=t.slice(g.current.length);f.current.write(n),g.current=t},[t,e,v]),(0,x.useEffect)(()=>{if(!f.current)return;let t=f.current,n=l.current,r=!!(e&&i);if(t.options.disableStdin=!r,!e){c?.(null);return}let a=!1,o=()=>{t.focus()},u=r?t.onData(e=>{let t=C(e);t&&Promise.resolve(i?.(t)).catch(e=>{a||s?.(e)})}):null;return n?.addEventListener(`pointerdown`,o),r&&o(),c?.(e=>{f.current?.write(e)}),()=>{a=!0,n?.removeEventListener(`pointerdown`,o),u?.dispose(),c?.(null)}},[s,i,c,e,v]),(0,S.jsx)(`div`,{className:`terminal-emulator`,ref:b,"data-testid":`terminal-emulator`})}var T=180,ie=320,E=.75,ae=75,oe=`다음 세션부터 적용`;function se(e){return e.replace(/(^|[\r\n])[ \t]*\|[ \t]*(?=([\r\n]|$))/g,`$1`)}function D(e){let t=typeof window>`u`?1/0:window.innerHeight,n=Math.floor(t*E);return Math.min(Math.max(e,T),n)}function O(){let{isOpen:e,session:t,outputBuffer:n,outputResetToken:r,isRunning:d,error:C,appendOutput:w,clearOutput:T,closePanel:E,setError:O,setRunning:k,setSession:A,executionHistory:j,clearExecutionHistory:ce}=p(),{terminalFontSize:le,preferredTerminalProfileId:M,setPreferredTerminalProfileId:N}=i(),P=(0,x.useRef)(null),F=(0,x.useRef)(!0),I=(0,x.useRef)(null),L=(0,x.useRef)(null),R=(0,x.useRef)(t),ue=(0,x.useRef)(null),z=(0,x.useRef)(``),B=(0,x.useRef)(null),[V,de]=(0,x.useState)(()=>D(ie)),[H,fe]=(0,x.useState)(!1),[pe,me]=(0,x.useState)(!1),[he,ge]=(0,x.useState)(0),[U,_e]=(0,x.useState)(!1),[W,ve]=(0,x.useState)(()=>g()),[ye,G]=(0,x.useState)(!1),[be,K]=(0,x.useState)(null),xe=!t&&n.includes(`[브라우저 미리보기]`);(0,x.useEffect)(()=>{R.current=t},[t]),(0,x.useEffect)(()=>()=>{F.current=!1},[]);let Se=(0,x.useCallback)(()=>{w(z.current),z.current=``,B.current=null},[w]),Ce=(0,x.useCallback)(e=>{e&&(z.current=`${z.current}${e}`,B.current===null&&(B.current=window.setTimeout(()=>{Se()},ae)))},[Se]),q=(0,x.useCallback)(()=>{B.current!==null&&(window.clearTimeout(B.current),B.current=null),z.current=``},[]),J=(0,x.useCallback)(()=>{L.current!==null&&(window.clearTimeout(L.current),L.current=null)},[]),Y=(0,x.useCallback)(()=>{J(),L.current=window.setTimeout(()=>{k(!1),L.current=null},1200)},[J,k]),X=(0,x.useCallback)(async()=>{try{let e=await u();if(!F.current)return;ge(e.length)}catch(e){if(!F.current)return;O(b(e))}},[O]);(0,x.useEffect)(()=>()=>{J(),B.current!==null&&(window.clearTimeout(B.current),B.current=null),z.current&&=(w(z.current),``)},[w,J]),(0,x.useEffect)(()=>{if(!e)return;let t=!0,n=null;return _(e=>{if(!t)return;let n=R.current,r=!!(n&&e.terminalId===n.id);if(!n||r){let t=se(e.data);r&&(k(!0),Y(),ue.current?.(t)),Ce(t)}}).then(e=>{n=e}).catch(e=>{O(b(e))}),()=>{t=!1,n?.()}},[e,Ce,Y,O,k]),(0,x.useEffect)(()=>{e||(me(!1),_e(!1),G(!1),K(null))},[e]),(0,x.useEffect)(()=>{if(!e)return;let t=!0;return G(!0),K(W.length>0?ee:null),y(te).then(e=>{if(!t||!F.current||(ve(e.profiles),G(!1),K(e.statusMessage),e.error&&O(b(e.error)),e.profiles.length===0))return;let n=m(e.profiles,M);n&&n!==M&&N(n)}),()=>{t=!1}},[e,M,O,N,W.length]),(0,x.useEffect)(()=>{e&&X()},[e,X,t?.id]),(0,x.useEffect)(()=>{if(!d)J();else return Y(),J},[J,d,Y]),(0,x.useEffect)(()=>{P.current&&!U&&(P.current.scrollTop=P.current.scrollHeight)},[pe,n,U]);let we=(0,x.useCallback)((e,n)=>{t&&f(t.id,e,n).catch(e=>{O(`터미널 크기 조절 실패: ${String(e)}`)})},[t,O]),Te=(0,x.useCallback)(async e=>{if(t)try{C&&O(null),await v(t.id,e)}catch(e){O(b(e))}},[C,t,O]),Ee=(0,x.useCallback)(e=>{O(b(e))},[O]),De=(0,x.useCallback)(e=>{ue.current=e},[]);(0,x.useEffect)(()=>{let e=()=>{de(e=>D(e))};return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}},[]);let Z=(0,x.useCallback)(()=>{I.current=null,fe(!1)},[]),Q=(0,x.useCallback)(e=>{let t=I.current,n=t.startY-e,r=D(t.initialHeight+n);de(r)},[]);(0,x.useEffect)(()=>{if(!H)return;let e=e=>{Q(e.clientY)},t=e=>{e.touches.length!==0&&Q(e.touches[0].clientY)};return window.addEventListener(`mousemove`,e),window.addEventListener(`touchmove`,t,{passive:!0}),window.addEventListener(`mouseup`,Z),window.addEventListener(`touchend`,Z),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`touchmove`,t),window.removeEventListener(`mouseup`,Z),window.removeEventListener(`touchend`,Z)}},[Q,H,Z]);let $=(0,x.useCallback)(e=>{I.current={startY:e,initialHeight:V},fe(!0)},[V]),Oe=(0,x.useCallback)(()=>{q(),T()},[q,T]),ke=(0,x.useCallback)(async()=>{try{let e=await u();await Promise.all(e.map(e=>l(e.id).catch(e=>{throw e}))),q(),T(),J(),k(!1),A(null),ge(0),O(null)}catch(e){O(b(e))}},[q,T,J,O,k,A]),Ae=(0,x.useCallback)(async()=>{try{O(null);let e=W.find(e=>e.isDefault)?.id??W[0]?.id??null,t=W.some(e=>e.id===M)?M:e,n=await h(t?{profileId:t}:{});if(c(n.id)){w(`[브라우저 미리보기] 데스크톱 앱(Tauri)에서만 실제 세션을 시작할 수 있습니다.
`),A(null),k(!1),await X();return}n.profileId!==M&&N(n.profileId),A(n),k(!1),await X()}catch(e){O(b(e))}},[w,M,X,O,N,k,A,W]),je=(0,x.useCallback)(async()=>{if(t){try{await l(t.id)}catch(e){O(b(e));return}A(null)}q(),T(),J(),k(!1),E(),await X()},[q,T,J,E,X,t,O,k,A]);if(!e)return null;let Me=W.find(e=>e.id===M)?.id??W.find(e=>e.isDefault)?.id??W[0]?.id??``;return(0,S.jsxs)(`section`,{className:`terminal-panel${H?` resizing`:``}`,"aria-label":`터미널 패널`,style:{height:`${V}px`},children:[(0,S.jsx)(`div`,{className:`terminal-resize-handle`,role:`separator`,"aria-label":`터미널 크기 조절`,"aria-orientation":`horizontal`,onMouseDown:e=>{e.preventDefault(),$(e.clientY)},onTouchStart:e=>{e.touches.length!==0&&$(e.touches[0].clientY)},children:(0,S.jsx)(`span`,{className:`terminal-resize-grip`})}),(0,S.jsxs)(`header`,{className:`terminal-header`,children:[(0,S.jsxs)(`div`,{className:`terminal-title`,children:[(0,S.jsx)(a,{size:16}),(0,S.jsx)(`span`,{children:`통합 터미널`}),t?(0,S.jsx)(`small`,{children:t.shell}):null]}),(0,S.jsxs)(`div`,{className:`terminal-actions`,children:[(0,S.jsxs)(`div`,{className:`terminal-profile-control`,children:[(0,S.jsx)(`label`,{htmlFor:`terminal-profile-select`,children:`셸`}),W.length>0?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(`select`,{id:`terminal-profile-select`,"aria-label":`터미널 종류 선택`,className:`terminal-profile-select`,value:Me,disabled:ye,onChange:e=>{N(e.target.value)},children:W.map(e=>(0,S.jsx)(`option`,{value:e.id,children:`${e.label} - ${e.shell}${e.isRecommended?` (권장)`:``}`},e.id))}),(0,S.jsx)(`span`,{className:`terminal-profile-hint`,children:be??(t?oe:null)})]}):(0,S.jsx)(`span`,{className:`terminal-profile-hint`,children:ye?`셸 조회 중...`:be??`데스크톱 앱에서 셸 감지`})]}),t?null:(0,S.jsx)(`button`,{className:`terminal-btn terminal-btn-text terminal-btn-start`,onClick:()=>{Ae()},"aria-label":`세션 시작`,title:`세션 시작`,type:`button`,children:`세션 시작`}),(0,S.jsx)(`button`,{className:`terminal-btn terminal-btn-text`,onClick:()=>_e(e=>!e),"aria-label":U?`실행 이력 숨기기`:`실행 이력 보기`,title:U?`실행 이력 숨기기`:`실행 이력 보기`,type:`button`,children:`이력`}),(0,S.jsx)(`button`,{className:`terminal-btn`,onClick:Oe,"aria-label":`터미널 출력 지우기`,title:`출력 지우기`,children:(0,S.jsx)(ne,{size:14})}),(0,S.jsx)(`button`,{className:`terminal-btn`,onClick:()=>{je()},"aria-label":`터미널 닫기`,title:`닫기`,children:(0,S.jsx)(o,{size:14})})]})]}),(0,S.jsx)(`div`,{className:`terminal-body`,ref:P,children:U?(0,S.jsxs)(`section`,{className:`terminal-history`,role:`region`,"aria-label":`실행 이력`,children:[(0,S.jsxs)(`header`,{className:`terminal-history-header`,children:[(0,S.jsx)(`strong`,{children:`실행 이력`}),(0,S.jsx)(`button`,{type:`button`,className:`terminal-btn terminal-btn-text`,onClick:ce,"aria-label":`실행 이력 지우기`,children:`이력 지우기`})]}),j.length===0?(0,S.jsx)(s,{title:`실행 이력이 없습니다.`,description:`콘텐츠 코드 블록 실행/취소 내역이 이곳에 표시됩니다.`}):(0,S.jsx)(`ul`,{className:`terminal-history-list`,children:j.map(e=>(0,S.jsxs)(`li`,{className:`terminal-history-item ${e.status}`,children:[(0,S.jsxs)(`div`,{className:`terminal-history-meta`,children:[(0,S.jsx)(`span`,{children:e.status===`confirmed`?`실행`:e.status===`cancelled`?`취소`:`실패`}),(0,S.jsx)(`time`,{children:new Date(e.executedAt).toLocaleTimeString()})]}),(0,S.jsx)(`code`,{children:e.command}),e.errorMessage?(0,S.jsx)(`small`,{children:e.errorMessage}):null]},e.id))})]}):(0,S.jsxs)(S.Fragment,{children:[C?(0,S.jsx)(`p`,{className:`terminal-error`,children:C}):null,t||n?(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(re,{sessionId:t?.id??null,initialOutput:n,outputResetToken:r,fontSize:le,onInput:Te,onResize:we,onReadyChange:me,onError:Ee,onStreamReady:De}),!pe&&n?(0,S.jsx)(`pre`,{children:n}):null]}):(0,S.jsx)(`p`,{className:`terminal-placeholder`,children:`출력이 없습니다.`})]})}),(0,S.jsxs)(`footer`,{className:`terminal-footer`,children:[(0,S.jsx)(`span`,{children:xe?`브라우저 미리보기`:d?`실행 중...`:`대기 중`}),(0,S.jsx)(`span`,{children:t?t.cwd:xe?`데스크톱 앱에서 실행 가능`:`세션 없음`}),(0,S.jsxs)(`span`,{children:[`활성 세션 `,he,`/3`]}),(0,S.jsx)(`button`,{type:`button`,className:`terminal-btn terminal-btn-text`,onClick:()=>{ke()},"aria-label":`활성 세션 정리`,children:`세션 정리`})]}),(0,S.jsx)(`style`,{children:`
        .terminal-panel {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(180deg, #1a1d29 0%, #12151e 100%);
          color: #e8ecf2;
          border-top: 1px solid #3d4256;
          z-index: 110;
          display: grid;
          grid-template-rows: auto auto 1fr auto;
          box-shadow: 0 -4px 24px rgba(0, 0, 0, 0.35);
        }

        .terminal-panel.resizing {
          user-select: none;
          cursor: ns-resize;
        }

        .terminal-resize-handle {
          height: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(180deg, #262a3a 0%, #1e2230 100%);
          border-bottom: 1px solid #3d4256;
          cursor: ns-resize;
          touch-action: none;
        }

        .terminal-resize-grip {
          width: 56px;
          height: 4px;
          border-radius: 999px;
          background: linear-gradient(90deg, #4a5068 0%, #5a6078 50%, #4a5068 100%);
          transition: background 0.2s;
        }

        .terminal-resize-handle:hover .terminal-resize-grip {
          background: linear-gradient(90deg, #5a6078 0%, #74c0fc 50%, #5a6078 100%);
        }

        .terminal-header,
        .terminal-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.6rem 1rem;
          background: linear-gradient(180deg, #262a3a 0%, #1e2230 100%);
          border-bottom: 1px solid #3d4256;
          font-size: 0.85rem;
        }

        .terminal-footer {
          border-top: 1px solid #3d4256;
          border-bottom: none;
          color: #8b92a8;
          font-size: 0.8rem;
        }

        .terminal-title {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #e8ecf2;
          font-weight: 500;
        }

        .terminal-title small {
          color: #74c0fc;
          font-weight: 600;
          font-size: 0.75rem;
          background: rgba(116, 192, 252, 0.12);
          padding: 0.15rem 0.45rem;
          border-radius: 4px;
        }

        .terminal-actions {
          display: inline-flex;
          gap: 0.35rem;
          align-items: center;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .terminal-profile-control {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: #8b92a8;
          font-size: 0.78rem;
          margin-right: 0.35rem;
        }

        .terminal-profile-control label {
          font-weight: 600;
        }

        .terminal-profile-select {
          min-width: 220px;
          max-width: 280px;
          border: 1px solid #3d4256;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.04);
          color: #e8ecf2;
          padding: 0.38rem 0.55rem;
          font: inherit;
        }

        .terminal-profile-select:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .terminal-profile-hint {
          color: #8b92a8;
        }

        .terminal-btn {
          width: 28px;
          height: 28px;
          border: 1px solid #3d4256;
          border-radius: 6px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.03);
          color: #8b92a8;
          box-shadow: none;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .terminal-btn-text {
          width: auto;
          padding: 0 0.5rem;
          font-size: 0.78rem;
          font-weight: 700;
        }

        .terminal-btn-start {
          padding: 0 0.7rem;
        }

        .terminal-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: #5a6078;
          color: #e8ecf2;
        }

        .terminal-body {
          position: relative;
          overflow: hidden;
          padding: 1rem 1.25rem;
          display: flex;
          flex-direction: column;
          font-family: var(--font-mono);
          font-size: 0.9rem;
        }

        .terminal-body pre {
          margin: 0;
          flex: 1;
          min-height: 0;
          overflow: auto;
          white-space: pre-wrap;
          word-break: break-word;
          color: #e8ecf2;
          background: transparent;
          padding: 0;
          line-height: 1.7;
        }

        .terminal-emulator {
          width: 100%;
          flex: 1;
          min-height: 0;
          overflow: hidden;
        }

        .terminal-placeholder {
          color: #5a6078;
          font-style: italic;
        }

        .terminal-error {
          color: #ff6b6b;
          margin-bottom: 0.75rem;
          padding: 0.5rem 0.75rem;
          background: rgba(255, 107, 107, 0.1);
          border-radius: 6px;
          border-left: 3px solid #ff6b6b;
        }

        .terminal-history {
          display: grid;
          gap: 0.75rem;
          min-height: 0;
        }

        .terminal-history-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .terminal-history-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: grid;
          gap: 0.5rem;
          overflow-y: auto;
        }

        .terminal-history-item {
          border: 1px solid #3d4256;
          border-radius: 6px;
          padding: 0.55rem 0.65rem;
          display: grid;
          gap: 0.35rem;
          background: rgba(255, 255, 255, 0.02);
        }

        .terminal-history-item.confirmed {
          border-left: 3px solid #16a34a;
        }

        .terminal-history-item.cancelled {
          border-left: 3px solid #f59e0b;
        }

        .terminal-history-item.failed {
          border-left: 3px solid #dc2626;
        }

        .terminal-history-meta {
          display: flex;
          justify-content: space-between;
          color: #94a3b8;
          font-size: 0.78rem;
        }

        .terminal-history-item code {
          font-family: var(--font-mono);
          color: #e8ecf2;
          word-break: break-word;
        }

        .terminal-history-item small {
          color: #fca5a5;
          font-size: 0.75rem;
        }
      `})]})}export{O as TerminalPanel};