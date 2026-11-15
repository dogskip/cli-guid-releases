const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/vendor-terminal-CBTpblh7.js","assets/rolldown-runtime-COiEfhsA.js","assets/vendor-terminal-BrP-ENHg.css"])))=>i.map(i=>d[i]);
import{i as e}from"./rolldown-runtime-COiEfhsA.js";import{i as t,n}from"./vendor-react-DsnQMmpI.js";import{c as r}from"./vendor-mermaid-parser-B5xpGlJO.js";import{$ as i,G as a,V as o,_ as s,a as c,c as l,d as u,f as ee,g as d,i as f,l as p,n as m,o as h,p as g,q as _,r as te,s as v,t as ne,u as re}from"./index-B0xld0fa.js";import"./vendor-terminal-CBTpblh7.js";var ie=i(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),y=e(t(),1),b=n();function x(e){return e.replace(/\u001b\[200~/g,``).replace(/\u001b\[201~/g,``)}function S(){return Promise.all([r(()=>import(`./vendor-terminal-CBTpblh7.js`).then(e=>e.t),__vite__mapDeps([0,1,2])),r(()=>import(`./vendor-terminal-CBTpblh7.js`).then(e=>e.n),__vite__mapDeps([0,1,2]))]).then(([e,t])=>{let n=e.Terminal,r=t.FitAddon,i=new n({convertEol:!1,disableStdin:!0,fontFamily:`var(--font-mono)`,theme:{background:`#12151e`,foreground:`#e8ecf2`,cursor:`#74c0fc`,cursorAccent:`#12151e`,selectionBackground:`rgba(116, 192, 252, 0.25)`,selectionForeground:`#ffffff`,black:`#1a1d29`,red:`#ff6b6b`,green:`#69db7c`,yellow:`#ffd43b`,blue:`#74c0fc`,magenta:`#da77f2`,cyan:`#66d9e8`,white:`#e8ecf2`,brightBlack:`#5a6078`,brightRed:`#ff8787`,brightGreen:`#8ce99a`,brightYellow:`#ffe066`,brightBlue:`#a5d8ff`,brightMagenta:`#e599f7`,brightCyan:`#99e9f2`,brightWhite:`#ffffff`}}),a=new r;return i.loadAddon(a),{terminal:i,fitAddon:a}})}function ae({sessionId:e,initialOutput:t,outputResetToken:n,fontSize:r,onInput:i,onResize:a,onReadyChange:o,onError:s,onStreamReady:c}){let l=(0,y.useRef)(null),[u,ee]=(0,y.useState)(null),d=(0,y.useRef)(null),f=(0,y.useRef)(null),p=(0,y.useRef)(t),m=(0,y.useRef)(n),h=(0,y.useRef)(t),g=(0,y.useRef)(null),[_,te]=(0,y.useState)(0);p.current=t;let v=(0,y.useCallback)(e=>{l.current=e,e&&ee(e)},[]);return(0,y.useEffect)(()=>{let e=!1;if(u)return S().then(({terminal:t,fitAddon:n})=>{if(e||!l.current)t.dispose();else if(d.current=t,f.current=n,t.options.fontSize=r,t.open(l.current),n.fit(),a?.(t.cols,t.rows),o?.(!0),p.current&&t.write(p.current),h.current=p.current,te(e=>e+1),typeof ResizeObserver<`u`){let e=new ResizeObserver(()=>{n.fit(),a?.(t.cols,t.rows)});e.observe(l.current),g.current=e}}).catch(e=>{o?.(!1),s?.(e)}),()=>{e=!0,g.current?.disconnect(),g.current=null,f.current=null,d.current?.dispose(),d.current=null,c?.(null),o?.(!1)}},[u,s,o,a,c]),(0,y.useEffect)(()=>{d.current&&(d.current.options.fontSize=r,f.current?.fit(),a?.(d.current.cols,d.current.rows))},[r,a]),(0,y.useEffect)(()=>{d.current&&m.current!==n&&(m.current=n,d.current.reset(),p.current&&d.current.write(p.current),h.current=p.current)},[n,_]),(0,y.useEffect)(()=>{if(!d.current)return;if(e){h.current=t;return}if(h.current===t)return;if(!t.startsWith(h.current)){d.current.reset(),t&&d.current.write(t),h.current=t;return}let n=t.slice(h.current.length);d.current.write(n),h.current=t},[t,e,_]),(0,y.useEffect)(()=>{if(!d.current)return;let t=d.current,n=l.current,r=!!(e&&i);if(t.options.disableStdin=!r,!e){c?.(null);return}let a=!1,o=()=>{t.focus()},u=r?t.onData(e=>{let t=x(e);t&&Promise.resolve(i?.(t)).catch(e=>{a||s?.(e)})}):null;return n?.addEventListener(`pointerdown`,o),r&&o(),c?.(e=>{d.current?.write(e)}),()=>{a=!0,n?.removeEventListener(`pointerdown`,o),u?.dispose(),c?.(null)}},[s,i,c,e,_]),(0,b.jsx)(`div`,{className:`terminal-emulator`,ref:v,"data-testid":`terminal-emulator`})}var C=180,oe=320,w=.75,se=75,ce=`다음 세션부터 적용`;function le(e){return e.replace(/(^|[\r\n])[ \t]*\|[ \t]*(?=([\r\n]|$))/g,`$1`)}function T(e){let t=typeof window>`u`?1/0:window.innerHeight,n=Math.floor(t*w);return Math.min(Math.max(e,C),n)}function E(){let{isOpen:e,session:t,outputBuffer:n,outputResetToken:r,isRunning:i,error:x,appendOutput:S,clearOutput:C,closePanel:w,setError:E,setRunning:D,setSession:O,executionHistory:ue,clearExecutionHistory:de}=d(),{terminalFontSize:fe,preferredTerminalProfileId:k,setPreferredTerminalProfileId:A}=o(),j=(0,y.useRef)(null),M=(0,y.useRef)(!0),N=(0,y.useRef)(null),P=(0,y.useRef)(null),pe=(0,y.useRef)(t),me=(0,y.useRef)(null),F=(0,y.useRef)(``),I=(0,y.useRef)(null),[L,R]=(0,y.useState)(()=>T(oe)),[z,B]=(0,y.useState)(!1),[V,he]=(0,y.useState)(!1),[ge,H]=(0,y.useState)(0),[U,_e]=(0,y.useState)(!1),[W,ve]=(0,y.useState)(()=>m()),[ye,G]=(0,y.useState)(!1),[be,K]=(0,y.useState)(null),xe=!t&&n.includes(`[브라우저 미리보기]`);(0,y.useEffect)(()=>{pe.current=t},[t]),(0,y.useEffect)(()=>()=>{M.current=!1},[]);let Se=(0,y.useCallback)(()=>{S(F.current),F.current=``,I.current=null},[S]),Ce=(0,y.useCallback)(e=>{e&&(F.current=`${F.current}${e}`,I.current===null&&(I.current=window.setTimeout(()=>{Se()},se)))},[Se]),q=(0,y.useCallback)(()=>{I.current!==null&&(window.clearTimeout(I.current),I.current=null),F.current=``},[]),J=(0,y.useCallback)(()=>{P.current!==null&&(window.clearTimeout(P.current),P.current=null)},[]),Y=(0,y.useCallback)(()=>{J(),P.current=window.setTimeout(()=>{D(!1),P.current=null},1200)},[J,D]),X=(0,y.useCallback)(async()=>{try{let e=await u();if(!M.current)return;H(e.length)}catch(e){if(!M.current)return;E(v(e))}},[E]);(0,y.useEffect)(()=>()=>{J(),I.current!==null&&(window.clearTimeout(I.current),I.current=null),F.current&&=(S(F.current),``)},[S,J]),(0,y.useEffect)(()=>{if(!e)return;let t=!0,n=null;return h(e=>{if(!t)return;let n=pe.current,r=!!(n&&e.terminalId===n.id);if(!n||r){let t=le(e.data);r&&(D(!0),Y(),me.current?.(t)),Ce(t)}}).then(e=>{n=e}).catch(e=>{E(v(e))}),()=>{t=!1,n?.()}},[e,Ce,Y,E,D]),(0,y.useEffect)(()=>{e||(he(!1),_e(!1),G(!1),K(null))},[e]),(0,y.useEffect)(()=>{if(!e)return;let t=!0;return G(!0),K(W.length>0?ne:null),te(re).then(e=>{if(!t||!M.current||(ve(e.profiles),G(!1),K(e.statusMessage),e.error&&E(v(e.error)),e.profiles.length===0))return;let n=f(e.profiles,k);n&&n!==k&&A(n)}),()=>{t=!1}},[e,k,E,A,W.length]),(0,y.useEffect)(()=>{e&&X()},[e,X,t?.id]),(0,y.useEffect)(()=>{if(!i)J();else return Y(),J},[J,i,Y]),(0,y.useEffect)(()=>{j.current&&!U&&(j.current.scrollTop=j.current.scrollHeight)},[V,n,U]);let we=(0,y.useCallback)((e,n)=>{t&&ee(t.id,e,n).catch(e=>{E(`터미널 크기 조절 실패: ${String(e)}`)})},[t,E]),Te=(0,y.useCallback)(async e=>{if(t)try{x&&E(null),await g(t.id,e)}catch(e){E(v(e))}},[x,t,E]),Ee=(0,y.useCallback)(e=>{E(v(e))},[E]),De=(0,y.useCallback)(e=>{me.current=e},[]);(0,y.useEffect)(()=>{let e=()=>{R(e=>T(e))};return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}},[]);let Z=(0,y.useCallback)(()=>{N.current=null,B(!1)},[]),Q=(0,y.useCallback)(e=>{let t=N.current,n=t.startY-e,r=T(t.initialHeight+n);R(r)},[]);(0,y.useEffect)(()=>{if(!z)return;let e=e=>{Q(e.clientY)},t=e=>{e.touches.length!==0&&Q(e.touches[0].clientY)};return window.addEventListener(`mousemove`,e),window.addEventListener(`touchmove`,t,{passive:!0}),window.addEventListener(`mouseup`,Z),window.addEventListener(`touchend`,Z),()=>{window.removeEventListener(`mousemove`,e),window.removeEventListener(`touchmove`,t),window.removeEventListener(`mouseup`,Z),window.removeEventListener(`touchend`,Z)}},[Q,z,Z]);let $=(0,y.useCallback)(e=>{N.current={startY:e,initialHeight:L},B(!0)},[L]),Oe=(0,y.useCallback)(()=>{q(),C()},[q,C]),ke=(0,y.useCallback)(async()=>{try{let e=await u();await Promise.all(e.map(e=>l(e.id).catch(e=>{throw e}))),q(),C(),J(),D(!1),O(null),H(0),E(null)}catch(e){E(v(e))}},[q,C,J,E,D,O]),Ae=(0,y.useCallback)(async()=>{try{E(null);let e=W.find(e=>e.isDefault)?.id??W[0]?.id??null,t=W.some(e=>e.id===k)?k:e,n=await p(t?{profileId:t}:{});if(c(n.id)){S(`[브라우저 미리보기] 데스크톱 앱(Tauri)에서만 실제 세션을 시작할 수 있습니다.
`),O(null),D(!1),await X();return}n.profileId!==k&&A(n.profileId),O(n),D(!1),await X()}catch(e){E(v(e))}},[S,k,X,E,A,D,O,W]),je=(0,y.useCallback)(async()=>{if(t){try{await l(t.id)}catch(e){E(v(e));return}O(null)}q(),C(),J(),D(!1),w(),await X()},[q,C,J,w,X,t,E,D,O]);if(!e)return null;let Me=W.find(e=>e.id===k)?.id??W.find(e=>e.isDefault)?.id??W[0]?.id??``;return(0,b.jsxs)(`section`,{className:`terminal-panel${z?` resizing`:``}`,"aria-label":`터미널 패널`,style:{height:`${L}px`},children:[(0,b.jsx)(`div`,{className:`terminal-resize-handle`,role:`separator`,"aria-label":`터미널 크기 조절`,"aria-orientation":`horizontal`,onMouseDown:e=>{e.preventDefault(),$(e.clientY)},onTouchStart:e=>{e.touches.length!==0&&$(e.touches[0].clientY)},children:(0,b.jsx)(`span`,{className:`terminal-resize-grip`})}),(0,b.jsxs)(`header`,{className:`terminal-header`,children:[(0,b.jsxs)(`div`,{className:`terminal-title`,children:[(0,b.jsx)(_,{size:16}),(0,b.jsx)(`span`,{children:`통합 터미널`}),t?(0,b.jsx)(`small`,{children:t.shell}):null]}),(0,b.jsxs)(`div`,{className:`terminal-actions`,children:[(0,b.jsxs)(`div`,{className:`terminal-profile-control`,children:[(0,b.jsx)(`label`,{htmlFor:`terminal-profile-select`,children:`셸`}),W.length>0?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(`select`,{id:`terminal-profile-select`,"aria-label":`터미널 종류 선택`,className:`terminal-profile-select`,value:Me,disabled:ye,onChange:e=>{A(e.target.value)},children:W.map(e=>(0,b.jsx)(`option`,{value:e.id,children:`${e.label} - ${e.shell}${e.isRecommended?` (권장)`:``}`},e.id))}),(0,b.jsx)(`span`,{className:`terminal-profile-hint`,children:be??(t?ce:null)})]}):(0,b.jsx)(`span`,{className:`terminal-profile-hint`,children:ye?`셸 조회 중...`:be??`데스크톱 앱에서 셸 감지`})]}),t?null:(0,b.jsx)(`button`,{className:`terminal-btn terminal-btn-text terminal-btn-start`,onClick:()=>{Ae()},"aria-label":`세션 시작`,title:`세션 시작`,type:`button`,children:`세션 시작`}),(0,b.jsx)(`button`,{className:`terminal-btn terminal-btn-text`,onClick:()=>_e(e=>!e),"aria-label":U?`실행 이력 숨기기`:`실행 이력 보기`,title:U?`실행 이력 숨기기`:`실행 이력 보기`,type:`button`,children:`이력`}),(0,b.jsx)(`button`,{className:`terminal-btn`,onClick:Oe,"aria-label":`터미널 출력 지우기`,title:`출력 지우기`,children:(0,b.jsx)(ie,{size:14})}),(0,b.jsx)(`button`,{className:`terminal-btn`,onClick:()=>{je()},"aria-label":`터미널 닫기`,title:`닫기`,children:(0,b.jsx)(a,{size:14})})]})]}),(0,b.jsx)(`div`,{className:`terminal-body`,ref:j,children:U?(0,b.jsxs)(`section`,{className:`terminal-history`,role:`region`,"aria-label":`실행 이력`,children:[(0,b.jsxs)(`header`,{className:`terminal-history-header`,children:[(0,b.jsx)(`strong`,{children:`실행 이력`}),(0,b.jsx)(`button`,{type:`button`,className:`terminal-btn terminal-btn-text`,onClick:de,"aria-label":`실행 이력 지우기`,children:`이력 지우기`})]}),ue.length===0?(0,b.jsx)(s,{title:`실행 이력이 없습니다.`,description:`콘텐츠 코드 블록 실행/취소 내역이 이곳에 표시됩니다.`}):(0,b.jsx)(`ul`,{className:`terminal-history-list`,children:ue.map(e=>(0,b.jsxs)(`li`,{className:`terminal-history-item ${e.status}`,children:[(0,b.jsxs)(`div`,{className:`terminal-history-meta`,children:[(0,b.jsx)(`span`,{children:e.status===`confirmed`?`실행`:e.status===`cancelled`?`취소`:`실패`}),(0,b.jsx)(`time`,{children:new Date(e.executedAt).toLocaleTimeString()})]}),(0,b.jsx)(`code`,{children:e.command}),e.errorMessage?(0,b.jsx)(`small`,{children:e.errorMessage}):null]},e.id))})]}):(0,b.jsxs)(b.Fragment,{children:[x?(0,b.jsx)(`p`,{className:`terminal-error`,children:x}):null,t||n?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(ae,{sessionId:t?.id??null,initialOutput:n,outputResetToken:r,fontSize:fe,onInput:Te,onResize:we,onReadyChange:he,onError:Ee,onStreamReady:De}),!V&&n?(0,b.jsx)(`pre`,{children:n}):null]}):(0,b.jsx)(`p`,{className:`terminal-placeholder`,children:`출력이 없습니다.`})]})}),(0,b.jsxs)(`footer`,{className:`terminal-footer`,children:[(0,b.jsx)(`span`,{children:xe?`브라우저 미리보기`:i?`실행 중...`:`대기 중`}),(0,b.jsx)(`span`,{children:t?t.cwd:xe?`데스크톱 앱에서 실행 가능`:`세션 없음`}),(0,b.jsxs)(`span`,{children:[`활성 세션 `,ge,`/3`]}),(0,b.jsx)(`button`,{type:`button`,className:`terminal-btn terminal-btn-text`,onClick:()=>{ke()},"aria-label":`활성 세션 정리`,children:`세션 정리`})]}),(0,b.jsx)(`style`,{children:`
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
      `})]})}export{E as TerminalPanel};