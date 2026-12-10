/**
 * Generates T3 Code custom CSS derived directly from Fable's layout,
 * native `--glass-*` variables, and subtle elevation system, using
 * `var(--theme-background-image)` plus a subtle blur veil behind text.
 */

export function buildThemeCss(theme) {
  const f = theme.fable;

  return `.dark{--s:inset 0 -14px 22px -16px ${f.glow}8c,inset 0 1px 0 #ffffff0a}` +
`.dark[data-theme-id]{--primary:${f.primary}!important;--primary-foreground:#0f0d10!important;--accent:${f.mid}24!important;--accent-foreground:#f0ebe4!important}` +
`.dark,.dark [data-app-sidebar],.dark [data-workspace-area=settings-nav]{--sidebar-row-hover:${f.light}14!important;--sidebar-row-active:${f.light}1f!important;--sidebar-row-selected:${f.mid}29!important}` +
`.dark [data-slot=sidebar-wrapper]{background:#000;isolation:isolate}` +
`.dark [data-slot=sidebar-wrapper]::before{content:"";position:fixed;inset:-8px;z-index:-2;pointer-events:none;background-image:var(--theme-background-image);background-size:cover;background-position:center;background-repeat:no-repeat;will-change:transform,filter}` +
`.dark [data-slot=sidebar-wrapper]:has([data-chat-canvas] .messages-timeline-scroll)::before{filter:blur(${f.chatBlurPx}px)}` +
`.dark [data-slot=sidebar-wrapper]:has([data-chat-canvas] .messages-timeline-scroll)::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(180deg,${f.headerVeil} 0,${f.headerVeil} var(--workspace-topbar-height,52px),#0000 var(--workspace-topbar-height,52px)) right top/var(--desktop-window-right-resize-inset,0px) 100% no-repeat,${f.chatVeilEdge}}` +
`.dark [data-slot=sidebar-wrapper]:has([data-settings-page-scroll])::before{filter:blur(3.5px)}` +
`.dark [data-slot=sidebar-wrapper]:has([data-settings-page-scroll])::after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:${f.settingsVeil}}` +
`.dark [data-chat-canvas]{background:#0000!important}` +
`.dark [data-chat-canvas]:has(.messages-timeline-scroll){background:linear-gradient(90deg,#0000 0%,${f.chatVeilCenterOverlay} 18%,${f.chatVeilCenterOverlay} 82%,#0000 100%)!important}` +
`.dark [data-chat-canvas] [data-timeline-row-kind]{text-shadow:0 1px 2px #000000a6}` +
`.dark [data-chat-canvas] .chat-markdown{text-shadow:0 1px 3px #000000bf,0 0 10px #00000073}` +
`.dark [data-chat-canvas] .chat-markdown-codeblock,.dark [data-chat-canvas] [data-user-message-bubble]{text-shadow:none}` +
`.dark [data-workspace-area=panel],.dark [data-workspace-area=pull-requests]{background:${f.panelVeil}!important;backdrop-filter:blur(6px)!important;-webkit-backdrop-filter:blur(6px)!important;border-color:#ffffff12!important}` +
`.dark [data-slot=dialog-popup][data-app-modal]{background:${f.panelVeil}!important;backdrop-filter:blur(10px) saturate(110%)!important;-webkit-backdrop-filter:blur(10px) saturate(110%)!important;border-color:#ffffff12!important}` +
`.dark [data-slot=dialog-popup][data-app-modal]>*{image-rendering:auto}` +
`.dark [data-slot=sidebar-inset],.dark [data-slot=sidebar-inset]>div,.dark [data-chat-canvas] [data-workspace-area=conversation],.dark [data-chat-canvas] [data-timeline-loading],.dark [data-chat-canvas] .messages-timeline-scroll,.dark [data-chat-canvas] [data-chat-composer-form],.dark [data-workspace-area=panel] [class~=bg-background],.dark [data-workspace-area=panel] [class~=bg-card],.dark [data-workspace-area=pull-requests] header{background-color:#0000!important;background-image:none!important}` +
`.dark [data-settings-page-scroll]{background:#0000!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}` +
`.dark [data-slot=sidebar-container]{border-right-color:${f.sidebarBorder}!important}` +
`.dark [data-slot=sidebar-inner]{background-color:color-mix(in srgb,${f.sidebarBase} max(22%,var(--glass-opacity) * 1.9 - 90%),#0000)!important;background-image:none!important;backdrop-filter:blur(var(--glass-blur)) saturate(var(--glass-saturation))}` +
`.dark [data-thread-item] [aria-current=page]{background:linear-gradient(90deg,${f.mid}52,${f.deep}1f 60%,${f.deep}00)!important;box-shadow:var(--s)!important;border-color:#0000!important;border-radius:10px!important}` +
`.dark [data-chat-header]{background:${f.headerVeil}!important}` +
`.dark [data-chat-column]:not(:has(.messages-timeline-scroll)) [data-chat-header]{background:#0000!important}` +
`.dark [data-chat-canvas]:not(:has(.messages-timeline-scroll)) [data-chat-composer-stack]::after{content:"";position:absolute;left:50%;top:0;width:min(60vw,760px);height:min(46vh,420px);transform:translate(-50%,-92%);z-index:-2;background:radial-gradient(closest-side,#000000b8,#00000066 55%,#0000);pointer-events:none}` +
`.dark [data-user-message-bubble]{background:linear-gradient(90deg,${f.mid}3d,${f.deep}1a 60%,${f.deep}0a),${f.sidebarBase}9e!important;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);box-shadow:var(--s)!important;border-radius:14px!important}` +
`.dark [data-slot=composer-shell]::before{background-image:linear-gradient(100deg,${f.mid}1a,${f.deep}08 55%,#0000 80%)}` +
`.dark [data-chat-canvas]:not(:has(.messages-timeline-scroll)) [data-slot=composer-host]::before{background-color:color-mix(in srgb,${f.composerBase} max(62%,var(--glass-opacity)),#0000)!important}` +
`.dark [data-chat-canvas]:has(.messages-timeline-scroll) [data-slot=composer-shell]::before,.dark [data-chat-canvas]:not(:has(.messages-timeline-scroll)) [data-slot=composer-host]::before{background-image:linear-gradient(90deg,${f.mid}30,${f.deep}12 60%,${f.deep}05)!important;box-shadow:inset 0 -18px 28px -20px ${f.composerWarm}66,inset 0 1px 0 #ffffff0d}` +
`.dark [data-slot=composer-context-strip]{background:#0000!important;backdrop-filter:none!important;box-shadow:none!important;border:0!important}` +
`.dark [data-thread-details-card]{background-image:linear-gradient(135deg,${f.mid}24,${f.deep}0a 55%,#0000 85%)!important;border-color:${f.light}17!important;box-shadow:0 18px 40px -26px ${f.glow}73!important}` +
`.dark [data-workspace-area=settings-nav]{background:#00000047!important;border-color:#ffffff0f!important}` +
`.dark [data-workspace-area=settings-nav] [data-slot=sidebar-menu-button][data-active=true]{background:linear-gradient(90deg,${f.mid}47,${f.deep}1a 60%,${f.deep}08)!important;box-shadow:var(--s)!important}` +
`.dark [data-slot=toggle][aria-pressed=true],.dark [data-slot=switch][data-checked]{background:linear-gradient(90deg,${f.mid}8c,${f.deep}33),${f.controlBase}!important;box-shadow:inset 0 -8px 14px -10px ${f.bright}cc,inset 0 1px 0 #ffffff14!important;border-color:#0000!important}` +
`.dark [data-slot=toggle][aria-pressed=true],.dark [data-environment-identification=pill]{background:linear-gradient(90deg,${f.mid}4c,${f.deep}1a),${f.controlBase}!important;color:#e8e2da;box-shadow:inset 0 -8px 14px -10px ${f.glow}99,inset 0 1px 0 #ffffff14!important}` +
`.dark [data-chat-composer-form] button[class~=bg-message-action]:not(:disabled),.dark [data-chat-composer-form] button[class~="bg-destructive/90"]{background:radial-gradient(100% 60% at 50% 0%,#ffffff1f,#0000 70%),linear-gradient(150deg,var(--k)),${f.controlBase}!important;box-shadow:inset 0 1px 0 #ffffff26,inset 0 -8px 14px -10px var(--kg),0 0 0 1px var(--kr),0 4px 14px -6px var(--kg)!important;color:#f0ebe4!important;--k:${f.mid}80,${f.deep}26 60%,${f.deep}26;--kg:${f.bright}cc;--kr:${f.light}33}` +
`.dark [data-chat-composer-form] button[class~="bg-destructive/90"]{--k:#e0648f80,#e0648f26 60%,#a8325e26;--kg:#ff7aa6cc;--kr:#ff9ebf33}` +
`.dark [data-slot=switch-thumb]{background:#e8e2da!important}` +
`.dark [data-slot=popover-popup],.dark [data-slot=menu-popup]{background:linear-gradient(160deg,${f.mid}1f,#0000 45%),color-mix(in srgb,${f.popoverBase} var(--glass-opacity),#0000)!important;border-color:${f.light}1f!important;box-shadow:inset 0 1px 0 #ffffff0f,0 24px 60px -20px #000000e6!important}` +
`.dark [data-app-modal] [style*="d) 30%"]{background-color:${f.dark}!important}` +
`.dark [data-app-modal] [style*="d) 60%"]{background-color:${f.primary}!important}` +
`.dark [data-app-modal] [style*="d) 72%"]{background-color:${f.bright}!important}`;
}
