const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-terminal-CBTpblh7.js","assets/rolldown-runtime-COiEfhsA.js","assets/vendor-terminal-BrP-ENHg.css"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{r as t,t as n}from"./vendor-react-DZhFMPlP.js";import{t as r}from"./vite-preload-Brp99-ZM.js";import{U as i,Y as a,_ as o,a as s,c,d as l,f as u,g as ee,i as d,l as f,n as p,o as m,p as h,q as g,r as _,s as v,t as te,tt as y,u as ne}from"./index-DmXZRhC9.js";import"./vendor-terminal-CBTpblh7.js";var re=y(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),b=e(t(),1),x=n();function S(e){return e.replace(/\u001b\[200~/g,``).replace(/\u001b\[201~/g,``)}function C(){return Promise.all([r(()=>import(`./vendor-terminal-CBTpblh7.js`).then(e=>e.t),__vite__mapDeps([0,1,2])),r(()=>import(`./vendor-terminal-CBTpblh7.js`).then(e=>e.n),__vite__mapDeps([0,1,2]))]).then(([e,t])=>{let n=e.Terminal,r=t.FitAddon,i=new n({convertEol:!1,disableStdin:!0,fontFamily:`var(--font-mono)`,theme:{background:`#14171c`,foreground:`#edf1f5`,cursor:`#9bc6ff`,cursorAccent:`#14171c`,selectionBackground:`rgba(155, 198, 255, 0.24)`,selectionForeground:`#ffffff`,black:`#1d2128`,red:`#ffb3a7`,green:`#8ed9bd`,yellow:`#f4c76b`,blue:`#9bc6ff`,magenta:`#d5b8f0`,cyan:`#89d1c5`,white:`#edf1f5`,brightBlack:`#7e8b9b`,brightRed:`#ffc4ba`,brightGreen:`#a7e6ce`,brightYellow:`#f8d88f`,brightBlue:`#c2ddff`,brightMagenta:`#e4cef7`,brightCyan:`#a8dfd6`,brightWhite:`#ffffff`}}),a=new r;return i.loadAddon(a),{terminal:i,fitAddon:a}})}function ie({sessionId:e,initialOutput:t,outputResetToken:n,fontSize:r,onInput:i,onResize:a,onReadyChange:o,onError:s,onStreamReady:c}){let l=(0,b.useRef)(null),[u,ee]=(0,b.useState)(null),d=(0,b.useRef)(null),f=(0,b.useRef)(null),p=(0,b.useRef)(t),m=(0,b.useRef)(n),h=(0,b.useRef)(t),g=(0,b.useRef)(null),[_,v]=(0,b.useState)(0);p.current=t;let te=(0,b.useCallback)(e=>{l.current=e,e&&ee(e)},[]);return(0,b.useEffect)(()=>{let e=!1;if(u)return C().then(({terminal:t,fitAddon:n})=>{if(e||!l.current)t.dispose();else if(d.current=t,f.current=n,t.options.fontSize=r,t.open(l.current),n.fit(),a?.(t.cols,t.rows),o?.(!0),p.current&&t.write(p.current),h.current=p.current,v(e=>e+1),typeof ResizeObserver<`u`){let e=new ResizeObserver(()=>{n.fit(),a?.(t.cols,t.rows)});e.observe(l.current),g.current=e}}).catch(e=>{o?.(!1),s?.(e)}),()=>{e=!0,g.current?.disconnect(),g.current=null,f.current=null,d.current?.dispose(),d.current=null,c?.(null),o?.(!1)}},[u,s,o,a,c]),(0,b.useEffect)(()=>{d.current&&(d.current.options.fontSize=r,f.current?.fit(),a?.(d.current.cols,d.current.rows))},[r,a]),(0,b.useEffect)(()=>{d.current&&m.current!==n&&(m.current=n,d.current.reset(),p.current&&d.current.write(p.current),h.current=p.current)},[n,_]),(0,b.useEffect)(()=>{if(!d.current)return;if(e){h.current=t;return}if(h.current===t)return;if(!t.startsWith(h.current)){d.current.reset(),t&&d.current.write(t),h.current=t;return}let n=t.slice(h.current.length);d.current.write(n),h.current=t},[t,e,_]),(0,b.useEffect)(()=>{if(!d.current)return;let t=d.current,n=l.current,r=!!(e&&i);if(t.options.disableStdin=!r,!e){c?.(null);return}let a=!1,o=()=>{t.focus()},u=r?t.onData(e=>{let t=S(e);t&&Promise.resolve(i?.(t)).catch(e=>{a||s?.(e)})}):null;return n?.addEventListener(`pointerdown`,o),r&&o(),c?.(e=>{d.current?.write(e)}),()=>{a=!0,n?.removeEventListener(`pointerdown`,o),u?.dispose(),c?.(null)}},[s,i,c,e,_]),(0,x.jsx)(`div`,{className:`terminal-emulator`,ref:te,"data-testid":`terminal-emulator`})}var w=180,ae=320,T=.75,oe=75,se=`다음 세션부터 적용`;function ce(e){return e.replace(/(^|[\r\n])[ \t]*\|[ \t]*(?=([\r\n]|$))/g,`$1`)}function E(e){let t=typeof window>`u`?1/0:window.innerHeight,n=Math.floor(t*T);return Math.min(Math.max(e,w),n)}function D(){let{isOpen:e,session:t,outputBuffer:n,outputResetToken:r,isRunning:y,error:S,appendOutput:C,clearOutput:w,closePanel:T,setError:D,setRunning:O,setSession:k,executionHistory:le,clearExecutionHistory:ue}=ee(),{terminalFontSize:de,preferredTerminalProfileId:A,setPreferredTerminalProfileId:j}=i(),M=(0,b.useRef)(null),N=(0,b.useRef)(!0),P=(0,b.useRef)(null),F=(0,b.useRef)(null),fe=(0,b.useRef)(t),pe=(0,b.useRef)(null),I=(0,b.useRef)(``),L=(0,b.useRef)(null),[R,me]=(0,b.useState)(()=>E(ae)),[z,he]=(0,b.useState)(!1),[B,V]=(0,b.useState)(!1),[ge,H]=(0,b.useState)(0),[U,_e]=(0,b.useState)(!1),[W,ve]=(0,b.useState)(()=>p()),[ye,G]=(0,b.useState)(!1),[be,K]=(0,b.useState)(null),xe=!t&&n.includes(`[브라우저 미리보기]`);(0,b.useEffect)(()=>{fe.current=t},[t]),(0,b.useEffect)(()=>()=>{N.current=!1},[]);let Se=(0,b.useCallback)(()=>{C(I.current),I.current=``,L.current=null},[C]),q=(0,b.useCallback)(e=>{e&&(I.current=`${I.current}${e}`,L.current===null&&(L.current=window.setTimeout(()=>{Se()},oe)))},[Se]),J=(0,b.useCallback)(()=>{L.current!==null&&(window.clearTimeout(L.current),L.current=null),I.current=``},[]),Y=(0,b.useCallback)(()=>{F.current!==null&&(window.clearTimeout(F.current),F.current=null)},[]),X=(0,b.useCallback)(()=>{Y(),F.current=window.setTimeout(()=>{O(!1),F.current=null},1200)},[Y,O]),Z=(0,b.useCallback)(async()=>{try{let e=await l();if(!N.current)return;H(e.length)}catch(e){if(!N.current)return;D(v(e))}},[D]);(0,b.useEffect)(()=>()=>{Y(),L.current!==null&&(window.clearTimeout(L.current),L.current=null),I.current&&=(C(I.current),``)},[C,Y]),(0,b.useEffect)(()=>{if(!e)return;let t=!0,n=null;return m(e=>{if(!t)return;let n=fe.current,r=!!(n&&e.terminalId===n.id);if(!n||r){let t=ce(e.data);r&&(O(!0),X(),pe.current?.(t)),q(t)}}).then(e=>{n=e}).catch(e=>{D(v(e))}),()=>{t=!1,n?.()}},[e,q,X,D,O]),(0,b.useEffect)(()=>{e||(V(!1),_e(!1),G(!1),K(null))},[e]),(0,b.useEffect)(()=>{if(!e)return;let t=!0;return G(!0),K(W.length>0?te:null),_(ne).then(e=>{if(!t||!N.current||(ve(e.profiles),G(!1),K(e.statusMessage),e.error&&D(v(e.error)),e.profiles.length===0))return;let n=d(e.profiles,A);n&&n!==A&&j(n)}),()=>{t=!1}},[e,A,D,j,W.length]),(0,b.useEffect)(()=>{e&&Z()},[e,Z,t?.id]),(0,b.useEffect)(()=>{if(!y)Y();else return X(),Y},[Y,y,X]),(0,b.useEffect)(()=>{M.current&&!U&&(M.current.scrollTop=M.current.scrollHeight)},[B,n,U]);let Ce=(0,b.useCallback)((e,n)=>{t&&u(t.id,e,n).catch(e=>{D(`터미널 크기 조절 실패: ${String(e)}`)})},[t,D]),we=(0,b.useCallback)(async e=>{if(t)try{S&&D(null),await h(t.id,e)}catch(e){D(v(e))}},[S,t,D]),Te=(0,b.useCallback)(e=>{D(v(e))},[D]),Ee=(0,b.useCallback)(e=>{pe.current=e},[]);(0,b.useEffect)(()=>{let e=()=>{me(e=>E(e))};return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}},[]);let Q=(0,b.useCallback)(()=>{P.current=null,he(!1)},[]),$=(0,b.useCallback)(e=>{let t=P.current,n=t.startY-e,r=E(t.initialHeight+n);me(r)},[]);(0,b.useEffect)(()=>{if(!z)return;let e=e=>{$(e.clientY)},t=e=>{e.touches.length!==0&&$(e.touches[0].clientY)};return window.addEventListener(`mousemove`,e),window.addEventListener(`touchmove`,t,{passive:!0}),window.addEventListener(`mouseup`,Q),window.addEventListener(`touchend`,Q),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`touchmove`,t),window.removeEventListener(`mouseup`,Q),window.removeEventListener(`touchend`,Q)}},[$,z,Q]);let De=(0,b.useCallback)(e=>{P.current={startY:e,initialHeight:R},he(!0)},[R]),Oe=(0,b.useCallback)(()=>{J(),w()},[J,w]),ke=(0,b.useCallback)(async()=>{try{let e=await l();await Promise.all(e.map(e=>c(e.id).catch(e=>{throw e}))),J(),w(),Y(),O(!1),k(null),H(0),D(null)}catch(e){D(v(e))}},[J,w,Y,D,O,k]),Ae=(0,b.useCallback)(async()=>{try{D(null);let e=W.find(e=>e.isDefault)?.id??W[0]?.id??null,t=W.some(e=>e.id===A)?A:e,n=await f(t?{profileId:t}:{});if(s(n.id)){C(`[브라우저 미리보기] 데스크톱 앱(Tauri)에서만 실제 세션을 시작할 수 있습니다.
`),k(null),O(!1),await Z();return}n.profileId!==A&&j(n.profileId),k(n),O(!1),await Z()}catch(e){D(v(e))}},[C,A,Z,D,j,O,k,W]),je=(0,b.useCallback)(async()=>{if(t){try{await c(t.id)}catch(e){D(v(e));return}k(null)}J(),w(),Y(),O(!1),T(),await Z()},[J,w,Y,T,Z,t,D,O,k]);if(!e)return null;let Me=W.find(e=>e.id===A)?.id??W.find(e=>e.isDefault)?.id??W[0]?.id??``;return(0,x.jsxs)(`section`,{className:`terminal-panel${z?` resizing`:``}`,"aria-label":`터미널 패널`,style:{height:`${R}px`},children:[(0,x.jsx)(`div`,{className:`terminal-resize-handle`,role:`separator`,"aria-label":`터미널 크기 조절`,"aria-orientation":`horizontal`,onMouseDown:e=>{e.preventDefault(),De(e.clientY)},onTouchStart:e=>{e.touches.length!==0&&De(e.touches[0].clientY)},children:(0,x.jsx)(`span`,{className:`terminal-resize-grip`})}),(0,x.jsxs)(`header`,{className:`terminal-header`,children:[(0,x.jsxs)(`div`,{className:`terminal-title`,children:[(0,x.jsx)(a,{size:16}),(0,x.jsx)(`span`,{children:`통합 터미널`}),t?(0,x.jsx)(`small`,{children:t.shell}):null]}),(0,x.jsxs)(`div`,{className:`terminal-actions`,children:[(0,x.jsxs)(`div`,{className:`terminal-profile-control`,children:[(0,x.jsx)(`label`,{htmlFor:`terminal-profile-select`,children:`셸`}),W.length>0?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`select`,{id:`terminal-profile-select`,"aria-label":`터미널 종류 선택`,className:`terminal-profile-select`,value:Me,disabled:ye,onChange:e=>{j(e.target.value)},children:W.map(e=>(0,x.jsx)(`option`,{value:e.id,children:`${e.label} - ${e.shell}${e.isRecommended?` (권장)`:``}`},e.id))}),(0,x.jsx)(`span`,{className:`terminal-profile-hint`,children:be??(t?se:null)})]}):(0,x.jsx)(`span`,{className:`terminal-profile-hint`,children:ye?`셸 조회 중...`:be??`데스크톱 앱에서 셸 감지`})]}),t?null:(0,x.jsx)(`button`,{className:`terminal-btn terminal-btn-text terminal-btn-start`,onClick:()=>{Ae()},"aria-label":`세션 시작`,title:`세션 시작`,type:`button`,children:`세션 시작`}),(0,x.jsx)(`button`,{className:`terminal-btn terminal-btn-text`,onClick:()=>_e(e=>!e),"aria-label":U?`실행 이력 숨기기`:`실행 이력 보기`,title:U?`실행 이력 숨기기`:`실행 이력 보기`,type:`button`,children:`이력`}),(0,x.jsx)(`button`,{className:`terminal-btn`,onClick:Oe,"aria-label":`터미널 출력 지우기`,title:`출력 지우기`,children:(0,x.jsx)(re,{size:14})}),(0,x.jsx)(`button`,{className:`terminal-btn`,onClick:()=>{je()},"aria-label":`터미널 닫기`,title:`닫기`,children:(0,x.jsx)(g,{size:14})})]})]}),(0,x.jsx)(`div`,{className:`terminal-body`,ref:M,children:U?(0,x.jsxs)(`section`,{className:`terminal-history`,role:`region`,"aria-label":`실행 이력`,children:[(0,x.jsxs)(`header`,{className:`terminal-history-header`,children:[(0,x.jsx)(`strong`,{children:`실행 이력`}),(0,x.jsx)(`button`,{type:`button`,className:`terminal-btn terminal-btn-text`,onClick:ue,"aria-label":`실행 이력 지우기`,children:`이력 지우기`})]}),le.length===0?(0,x.jsx)(o,{title:`실행 이력이 없습니다.`,description:`콘텐츠 코드 블록 실행/취소 내역이 이곳에 표시됩니다.`}):(0,x.jsx)(`ul`,{className:`terminal-history-list`,children:le.map(e=>(0,x.jsxs)(`li`,{className:`terminal-history-item ${e.status}`,children:[(0,x.jsxs)(`div`,{className:`terminal-history-meta`,children:[(0,x.jsx)(`span`,{children:e.status===`confirmed`?`실행`:e.status===`cancelled`?`취소`:`실패`}),(0,x.jsx)(`time`,{children:new Date(e.executedAt).toLocaleTimeString()})]}),(0,x.jsx)(`code`,{children:e.command}),e.errorMessage?(0,x.jsx)(`small`,{children:e.errorMessage}):null]},e.id))})]}):(0,x.jsxs)(x.Fragment,{children:[S?(0,x.jsx)(`p`,{className:`terminal-error`,children:S}):null,t||n?(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(ie,{sessionId:t?.id??null,initialOutput:n,outputResetToken:r,fontSize:de,onInput:we,onResize:Ce,onReadyChange:V,onError:Te,onStreamReady:Ee}),!B&&n?(0,x.jsx)(`pre`,{children:n}):null]}):(0,x.jsx)(`p`,{className:`terminal-placeholder`,children:`출력이 없습니다.`})]})}),(0,x.jsxs)(`footer`,{className:`terminal-footer`,children:[(0,x.jsx)(`span`,{children:xe?`브라우저 미리보기`:y?`실행 중...`:`대기 중`}),(0,x.jsx)(`span`,{children:t?t.cwd:xe?`데스크톱 앱에서 실행 가능`:`세션 없음`}),(0,x.jsxs)(`span`,{children:[`활성 세션 `,ge,`/3`]}),(0,x.jsx)(`button`,{type:`button`,className:`terminal-btn terminal-btn-text`,onClick:()=>{ke()},"aria-label":`활성 세션 정리`,children:`세션 정리`})]}),(0,x.jsx)(`style`,{children:`
        .terminal-panel {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          background: #14171c;
          color: #edf1f5;
          border-top: 2px solid #3b424c;
          z-index: 110;
          display: grid;
          grid-template-rows: auto auto 1fr auto;
          box-shadow: 0 -6px 24px rgba(0, 0, 0, 0.36);
        }

        .terminal-panel.resizing {
          user-select: none;
          cursor: ns-resize;
        }

        .terminal-resize-handle {
          height: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #1d2128;
          border-bottom: 1px solid #2e343e;
          cursor: ns-resize;
          touch-action: none;
        }

        .terminal-resize-grip {
          width: 48px;
          height: 3px;
          border-radius: 2px;
          background: #4e5764;
          transition: background 0.15s ease;
        }

        .terminal-resize-handle:hover .terminal-resize-grip {
          background: #9bc6ff;
        }

        .terminal-header,
        .terminal-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          padding: 0.55rem 1rem;
          background: #1d2128;
          border-bottom: 1px solid #2e343e;
          font-size: 0.84rem;
        }

        .terminal-footer {
          border-top: 1px solid #2e343e;
          border-bottom: none;
          color: #9ba5b1;
          font-size: 0.78rem;
          font-variant-numeric: tabular-nums;
        }

        .terminal-title {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #edf1f5;
          font-weight: 600;
        }

        .terminal-title small {
          color: #9bc6ff;
          font-weight: 700;
          font-size: 0.74rem;
          background: #1b2636;
          padding: 0.14rem 0.45rem;
          border-radius: var(--radius-sm);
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
          color: #bac3ce;
          font-size: 0.78rem;
          margin-right: 0.35rem;
        }

        .terminal-profile-control label {
          font-weight: 600;
        }

        .terminal-profile-select {
          min-width: 220px;
          max-width: 280px;
          border: 1px solid #4e5764;
          border-radius: var(--radius-sm);
          background: #14171c;
          color: #edf1f5;
          padding: 0.35rem 0.55rem;
          font: inherit;
        }

        .terminal-profile-select:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .terminal-profile-hint {
          color: #9ba5b1;
        }

        .terminal-btn {
          width: 30px;
          height: 30px;
          border: 1px solid #4e5764;
          border-radius: var(--radius-sm);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background: #14171c;
          color: #bac3ce;
          cursor: pointer;
          transition: background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease;
        }

        .terminal-btn-text {
          width: auto;
          padding: 0 0.55rem;
          font-size: 0.78rem;
          font-weight: 700;
        }

        .terminal-btn-start {
          padding: 0 0.75rem;
          background: #9bc6ff;
          border-color: #9bc6ff;
          color: #111315;
        }

        .terminal-btn-start:hover {
          background: #c2ddff;
          border-color: #c2ddff;
          color: #111315;
        }

        .terminal-btn:hover {
          background: #252a31;
          border-color: #7e8b9b;
          color: #edf1f5;
        }

        .terminal-body {
          position: relative;
          overflow: hidden;
          padding: 0.9rem 1.15rem;
          display: flex;
          flex-direction: column;
          font-family: var(--font-mono);
          font-size: 0.88rem;
        }

        .terminal-body pre {
          margin: 0;
          flex: 1;
          min-height: 0;
          overflow: auto;
          white-space: pre-wrap;
          word-break: break-word;
          color: #edf1f5;
          background: transparent;
          border: 0;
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
          color: #9ba5b1;
        }

        .terminal-error {
          color: #ffb3a7;
          margin-bottom: 0.75rem;
          padding: 0.55rem 0.8rem;
          background: #331e1d;
          border-radius: var(--radius-sm);
          border: 1px solid #ffb3a7;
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
          gap: 0.45rem;
          overflow-y: auto;
        }

        .terminal-history-item {
          border: 1px solid #2e343e;
          border-radius: var(--radius-sm);
          padding: 0.55rem 0.7rem;
          display: grid;
          gap: 0.35rem;
          background: #1a1d21;
        }

        .terminal-history-item.confirmed .terminal-history-meta span {
          color: #8ed9bd;
          font-weight: 700;
        }

        .terminal-history-item.cancelled .terminal-history-meta span {
          color: #f4c76b;
          font-weight: 700;
        }

        .terminal-history-item.failed .terminal-history-meta span {
          color: #ffb3a7;
          font-weight: 700;
        }

        .terminal-history-meta {
          display: flex;
          justify-content: space-between;
          color: #9ba5b1;
          font-size: 0.78rem;
          font-variant-numeric: tabular-nums;
        }

        .terminal-history-item code {
          font-family: var(--font-mono);
          color: #edf1f5;
          background: transparent;
          border: 0;
          padding: 0;
          word-break: break-word;
        }

        .terminal-history-item small {
          color: #ffb3a7;
          font-size: 0.75rem;
        }
      `})]})}export{D as TerminalPanel};