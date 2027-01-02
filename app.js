const runtimeStyle = document.createElement("style");
runtimeStyle.textContent = `
  .top-row { display: grid; gap: 8px; justify-items: center; }
  .nav-row, .stage-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 8px; }
  .game-wordmark { text-align: center; color: #5f4525; font-family: Georgia, "Times New Roman", serif; font-size: 0.98rem; line-height: 1; letter-spacing: 0.16em; font-weight: 800; text-transform: uppercase; margin-bottom: 2px; opacity: 0.88; }
  .stage-btn.locked { color: #8b94a7; }
  .stage-btn.unlocked-pulse { animation: hardUnlockPulse 1s ease-in-out infinite; box-shadow: 0 0 0 0 rgba(17, 24, 39, 0.2); }
  @keyframes hardUnlockPulse {
    0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(17, 24, 39, 0.24); }
    50% { transform: scale(1.06); box-shadow: 0 0 0 8px rgba(17, 24, 39, 0.05); }
    100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(17, 24, 39, 0); }
  }
  .top-action.active, .stage-btn.active { background: #111827; color: #fff; border-color: #111827; }
  .top h1, #subtitle, #summary { display: none !important; }
  .hud { display: grid; gap: 8px; justify-items: start; }
  .timer-wrap { display: grid; gap: 6px; width: min(220px, 100%); }
  .timer-wrap[hidden] { display: none; }
  .timer-label { font-size: 0.85rem; font-weight: 900; color: #7a5a35; letter-spacing: 0.02em; }
  .timer-bar { width: 100%; height: 10px; border-radius: 999px; overflow: hidden; background: #eadfc9; border: 1px solid rgba(122, 90, 53, 0.18); }
  .timer-fill { width: 100%; height: 100%; background: linear-gradient(90deg, #f59e0b 0%, #d97706 100%); transform-origin: left center; transition: transform 120ms linear, background 120ms linear; }
  .top { padding-top: 2px; }
  .top-row { justify-content: center; }
  .launch-screen {
    position: fixed;
    inset: 0;
    background:
      radial-gradient(circle at top, rgba(255,255,255,0.72) 0, transparent 34%),
      linear-gradient(180deg, #f7f0df 0%, #efe3cb 52%, #e6d5b7 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    z-index: 4200;
  }
  .launch-screen[hidden] { display: none; }
  .launch-card {
    width: min(420px, 100%);
    display: grid;
    gap: 18px;
    justify-items: center;
    text-align: center;
    color: #111827;
  }
  .launch-mark {
    width: 190px;
    height: 170px;
    position: relative;
    filter: drop-shadow(0 18px 30px rgba(91, 59, 24, 0.10));
  }
  .launch-circle {
    position: absolute;
    width: 108px;
    height: 108px;
    border-radius: 50%;
    border: 6px solid #5b3820;
    background: rgba(255, 250, 240, 0.18);
  }
  .launch-circle-a {
    top: 2px;
    left: 41px;
  }
  .launch-circle-b {
    left: 10px;
    top: 60px;
  }
  .launch-circle-c {
    right: 10px;
    top: 60px;
  }
  .launch-title { display: none; }
  .launch-wordmark {
    color: #231815;
    font-family: Georgia, "Times New Roman", serif;
    font-size: clamp(2.3rem, 6vw, 3.2rem);
    line-height: 0.9;
    letter-spacing: 0.01em;
    font-weight: 800;
    text-align: center;
    text-transform: uppercase;
    margin-top: -4px;
  }  .launch-copy {
    max-width: 28ch;
    color: #5f4525;
    font-size: 1.05rem;
    line-height: 1.45;
    font-weight: 700;
  }
  .launch-actions {
    width: min(240px, 100%);
    display: grid;
    gap: 18px;
  }
  .launch-primary, .launch-secondary {
    min-height: 58px;
    border-radius: 999px;
    font-size: 1.02rem;
    font-weight: 800;
  }
  .launch-primary {
    background: #51341f;
    color: #fffaf0;
    border: 1px solid #51341f;
  }
  .launch-secondary {
    background: rgba(255,249,240,0.62);
    color: #51341f;
    border: 1px solid rgba(81, 52, 31, 0.34);
  }
  .launch-meta {
    display: grid;
    gap: 4px;
    color: #5f4525;
  }
  .launch-date {
    font-size: 1.1rem;
    font-weight: 700;
  }
  .launch-number {
    font-size: 0.98rem;
    font-weight: 700;
    color: #7a5a35;
  }
  #undo-btn { background: linear-gradient(180deg, #fffdf8 0%, #f5ead7 100%); color: #162033; }
  #undo-btn:disabled { background: linear-gradient(180deg, #f4eee3 0%, #ede3d2 100%); color: #6b7280; }
  .archive-list, .badge-list { display: grid; gap: 10px; }
  .archive-item, .badge-item { border: 1px solid #e8e0d3; border-radius: 16px; background: #faf6ee; padding: 12px; display: grid; gap: 6px; text-align: left; }
  .archive-item { position: relative; overflow: hidden; transition: transform 140ms ease, box-shadow 140ms ease, border-color 140ms ease; }
  .archive-item:hover { transform: translateY(-1px); box-shadow: 0 10px 20px rgba(15, 23, 42, 0.08); }
  .archive-item.complete { background: linear-gradient(180deg, #f2fbf4 0%, #e5f7ea 100%); border-color: #9fd0ab; box-shadow: inset 0 0 0 1px rgba(86, 170, 102, 0.12); }
  .archive-item.failed { background: linear-gradient(180deg, #fff3f1 0%, #fde5e1 100%); border-color: #e6b0a9; box-shadow: inset 0 0 0 1px rgba(220, 38, 38, 0.08); }
  .archive-item.open { background: #faf6ee; }
  .archive-item-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .archive-status { display: inline-flex; align-items: center; gap: 6px; border-radius: 999px; padding: 5px 10px; font-size: 0.72rem; font-weight: 900; letter-spacing: 0.03em; text-transform: uppercase; white-space: nowrap; }
  .archive-status.complete { background: rgba(34, 197, 94, 0.14); color: #166534; }
  .archive-status.failed { background: rgba(239, 68, 68, 0.12); color: #b91c1c; }
  .archive-status.open { background: rgba(148, 163, 184, 0.12); color: #526074; }
  .archive-date, .badge-title { font-size: 0.88rem; font-weight: 900; color: #162033; }
  .archive-meta, .badge-copy { font-size: 0.84rem; color: #4b5563; line-height: 1.35; }
  .archive-item.complete .archive-date { color: #14532d; }
  .archive-item.failed .archive-date { color: #991b1b; }
  .archive-item.complete .archive-meta { color: #2f5d3a; }
  .archive-item.failed .archive-meta { color: #7f1d1d; }
  .archive-card { width: min(560px, 100%); }
  .archive-toolbar { display: grid; grid-template-columns: 48px minmax(0, 1fr) 48px; gap: 10px; align-items: center; }
  .archive-nav { min-height: 48px; padding: 0; font-size: 1.6rem; line-height: 1; border-radius: 999px; }
  .archive-month-label { min-height: 48px; border: 1px solid #d8cfbe; border-radius: 16px; background: #fffdf8; display: grid; place-items: center; font-size: 1.18rem; font-weight: 900; color: #162033; }
  .archive-weekdays { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; padding: 0 4px; }
  .archive-weekdays div { text-align: center; font-size: 0.74rem; font-weight: 900; letter-spacing: 0.04em; text-transform: uppercase; color: #8a8f99; }
  .archive-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 10px 8px; }
  .archive-day-spacer { min-height: 82px; }
  .archive-day { border: none; background: transparent; box-shadow: none; padding: 0; display: grid; justify-items: center; gap: 6px; border-radius: 16px; }
  .archive-day:hover { transform: none; box-shadow: none; }
  .archive-day:disabled { opacity: 1; cursor: default; }
  .archive-day-number { font-size: 0.78rem; font-weight: 900; color: #7b818b; line-height: 1; }
  .archive-day.muted .archive-day-number { color: #c0c4cc; }
  .archive-marker { width: 42px; height: 36px; display: grid; place-items: center; }
  .archive-venn { position: relative; width: 34px; height: 28px; }
  .archive-venn-circle { position: absolute; width: 18px; height: 18px; border-radius: 999px; border: 2px solid #c9c2b6; background: transparent; }
  .archive-venn-circle.a { top: 0; left: 8px; }
  .archive-venn-circle.b { left: 0; top: 10px; }
  .archive-venn-circle.c { right: 0; top: 10px; }
  .archive-day.open .archive-venn-circle { border-color: #cfc7bb; background: rgba(255, 253, 248, 0.35); }
  .archive-day.failed .archive-venn-circle { border-color: #dc2626; background: rgba(248, 113, 113, 0.38); }
  .archive-day.complete .archive-venn-circle.a { border-color: #5b74a8; background: rgba(155, 188, 236, 0.92); }
  .archive-day.complete .archive-venn-circle.b { border-color: #b54f88; background: rgba(233, 172, 203, 0.92); }
  .archive-day.complete .archive-venn-circle.c { border-color: #56a774; background: rgba(191, 237, 194, 0.95); }
  .archive-day.todayish .archive-day-number { color: #162033; }
  .badge-item.locked { opacity: 0.6; }
  .pill-row { display: flex; flex-wrap: wrap; gap: 6px; }
  .mini-pill { border-radius: 999px; border: 1px solid #d8cfbe; background: #fffdf8; padding: 4px 8px; font-size: 0.72rem; font-weight: 900; color: #435066; }
  .modal-overlay { position: fixed; top: 0; right: 0; bottom: 0; left: 0; inset: 0; background: rgba(22, 32, 51, 0.52); display: flex; align-items: center; justify-content: center; padding: 18px; z-index: 4000; overflow-y: auto; -webkit-overflow-scrolling: touch; }
  .modal-overlay[hidden] { display: none; }
  .modal-card { width: min(420px, 100%); max-height: calc(100vh - 36px); max-height: calc(100dvh - 36px); overflow-y: auto; -webkit-overflow-scrolling: touch; background: #fffdf8; border: 1px solid #d8cfbe; border-radius: 22px; padding: 18px; box-shadow: 0 20px 40px rgba(15, 23, 42, 0.18); display: grid; gap: 12px; }
  .dc-streak { text-align: center; display: grid; gap: 2px; }
  .dc-streak[hidden] { display: none; }
  .dc-streak-count { font-size: 1.05rem; font-weight: 900; color: #b45309; letter-spacing: 0.02em; }
  .dc-streak-note { font-size: 0.8rem; color: #64748b; font-weight: 700; }
  .dc-streak-earned { color: #0f766e; }
  .dc-panel { border: 1px solid #e8e0d3; border-radius: 16px; padding: 10px 12px; background: linear-gradient(180deg, #fffdf8 0%, #f7efe2 100%); display: grid; gap: 6px; text-align: center; }
  .dc-panel[hidden] { display: none; }
  .dc-kicker { font-size: 0.68rem; font-weight: 900; letter-spacing: 0.12em; text-transform: uppercase; color: #8a6a3d; }
  .dc-teaser-line { font-size: 0.95rem; color: #162033; }
  .dc-teaser-time { font-size: 0.78rem; color: #64748b; font-weight: 700; }
  .dc-saveapp-copy, .dc-reminder-copy { font-size: 0.86rem; line-height: 1.4; color: #435066; }
  .dc-saveapp-btn { justify-self: center; padding-inline: 18px; }
  .dc-reminder-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 8px; }
  .dc-reminder-row input { min-width: 0; font-size: 16px; padding: 9px 11px; border: 1px solid #cfc3ad; border-radius: 12px; background: #fff; color: #162033; }
  .dc-reminder-status, .submit-status { font-size: 0.8rem; color: #435066; min-height: 1em; }
  .dc-submit-link, .business-contact a[data-open-submit] { text-align: center; font-size: 0.82rem; color: #475569; text-decoration: underline; text-underline-offset: 3px; }
  .feature-ribbon { display: grid; justify-items: center; gap: 4px; margin: -2px 0 2px; }
  .feature-ribbon[hidden] { display: none; }
  .ribbon-tags { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
  .ribbon-tag { border-radius: 999px; padding: 3px 10px; font-size: 0.68rem; font-weight: 900; letter-spacing: 0.08em; text-transform: uppercase; }
  .ribbon-theme { background: #2f2118; color: #f1e7d2; }
  .ribbon-sunday { background: #b45309; color: #fffbeb; }
  .ribbon-credit { font-size: 0.74rem; font-style: italic; color: #64748b; }
  .submit-card { text-align: left; }
  .submit-form { display: grid; gap: 8px; }
  .submit-form label { display: grid; gap: 3px; font-size: 0.74rem; font-weight: 800; color: #435066; }
  .submit-form input, .submit-form textarea { font: inherit; font-size: 16px; font-weight: 500; padding: 8px 10px; border: 1px solid #cfc3ad; border-radius: 10px; background: #fff; color: #162033; min-width: 0; }
  .submit-row3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; }
  .submit-optional { font-weight: 500; color: #94a3b8; }
  @media (max-width: 380px) { .submit-row3 { grid-template-columns: 1fr; } }
  .modal-card h2 { margin: 0; font-size: 1.4rem; letter-spacing: 0.03em; text-align: center; }
  .modal-copy { color: #435066; font-size: 0.94rem; line-height: 1.45; text-align: center; }
  .modal-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .modal-primary { background: #111827; color: #fff; border-color: #111827; }
  .tile-info-modal-card { width: min(420px, 100%); max-height: min(82vh, 720px); overflow-y: auto; padding: 18px; box-shadow: 0 20px 40px rgba(15, 23, 42, 0.18); }
  .tile-info-modal-head { display: flex; align-items: start; justify-content: space-between; gap: 12px; }
  .tile-info-modal-copy { display: grid; gap: 6px; min-width: 0; }
  .tile-info-modal-card .tile-info-title { font-size: 1.06rem; }
  .tile-info-close { min-height: 40px; padding-inline: 14px; white-space: nowrap; }
  .difficulty-panel { border: 1px solid #e3d8c6; border-radius: 18px; background: linear-gradient(180deg, #fffcf5 0%, #f7efe0 100%); padding: 12px; display: grid; gap: 10px; }
  .difficulty-panel[hidden] { display: none; }
  .difficulty-kicker { font-size: 0.72rem; font-weight: 900; letter-spacing: 0.08em; text-transform: uppercase; text-align: center; color: #7a5a35; }
  .difficulty-grid { display: grid; gap: 8px; }
  .difficulty-item { border: 1px solid rgba(216, 207, 190, 0.82); border-radius: 14px; background: rgba(255, 255, 255, 0.72); padding: 10px; display: grid; gap: 6px; }
  .difficulty-head { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .difficulty-label { font-size: 0.82rem; font-weight: 900; color: #162033; }
  .difficulty-rate { font-size: 1.25rem; font-weight: 900; color: #162033; line-height: 1; }
  .difficulty-meta { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
  .difficulty-note { font-size: 0.78rem; color: #5a6476; line-height: 1.25; }
  .difficulty-meter { display: inline-flex; align-items: center; gap: 5px; }
  .difficulty-dot { width: 14px; height: 14px; border-radius: 999px; border: 2px solid #d4ccbf; background: transparent; }
  .difficulty-dot.filled.easy-a { border-color: #8b5cf6; background: rgba(168, 85, 247, 0.72); }
  .difficulty-dot.filled.easy-b { border-color: #10b981; background: rgba(16, 185, 129, 0.72); }
  .difficulty-dot.filled.easy-c { border-color: #3b82f6; background: rgba(59, 130, 246, 0.72); }
  .difficulty-dot.filled.medium-a { border-color: #0ea5e9; background: rgba(14, 165, 233, 0.72); }
  .difficulty-dot.filled.medium-b { border-color: #14b8a6; background: rgba(20, 184, 166, 0.72); }
  .difficulty-dot.filled.medium-c { border-color: #f59e0b; background: rgba(245, 158, 11, 0.72); }
  .difficulty-dot.filled.hard-a { border-color: #d97706; background: rgba(245, 158, 11, 0.72); }
  .difficulty-dot.filled.hard-b { border-color: #ef4444; background: rgba(239, 68, 68, 0.72); }
  .difficulty-dot.filled.hard-c { border-color: #a855f7; background: rgba(168, 85, 247, 0.72); }
  .difficulty-tier { font-size: 0.78rem; font-weight: 900; color: #7a5a35; white-space: nowrap; }
  .celebration-lights { display: flex; justify-content: center; gap: 10px; padding-top: 4px; }
  .celebration-lights span { width: 10px; height: 10px; border-radius: 999px; background: #f59e0b; box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.35); animation: celebrationGlow 1.4s ease-in-out infinite; }
  .celebration-lights span:nth-child(2) { background: #10b981; animation-delay: 0.16s; }
  .celebration-lights span:nth-child(3) { background: #3b82f6; animation-delay: 0.32s; }
  .celebration-lights span:nth-child(4) { background: #ec4899; animation-delay: 0.48s; }
  .celebration-lights span:nth-child(5) { background: #f59e0b; animation-delay: 0.64s; }
  @keyframes celebrationGlow {
    0%, 100% { transform: translateY(0) scale(0.92); box-shadow: 0 0 0 0 rgba(245, 158, 11, 0.14); opacity: 0.82; }
    50% { transform: translateY(-4px) scale(1.18); box-shadow: 0 0 18px 4px rgba(245, 158, 11, 0.26); opacity: 1; }
  }
  .miss-lights { display: flex; justify-content: center; gap: 10px; padding-top: 4px; }
  .miss-lights span { width: 10px; height: 10px; border-radius: 999px; background: #ef4444; box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.2); animation: missGlow 1.8s ease-in-out infinite; }
  .miss-lights span:nth-child(2) { background: #f97316; animation-delay: 0.18s; }
  .miss-lights span:nth-child(3) { background: #94a3b8; animation-delay: 0.36s; }
  .miss-lights span:nth-child(4) { background: #f97316; animation-delay: 0.54s; }
  .miss-lights span:nth-child(5) { background: #ef4444; animation-delay: 0.72s; }
  @keyframes missGlow {
    0%, 100% { transform: translateY(0) scale(0.94); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.1); opacity: 0.7; }
    50% { transform: translateY(-2px) scale(1.08); box-shadow: 0 0 12px 2px rgba(239, 68, 68, 0.18); opacity: 0.92; }
  }
  .slot.wrong .tile { background: #fee2e2; border-color: #dc2626; box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.12); }
  .circle.wrong-circle { border-color: #dc2626 !important; background: rgba(239, 68, 68, 0.12) !important; }
  .slot.wrong::before, .slot.wrong::after { background: #dc2626; }
  #slot-S1.revealed .tile { background: #efd9f8; border-color: #a855f7; }
  #slot-S2.revealed .tile { background: #dff5ec; border-color: #10b981; }
  #slot-S3.revealed .tile { background: #dbeafe; border-color: #3b82f6; }
  #slot-S4.revealed .tile { background: #fde7bf; border-color: #d97706; }
  .tile.inspectable { cursor: pointer; position: relative; }
  .tile.inspectable::after { content: "?"; position: absolute; top: -7px; right: -7px; width: 18px; height: 18px; border-radius: 999px; display: grid; place-items: center; border: 1px solid rgba(122, 90, 53, 0.3); background: #fffdf8; color: #7a5a35; font-size: 0.74rem; font-weight: 900; box-shadow: 0 2px 6px rgba(15, 23, 42, 0.08); }
  .tile.inspecting { box-shadow: 0 0 0 3px rgba(17, 24, 39, 0.14), 0 12px 20px rgba(15, 23, 42, 0.12); transform: translateY(-1px); }
`;
document.head.appendChild(runtimeStyle);
runtimeStyle.textContent += `
  .badge-list { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .badge-item { background: #fffdf8; text-align: center; gap: 8px; padding: 12px 10px; }
  .badge-item .pill-row { justify-content: center; }
  .badge-item.unlocked { cursor: pointer; transition: transform 120ms ease, box-shadow 120ms ease; }
  .badge-item.unlocked:hover { transform: translateY(-1px); box-shadow: 0 10px 18px rgba(15, 23, 42, 0.07); }
  .badge-visual, .badge-reward-art, .badge-detail-art {
    background-image: url("badges.png");
    background-repeat: no-repeat;
    background-size: 400% 300%;
    background-color: #f4eee3;
    box-shadow: inset 0 0 0 1px rgba(216, 207, 190, 0.7);
  }
  .badge-visual { width: 100%; aspect-ratio: 1 / 1; border-radius: 20px; }
  .badge-item.locked .badge-visual { filter: grayscale(1) saturate(0.5); opacity: 0.55; }
  .badge-copy { min-height: 34px; }
  .badge-reward-card, .badge-detail-card {
    width: min(380px, 100%);
    background: #fffdf8;
    border: 1px solid #d8cfbe;
    border-radius: 24px;
    padding: 18px;
    box-shadow: 0 24px 42px rgba(15, 23, 42, 0.22);
    display: grid;
    gap: 18px;
    justify-items: center;
    text-align: center;
  }
  .badge-reward-card { animation: badgeRise 360ms ease; }
  .badge-reward-kicker {
    font-size: 0.8rem;
    font-weight: 900;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #b45309;
  }
  .badge-reward-card h2, .badge-detail-card h2 { margin: 0; font-size: 1.5rem; letter-spacing: 0.03em; }
  .badge-reward-art { width: 220px; aspect-ratio: 1 / 1; border-radius: 26px; }
  .badge-detail-card { width: min(460px, 100%); }
  .badge-detail-art { width: min(300px, 74vw); aspect-ratio: 1 / 1; border-radius: 28px; }
  .badge-reward-copy { color: #435066; font-size: 0.95rem; line-height: 1.45; }
  @keyframes badgeRise {
    0% { opacity: 0; transform: translateY(22px) scale(0.94); }
    100% { opacity: 1; transform: translateY(0) scale(1); }
  }
  @media (max-width: 560px) {
    .tile-info-modal-head { display: grid; }
    .tile-info-close { width: 100%; }
    .badge-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .badge-reward-art { width: 180px; }
    .badge-detail-art { width: min(250px, 72vw); }
  }
`;
const SLOTS = ["S1", "S2", "S3", "S4"];
const STAGES = ["easy", "medium", "hard"];
const STAGE_TRIES = { easy: 3, medium: 2, hard: 1 };
const BASE_LIVES = STAGE_TRIES.medium;
const HARD_TIMER_MS = 0;
const HARD_LIFELINE_BONUS_MS = 0;
const TUTORIAL_KEY = "common-ground-tutorial-seen";
const MAX_STREAK_FREEZES = 2;
const SAVE_APP_PROMPT_KEY = "common-ground-save-app-prompts";
const REMINDER_KEY = "common-ground-reminder-signed-up";
// Paste the Mailchimp embedded-form action URL here to turn on the daily email signup
// (Mailchimp > Audience > Signup forms > Embedded forms > the form's action="..." URL).
// Leave empty to keep the signup box hidden.
const REMINDER_SIGNUP_URL = "";
const PUZZLE_SUBMIT_EMAIL = "robert@hartfordnoodles.com";
const STATS_KEY = "common-ground-stats-v2";
// Share metadata: update these three values if you ever refresh the public branding.
const APP_URL = "https://commongroundpuzzle.com/";
// Shared links carry a tag so Analytics can show how many visits come from players sharing.
const SHARE_URL = `${APP_URL}?utm_source=share`;
const SHARE_TITLE = "Common Ground: The Daily Connection Game";
const SHARE_DESCRIPTION = "Find the hidden overlap between three categories. Play today's puzzle in under 2 minutes.";
const DAILY_SETS = [...(window.COMMON_GROUND_DAILY_SETS || [])].sort((a, b) => a.date.localeCompare(b.date));
const BADGE_IMAGE_FILES = {
  "first-light": "badges-first-light.png",
  "threepeater": "badge-threepeater.png",
  "ten-toes-down": "badge-ten-toes-down.png",
  "quarter-club": "badge-quarter-club.png",
  "on-a-roll": "badge-on-a-roll.png",
  "weekender": "badge-weekender.png",
  "monthly-momentum": "badge-monthly-momentum.png",
  "clean-sheet": "badge-clean-sheet.png",
  "hard-truths": "badge-hard-truths.png",
  "pressure-player": "badge-pressure-player.png",
  "no-net": "badge-no-net.png",
  "puzzle-scout": "badge-puzzle-scout.png"
};const BADGES = [
  { key: "first-light", title: "First Light", copy: "Complete your first daily set.", test: (m) => m.dailySetsCompleted >= 1 },
  { key: "threepeater", title: "Threepeater", copy: "Complete 3 daily sets.", test: (m) => m.dailySetsCompleted >= 3 },
  { key: "ten-toes-down", title: "Ten Toes Down", copy: "Complete 10 daily sets.", test: (m) => m.dailySetsCompleted >= 10 },
  { key: "quarter-club", title: "Quarter Club", copy: "Complete 25 daily sets.", test: (m) => m.dailySetsCompleted >= 25 },
  { key: "on-a-roll", title: "On A Roll", copy: "Hit a 3-day streak.", test: (m) => m.visibleDailyStreak >= 3 || m.bestDailyStreak >= 3 },
  { key: "weekender", title: "Weekender", copy: "Hit a 7-day streak.", test: (m) => m.visibleDailyStreak >= 7 || m.bestDailyStreak >= 7 },
  { key: "monthly-momentum", title: "Monthly Momentum", copy: "Hit a 30-day streak.", test: (m) => m.visibleDailyStreak >= 30 || m.bestDailyStreak >= 30 },
  { key: "hard-truths", title: "Hard Truths", copy: "Finish 10 hard puzzles.", test: (m) => m.hardPuzzlesCompleted >= 10 },
  { key: "pressure-player", title: "Pressure Player", copy: "Finish 25 hard puzzles.", test: (m) => m.hardPuzzlesCompleted >= 25 },
  { key: "clean-sheet", title: "Clean Sheet", copy: "Complete every stage in a daily set.", test: (m) => m.cleanSheetDays >= 1 },
  { key: "no-net", title: "No Net", copy: "Finish 10 hard puzzles.", test: (m) => m.hardWithoutLifeline >= 10 },
  { key: "puzzle-scout", title: "Puzzle Scout", copy: "Solve 10 total puzzles.", test: (m) => m.lifetimePuzzlesSolved >= 10 }
];

function resolveLiveDayIndex(dayStamp = getLocalDayStamp()) {
  if (!DAILY_SETS.length) return 0;
  const exactIndex = DAILY_SETS.findIndex((entry) => entry.date === dayStamp);
  if (exactIndex !== -1) return exactIndex;
  for (let i = DAILY_SETS.length - 1; i >= 0; i -= 1) {
    if (DAILY_SETS[i].date <= dayStamp) return i;
  }
  return 0;
}

let activeDayIndex = resolveLiveDayIndex();
let activeStage = "easy";
let activeSection = "today";
let currentTiles = [];
let tileById = {};
let state;
let stats = null;
let dayStates = {};
let touchDrag = null;
let suppressClickUntil = 0;
let slotLayoutRaf = 0;
let stageUnlockPulseActive = false;
let sharedAudioCtx = null;
let badgeUnlockQueue = [];
let activeBadgeUnlock = null;
let currentCalendarDay = getLocalDayStamp();
let deferredInstallPrompt = null;
let homeScreenReturnToLifeline = false;
const trackedPuzzleStarts = new Set();
const puzzleStartTimes = new Map();
let archiveMonthKey = null;
let hardTimerInterval = null;
let midnightRolloverTimeout = null;
let dailyCompleteTimeout = null;
let hardMissedTimeout = null;
let activeTileInfoTileId = null;

const boardEl = document.getElementById("board");
const slots = Array.from(document.querySelectorAll(".slot"));
const circleEls = {
  A: document.getElementById("circle-A"),
  B: document.getElementById("circle-B"),
  C: document.getElementById("circle-C")
};
const bankEl = document.getElementById("bank");
const bankGridEl = document.getElementById("bank-grid");
const messageEl = document.getElementById("message");
const livesEl = document.getElementById("lives");
const livesLabelEl = document.getElementById("lives-label");
const timerWrapEl = document.getElementById("timer-wrap");
const timerLabelEl = document.getElementById("timer-label");
const timerFillEl = document.getElementById("timer-fill");
const summaryEl = document.getElementById("summary");
const tileInfoModalEl = document.getElementById("tile-info-modal");
const tileInfoPanelEl = document.getElementById("tile-info-panel");
const tileInfoCloseBtn = document.getElementById("tile-info-close");
const tileInfoTitleEl = document.getElementById("tile-info-title");
const tileInfoLogicSectionEl = document.getElementById("tile-info-logic-section");
const tileInfoLogicEl = document.getElementById("tile-info-logic");
const tileInfoFactSectionEl = document.getElementById("tile-info-fact-section");
const tileInfoFactEl = document.getElementById("tile-info-fact");
const subtitleEl = document.getElementById("subtitle");
const launchScreenEl = document.getElementById("launch-screen");
const launchPlayBtn = document.getElementById("launch-play");
const launchHowBtn = document.getElementById("launch-how");
const launchCopyEl = document.getElementById("launch-copy");
const launchDateEl = document.getElementById("launch-date");
const launchNumberEl = document.getElementById("launch-number");
const labelAEl = document.getElementById("label-A");
const labelBEl = document.getElementById("label-B");
const labelCEl = document.getElementById("label-C");
const todayBtn = document.getElementById("today-btn");
const archiveBtn = document.getElementById("archive-btn");
const statsBtn = document.getElementById("stats-btn");
const badgesBtn = document.getElementById("badges-btn");
const easyBtn = document.getElementById("easy-btn");
const mediumBtn = document.getElementById("medium-btn");
const hardBtn = document.getElementById("hard-btn");
const undoBtn = document.getElementById("undo-btn");
const clearBtn = document.getElementById("clear-btn");
const sharePanelEl = document.getElementById("share-panel");
const shareKickerEl = document.getElementById("share-kicker");
const shareHeadlineEl = document.getElementById("share-headline");
const shareSubcopyEl = document.getElementById("share-subcopy");
const sharePreviewEl = document.getElementById("share-preview");
const shareHelperEl = document.getElementById("share-helper");
const shareBtn = document.getElementById("share-btn");
const tutorialEl = document.getElementById("tutorial");
const tutorialStartBtn = document.getElementById("tutorial-start");
const tutorialSkipBtn = document.getElementById("tutorial-skip");
const tutorialVideoEl = document.getElementById("tutorial-video");
const tutorialPlayFallbackEl = document.getElementById("tutorial-play-fallback");
const tutorialCaptionEl = document.getElementById("tutorial-caption");
const statsModalEl = document.getElementById("stats-modal");
const statsGridEl = document.getElementById("stats-grid");
const statsPuzzleListEl = document.getElementById("stats-puzzle-list");
const statsCloseBtn = document.getElementById("stats-close");
const statsResetBtn = document.getElementById("stats-reset");
const archiveModalEl = document.getElementById("archive-modal");
const archiveListEl = document.getElementById("archive-list");
const archiveCloseBtn = document.getElementById("archive-close");
const archivePrevBtn = document.getElementById("archive-prev");
const archiveNextBtn = document.getElementById("archive-next");
const archiveMonthLabelEl = document.getElementById("archive-month-label");
const badgesModalEl = document.getElementById("badges-modal");
const badgeListEl = document.getElementById("badge-list");
const badgesCloseBtn = document.getElementById("badges-close");
const badgeUnlockModalEl = document.getElementById("badge-unlock-modal");
const badgeUnlockTitleEl = document.getElementById("badge-unlock-title");
const badgeUnlockArtEl = document.getElementById("badge-unlock-art");
const badgeUnlockCopyEl = document.getElementById("badge-unlock-copy");
const badgeUnlockCloseBtn = document.getElementById("badge-unlock-close");
const badgeDetailModalEl = document.getElementById("badge-detail-modal");
const badgeDetailTitleEl = document.getElementById("badge-detail-title");
const badgeDetailArtEl = document.getElementById("badge-detail-art");
const badgeDetailCopyEl = document.getElementById("badge-detail-copy");
const badgeDetailCloseBtn = document.getElementById("badge-detail-close");
const lifelineModalEl = document.getElementById("lifeline-modal");
const homeScreenModalEl = document.getElementById("home-screen-modal");
const homeScreenBtn = document.getElementById("home-screen-btn");
const homeScreenTriggerEls = Array.from(document.querySelectorAll("[data-home-screen-trigger]"));
const useLifelineBtn = document.getElementById("use-lifeline-btn");
const homeScreenCloseBtn = document.getElementById("home-screen-close");
const homeScreenUseBtn = document.getElementById("home-screen-use");
const homeScreenCopyEl = document.getElementById("home-screen-copy");
const hardReadyModalEl = document.getElementById("hard-ready-modal");
const hardReadyCopyEl = document.getElementById("hard-ready-copy");
const hardReadyStartBtn = document.getElementById("hard-ready-start");
const hardReadyZenBtn = document.getElementById("hard-ready-zen");
const dailyCompleteModalEl = document.getElementById("daily-complete-modal");
const dailyCompleteCopyEl = document.getElementById("daily-complete-copy");
const dailyCompleteDifficultyEl = document.getElementById("daily-complete-difficulty");
const dailyCompleteDifficultyGridEl = document.getElementById("daily-complete-difficulty-grid");
const dailyCompleteStatsBtn = document.getElementById("daily-complete-stats");
const dailyCompleteShareBtn = document.getElementById("daily-complete-share");
const dailyCompleteArchiveBtn = document.getElementById("daily-complete-archive");
const dailyCompleteCloseBtn = document.getElementById("daily-complete-close");
const hardMissedModalEl = document.getElementById("hard-missed-modal");
const hardMissedCopyEl = document.getElementById("hard-missed-copy");
const hardMissedDifficultyEl = document.getElementById("hard-missed-difficulty");
const hardMissedDifficultyGridEl = document.getElementById("hard-missed-difficulty-grid");
const hardMissedStatsBtn = document.getElementById("hard-missed-stats");
const hardMissedShareBtn = document.getElementById("hard-missed-share");
const hardMissedArchiveBtn = document.getElementById("hard-missed-archive");
const hardMissedRetryBtn = document.getElementById("hard-missed-retry");

function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }
function capitalize(value) { return value.charAt(0).toUpperCase() + value.slice(1); }
function formatLongDate(dayStamp) { const [y, m, d] = dayStamp.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }); }
function formatShortDate(dayStamp) { const [y, m, d] = dayStamp.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { month: "short", day: "numeric" }); }
function formatMonthYear(monthKey) { const [y, m] = monthKey.split("-").map(Number); return new Date(y, m - 1, 1).toLocaleDateString(undefined, { month: "long", year: "numeric" }); }
function getLocalDayStamp(date = new Date()) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; }
function shiftDayStamp(dayStamp, amount) { const [y, m, d] = dayStamp.split("-").map(Number); const date = new Date(y, m - 1, d); date.setDate(date.getDate() + amount); return getLocalDayStamp(date); }
function getMonthKey(dayStamp) { return dayStamp.slice(0, 7); }
function shiftMonthKey(monthKey, amount) { const [y, m] = monthKey.split("-").map(Number); const date = new Date(y, m - 1 + amount, 1); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`; }
function getMonthDayStamp(monthKey, day) { return `${monthKey}-${String(day).padStart(2, "0")}`; }
function getLiveDayStamp() {
  if (!DAILY_SETS.length) return getLocalDayStamp();
  return DAILY_SETS[resolveLiveDayIndex()].date;
}
function createEmptyStats() { return { startedAt: new Date().toISOString(), firstLifelinePromptSeen: false, seenBadgeKeys: [], dayHistory: {}, streakFreezes: 0, frozenDays: [], freezeAwards: [], starterFreezeGiven: false, freezeNotice: null }; }
function safeGetStorage(key) { try { return localStorage.getItem(key); } catch (err) { return null; } }
function safeSetStorage(key, value) { try { localStorage.setItem(key, value); } catch (err) {} }
function normalizeDayRecord(day, value = {}) { return { date: day, easy: value.easy || null, medium: value.medium || null, hard: value.hard || null, usedHardLifeline: false, completedDailySet: Boolean(value.completedDailySet), completedWithoutLifeline: Boolean(value.completedWithoutLifeline), streakEligible: value.streakEligible ?? Boolean(value.completedDailySet && day === getLiveDayStamp()), lastPlayedAt: value.lastPlayedAt || null }; }
function loadStats() { try { const raw = safeGetStorage(STATS_KEY); if (!raw) return createEmptyStats(); const parsed = JSON.parse(raw); const history = {}; Object.entries(parsed.dayHistory || {}).forEach(([day, value]) => { history[day] = normalizeDayRecord(day, value); }); return { ...createEmptyStats(), ...parsed, seenBadgeKeys: Array.isArray(parsed.seenBadgeKeys) ? parsed.seenBadgeKeys : [], dayHistory: history }; } catch (err) { return createEmptyStats(); } }
function saveStats() { safeSetStorage(STATS_KEY, JSON.stringify(stats)); }
function getDayRecord(day, create = false) { if (!stats.dayHistory[day] && create) stats.dayHistory[day] = normalizeDayRecord(day); return stats.dayHistory[day] || null; }
function trackEvent(name, params = {}) {
  if (typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
function getAnalyticsParams(extra = {}) {
  return {
    puzzle_date: getActiveDate(),
    difficulty: capitalize(activeStage),
    section: activeSection,
    ...extra
  };
}
function getPuzzleStartKey(day = getActiveDate(), stage = activeStage) {
  return `${day}:${stage}`;
}
function rememberPuzzleStart(day = getActiveDate(), stage = activeStage) {
  const key = getPuzzleStartKey(day, stage);
  if (!puzzleStartTimes.has(key)) puzzleStartTimes.set(key, Date.now());
}
function getPuzzleElapsedMs(day = getActiveDate(), stage = activeStage) {
  const startedAt = puzzleStartTimes.get(getPuzzleStartKey(day, stage));
  return Number.isFinite(startedAt) ? Math.max(0, Date.now() - startedAt) : null;
}
function getDaysSinceLastPlay() {
  const timestamps = Object.values(stats?.dayHistory || {})
    .map((record) => record?.lastPlayedAt ? Date.parse(record.lastPlayedAt) : NaN)
    .filter((value) => Number.isFinite(value))
    .sort((a, b) => b - a);
  if (!timestamps.length) return null;
  return Math.max(0, Math.floor((Date.now() - timestamps[0]) / 86400000));
}
function trackReturnVisit() {
  const liveDay = getLiveDayStamp();
  const meta = getDerivedStats();
  const visitKey = `common-ground-visit:${liveDay}`;
  if (safeGetStorage(visitKey) === "1") return;
  safeSetStorage(visitKey, "1");
  const visitParams = {
    puzzle_date: liveDay,
    daily_streak: meta.visibleDailyStreak,
    best_daily_streak: meta.bestDailyStreak,
    daily_sets_completed: meta.dailySetsCompleted,
    days_since_last_play: getDaysSinceLastPlay()
  };
  trackEvent("daily_streak", visitParams);
  if (meta.lifetimePuzzlesAttempted > 0 || meta.dailySetsCompleted > 0) {
    trackEvent("return_user", visitParams);
  }
}
function normalizeFailureReason(reason = "") {
  const normalized = String(reason).toLowerCase();
  if (normalized.includes("time")) return "time_expired";
  if (normalized.includes("give up")) return "give_up";
  return "out_of_tries";
}
function trackPuzzleStart(day = getActiveDate(), stage = activeStage) {
  const key = `${day}:${stage}`;
  rememberPuzzleStart(day, stage);
  if (trackedPuzzleStarts.has(key)) return;
  trackedPuzzleStarts.add(key);
  trackEvent("puzzle_start", {
    puzzle_date: day,
    difficulty: capitalize(stage),
    section: activeSection
  });
}
function getActiveSet() { return DAILY_SETS[activeDayIndex]; }
function getActiveDate() { return getActiveSet()?.date || null; }
function getActivePuzzle() { return getActiveSet()?.[activeStage] || null; }
function getPuzzleByStage(day = getActiveDate(), stage = activeStage) {
  const set = DAILY_SETS.find((entry) => entry.date === day);
  return set?.[stage] || null;
}
function getStageKey(day = getActiveDate(), stage = activeStage) { return `${day}:${stage}`; }
function getStageRecord(day = getActiveDate(), stage = activeStage) { const record = getDayRecord(day, false); return record ? record[stage] : null; }
function getAvailableStages(day = getActiveDate()) { const set = DAILY_SETS.find((entry) => entry.date === day); return STAGES.filter((stage) => Boolean(set?.[stage])); }
function isStageUnlocked(stage, day = getActiveDate()) { const stages = getAvailableStages(day); const index = stages.indexOf(stage); if (index <= 0) return index === 0; return Boolean(getStageRecord(day, stages[index - 1])?.status === "solved"); }
function getFirstAvailableStage(day = getActiveDate()) { return getAvailableStages(day)[0] || "easy"; }
function getNextAvailableStage(stage = activeStage, day = getActiveDate()) { const stages = getAvailableStages(day); const index = stages.indexOf(stage); return index === -1 ? null : stages[index + 1] || null; }
function getBestStageForDay(day = getActiveDate()) { const stages = getAvailableStages(day); return stages.find((stage) => isStageUnlocked(stage, day) && getStageRecord(day, stage)?.status !== "solved") || stages[stages.length - 1] || "easy"; }
function isDailySetSolved(record, day = getActiveDate()) { const stages = getAvailableStages(day); return Boolean(stages.length && stages.every((stage) => record?.[stage]?.status === "solved")); }
function isHardUnlocked(day = getActiveDate()) { return isStageUnlocked("hard", day); }
function getActiveMaxLives() { return STAGE_TRIES[activeStage] || BASE_LIVES; }
function shuffle(arr) { const out = [...arr]; for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; } return out; }
function createState() { return { placements: Object.fromEntries(SLOTS.map((slot) => [slot, null])), tileLocation: Object.fromEntries(currentTiles.map((tile) => [tile.id, null])), selectedTileId: null, lockedTiles: new Set(), revealedSlots: new Set(), wrongSlots: new Set(), wrongCircles: new Set(), livesUsed: 0, tries: 0, solved: false, failed: false, practiceMode: false, history: [], bankOrder: shuffle(currentTiles.map((tile) => tile.id)), timerRemainingMs: null, lastTimerTickAt: null }; }
function snap() { return { placements: deepClone(state.placements), tileLocation: deepClone(state.tileLocation), selectedTileId: state.selectedTileId, lockedTiles: [...state.lockedTiles], revealedSlots: [...state.revealedSlots], wrongSlots: [...state.wrongSlots], wrongCircles: [...state.wrongCircles], livesUsed: state.livesUsed, tries: state.tries, solved: state.solved, failed: state.failed, practiceMode: state.practiceMode, bankOrder: [...state.bankOrder], timerRemainingMs: state.timerRemainingMs, lastTimerTickAt: state.lastTimerTickAt }; }
function restorePlayableState(snapshot, history = []) { if (!snapshot) return createState(); return { placements: deepClone(snapshot.placements), tileLocation: deepClone(snapshot.tileLocation), selectedTileId: snapshot.selectedTileId, lockedTiles: new Set(snapshot.lockedTiles || []), revealedSlots: new Set(snapshot.revealedSlots || []), wrongSlots: new Set(snapshot.wrongSlots || []), wrongCircles: new Set(snapshot.wrongCircles || []), livesUsed: snapshot.livesUsed || 0, tries: snapshot.tries || 0, solved: Boolean(snapshot.solved), failed: Boolean(snapshot.failed), practiceMode: Boolean(snapshot.practiceMode), history: [...history], bankOrder: [...(snapshot.bankOrder || currentTiles.map((tile) => tile.id))], timerRemainingMs: null, lastTimerTickAt: null }; }
function buildSolvedState(result) { const solvedState = createState(); solvedState.timerRemainingMs = null; solvedState.tries = result?.tries || 1; solvedState.livesUsed = Math.min(result?.tries || 1, getActiveMaxLives()); solvedState.solved = true; solvedState.wrongSlots = new Set(); solvedState.wrongCircles = new Set(); SLOTS.forEach((slot) => { solvedState.revealedSlots.add(slot); const tile = currentTiles.find((entry) => entry.correctSlot === slot); if (!tile) return; solvedState.placements[slot] = tile.id; solvedState.tileLocation[tile.id] = slot; solvedState.lockedTiles.add(tile.id); }); solvedState.bankOrder = currentTiles.map((tile) => tile.id).filter((id) => solvedState.tileLocation[id] === null); return solvedState; }
function buildFailedState(result) {
  const failedState = createState();
  failedState.solved = false;
  failedState.failed = true;
  failedState.tries = result?.tries || getActiveMaxLives();
  failedState.livesUsed = getActiveMaxLives();
  failedState.timerRemainingMs = null;
  if (activeStage === "hard") {
    failedState.lastTimerTickAt = null;
  }
  failedState.revealedSlots = new Set(SLOTS);
  currentTiles.forEach((tile) => {
    if (!tile.correctSlot) return;
    failedState.placements[tile.correctSlot] = tile.id;
    failedState.tileLocation[tile.id] = tile.correctSlot;
    failedState.lockedTiles.add(tile.id);
  });
  failedState.bankOrder = currentTiles.map((tile) => tile.id).filter((id) => failedState.tileLocation[id] === null);
  return failedState;
}
function saveCurrentStageState() { const finalized = getStageRecord(); if (!state?.practiceMode && finalized && (finalized.status === "solved" || finalized.status === "failed")) return; dayStates[getStageKey()] = snap(); }
function pushUndo() { state.history.push(snap()); if (state.history.length > 100) state.history.shift(); }
function undo() { if (!state.history.length || state.solved || state.failed) return; const nextHistory = [...state.history]; const snapshot = nextHistory.pop(); state = restorePlayableState(snapshot, nextHistory); setMessage(); render(); }
function hasProgress() { return state.tries > 0 || Object.values(state.tileLocation).some((value) => value !== null) || state.revealedSlots.size > 0; }
function allPlaced() { return SLOTS.every((slot) => Boolean(state.placements[slot])); }
function correctSlots() { return SLOTS.filter((slot) => { const id = state.placements[slot]; return id && tileById[id].correctSlot === slot; }); }
function setMessage(text = "", color = "#172033") { messageEl.textContent = text; messageEl.style.color = color; }
function setSummary(text = "") { if (summaryEl) summaryEl.textContent = text; }
function getDerivedStats() {
  const records = Object.values(stats.dayHistory || {}).map((entry) => normalizeDayRecord(entry.date || "", entry));
  const completedDays = records.filter((entry) => entry.streakEligible).map((entry) => entry.date).sort();
  const runByDay = {};
  let best = 0; let previous = null; let run = 0;
  // Streak freezes cover a missed day: they keep the chain alive but do not add to the count.
  const completedSet = new Set(completedDays);
  const frozenSet = new Set((Array.isArray(stats.frozenDays) ? stats.frozenDays : []).filter((day) => !completedSet.has(day)));
  const chainDays = [...completedSet, ...frozenSet].sort();
  chainDays.forEach((day) => {
    const isFrozen = frozenSet.has(day);
    const continues = previous && shiftDayStamp(previous, 1) === day;
    run = continues ? run + (isFrozen ? 0 : 1) : (isFrozen ? 0 : 1);
    runByDay[day] = run; best = Math.max(best, run); previous = day;
  });
  const liveDay = getLiveDayStamp(); const yesterday = shiftDayStamp(liveDay, -1);
  const visibleDailyStreak = runByDay[liveDay] || runByDay[yesterday] || 0;
  const dailySetsCompleted = completedDays.length;
  const stageAttempted = (entry, stage) => entry[stage]?.status === "solved" || entry[stage]?.status === "failed";
  const easyPuzzlesAttempted = records.filter((entry) => stageAttempted(entry, "easy")).length;
  const mediumPuzzlesAttempted = records.filter((entry) => stageAttempted(entry, "medium")).length;
  const hardPuzzlesAttempted = records.filter((entry) => stageAttempted(entry, "hard")).length;
  const lifetimePuzzlesAttempted = easyPuzzlesAttempted + mediumPuzzlesAttempted + hardPuzzlesAttempted;
  const hardPuzzlesCompleted = records.filter((entry) => entry.hard?.status === "solved").length;
  const lifetimePuzzlesSolved = records.reduce((sum, entry) => sum + STAGES.reduce((stageSum, stage) => stageSum + (entry[stage]?.status === "solved" ? 1 : 0), 0), 0);
  const cleanSheetDays = records.filter((entry) => entry.completedDailySet).length;
  const hardWithoutLifeline = hardPuzzlesCompleted;
  const meta = { dailySetsCompleted, easyPuzzlesAttempted, mediumPuzzlesAttempted, hardPuzzlesAttempted, lifetimePuzzlesAttempted, hardPuzzlesCompleted, lifetimePuzzlesSolved, cleanSheetDays, hardWithoutLifeline, visibleDailyStreak, bestDailyStreak: best };
  meta.unlockedBadges = BADGES.filter((badge) => badge.test(meta));
  meta.badgeCount = meta.unlockedBadges.length;
  meta.records = records;
  meta.runByDay = runByDay;
  meta.streakFreezes = Math.max(0, Math.min(MAX_STREAK_FREEZES, Number(stats.streakFreezes) || 0));
  meta.sundayStumpersSolved = records.filter((entry) => entry.hard?.status === "solved" && isSundayStamp(entry.date)).length;
  return meta;
}
function formatSolveRate(solved, attempted) {
  if (!attempted) return "—";
  return `${Math.round((solved / attempted) * 100)}%`;
}
function getDifficultyPercent(day = getActiveDate(), stage = activeStage) {
  const percent = Number(getPuzzleByStage(day, stage)?.difficultyEstimate);
  return Number.isFinite(percent) ? Math.max(0, Math.min(100, Math.round(percent))) : null;
}
function getDailyDifficultyPercent(day = getActiveDate()) {
  const percents = getAvailableStages(day)
    .map((stage) => getDifficultyPercent(day, stage))
    .filter((percent) => Number.isFinite(percent));
  if (!percents.length) return null;
  const combined = percents.reduce((product, percent) => product * (percent / 100), 1) * 100;
  return Math.max(1, Math.min(100, Math.round(combined)));
}
function getDifficultyBars(percent, stage) {
  if (!Number.isFinite(percent)) return 0;
  const ranges = {
    easy: { min: 70, max: 95 },
    medium: { min: 50, max: 80 },
    hard: { min: 25, max: 60 },
    daily: { min: 12, max: 50 }
  };
  const { min, max } = ranges[stage] || ranges.medium;
  const normalized = 1 - ((percent - min) / (max - min));
  return Math.max(1, Math.min(5, Math.round((normalized * 4) + 1)));
}
function getDifficultyLabel(percent, stage) {
  const bars = getDifficultyBars(percent, stage);
  const labels = stage === "easy"
    ? ["Gentle", "Friendly", "Tricky", "Tough", "Brutal"]
    : stage === "medium"
      ? ["Smooth", "Steady", "Tricky", "Tough", "Brutal"]
      : stage === "daily"
        ? ["Very Open", "Challenging", "Tough", "Brutal", "Tiny Club"]
        : ["Manageable", "Spicy", "Tough", "Brutal", "Savage"];
  return labels[bars - 1];
}
function renderDifficultyItem(stage, percent) {
  const bars = getDifficultyBars(percent, stage);
  const dotClassesByStage = {
    easy: ["easy-a", "easy-b", "easy-c", "easy-a", "easy-b"],
    medium: ["medium-a", "medium-b", "medium-c", "medium-a", "medium-b"],
    hard: ["hard-a", "hard-b", "hard-c", "hard-a", "hard-b"],
    daily: ["easy-a", "medium-a", "hard-a", "medium-c", "hard-c"]
  };
  const dotClasses = dotClassesByStage[stage] || dotClassesByStage.medium;
  const dots = Array.from({ length: 5 }, (_, index) => `<span class="difficulty-dot${index < bars ? ` filled ${dotClasses[index]}` : ""}"></span>`).join("");
  const label = stage === "daily" ? "Today's Full Set" : capitalize(stage);
  const note = stage === "daily" ? "Estimated daily clear rate" : "Estimated clear rate";
  return `<div class="difficulty-item"><div class="difficulty-head"><div class="difficulty-label">${label}</div><div class="difficulty-rate">${percent}%</div></div><div class="difficulty-meta"><div class="difficulty-note">${note}</div><div class="difficulty-tier">${bars}/5 ${getDifficultyLabel(percent, stage)}</div></div><div class="difficulty-meter" aria-hidden="true">${dots}</div></div>`;
}
function renderDifficultyGrid(targetEl, items) {
  if (!targetEl) return;
  const visibleItems = items.filter((item) => Number.isFinite(item.percent));
  targetEl.innerHTML = visibleItems.map((item) => renderDifficultyItem(item.stage, item.percent)).join("");
}
function applyBadgeArt(el, key) {
  if (!el) return;
  const file = BADGE_IMAGE_FILES[key];
  const isModalBadge = el.classList.contains("badge-reward-art") || el.classList.contains("badge-detail-art");
  el.style.backgroundImage = file ? `url("${file}")` : "none";
  el.style.backgroundSize = isModalBadge ? "112% auto" : "118% auto";
  el.style.backgroundPosition = isModalBadge ? "center 14%" : "center 12%";
  el.style.backgroundRepeat = "no-repeat";
  el.style.backgroundColor = "#f8f4ec";
  el.style.border = "1px solid #e1d8c8";
}
function openBadgeDetail(key) {
  const badge = BADGES.find((entry) => entry.key === key);
  if (!badge) return;
  badgeDetailTitleEl.textContent = badge.title;
  badgeDetailCopyEl.textContent = badge.copy;
  badgeDetailModalEl.hidden = false;
  window.requestAnimationFrame(() => applyBadgeArt(badgeDetailArtEl, badge.key));
}
function closeBadgeDetail() { badgeDetailModalEl.hidden = true; }
function showNextBadgeUnlock() {
  if (activeBadgeUnlock || !badgeUnlockQueue.length) return;
  activeBadgeUnlock = badgeUnlockQueue.shift();
  badgeUnlockTitleEl.textContent = activeBadgeUnlock.title;
  badgeUnlockCopyEl.textContent = activeBadgeUnlock.copy;
  badgeUnlockModalEl.hidden = false;
  window.requestAnimationFrame(() => applyBadgeArt(badgeUnlockArtEl, activeBadgeUnlock.key));
  playTone("success");
  vibrate([35, 25, 35, 25, 60]);
}
function closeBadgeUnlock() {
  badgeUnlockModalEl.hidden = true;
  activeBadgeUnlock = null;
  if (badgeUnlockQueue.length) window.setTimeout(showNextBadgeUnlock, 120);
}
function queueNewBadges() {
  const meta = getDerivedStats();
  const seen = new Set(stats.seenBadgeKeys || []);
  const queued = meta.unlockedBadges.filter((badge) => !seen.has(badge.key) && badge.key !== activeBadgeUnlock?.key && !badgeUnlockQueue.some((entry) => entry.key === badge.key));
  if (!queued.length) return;
  stats.seenBadgeKeys = [...new Set([...(stats.seenBadgeKeys || []), ...queued.map((badge) => badge.key)])];
  saveStats();
  queued.forEach((badge) => trackEvent("badge_unlocked", { badge: badge.key, badge_count: meta.badgeCount }));
  badgeUnlockQueue.push(...queued);
  showNextBadgeUnlock();
}
function renderStats() {
  const meta = getDerivedStats();
  const items = [
    { label: "Daily Streak", value: meta.visibleDailyStreak },
    { label: "Best Daily", value: meta.bestDailyStreak },
    { label: "Daily Sets", value: meta.dailySetsCompleted },
    { label: "Overall Solve", value: formatSolveRate(meta.lifetimePuzzlesSolved, meta.lifetimePuzzlesAttempted), note: meta.lifetimePuzzlesAttempted ? `${meta.lifetimePuzzlesSolved} of ${meta.lifetimePuzzlesAttempted} tried` : "No completed attempts yet" },
    { label: "Hard Solve", value: formatSolveRate(meta.hardPuzzlesCompleted, meta.hardPuzzlesAttempted), note: meta.hardPuzzlesAttempted ? `${meta.hardPuzzlesCompleted} of ${meta.hardPuzzlesAttempted} hard` : "No hard attempts yet" },
    { label: "Badges", value: meta.badgeCount },
    { label: "Streak Freezes", value: `${meta.streakFreezes}/${MAX_STREAK_FREEZES}`, note: "Earn one every 7 days in a row" },
    { label: "Sunday Stumpers", value: meta.sundayStumpersSolved, note: "Sunday Hard puzzles solved" }
  ];
  statsGridEl.innerHTML = items.map(({ label, value, note = "" }) => `<div class="stats-item"><div class="stats-label">${label}</div><div class="stats-value">${value}</div>${note ? `<div class="stats-note">${note}</div>` : ""}</div>`).join("");
  statsPuzzleListEl.innerHTML = meta.records.sort((a, b) => b.date.localeCompare(a.date)).map((record) => {
    const stages = getAvailableStages(record.date).length ? getAvailableStages(record.date) : ["easy", "hard"];
    const stageLines = stages.map((stage, index) => {
      const status = record[stage] ? capitalize(record[stage].status) : (index === 0 || record[stages[index - 1]]?.status === "solved" ? "Open" : "Locked");
      const tries = record[stage]?.tries ? ` (${record[stage].tries}/${STAGE_TRIES[stage] || BASE_LIVES})` : "";
      return `<div class="stats-puzzle-meta">${capitalize(stage)}: ${status}${tries}</div>`;
    }).join("");
    return `<div class="stats-puzzle-item"><div class="stats-puzzle-title">${formatLongDate(record.date)}</div>${stageLines}</div>`;
  }).join("") || `<div class="stats-puzzle-item"><div class="stats-puzzle-meta">No stats yet. Finish a day and we will track it here.</div></div>`;
}
function renderBadges() {
  if (!badgeListEl) return;
  const meta = getDerivedStats();
  badgeListEl.innerHTML = BADGES.map((badge) => {
    const unlocked = badge.test(meta);
    return `<button type="button" class="badge-item${unlocked ? " unlocked" : " locked"}" data-badge-key="${badge.key}" ${unlocked ? "" : "disabled"}><div class="badge-title">${badge.title}</div><div class="badge-visual" data-badge-art="${badge.key}"></div><div class="badge-copy">${badge.copy}</div><div class="pill-row"><span class="mini-pill">${unlocked ? "Unlocked" : "Locked"}</span></div></button>`;
  }).join("");
  badgeListEl.querySelectorAll("[data-badge-art]").forEach((el) => {
    try {
      applyBadgeArt(el, el.dataset.badgeArt);
    } catch (error) {
      el.style.background = "linear-gradient(180deg, #faf6ee, #efe7d8)";
      el.style.border = "1px solid #d8cfbe";
    }
  });
}
function renderArchive() {
  const liveDay = getLiveDayStamp();
  const archiveSets = DAILY_SETS.filter((set) => set.date < liveDay);
  if (!archiveSets.length) {
    if (archiveMonthLabelEl) archiveMonthLabelEl.textContent = "Archive";
    if (archivePrevBtn) archivePrevBtn.disabled = true;
    if (archiveNextBtn) archiveNextBtn.disabled = true;
    archiveListEl.innerHTML = `<div class="stats-puzzle-item"><div class="stats-puzzle-meta">Archive days will appear here as your queue grows.</div></div>`;
    return;
  }
  const monthKeys = [...new Set(archiveSets.map((set) => getMonthKey(set.date)))].sort();
  if (!archiveMonthKey || !monthKeys.includes(archiveMonthKey)) archiveMonthKey = monthKeys[monthKeys.length - 1];
  const monthIndex = monthKeys.indexOf(archiveMonthKey);
  if (archiveMonthLabelEl) archiveMonthLabelEl.textContent = formatMonthYear(archiveMonthKey);
  if (archivePrevBtn) archivePrevBtn.disabled = monthIndex <= 0;
  if (archiveNextBtn) archiveNextBtn.disabled = monthIndex === -1 || monthIndex >= monthKeys.length - 1;
  const archiveSetMap = new Map(archiveSets.map((set) => [set.date, set]));
  const [year, month] = archiveMonthKey.split("-").map(Number);
  const firstDay = new Date(year, month - 1, 1);
  const firstWeekday = firstDay.getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstWeekday; i += 1) cells.push(`<div class="archive-day-spacer" aria-hidden="true"></div>`);
  for (let day = 1; day <= daysInMonth; day += 1) {
    const dayStamp = getMonthDayStamp(archiveMonthKey, day);
    const set = archiveSetMap.get(dayStamp);
    const isPlayableArchiveDay = Boolean(set);
    const record = isPlayableArchiveDay ? getDayRecord(dayStamp, false) : null;
    const isComplete = Boolean(record?.completedDailySet);
    const isAttempted = Boolean(record && getAvailableStages(dayStamp).some((stage) => record[stage]?.status));
    const stateClass = isComplete ? "complete" : isAttempted ? "failed" : "open";
    const mutedClass = isPlayableArchiveDay ? "todayish" : "muted";
    cells.push(
      isPlayableArchiveDay
        ? `<button class="archive-day ${stateClass} ${mutedClass}" data-date="${dayStamp}" aria-label="${formatLongDate(dayStamp)}"><div class="archive-marker"><div class="archive-venn" aria-hidden="true"><span class="archive-venn-circle a"></span><span class="archive-venn-circle b"></span><span class="archive-venn-circle c"></span></div></div><div class="archive-day-number">${day}</div></button>`
        : `<button class="archive-day open muted" disabled aria-hidden="true"><div class="archive-marker"></div><div class="archive-day-number">${day}</div></button>`
    );
  }
  archiveListEl.innerHTML = cells.join("");
}
function openStats() { renderStats(); statsModalEl.hidden = false; }
function closeStats() { statsModalEl.hidden = true; }
function openArchive() { renderArchive(); archiveModalEl.hidden = false; }
function closeArchive() { archiveModalEl.hidden = true; }
function openBadges() {
  if (!badgesModalEl) return;
  badgesModalEl.hidden = false;
  try {
    renderBadges();
  } catch (error) {
    if (badgeListEl) {
      badgeListEl.innerHTML = `<div class="stats-puzzle-item"><div class="stats-puzzle-meta">Badges are loading, but the art could not be rendered in this browser state. Refresh once and try again.</div></div>`;
    }
  }
}
function closeBadges() { badgesModalEl.hidden = true; }
function closeLifelineModals() { lifelineModalEl.hidden = true; homeScreenModalEl.hidden = true; }
function openDailyCompleteModal() {
  if (!dailyCompleteModalEl) return;
  if (dailyCompleteCopyEl) {
    dailyCompleteCopyEl.textContent = `You finished today's Common Ground set for ${formatLongDate(getActiveDate())}. Challenge a friend and see if they can beat your result before tomorrow's puzzle.`;
  }
  if (dailyCompleteDifficultyEl && dailyCompleteDifficultyGridEl) {
    const items = [{ stage: "daily", percent: getDailyDifficultyPercent(getActiveDate()) }];
    renderDifficultyGrid(dailyCompleteDifficultyGridEl, items);
    dailyCompleteDifficultyEl.hidden = items.every((item) => !Number.isFinite(item.percent));
  }
  try { renderRetentionPanels({ freezeEarned: freezeEarnedThisSession }); } catch (error) {}
  freezeEarnedThisSession = false;
  dailyCompleteModalEl.hidden = false;
}
function closeDailyCompleteModal() {
  if (dailyCompleteTimeout) {
    window.clearTimeout(dailyCompleteTimeout);
    dailyCompleteTimeout = null;
  }
  if (dailyCompleteModalEl) dailyCompleteModalEl.hidden = true;
}
function scheduleDailyCompleteModal(delayMs = 3000) {
  if (!dailyCompleteModalEl) return;
  if (dailyCompleteTimeout) window.clearTimeout(dailyCompleteTimeout);
  dailyCompleteTimeout = window.setTimeout(() => {
    dailyCompleteTimeout = null;
    openDailyCompleteModal();
  }, delayMs);
}
function openHardMissedModal() {
  if (!hardMissedModalEl) return;
  if (hardMissedCopyEl) hardMissedCopyEl.textContent = "Today's Hard got away. Send it to a friend, or try again in Practice Mode just for fun. Practice Mode does not count toward streaks or badges.";
  if (hardMissedDifficultyEl && hardMissedDifficultyGridEl) {
    const percent = getDailyDifficultyPercent(getActiveDate());
    renderDifficultyGrid(hardMissedDifficultyGridEl, [{ stage: "daily", percent }]);
    hardMissedDifficultyEl.hidden = !Number.isFinite(percent);
  }
  hardMissedModalEl.hidden = false;
}
function closeHardMissedModal() {
  if (hardMissedTimeout) {
    window.clearTimeout(hardMissedTimeout);
    hardMissedTimeout = null;
  }
  if (hardMissedModalEl) hardMissedModalEl.hidden = true;
}
function scheduleHardMissedModal(delayMs = 3000) {
  if (!hardMissedModalEl) return;
  if (hardMissedTimeout) window.clearTimeout(hardMissedTimeout);
  hardMissedTimeout = window.setTimeout(() => {
    hardMissedTimeout = null;
    openHardMissedModal();
  }, delayMs);
}
function openHardReadyModal() {
  if (!hardReadyModalEl) return;
  if (hardReadyCopyEl) hardReadyCopyEl.textContent = "Hard is unlocked. You get 1 try and no timer, so take your time.";
  hardReadyModalEl.hidden = false;
}
function closeHardReadyModal() {
  if (hardReadyModalEl) hardReadyModalEl.hidden = true;
}
function startHardPracticeMode() {
  if (activeStage !== "hard") return;
  closeHardMissedModal();
  state = createState();
  state.practiceMode = true;
  state.timerRemainingMs = null;
  state.lastTimerTickAt = null;
  setMessage("Practice Mode - no timer, no streak or badge credit.", "#7a5a35");
  render();
}
function startHardZenMode() {
  closeHardReadyModal();
  loadDay(activeDayIndex, "hard", activeSection);
  state.practiceMode = true;
  state.timerRemainingMs = null;
  state.lastTimerTickAt = null;
  setMessage("Practice Mode - no streak or badge credit.", "#7a5a35");
  render();
}
function beginHardTimedMode() {
  closeHardReadyModal();
  loadDay(activeDayIndex, "hard", activeSection);
}
function handleHardStageRequest() {
  if (activeStage === "hard" || !isHardUnlocked()) return;
  const hardRecord = getStageRecord(getActiveDate(), "hard");
  if (hardRecord?.status) {
    switchStage("hard");
    return;
  }
  openHardReadyModal();
}
function isStandaloneMode() { return window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator.standalone === true; }
function isIosDevice() { return /iPad|iPhone|iPod/.test(window.navigator.userAgent) || (window.navigator.platform === "MacIntel" && window.navigator.maxTouchPoints > 1); }
function openHomeScreenHelp(message = null, returnToLifeline = false) {
  homeScreenReturnToLifeline = returnToLifeline;
  if (homeScreenCopyEl) {
    homeScreenCopyEl.innerHTML = message || (isIosDevice()
      ? "On iPhone, tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>."
      : "Open your browser menu and choose <strong>Add to Home screen</strong> or <strong>Install app</strong>."
    );
  }
  if (homeScreenCloseBtn) homeScreenCloseBtn.textContent = returnToLifeline ? "Back" : "Close";
  if (homeScreenUseBtn) homeScreenUseBtn.hidden = !returnToLifeline;
  lifelineModalEl.hidden = true;
  homeScreenModalEl.hidden = false;
}
async function triggerAddToHomeScreen(event) {
  const returnToLifeline = event?.currentTarget?.id === "home-screen-btn";
  if (isStandaloneMode()) {
    openHomeScreenHelp("This app is already on your home screen.", returnToLifeline);
    return;
  }
  if (deferredInstallPrompt) {
    const promptEvent = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await promptEvent.prompt();
      await promptEvent.userChoice;
    } catch (err) {}
    return;
  }
  openHomeScreenHelp(null, returnToLifeline);
}
function resetStats() { stats = createEmptyStats(); dayStates = {}; badgeUnlockQueue = []; activeBadgeUnlock = null; saveStats(); closeBadgeUnlock(); closeBadgeDetail(); loadDay(activeDayIndex, "easy", activeSection); }
function updateProgressRecord(date, stage, status) {
  const record = getDayRecord(date, true);
  const wasCompletedDailySet = Boolean(record.completedDailySet);
  if (record[stage]?.status === "solved") return;
  record[stage] = { status, tries: state.tries, usedLifeline: false };
  record.lastPlayedAt = new Date().toISOString();
  record.completedDailySet = isDailySetSolved(record, date);
  record.completedWithoutLifeline = record.completedDailySet;
  record.streakEligible = record.completedDailySet && activeSection === "today" && date === getLiveDayStamp();
  if (status === "solved" && record.completedDailySet && !wasCompletedDailySet) {
    trackEvent("daily_complete", {
      puzzle_date: date,
      difficulty: capitalize(stage),
      tries_used: state.tries,
      used_lifeline: false,
      section: activeSection
    });
  }
  saveStats();
  if (status === "solved" && record.streakEligible && !wasCompletedDailySet) {
    freezeEarnedThisSession = awardStreakFreezeIfEarned();
  }
  updateLaunchUi();
  queueNewBadges();
}
let freezeEarnedThisSession = false;
function formatTryCount(count) {
  return `${count} ${count === 1 ? "try" : "tries"}`;
}
function formatShareTryLine() {
  if (!state) return "";
  return state.solved
    ? `Solved in ${formatTryCount(state.tries)}`
    : `Missed in ${formatTryCount(state.tries)}`;
}
function buildShareTitle() {
  return `Common Ground #${getPuzzleNumber(getActiveDate())} - ${capitalize(activeStage)}`;
}
function getShareCardContent() {
  const difficulty = capitalize(activeStage);
  const difficultyPercent = getDifficultyPercent(getActiveDate(), activeStage);
  if (state.solved) {
    return {
      kicker: `${difficulty} Cleared`,
      headline: `Challenge a friend to beat your ${difficulty} result.`,
      subcopy: Number.isFinite(difficultyPercent)
        ? `${difficultyPercent}% estimated clear rate. See who solves it in fewer tries.`
        : `Send today's ${difficulty} and see who solves it in fewer tries.`,
      helper: "Share the puzzle, not just the score."
    };
  }
  return {
    kicker: `${difficulty} Challenge`,
    headline: `Send today's ${difficulty} to someone who thinks they can crack it.`,
    subcopy: Number.isFinite(difficultyPercent)
      ? `${difficultyPercent}% estimated clear rate. Most players don't coast through this one.`
      : "This one is tougher than it looks.",
    helper: "A miss can still be a great challenge send."
  };
}
function buildShareGrid() {
  if (!state) return "";
  const maxLives = getActiveMaxLives();
  if (!state.solved) return "\u{1F7E5}".repeat(maxLives);
  return Array.from({ length: maxLives }, (_, index) => index + 1 === state.tries ? "\u{1F7E9}" : index + 1 < state.tries ? "\u{1F7E5}" : "\u{2B1C}").join("");
}
function getShareSummaryLine() {
  const difficulty = capitalize(activeStage);
  const verb = state.solved ? "Solved" : "Missed";
  if (state.practiceMode) {
    return `${verb} ${difficulty} in ${formatTryCount(state.tries)} (practice mode)`;
  }
  const activeDate = getActiveDate();
  const isLiveToday = activeSection === "today" && activeDate === getLiveDayStamp();
  if (isLiveToday) {
    return `${verb} today's ${difficulty} in ${formatTryCount(state.tries)}`;
  }
  return `${verb} ${formatShortDate(activeDate)} ${difficulty} in ${formatTryCount(state.tries)}`;
}
// Share-sheet text stays lean because rich previews already show the title and art.
// Clipboard text keeps a slightly clearer CTA because it may travel without a preview.
function buildStageGrid(stage, record) {
  const maxLives = STAGE_TRIES[stage] || BASE_LIVES;
  if (record.status !== "solved") return "\u{1F7E5}".repeat(maxLives);
  const tries = record.tries || 1;
  return Array.from({ length: maxLives }, (_, index) => index + 1 === tries ? "\u{1F7E9}" : index + 1 < tries ? "\u{1F7E5}" : "\u{2B1C}").join("");
}
// Every board finished that day, one line each: "Easy" then its squares.
function buildDayShareLines(day = getActiveDate()) {
  return getAvailableStages(day)
    .map((stage) => ({ stage, record: getStageRecord(day, stage) }))
    .filter(({ record }) => record?.status === "solved" || record?.status === "failed")
    .map(({ stage, record }) => `${capitalize(stage)} ${buildStageGrid(stage, record)}`);
}
function buildShareText(mode = "web") {
  const challenge = state?.solved ? "Think you can beat me?" : "Think you can crack it?";
  const lines = state?.practiceMode ? [] : buildDayShareLines();
  const results = lines.length
    ? `Common Ground #${getPuzzleNumber(getActiveDate())}\n${lines.join("\n")}`
    : `${buildShareGrid()}\n${getShareSummaryLine()}`;
  const text = `${results}\n\n${challenge}`;
  return mode === "clipboard" ? `${text}\n${SHARE_URL}` : text;
}
function shouldUseNativeShare() {
  const ua = navigator.userAgent || "";
  const mobileLike = /Android|iPhone|iPad|iPod/i.test(ua);
  return mobileLike && typeof navigator.share === "function";
}
function updateShareUi() {
  const finished = state.solved || state.failed;
  sharePanelEl.hidden = !finished;
  if (!finished) {
    if (sharePreviewEl) sharePreviewEl.textContent = "";
    if (shareBtn) shareBtn.textContent = "Challenge a Friend";
    return;
  }
  const card = getShareCardContent();
  if (shareKickerEl) shareKickerEl.textContent = card.kicker;
  if (shareHeadlineEl) shareHeadlineEl.textContent = card.headline;
  if (shareSubcopyEl) shareSubcopyEl.textContent = card.subcopy;
  if (shareHelperEl) shareHelperEl.textContent = card.helper;
  if (sharePreviewEl) sharePreviewEl.textContent = buildShareText("web");
  if (shareBtn) shareBtn.textContent = "Challenge a Friend";
}
async function copyShareResults(event) {
  const shareText = buildShareText("web");
  const clipboardText = buildShareText("clipboard");
  const url = SHARE_URL;
  const sourceMap = {
    "share-btn": "share_panel",
    "daily-complete-share": "daily_complete_modal",
    "hard-missed-share": "hard_missed_modal"
  };
  const source = sourceMap[event?.currentTarget?.id] || "unknown";
  trackEvent("share_click", getAnalyticsParams({
    tries_used: state?.tries ?? null,
    solved: Boolean(state?.solved),
    practice_mode: Boolean(state?.practiceMode),
    share_source: source
  }));
  try {
    if (shouldUseNativeShare()) {
      await navigator.share({ title: buildShareTitle(), text: shareText, url });
      trackEvent("share_complete", getAnalyticsParams({
        tries_used: state?.tries ?? null,
        share_method: "native",
        share_source: source
      }));
      setMessage("Share sheet opened. Challenge sent.", "#1f7a4f");
      return;
    }
    const payload = clipboardText;
    if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(payload);
    else { const input = document.createElement("textarea"); input.value = payload; input.setAttribute("readonly", "true"); input.style.position = "absolute"; input.style.left = "-9999px"; document.body.appendChild(input); input.select(); document.execCommand("copy"); input.remove(); }
    trackEvent("share_complete", getAnalyticsParams({
      tries_used: state?.tries ?? null,
      share_method: "clipboard",
      share_source: source
    }));
    if (event?.currentTarget) event.currentTarget.textContent = "Copied";
    else if (shareBtn) shareBtn.textContent = "Copied";
    setMessage("Challenge copied to clipboard. Paste it anywhere.", "#1f7a4f");
    window.setTimeout(() => {
      if (event?.currentTarget) event.currentTarget.textContent = "Challenge a Friend";
      else if (shareBtn) shareBtn.textContent = "Challenge a Friend";
    }, 1400);
  } catch (err) { if (err?.name !== "AbortError") setMessage("Could not share results on this device.", "#991b1b"); }
}
function updateColorProgress() {
  if (state.failed) {
    document.documentElement.style.setProperty("--a-alpha", "0.18");
    document.documentElement.style.setProperty("--b-alpha", "0.18");
    document.documentElement.style.setProperty("--c-alpha", "0.18");
    return;
  }
  if (!state.solved) {
    document.documentElement.style.setProperty("--a-alpha", "0");
    document.documentElement.style.setProperty("--b-alpha", "0");
    document.documentElement.style.setProperty("--c-alpha", "0");
    return;
  }
  document.documentElement.style.setProperty("--a-alpha", "0.42");
  document.documentElement.style.setProperty("--b-alpha", "0.42");
  document.documentElement.style.setProperty("--c-alpha", "0.42");
}
function updateLives() { const maxLives = getActiveMaxLives(); const left = Math.max(0, maxLives - state.livesUsed); livesLabelEl.textContent = `Tries Left: ${left}`; livesEl.style.gridTemplateColumns = `repeat(${maxLives}, 1fr)`; livesEl.style.width = `${maxLives * 34}px`; livesEl.innerHTML = ""; for (let i = 0; i < maxLives; i++) { const seg = document.createElement("div"); seg.className = "life" + (i < left ? " on" : ""); livesEl.appendChild(seg); } updateTimerUi(); }
function getHardTimerCap(day = getActiveDate()) {
  const record = getDayRecord(day, false);
  return HARD_TIMER_MS + (record?.usedHardLifeline ? HARD_LIFELINE_BONUS_MS : 0);
}
function formatTimerLabel(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
function isTimerPaused() {
  return document.hidden || !hardTimerInterval || !homeScreenModalEl.hidden || !lifelineModalEl.hidden || !statsModalEl.hidden || !archiveModalEl.hidden || !badgesModalEl.hidden || !badgeUnlockModalEl.hidden || !badgeDetailModalEl.hidden || !tutorialEl.hidden || !launchScreenEl.hidden || !hardMissedModalEl.hidden || !hardReadyModalEl.hidden;
}
function updateTimerUi() {
  if (timerWrapEl) timerWrapEl.hidden = true;
}
function syncHardTimer() {
  if (state) state.lastTimerTickAt = null;
}
function updateHeaderUi() {
  const day = getActiveDate();
  if (subtitleEl) subtitleEl.textContent = `${activeSection === "today" ? "Today" : "Archive"} - ${formatLongDate(day)}`;
  try { updateFeatureRibbon(); } catch (error) {}
  todayBtn?.classList.toggle("active", activeSection === "today");
  archiveBtn?.classList.toggle("active", activeSection === "archive");
  const stageButtons = { easy: easyBtn, medium: mediumBtn, hard: hardBtn };
  Object.entries(stageButtons).forEach(([stage, button]) => {
    if (!button) return;
    const available = getAvailableStages(day).includes(stage);
    const unlocked = available && isStageUnlocked(stage, day);
    button.hidden = !available;
    button.disabled = !unlocked;
    button.classList.toggle("locked", !unlocked);
    button.classList.toggle("active", activeStage === stage);
    button.classList.toggle("unlocked-pulse", stageUnlockPulseActive && unlocked && activeStage !== stage && getStageRecord(day, stage)?.status !== "solved");
  });
  const record = getDayRecord(day, false);
  const nextStage = getNextAvailableStage(activeStage, day);
  if (state?.practiceMode) setSummary("Practice Mode - no streak or badge credit.");
  else if (record?.completedDailySet) setSummary("Daily set complete.");
  else if (nextStage && record?.[activeStage]?.status === "solved") setSummary(`${capitalize(activeStage)} complete. ${capitalize(nextStage)} is unlocked.`);
  else {
    const failedStage = getAvailableStages(day).find((stage) => record?.[stage]?.status === "failed");
    if (failedStage) setSummary(`${capitalize(failedStage)} missed for this day.`);
    else setSummary(`${capitalize(activeStage)} puzzle - ${getActivePuzzle().title}`);
  }
}
function updateButtons() { const finalized = Boolean(getStageRecord()?.status) && !state.practiceMode; undoBtn.disabled = !state.history.length || state.solved || state.failed || finalized; clearBtn.disabled = !hasProgress() || finalized; }
function hasTileInfo(tile) { return Boolean(tile?.logicNote || tile?.fact); }
function stageHasTileInfo() { return currentTiles.some(hasTileInfo); }
function getLearnHint() { return stageHasTileInfo() ? " Tap answer tiles to learn why they fit." : ""; }
function hideTileInfo({ skipRender = false } = {}) {
  const wasOpen = Boolean(activeTileInfoTileId);
  activeTileInfoTileId = null;
  if (tileInfoModalEl) tileInfoModalEl.hidden = true;
  if (!skipRender && wasOpen && state) render();
}
function showTileInfo(tile) {
  if (!tile || !(state?.solved || state?.failed) || !hasTileInfo(tile)) return;
  activeTileInfoTileId = tile.id;
  const title = getTileFaceLabel(tile);
  if (tileInfoTitleEl) tileInfoTitleEl.textContent = title;
  if (tileInfoLogicEl) tileInfoLogicEl.textContent = tile.logicNote || "";
  if (tileInfoLogicSectionEl) tileInfoLogicSectionEl.hidden = !tile.logicNote;
  if (tileInfoFactEl) tileInfoFactEl.textContent = tile.fact || "";
  if (tileInfoFactSectionEl) tileInfoFactSectionEl.hidden = !tile.fact;
  if (tileInfoModalEl) tileInfoModalEl.hidden = false;
  if (tileInfoCloseBtn) tileInfoCloseBtn.focus();
  render();
}
function revealSolutionTiles() {
  state.placements = Object.fromEntries(SLOTS.map((slot) => [slot, null]));
  state.tileLocation = Object.fromEntries(currentTiles.map((tile) => [tile.id, null]));
  state.lockedTiles = new Set();
  state.revealedSlots = new Set(SLOTS);
  currentTiles.forEach((tile) => {
    if (!tile.correctSlot) return;
    state.placements[tile.correctSlot] = tile.id;
    state.tileLocation[tile.id] = tile.correctSlot;
    state.lockedTiles.add(tile.id);
  });
  state.bankOrder = currentTiles.map((tile) => tile.id).filter((id) => state.tileLocation[id] === null);
}
function playTone(type) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    if (!sharedAudioCtx || sharedAudioCtx.state === "closed") sharedAudioCtx = new AudioCtx();
    const ctx = sharedAudioCtx;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const notes = type === "success" ? [523.25, 659.25, 783.99] : type === "incorrect" ? [330, 247, 196] : [220, 180, 140];
    notes.forEach((freq, i) => {
      const startAt = ctx.currentTime + i * 0.08;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type === "success" ? "triangle" : type === "incorrect" ? "square" : "sawtooth";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, startAt);
      gain.gain.exponentialRampToValueAtTime(type === "success" ? 0.03 : type === "incorrect" ? 0.018 : 0.02, startAt + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.17);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(startAt);
      osc.stop(startAt + 0.18);
    });
  } catch (err) {}
}
function vibrate(pattern) { if (navigator.vibrate) navigator.vibrate(pattern); }
function computeSlotLayout() {
  const boardRect = boardEl.getBoundingClientRect(); if (!boardRect.width || !boardRect.height) return false;
  const circles = Object.fromEntries(Object.entries(circleEls).map(([key, el]) => { const rect = el.getBoundingClientRect(); return [key, { x: rect.left - boardRect.left + (rect.width / 2), y: rect.top - boardRect.top + (rect.height / 2), r: rect.width / 2 }]; }));
  if (Object.values(circles).some((circle) => !circle.r || circle.r < 20)) return false;
  const sums = { S1: { x: 0, y: 0, n: 0 }, S2: { x: 0, y: 0, n: 0 }, S3: { x: 0, y: 0, n: 0 }, S4: { x: 0, y: 0, n: 0 } };
  const inside = (pointX, pointY, circle) => ((pointX - circle.x) ** 2) + ((pointY - circle.y) ** 2) <= circle.r ** 2;
  const step = Math.max(3, Math.round(boardRect.width / 110));
  for (let y = step / 2; y < boardRect.height; y += step) { for (let x = step / 2; x < boardRect.width; x += step) { const inA = inside(x, y, circles.A); const inB = inside(x, y, circles.B); const inC = inside(x, y, circles.C); let key = null; if (inA && inB && !inC) key = "S1"; else if (inA && inC && !inB) key = "S2"; else if (inB && inC && !inA) key = "S3"; else if (inA && inB && inC) key = "S4"; if (!key) continue; sums[key].x += x; sums[key].y += y; sums[key].n += 1; } }
  if (Object.values(sums).some((sum) => sum.n === 0)) return false;
  slots.forEach((slotEl) => { const sum = sums[slotEl.dataset.slot]; const width = slotEl.offsetWidth || 44; const height = slotEl.offsetHeight || 44; slotEl.style.left = `${(sum.x / sum.n) - (width / 2)}px`; slotEl.style.top = `${(sum.y / sum.n) - (height / 2)}px`; slotEl.style.right = "auto"; slotEl.style.transform = "none"; });
  return true;
}
function scheduleSlotLayout() { if (slotLayoutRaf) cancelAnimationFrame(slotLayoutRaf); slotLayoutRaf = requestAnimationFrame(() => { slotLayoutRaf = 0; if (!computeSlotLayout()) { slotLayoutRaf = requestAnimationFrame(() => { slotLayoutRaf = 0; computeSlotLayout(); }); } }); }
function getTileFaceLabel(tile) {
  if (!tile) return "";
  return (state?.solved || state?.failed) && tile.revealLabel ? tile.revealLabel : tile.label;
}
function makeTile(tileId) {
  const tile = tileById[tileId];
  const displayLabel = getTileFaceLabel(tile);
  const finished = state?.solved || state?.failed;
  const inspectable = finished && hasTileInfo(tile);
  const el = document.createElement("div");
  el.className = "tile";
  if (!/[A-Za-z]/.test(displayLabel)) el.classList.add("emoji-face");
  if (/[A-Za-z]/.test(displayLabel) && displayLabel.length >= 10) el.classList.add("long-text");
  if (/[A-Za-z]/.test(displayLabel) && displayLabel.length >= 14) el.classList.add("very-long-text");
  el.dataset.tileId = tile.id;
  el.draggable = !state.lockedTiles.has(tile.id) && !finished;
  el.innerHTML = `<div class="text">${displayLabel}</div>`;
  if (state.selectedTileId === tile.id) el.classList.add("selected"); if (state.lockedTiles.has(tile.id)) el.classList.add("locked");
  if (inspectable) {
    el.classList.add("inspectable");
    if (activeTileInfoTileId === tile.id) el.classList.add("inspecting");
    el.setAttribute("role", "button");
    el.tabIndex = 0;
    el.setAttribute("aria-label", `Learn why ${displayLabel} fits`);
  }
  el.addEventListener("click", () => { if (Date.now() < suppressClickUntil) return; if (finished) { showTileInfo(tile); return; } if (state.lockedTiles.has(tile.id)) return; state.selectedTileId = state.selectedTileId === tile.id ? null : tile.id; setMessage(); render(); });
  el.addEventListener("keydown", (e) => { if (!inspectable || (e.key !== "Enter" && e.key !== " ")) return; e.preventDefault(); showTileInfo(tile); });
  el.addEventListener("pointerdown", (e) => startTouchDrag(e, tile.id));
  el.addEventListener("dragstart", (e) => { if (finished || state.lockedTiles.has(tile.id)) { e.preventDefault(); return; } state.selectedTileId = tile.id; e.dataTransfer.setData("text/plain", tile.id); e.dataTransfer.effectAllowed = "move"; render(); });
  return el;
}
function getDropTarget(clientX, clientY) { const hit = document.elementFromPoint(clientX, clientY); if (!hit) return null; const slot = hit.closest(".slot"); if (slot) return slot; if (hit.closest("#bank")) return bankEl; const boardRect = boardEl.getBoundingClientRect(); const insideBoard = clientX >= boardRect.left && clientX <= boardRect.right && clientY >= boardRect.top && clientY <= boardRect.bottom; if (!insideBoard) return null; let nearestSlot = null; let nearestDistance = Infinity; slots.forEach((slotEl) => { if (slotEl.classList.contains("has-tile") || slotEl.classList.contains("revealed")) return; const rect = slotEl.getBoundingClientRect(); const centerX = rect.left + (rect.width / 2); const centerY = rect.top + (rect.height / 2); const distance = Math.hypot(clientX - centerX, clientY - centerY); if (distance < nearestDistance) { nearestDistance = distance; nearestSlot = slotEl; } }); const isTouchViewport = window.matchMedia?.("(max-width: 768px)")?.matches; const snapRadius = isTouchViewport ? Math.max(60, Math.min(boardRect.width, boardRect.height) * 0.16) : Math.max(42, Math.min(boardRect.width, boardRect.height) * 0.12); return nearestDistance <= snapRadius ? nearestSlot : null; }
function createGhost(tileId) { const ghost = document.createElement("div"); ghost.className = "drag-ghost"; ghost.textContent = tileById[tileId].label; document.body.appendChild(ghost); return ghost; }
function positionGhost(ghost, clientX, clientY) { ghost.style.left = `${clientX - ghost.offsetWidth / 2}px`; ghost.style.top = `${clientY - ghost.offsetHeight / 2}px`; }
function maybeAutoSubmitAfterPlacement() {
  if (!allPlaced() || state.solved || state.failed || state.livesUsed >= getActiveMaxLives()) return;
  window.setTimeout(() => {
    if (allPlaced() && !state.solved && !state.failed && state.livesUsed < getActiveMaxLives()) submitAnswers();
  }, 90);
}
// Pinch-zoom safe touch drag. When the page is zoomed, mobile browsers disagree about which viewport
// clientX/clientY, getBoundingClientRect, elementFromPoint and position:fixed are measured from.
// So the touch path uses document (page) coordinates only: pageX/pageY for the finger, and element
// positions computed from the offsetParent chain. Neither depends on zoom or on which viewport is used.
function pageRect(el) { let x = 0; let y = 0; let node = el; while (node) { x += node.offsetLeft; y += node.offsetTop; const parent = node.offsetParent; if (parent) { x += parent.clientLeft; y += parent.clientTop; } node = parent; } return { left: x, top: y, right: x + el.offsetWidth, bottom: y + el.offsetHeight, width: el.offsetWidth, height: el.offsetHeight }; }
function getDropTargetAtPagePoint(px, py) {
  const contains = (r, pad = 0) => px >= r.left - pad && px <= r.right + pad && py >= r.top - pad && py <= r.bottom + pad;
  let direct = null; slots.forEach((slotEl) => { if (!direct && contains(pageRect(slotEl))) direct = slotEl; }); if (direct) return direct;
  if (contains(pageRect(bankEl))) return bankEl;
  const boardRect = pageRect(boardEl); if (!contains(boardRect)) return null;
  let nearestSlot = null; let nearestDistance = Infinity;
  slots.forEach((slotEl) => { if (slotEl.classList.contains("has-tile") || slotEl.classList.contains("revealed")) return; const r = pageRect(slotEl); const distance = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2)); if (distance < nearestDistance) { nearestDistance = distance; nearestSlot = slotEl; } });
  const isTouchViewport = window.matchMedia?.("(max-width: 768px)")?.matches;
  const snapRadius = isTouchViewport ? Math.max(60, Math.min(boardRect.width, boardRect.height) * 0.16) : Math.max(42, Math.min(boardRect.width, boardRect.height) * 0.12);
  return nearestDistance <= snapRadius ? nearestSlot : null;
}
function positionTouchGhost(ghost, px, py) {
  // Absolute (document) positioning, self-corrected once in case <body> is offset or positioned.
  const place = () => { ghost.style.left = `${px - ghost.offsetWidth / 2 + touchDrag.ghostDx}px`; ghost.style.top = `${py - ghost.offsetHeight / 2 + touchDrag.ghostDy}px`; };
  place();
  if (!touchDrag.ghostCalibrated) { touchDrag.ghostCalibrated = true; const r = pageRect(ghost); const errX = px - (r.left + r.width / 2); const errY = py - (r.top + r.height / 2); if (Math.abs(errX) > 1 || Math.abs(errY) > 1) { touchDrag.ghostDx = errX; touchDrag.ghostDy = errY; place(); } }
}
function blockTouchScroll(e) { if (touchDrag && e.cancelable) e.preventDefault(); }
function stopTouchDrag() { window.removeEventListener("pointermove", onTouchDragMove); window.removeEventListener("pointerup", onTouchDragEnd); window.removeEventListener("pointercancel", onTouchDragEnd); window.removeEventListener("pointerdown", onTouchDragExtraPointer, true); document.removeEventListener("touchmove", blockTouchScroll); slots.forEach((slotEl) => slotEl.classList.remove("drag-target")); if (touchDrag?.ghost) touchDrag.ghost.remove(); touchDrag = null; }
function onTouchDragExtraPointer(e) { if (touchDrag && e.pointerType === "touch" && e.pointerId !== touchDrag.pointerId) stopTouchDrag(); }
function startTouchDrag(e, tileId) { if (e.pointerType !== "touch" || state.solved || state.failed || state.lockedTiles.has(tileId)) return; if (touchDrag) stopTouchDrag(); touchDrag = { tileId, pointerId: e.pointerId, startX: e.pageX, startY: e.pageY, lastX: e.pageX, lastY: e.pageY, moved: false, ghost: null, ghostDx: 0, ghostDy: 0, ghostCalibrated: false }; window.addEventListener("pointermove", onTouchDragMove); window.addEventListener("pointerup", onTouchDragEnd); window.addEventListener("pointercancel", onTouchDragEnd); window.addEventListener("pointerdown", onTouchDragExtraPointer, true); document.addEventListener("touchmove", blockTouchScroll, { passive: false }); }
function onTouchDragMove(e) { if (!touchDrag || e.pointerType !== "touch" || e.pointerId !== touchDrag.pointerId) return; const x = e.pageX; const y = e.pageY; touchDrag.lastX = x; touchDrag.lastY = y; const scale = window.visualViewport?.scale || 1; const distance = Math.hypot(x - touchDrag.startX, y - touchDrag.startY) * scale; if (!touchDrag.moved && distance > 6) { touchDrag.moved = true; touchDrag.ghost = createGhost(touchDrag.tileId); touchDrag.ghost.style.position = "absolute"; } if (touchDrag.moved && touchDrag.ghost) { positionTouchGhost(touchDrag.ghost, x, y); const target = getDropTargetAtPagePoint(x, y); slots.forEach((slotEl) => slotEl.classList.toggle("drag-target", slotEl === target)); } }
function onTouchDragEnd(e) { if (!touchDrag || e.pointerType !== "touch" || e.pointerId !== touchDrag.pointerId) return; const drag = touchDrag; const cancelled = e.type === "pointercancel"; const target = drag.moved && !cancelled ? getDropTargetAtPagePoint(drag.lastX, drag.lastY) : null; stopTouchDrag(); if (drag.moved) { suppressClickUntil = Date.now() + 350; let moved = false; if (target?.classList.contains("slot")) { pushUndo(); moved = moveTileToSlot(drag.tileId, target.dataset.slot); } else if (target === bankEl) { pushUndo(); moved = moveTileToPool(drag.tileId); } if (moved) { state.selectedTileId = null; setMessage(); render(); if (target?.classList.contains("slot")) maybeAutoSubmitAfterPlacement(); } } }
function moveTileToSlot(tileId, slot) { if (!tileById[tileId] || !SLOTS.includes(slot) || state.solved || state.failed || state.lockedTiles.has(tileId)) return false; const from = state.tileLocation[tileId]; if (from === slot) return true; const occupant = state.placements[slot]; if (occupant && state.lockedTiles.has(occupant)) return false; state.placements[slot] = tileId; state.tileLocation[tileId] = slot; if (from) { state.placements[from] = occupant || null; if (occupant) state.tileLocation[occupant] = from; } else if (occupant) { state.tileLocation[occupant] = null; } saveCurrentStageState(); return true; }
function moveTileToPool(tileId) { if (!tileById[tileId] || state.solved || state.failed || state.lockedTiles.has(tileId)) return false; const slot = state.tileLocation[tileId]; if (!slot) return true; state.placements[slot] = null; state.tileLocation[tileId] = null; saveCurrentStageState(); return true; }
function shakeBoard() { boardEl.classList.remove("shake"); void boardEl.offsetWidth; boardEl.classList.add("shake"); }
function activateHardLifeline() { closeLifelineModals(); setMessage("No lifeline needed. Hard is untimed now.", "#7a5a35"); render(); }
function maybeOfferLifeline() { return false; }
function finishWin() { state.solved = true; state.failed = false; SLOTS.forEach((slot) => { state.revealedSlots.add(slot); const tileId = state.placements[slot]; if (tileId) state.lockedTiles.add(tileId); }); const elapsedMs = getPuzzleElapsedMs(); const baseParams = getAnalyticsParams({ tries_used: state.tries, timer_remaining_ms: null, practice_mode: Boolean(state.practiceMode) }); trackEvent("puzzle_solved", baseParams); if (!state.practiceMode) { trackEvent("puzzle_complete", { ...baseParams, time_to_complete_ms: elapsedMs }); if (Number.isFinite(elapsedMs)) trackEvent("time_to_complete", { ...baseParams, time_to_complete_ms: elapsedMs }); } if (state.practiceMode) { setMessage(`Practice complete.${getLearnHint()}`, "#1f7a4f"); playTone("success"); vibrate([40, 30, 70]); render(); return; } updateProgressRecord(getActiveDate(), activeStage, "solved"); const record = getDayRecord(getActiveDate(), false); const completedDailySet = Boolean(record?.completedDailySet); const nextStage = getNextAvailableStage(activeStage); if (nextStage && !completedDailySet) { stageUnlockPulseActive = true; window.setTimeout(() => { stageUnlockPulseActive = false; render(); }, 2200); } setMessage((nextStage && !completedDailySet ? `${capitalize(activeStage)} cleared. ${capitalize(nextStage)} is unlocked.` : completedDailySet ? "Daily set complete." : `${capitalize(activeStage)} solved.`) + getLearnHint(), "#1f7a4f"); playTone("success"); vibrate([40, 30, 70]); render(); if (completedDailySet) scheduleDailyCompleteModal(3000); }
function revealFailureBoard(reason = "Out of tries.") {
  state.failed = true;
  state.solved = false;
  state.selectedTileId = null;
  if (!state.practiceMode) {
    trackEvent("puzzle_fail", getAnalyticsParams({
      tries_used: state.tries,
      timer_remaining_ms: null,
      failure_reason: normalizeFailureReason(reason)
    }));
  }
  revealSolutionTiles();
  if (activeStage === "hard" && !state.practiceMode) {
    state.lastTimerTickAt = null;
    updateProgressRecord(getActiveDate(), activeStage, "failed");
    setMessage(`Today's Hard puzzle got away.${getLearnHint()}`, "#991b1b");
    playTone("fail");
    vibrate([120, 60, 120]);
    render();
    scheduleHardMissedModal(3000);
    return;
  }
  if (!state.practiceMode) updateProgressRecord(getActiveDate(), activeStage, "failed");
  setMessage((state.practiceMode ? "Practice over. Solution revealed." : reason) + getLearnHint(), "#991b1b");
  playTone("fail");
  vibrate([120, 60, 120]);
  render();
}
function submitAnswers() { if (!allPlaced() || state.solved || state.failed || state.livesUsed >= getActiveMaxLives()) return; state.tries += 1; const correctSet = new Set(correctSlots()); const wrongSlots = []; const wrongCircles = new Set(); const slotToCircles = { S1: ["A", "B"], S2: ["A", "C"], S3: ["B", "C"], S4: ["A", "B", "C"] }; SLOTS.forEach((slot) => { const tileId = state.placements[slot]; if (!tileId) return; if (correctSet.has(slot)) { state.revealedSlots.add(slot); state.lockedTiles.add(tileId); } else { wrongSlots.push(slot); slotToCircles[slot].forEach((circle) => wrongCircles.add(circle)); } }); if (state.revealedSlots.size === SLOTS.length) { finishWin(); return; } state.livesUsed += 1; state.history = []; shakeBoard(); if (state.livesUsed >= getActiveMaxLives()) { revealFailureBoard(); return; } state.wrongSlots = new Set(wrongSlots); state.wrongCircles = wrongCircles; playTone("incorrect"); vibrate([45, 35, 45]); render(); window.setTimeout(() => { wrongSlots.forEach((slot) => { const tileId = state.placements[slot]; if (!tileId) return; state.placements[slot] = null; state.tileLocation[tileId] = null; }); state.wrongSlots = new Set(); state.wrongCircles = new Set(); const remaining = SLOTS.length - state.revealedSlots.size; setMessage(`${remaining} ${remaining === 1 ? "spot is" : "spots are"} still wrong.`, "#b91c1c"); render(); }, 900); }
function resetCurrentPuzzle() { if (getStageRecord()?.status && !state.practiceMode) return; const tries = state.tries; const livesUsed = state.livesUsed; const practiceMode = state.practiceMode; state = createState(); state.tries = tries; state.livesUsed = livesUsed; state.practiceMode = practiceMode; state.timerRemainingMs = null; dayStates[getStageKey()] = snap(); setMessage(practiceMode ? "Practice Mode - no streak or badge credit." : ""); render(); }
function render() { syncHardTimer(); bankGridEl.innerHTML = ""; const order = Array.isArray(state.bankOrder) && state.bankOrder.length ? state.bankOrder : currentTiles.map((tile) => tile.id); order.forEach((tileId) => { if (state.tileLocation[tileId] === null) bankGridEl.appendChild(makeTile(tileId)); }); Object.entries(circleEls).forEach(([key, el]) => { el.classList.toggle("wrong-circle", state.wrongCircles?.has(key)); }); slots.forEach((slotEl) => { const slot = slotEl.dataset.slot; slotEl.classList.remove("revealed", "locked", "drag-target", "has-tile", "wrong"); slotEl.querySelector(".tile")?.remove(); const tileId = state.placements[slot]; if (tileId) { slotEl.classList.add("has-tile"); slotEl.appendChild(makeTile(tileId)); } if (state.revealedSlots.has(slot)) slotEl.classList.add("revealed"); if (state.wrongSlots?.has(slot)) slotEl.classList.add("wrong"); if (tileId && state.lockedTiles.has(tileId)) slotEl.classList.add("locked"); }); boardEl.classList.toggle("failed", state.failed); updateHeaderUi(); updateColorProgress(); updateLives(); updateButtons(); updateShareUi(); scheduleSlotLayout(); saveCurrentStageState(); }
function loadDay(dayIndex, stage = "easy", section = "today") {
  if (!DAILY_SETS.length) return;
  closeDailyCompleteModal();
  closeHardMissedModal();
  activeDayIndex = Math.max(0, Math.min(dayIndex, DAILY_SETS.length - 1));
  activeSection = section;
  const day = DAILY_SETS[activeDayIndex].date;
  if (!getAvailableStages(day).includes(stage) || !isStageUnlocked(stage, day)) stage = getBestStageForDay(day);
  activeStage = stage;
  const puzzle = getActivePuzzle();
  if (!puzzle) return;
  hideTileInfo({ skipRender: true });
  currentTiles = puzzle.tiles.map((tile, index) => ({ id: `t${index + 1}`, label: tile.label, revealLabel: tile.revealLabel || null, correctSlot: tile.correctSlot, logicNote: tile.logicNote || null, fact: tile.fact || null }));
  tileById = Object.fromEntries(currentTiles.map((tile) => [tile.id, tile]));
  labelAEl.textContent = puzzle.labels.A;
  labelBEl.textContent = puzzle.labels.B;
  labelCEl.textContent = puzzle.labels.C;
  const record = getStageRecord();
  state = record?.status === "solved" ? buildSolvedState(record) : record?.status === "failed" ? buildFailedState(record) : restorePlayableState(dayStates[getStageKey()]);
  if (!record?.status) trackPuzzleStart(getActiveDate(), activeStage);
  setMessage();
  render();
  if (record?.status === "failed" && activeStage === "hard") openHardMissedModal();
}
function switchStage(stage) { if (stage === activeStage) return; if (!isStageUnlocked(stage)) return; if (stageUnlockPulseActive) stageUnlockPulseActive = false; loadDay(activeDayIndex, stage, activeSection); }
function goToToday() {
  const todayIndex = resolveLiveDayIndex();
  loadDay(todayIndex, getBestStageForDay(DAILY_SETS[todayIndex].date), "today");
}
function openArchiveDay(day) { const index = DAILY_SETS.findIndex((entry) => entry.date === day); if (index === -1) return; closeArchive(); loadDay(index, "easy", "archive"); }
slots.forEach((slotEl) => { slotEl.addEventListener("click", () => { if (state.solved || state.failed) return; const slot = slotEl.dataset.slot; if (!state.selectedTileId) { const occupant = state.placements[slot]; if (occupant && !state.lockedTiles.has(occupant)) { pushUndo(); moveTileToPool(occupant); setMessage(); render(); } return; } pushUndo(); if (moveTileToSlot(state.selectedTileId, slot)) { state.selectedTileId = null; setMessage(); render(); maybeAutoSubmitAfterPlacement(); } }); slotEl.addEventListener("dragover", (e) => { e.preventDefault(); slotEl.classList.add("drag-target"); }); slotEl.addEventListener("dragleave", () => slotEl.classList.remove("drag-target")); slotEl.addEventListener("drop", (e) => { e.preventDefault(); slotEl.classList.remove("drag-target"); const tileId = e.dataTransfer.getData("text/plain"); if (!tileId) return; pushUndo(); if (moveTileToSlot(tileId, slotEl.dataset.slot)) { state.selectedTileId = null; setMessage(); render(); maybeAutoSubmitAfterPlacement(); } }); });
bankEl.addEventListener("dragover", (e) => e.preventDefault());
bankEl.addEventListener("drop", (e) => { e.preventDefault(); const tileId = e.dataTransfer.getData("text/plain"); if (!tileId) return; pushUndo(); if (moveTileToPool(tileId)) { state.selectedTileId = null; setMessage(); render(); } });
tileInfoCloseBtn?.addEventListener("click", () => hideTileInfo());
undoBtn?.addEventListener("click", undo); clearBtn?.addEventListener("click", resetCurrentPuzzle); shareBtn?.addEventListener("click", copyShareResults); todayBtn?.addEventListener("click", goToToday); archiveBtn?.addEventListener("click", openArchive); statsBtn?.addEventListener("click", openStats); badgesBtn?.addEventListener("click", openBadges); easyBtn?.addEventListener("click", () => switchStage("easy")); mediumBtn?.addEventListener("click", () => switchStage("medium")); hardBtn?.addEventListener("click", () => switchStage("hard")); tutorialStartBtn?.addEventListener("click", dismissTutorial); tutorialSkipBtn?.addEventListener("click", dismissTutorial); launchPlayBtn?.addEventListener("click", closeLaunchScreen); launchHowBtn?.addEventListener("click", openTutorial); statsCloseBtn?.addEventListener("click", closeStats); archiveCloseBtn?.addEventListener("click", closeArchive); badgesCloseBtn?.addEventListener("click", closeBadges); badgeUnlockCloseBtn?.addEventListener("click", closeBadgeUnlock); badgeDetailCloseBtn?.addEventListener("click", closeBadgeDetail); statsResetBtn?.addEventListener("click", () => { if (window.confirm("Reset all local daily progress, stats, and badges on this device?")) resetStats(); }); homeScreenTriggerEls.forEach((button) => button?.addEventListener("click", triggerAddToHomeScreen)); useLifelineBtn?.addEventListener("click", activateHardLifeline); homeScreenCloseBtn?.addEventListener("click", () => { homeScreenModalEl.hidden = true; if (homeScreenReturnToLifeline) { lifelineModalEl.hidden = false; } homeScreenReturnToLifeline = false; }); homeScreenUseBtn?.addEventListener("click", activateHardLifeline); hardReadyStartBtn?.addEventListener("click", beginHardTimedMode); hardReadyZenBtn?.addEventListener("click", startHardZenMode); dailyCompleteCloseBtn?.addEventListener("click", closeDailyCompleteModal); dailyCompleteShareBtn?.addEventListener("click", copyShareResults); dailyCompleteStatsBtn?.addEventListener("click", () => { closeDailyCompleteModal(); openStats(); }); dailyCompleteArchiveBtn?.addEventListener("click", () => { closeDailyCompleteModal(); openArchive(); }); hardMissedRetryBtn?.addEventListener("click", startHardPracticeMode); hardMissedShareBtn?.addEventListener("click", copyShareResults); hardMissedStatsBtn?.addEventListener("click", () => { closeHardMissedModal(); openStats(); }); hardMissedArchiveBtn?.addEventListener("click", () => { closeHardMissedModal(); openArchive(); });
archiveListEl?.addEventListener("click", (e) => { const button = e.target.closest(".archive-day[data-date]"); if (!button) return; openArchiveDay(button.dataset.date); });
function stepArchiveMonth(amount) { if (!archiveMonthKey) return; const liveDay = getLiveDayStamp(); const keys = [...new Set(DAILY_SETS.filter((set) => set.date < liveDay).map((set) => getMonthKey(set.date)))].sort(); const index = keys.indexOf(archiveMonthKey); const next = keys[index + amount]; if (index === -1 || !next) return; archiveMonthKey = next; renderArchive(); }
archivePrevBtn?.addEventListener("click", () => stepArchiveMonth(-1));
archiveNextBtn?.addEventListener("click", () => stepArchiveMonth(1));
badgeListEl?.addEventListener("click", (e) => { const button = e.target.closest(".badge-item.unlocked[data-badge-key]"); if (!button) return; openBadgeDetail(button.dataset.badgeKey); });
function getPuzzleNumber(day = getLiveDayStamp()) {
  const orderedDates = DAILY_SETS
    .map((entry) => entry.date)
    .slice()
    .sort((a, b) => a.localeCompare(b));
  const index = orderedDates.indexOf(day);
  return index === -1 ? orderedDates.length : index + 1;
}
function updateLaunchUi() {
  const liveDay = getLiveDayStamp();
  const meta = getDerivedStats();
  const streak = meta.visibleDailyStreak;
  if (launchDateEl) launchDateEl.textContent = formatLongDate(liveDay);
  if (launchNumberEl) launchNumberEl.textContent = `No. ${getPuzzleNumber(liveDay)}`;
  if (launchCopyEl) {
    const notice = stats?.freezeNotice;
    if (notice && notice.on === liveDay) {
      launchCopyEl.textContent = `A streak freeze saved your ${notice.streak}-day streak. Play today to keep it going.`;
    } else if (streak > 0) {
      launchCopyEl.textContent = `Keep your ${streak}-day streak alive.${meta.streakFreezes ? ` ${formatFreezeCount(meta.streakFreezes)} ready.` : ""}`;
    } else {
      launchCopyEl.textContent = "Start a streak today.";
    }
  }
}
function handleCalendarDayChange() {
  const localDay = getLocalDayStamp();
  if (localDay === currentCalendarDay) return;
  currentCalendarDay = localDay;
  try { applyStreakFreezes(); } catch (error) {}
  updateLaunchUi();
  trackReturnVisit();
  if (!DAILY_SETS.length) return;
  if (activeSection === "today") {
    goToToday();
  } else {
    updateHeaderUi();
    renderArchive();
  }
}

function scheduleMidnightRollover() {
  if (midnightRolloverTimeout) window.clearTimeout(midnightRolloverTimeout);
  const now = new Date();
  const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 50);
  const delay = Math.max(250, nextMidnight.getTime() - now.getTime());
  midnightRolloverTimeout = window.setTimeout(() => {
    handleCalendarDayChange();
    scheduleMidnightRollover();
  }, delay);
}

function syncTutorialCaption() {
  if (!tutorialCaptionEl || !tutorialVideoEl) return;
  const track = tutorialVideoEl.textTracks?.[0];
  const activeCue = track?.activeCues?.length ? track.activeCues[0] : null;
  tutorialCaptionEl.textContent = activeCue ? activeCue.text : "";
  tutorialCaptionEl.hidden = !activeCue;
}
function resetTutorialPlayback(shouldPlay = false) {
  if (!tutorialVideoEl) return;
  try {
    const track = tutorialVideoEl.textTracks?.[0];
    if (track) track.mode = "hidden";
  } catch (error) {}
  tutorialVideoEl.pause();
  try {
    tutorialVideoEl.currentTime = 0;
  } catch (error) {}
  if (tutorialCaptionEl) {
    tutorialCaptionEl.textContent = "";
    tutorialCaptionEl.hidden = true;
  }
  if (tutorialPlayFallbackEl) tutorialPlayFallbackEl.hidden = true;
  if (shouldPlay) {
    const playAttempt = tutorialVideoEl.play();
    if (playAttempt && typeof playAttempt.then === "function") {
      playAttempt
        .then(() => { if (tutorialPlayFallbackEl) tutorialPlayFallbackEl.hidden = true; })
        .catch(() => { if (tutorialPlayFallbackEl) tutorialPlayFallbackEl.hidden = false; });
    }
    window.setTimeout(syncTutorialCaption, 120);
  }
}
tutorialPlayFallbackEl?.addEventListener("click", () => {
  if (!tutorialVideoEl) return;
  tutorialVideoEl.play()
    .then(() => { tutorialPlayFallbackEl.hidden = true; })
    .catch(() => {});
});
function openTutorial() {
  closeLaunchScreen();
  tutorialEl.hidden = false;
  resetTutorialPlayback(true);
}
function dismissTutorial() {
  tutorialEl.hidden = true;
  resetTutorialPlayback(false);
  safeSetStorage(TUTORIAL_KEY, "1");
}
function closeLaunchScreen() {
  if (launchScreenEl) launchScreenEl.hidden = true;
}
[statsModalEl, archiveModalEl, badgesModalEl, badgeUnlockModalEl, badgeDetailModalEl, tileInfoModalEl, dailyCompleteModalEl, hardMissedModalEl, hardReadyModalEl].forEach((modal) => { modal?.addEventListener("click", (e) => { if (e.target !== modal) return; if (modal === statsModalEl) closeStats(); if (modal === archiveModalEl) closeArchive(); if (modal === badgesModalEl) closeBadges(); if (modal === badgeUnlockModalEl) closeBadgeUnlock(); if (modal === badgeDetailModalEl) closeBadgeDetail(); if (modal === tileInfoModalEl) hideTileInfo(); if (modal === dailyCompleteModalEl) closeDailyCompleteModal(); if (modal === hardMissedModalEl) closeHardMissedModal(); if (modal === hardReadyModalEl) closeHardReadyModal(); }); });
window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); deferredInstallPrompt = e; }); window.addEventListener("appinstalled", () => { deferredInstallPrompt = null; }); window.addEventListener("resize", scheduleSlotLayout); window.addEventListener("load", () => { scheduleSlotLayout(); handleCalendarDayChange(); scheduleMidnightRollover(); }); window.addEventListener("visibilitychange", () => { if (!document.hidden) { handleCalendarDayChange(); scheduleMidnightRollover(); } }); window.addEventListener("keydown", (e) => { if (e.key !== "Escape") return; closeStats(); closeArchive(); closeBadges(); closeLifelineModals(); closeBadgeUnlock(); closeBadgeDetail(); hideTileInfo(); closeDailyCompleteModal(); closeHardMissedModal(); closeHardReadyModal(); });
window.setInterval(handleCalendarDayChange, 60000);
if (tutorialVideoEl) {
  tutorialVideoEl.addEventListener("loadedmetadata", () => {
    try {
      const track = tutorialVideoEl.textTracks?.[0];
      if (track) {
        track.mode = "hidden";
        track.addEventListener("cuechange", syncTutorialCaption);
      }
    } catch (error) {}
    syncTutorialCaption();
  });
  tutorialVideoEl.addEventListener("timeupdate", syncTutorialCaption);
  tutorialVideoEl.addEventListener("ended", syncTutorialCaption);
}
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    let didRefreshForNewWorker = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (didRefreshForNewWorker) return;
      didRefreshForNewWorker = true;
      window.location.reload();
    });
    navigator.serviceWorker.register('./sw.js?v=20260404c').then((registration) => {
      registration.update().catch(() => {});
    }).catch(() => {});
  });
}

/* ===================== Retention features (Oct 2026) =====================
   Streak freezes, Save App nudge, tomorrow teaser, theme/Sunday/credit ribbon,
   daily email signup, and puzzle submissions. All optional fields in the puzzle
   data (`theme` on a day, `credit` on a puzzle) are safe to omit. */
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
function isSundayStamp(dayStamp) {
  if (!dayStamp) return false;
  const [y, m, d] = String(dayStamp).split("-").map(Number);
  return new Date(y, m - 1, d).getDay() === 0;
}
function getDaySet(dayStamp) { return DAILY_SETS.find((entry) => entry.date === dayStamp) || null; }

/* ---- Streak freezes ---- */
function getCoveredDays() {
  const completed = new Set(Object.values(stats.dayHistory || {}).filter((record) => record?.streakEligible).map((record) => record.date));
  const frozen = new Set(Array.isArray(stats.frozenDays) ? stats.frozenDays : []);
  return { completed, frozen, covered: (day) => completed.has(day) || frozen.has(day) };
}
// Runs on load and when the calendar day changes. If the player missed day(s)
// and has enough freezes, the missed days are covered automatically.
function applyStreakFreezes() {
  if (!stats || !DAILY_SETS.length) return null;
  stats.frozenDays = Array.isArray(stats.frozenDays) ? stats.frozenDays : [];
  const available = Math.max(0, Math.min(MAX_STREAK_FREEZES, Number(stats.streakFreezes) || 0));
  if (!available) return null;
  const liveDay = getLiveDayStamp();
  const yesterday = shiftDayStamp(liveDay, -1);
  const { completed, covered } = getCoveredDays();
  if (!completed.size || covered(liveDay) || covered(yesterday)) return null;
  const gap = [];
  let cursor = yesterday;
  while (!covered(cursor) && gap.length <= MAX_STREAK_FREEZES) { gap.push(cursor); cursor = shiftDayStamp(cursor, -1); }
  if (gap.length > available) return null; // too many missed days; streak is lost, keep the freezes
  const streakBefore = getDerivedStats().runByDay[cursor] || 0;
  if (streakBefore < 1) return null;
  gap.forEach((day) => stats.frozenDays.push(day));
  stats.streakFreezes = available - gap.length;
  stats.freezeNotice = { streak: streakBefore, daysCovered: gap.length, on: liveDay };
  saveStats();
  trackEvent("streak_freeze_used", { puzzle_date: liveDay, days_covered: gap.length, daily_streak: streakBefore, freezes_left: stats.streakFreezes });
  return stats.freezeNotice;
}
// Called when a daily set is completed. One starter freeze at the first 3-day
// streak, then one for every 7 days. Holds at most MAX_STREAK_FREEZES.
function awardStreakFreezeIfEarned() {
  if (!stats) return false;
  const liveDay = getLiveDayStamp();
  stats.freezeAwards = Array.isArray(stats.freezeAwards) ? stats.freezeAwards : [];
  if (stats.freezeAwards.includes(liveDay)) return false;
  const streak = getDerivedStats().visibleDailyStreak;
  const starter = streak >= 3 && !stats.starterFreezeGiven;
  const milestone = streak > 0 && streak % 7 === 0;
  if (!starter && !milestone) return false;
  if (starter) stats.starterFreezeGiven = true;
  const current = Math.max(0, Number(stats.streakFreezes) || 0);
  if (current >= MAX_STREAK_FREEZES) { saveStats(); return false; }
  stats.streakFreezes = current + 1;
  stats.freezeAwards.push(liveDay);
  stats.lastFreezeEarnedOn = liveDay;
  saveStats();
  trackEvent("streak_freeze_earned", { puzzle_date: liveDay, daily_streak: streak, freezes_held: stats.streakFreezes, reason: starter ? "starter" : "weekly" });
  return true;
}
function formatFreezeCount(count) { return `${count} streak freeze${count === 1 ? "" : "s"}`; }

/* ---- Save App (home screen) nudge ---- */
function getSaveAppPromptCount() { return Number(safeGetStorage(SAVE_APP_PROMPT_KEY)) || 0; }
function shouldOfferSaveApp(streak) { return streak >= 3 && !isStandaloneMode() && getSaveAppPromptCount() < 3; }

/* ---- Tomorrow teaser ---- */
function getTomorrowTeaser() {
  if (activeSection !== "today") return null;
  const next = getDaySet(shiftDayStamp(getActiveDate(), 1));
  if (!next?.hard?.labels) return null;
  return { date: next.date, theme: next.theme || "", sunday: isSundayStamp(next.date), category: next.hard.labels.A };
}
function formatTimeUntilMidnight() {
  const now = new Date();
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const mins = Math.max(1, Math.round((midnight - now) / 60000));
  const h = Math.floor(mins / 60); const m = mins % 60;
  return h ? `${h}h ${m}m` : `${m}m`;
}

/* ---- Ribbon: theme week, Sunday Stumper, puzzle credit ---- */
function updateFeatureRibbon() {
  const ribbonEl = document.getElementById("feature-ribbon");
  if (!ribbonEl) return;
  const day = getActiveDate();
  const set = getDaySet(day);
  const puzzle = getActivePuzzle();
  const tags = [];
  if (set?.theme) tags.push(`<span class="ribbon-tag ribbon-theme">${escapeHtml(set.theme)}</span>`);
  if (activeStage === "hard" && isSundayStamp(day)) tags.push(`<span class="ribbon-tag ribbon-sunday">Sunday Stumper</span>`);
  const credit = puzzle?.credit ? `<div class="ribbon-credit">Puzzle by ${escapeHtml(puzzle.credit)}</div>` : "";
  ribbonEl.innerHTML = (tags.length ? `<div class="ribbon-tags">${tags.join("")}</div>` : "") + credit;
  ribbonEl.hidden = !tags.length && !credit;
}

/* ---- Daily email signup (Mailchimp JSONP) ---- */
function submitReminderSignup(email) {
  return new Promise((resolve, reject) => {
    if (!REMINDER_SIGNUP_URL) { reject(new Error("not-configured")); return; }
    const callbackName = `cgSignup${Date.now()}`;
    const script = document.createElement("script");
    const timer = window.setTimeout(() => { cleanup(); reject(new Error("timeout")); }, 10000);
    function cleanup() { window.clearTimeout(timer); try { delete window[callbackName]; } catch (e) { window[callbackName] = undefined; } script.remove(); }
    window[callbackName] = (data) => { cleanup(); resolve(data || {}); };
    script.onerror = () => { cleanup(); reject(new Error("network")); };
    const base = REMINDER_SIGNUP_URL.replace("/post?", "/post-json?");
    script.src = `${base}${base.includes("?") ? "&" : "?"}EMAIL=${encodeURIComponent(email)}&c=${callbackName}`;
    document.body.appendChild(script);
  });
}
function wireReminderForm() {
  const form = document.getElementById("reminder-panel");
  if (!form) return;
  const input = document.getElementById("reminder-email");
  const status = document.getElementById("reminder-status");
  const button = document.getElementById("reminder-submit");
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = (input?.value || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { if (status) status.textContent = "Please enter a valid email address."; return; }
    if (button) button.disabled = true;
    if (status) status.textContent = "Signing you up…";
    try {
      const data = await submitReminderSignup(email);
      const message = String(data.msg || "");
      const ok = data.result === "success" || /already subscribed/i.test(message);
      if (ok) {
        safeSetStorage(REMINDER_KEY, "1");
        if (status) status.textContent = /confirm/i.test(message) ? "Almost done — check your inbox to confirm." : "You're in! Tomorrow's puzzle will be in your inbox.";
        trackEvent("reminder_signup", { result: "success" });
        window.setTimeout(() => { const panel = document.getElementById("reminder-panel"); if (panel) panel.hidden = true; }, 3500);
      } else {
        if (status) status.textContent = "That didn't go through. Please check the address and try again.";
        trackEvent("reminder_signup", { result: "error" });
      }
    } catch (error) {
      if (status) status.textContent = "Couldn't reach the signup service. Please try again later.";
      trackEvent("reminder_signup", { result: "network_error" });
    } finally {
      if (button) button.disabled = false;
    }
  });
}

/* ---- Puzzle submissions ---- */
function openSubmitModal(source = "unknown") {
  const modal = document.getElementById("submit-modal");
  if (!modal) return;
  closeDailyCompleteModal();
  modal.hidden = false;
  trackEvent("submit_puzzle_open", { opened_from: source });
}
function closeSubmitModal() { const modal = document.getElementById("submit-modal"); if (modal) modal.hidden = true; }
function wireSubmitModal() {
  const modal = document.getElementById("submit-modal");
  const form = document.getElementById("submit-form");
  if (!modal || !form) return;
  document.querySelectorAll("[data-open-submit]").forEach((el) => el.addEventListener("click", (event) => { event.preventDefault(); openSubmitModal(el.dataset.openSubmit || "link"); }));
  document.getElementById("submit-close")?.addEventListener("click", closeSubmitModal);
  modal.addEventListener("click", (event) => { if (event.target === modal) closeSubmitModal(); });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = (name) => (form.elements[name]?.value || "").trim();
    const status = document.getElementById("submit-status");
    const required = ["catA", "catB", "catC", "ab", "ac", "bc", "abc"];
    if (required.some((name) => !value(name))) { if (status) status.textContent = "Please fill in all three categories and all four overlap answers."; return; }
    const body = [
      "Common Ground puzzle submission",
      "",
      `Category A: ${value("catA")}`,
      `Category B: ${value("catB")}`,
      `Category C: ${value("catC")}`,
      "",
      `A + B only (not C): ${value("ab")}`,
      `A + C only (not B): ${value("ac")}`,
      `B + C only (not A): ${value("bc")}`,
      `All three: ${value("abc")}`,
      "",
      `Credit as: ${value("credit") || "(no credit)"}`,
      `Why it's fun / notes: ${value("notes") || "-"}`
    ].join("\n");
    const subject = `Common Ground puzzle idea: ${value("catA")} + ${value("catB")} + ${value("catC")}`;
    trackEvent("submit_puzzle_send", { has_credit: Boolean(value("credit")) });
    window.location.href = `mailto:${PUZZLE_SUBMIT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (status) status.textContent = "Your email app should open with the puzzle filled in — just hit send. Thank you!";
  });
}

/* ---- Daily-complete modal extras ---- */
function renderRetentionPanels({ freezeEarned = false } = {}) {
  const meta = getDerivedStats();
  const streak = meta.visibleDailyStreak;
  const streakEl = document.getElementById("dc-streak");
  if (streakEl) {
    const freezeLine = freezeEarned
      ? `<div class="dc-streak-note dc-streak-earned">You earned a streak freeze! It covers a missed day automatically.</div>`
      : (meta.streakFreezes ? `<div class="dc-streak-note">${formatFreezeCount(meta.streakFreezes)} ready</div>` : `<div class="dc-streak-note">Earn a streak freeze every 7 days in a row.</div>`);
    streakEl.innerHTML = streak > 0 ? `<div class="dc-streak-count">${streak}-day streak</div>${freezeLine}` : "";
    streakEl.hidden = streak <= 0;
  }
  const teaserEl = document.getElementById("dc-teaser");
  const teaser = getTomorrowTeaser();
  if (teaserEl) {
    if (teaser) {
      const lead = teaser.theme ? `Tomorrow: ${escapeHtml(teaser.theme)}` : (teaser.sunday ? "Tomorrow: the Sunday Stumper" : "Tomorrow's Hard");
      teaserEl.innerHTML = `<div class="dc-kicker">${lead}</div><div class="dc-teaser-line">One category is <strong>${escapeHtml(teaser.category)}</strong>.</div><div class="dc-teaser-time">New puzzle in ${formatTimeUntilMidnight()}</div>`;
      teaserEl.hidden = false;
      trackEvent("teaser_shown", { puzzle_date: getActiveDate(), teaser_date: teaser.date });
    } else {
      teaserEl.hidden = true;
    }
  }
  const saveEl = document.getElementById("dc-saveapp");
  let saveAppShown = false;
  if (saveEl) {
    if (shouldOfferSaveApp(streak)) {
      saveAppShown = true;
      const copy = isIosDevice()
        ? `Your ${streak}-day streak lives in this browser, and Safari can erase it if you skip a week. Save Common Ground to your Home Screen to keep it safe.`
        : `Save Common Ground as an app so your ${streak}-day streak is always one tap away.`;
      const copyEl = document.getElementById("dc-saveapp-copy");
      if (copyEl) copyEl.textContent = copy;
      saveEl.hidden = false;
      safeSetStorage(SAVE_APP_PROMPT_KEY, String(getSaveAppPromptCount() + 1));
      trackEvent("save_app_prompt_shown", { daily_streak: streak, ios: isIosDevice() });
    } else {
      saveEl.hidden = true;
    }
  }
  const reminderEl = document.getElementById("reminder-panel");
  // One ask per day: protecting the streak (Save App) takes priority over the email signup.
  if (reminderEl) reminderEl.hidden = saveAppShown || !REMINDER_SIGNUP_URL || safeGetStorage(REMINDER_KEY) === "1" || activeSection !== "today";
}

document.getElementById("dc-saveapp-btn")?.addEventListener("click", (event) => {
  safeSetStorage(SAVE_APP_PROMPT_KEY, "99");
  trackEvent("save_app_click", { opened_from: "daily_complete" });
  closeDailyCompleteModal();
  triggerAddToHomeScreen(event);
});
wireReminderForm();
wireSubmitModal();

/* ---- Extra analytics for existing UI ---- */
tutorialSkipBtn?.addEventListener("click", () => trackEvent("tutorial_dismiss", { method: "skip" }));
tutorialStartBtn?.addEventListener("click", () => trackEvent("tutorial_dismiss", { method: "start_playing" }));
launchHowBtn?.addEventListener("click", () => trackEvent("tutorial_open", { opened_from: "launch" }));
archiveBtn?.addEventListener("click", () => trackEvent("archive_open", {}));
statsBtn?.addEventListener("click", () => trackEvent("stats_open", {}));
badgesBtn?.addEventListener("click", () => trackEvent("badges_open", {}));
homeScreenTriggerEls.forEach((button) => button?.addEventListener("click", () => trackEvent("save_app_click", { opened_from: button?.id || "nav" })));

stats = loadStats();
applyStreakFreezes();
trackReturnVisit();
updateLaunchUi();
tutorialEl.hidden = true;
if (DAILY_SETS.length) loadDay(activeDayIndex, getBestStageForDay(DAILY_SETS[activeDayIndex].date), "today"); else setMessage("No daily sets are available yet.", "#991b1b");
/* Deep link from the past-puzzles pages: /?day=YYYY-MM-DD opens that day like the in-app archive. */
(function openDeepLinkedDay() {
  try {
    const requested = new URLSearchParams(window.location.search).get("day");
    if (!requested || !DAILY_SETS.length) return;
    const index = DAILY_SETS.findIndex((entry) => entry.date === requested);
    if (index === -1) return;
    const liveDay = getLiveDayStamp();
    if (requested > liveDay) return;
    if (requested < liveDay) { loadDay(index, "easy", "archive"); closeLaunchScreen(); trackEvent("archive_deep_link", { day: requested }); }
    window.history.replaceState(null, "", window.location.pathname);
  } catch (err) {}
})();
document.body.classList.remove("app-loading");
document.body.classList.add("app-ready");












































