import { useState, useEffect, useRef } from "react";

// ─── DESIGN SYSTEM ────────────────────────────────────────────────────────────
const COLORS = {
  bg: "#0B0F1A",
  surface: "#111827",
  surfaceHover: "#1C2333",
  border: "#1E2D45",
  borderLight: "#2A3F5F",
  accent: "#00D4AA",
  accentDark: "#00A882",
  accentGlow: "rgba(0,212,170,0.15)",
  gold: "#F5A623",
  red: "#EF4444",
  redGlow: "rgba(239,68,68,0.12)",
  blue: "#3B82F6",
  blueGlow: "rgba(59,130,246,0.12)",
  text: "#E8EDF5",
  textMuted: "#6B7A99",
  textDim: "#3D4F6B",
  white: "#FFFFFF",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    background: ${COLORS.bg};
    color: ${COLORS.text};
    font-family: 'Inter', sans-serif;
    font-size: 16px;
    line-height: 1.5;
    min-height: 100vh;
    overflow-x: hidden;
  }

  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: ${COLORS.bg}; }
  ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: ${COLORS.borderLight}; }

  .app-shell {
    display: flex;
    min-height: 100vh;
  }

  /* SIDEBAR */
  .sidebar {
    width: 240px;
    min-height: 100vh;
    background: ${COLORS.surface};
    border-right: 1px solid ${COLORS.border};
    display: flex;
    flex-direction: column;
    position: fixed;
    top: 0; left: 0; bottom: 0;
    z-index: 100;
    transition: transform 0.3s ease;
    box-shadow: 2px 0 10px rgba(0,0,0,0.3);
  }

  .sidebar-brand {
    padding: 24px 20px 20px;
    border-bottom: 1px solid ${COLORS.border};
  }

  .brand-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 4px;
  }

  .brand-icon {
    width: 34px; height: 34px;
    background: linear-gradient(135deg, ${COLORS.accent}, ${COLORS.blue});
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
    flex-shrink: 0;
  }

  .brand-name {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 15px;
    color: ${COLORS.white};
    letter-spacing: -0.3px;
    line-height: 1.1;
  }

  .brand-sub {
    font-size: 10px;
    color: ${COLORS.textMuted};
    letter-spacing: 0.5px;
    text-transform: uppercase;
    margin-top: 2px;
    font-family: 'IBM Plex Mono', monospace;
  }

  .sidebar-nav {
    flex: 1;
    padding: 12px 10px;
    overflow-y: auto;
  }

  .nav-section-label {
    font-size: 9px;
    font-family: 'IBM Plex Mono', monospace;
    color: ${COLORS.textDim};
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 8px 10px 4px;
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 9px 10px;
    border-radius: 8px;
    cursor: pointer;
    font-size: 13px;
    font-weight: 400;
    color: ${COLORS.textMuted};
    transition: all 0.15s ease;
    margin-bottom: 1px;
  }

  .nav-item:hover { background: ${COLORS.surfaceHover}; color: ${COLORS.text}; }

  .nav-item.active {
    background: ${COLORS.accentGlow};
    color: ${COLORS.accent};
    font-weight: 500;
  }

  .nav-item.active .nav-icon { color: ${COLORS.accent}; }

  .nav-icon { font-size: 15px; width: 18px; text-align: center; flex-shrink: 0; }

  .nav-badge {
    margin-left: auto;
    background: ${COLORS.red};
    color: white;
    font-size: 9px;
    font-family: 'IBM Plex Mono', monospace;
    padding: 1px 5px;
    border-radius: 20px;
    font-weight: 500;
  }

  .sidebar-footer {
    padding: 14px;
    border-top: 1px solid ${COLORS.border};
  }

  .user-pill {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px 10px;
    border-radius: 8px;
    background: ${COLORS.surfaceHover};
  }

  .user-avatar {
    width: 28px; height: 28px;
    border-radius: 50%;
    background: linear-gradient(135deg, ${COLORS.accent}, ${COLORS.blue});
    display: flex; align-items: center; justify-content: center;
    font-size: 11px;
    font-weight: 700;
    color: ${COLORS.bg};
    flex-shrink: 0;
  }

  .user-info { flex: 1; min-width: 0; }
  .user-name { font-size: 12px; font-weight: 500; color: ${COLORS.text}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .user-role { font-size: 10px; color: ${COLORS.accent}; font-family: 'IBM Plex Mono', monospace; }

  /* MAIN */
  .main-content {
    margin-left: 240px;
    flex: 1;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .topbar {
    height: 58px;
    background: ${COLORS.surface};
    border-bottom: 1px solid ${COLORS.border};
    display: flex;
    align-items: center;
    padding: 0 24px;
    gap: 12px;
    position: sticky;
    top: 0;
    z-index: 50;
  }

  .topbar-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 16px;
    color: ${COLORS.white};
    flex: 1;
  }

  .topbar-search {
    display: flex;
    align-items: center;
    gap: 8px;
    background: ${COLORS.bg};
    border: 1px solid ${COLORS.border};
    border-radius: 8px;
    padding: 0 12px;
    height: 34px;
    width: 240px;
    transition: border-color 0.2s;
  }

  .topbar-search:focus-within { border-color: ${COLORS.accent}; }
  .topbar-search input { background: none; border: none; outline: none; color: ${COLORS.text}; font-size: 12px; width: 100%; }
  .topbar-search input::placeholder { color: ${COLORS.textMuted}; }

  .page { padding: 24px; }

  /* CARDS */
  .card {
    background: ${COLORS.surface};
    border: 1px solid ${COLORS.border};
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  }

  .card-header {
    padding: 16px 20px;
    border-bottom: 1px solid ${COLORS.border};
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .card-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 14px;
    color: ${COLORS.white};
  }

  .card-body { padding: 20px; }

  /* STAT CARDS */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    margin-bottom: 24px;
  }

  .stat-card {
    background: ${COLORS.surface};
    border: 1px solid ${COLORS.border};
    border-radius: 12px;
    padding: 18px 20px;
    position: relative;
    overflow: hidden;
    transition: border-color 0.2s, transform 0.2s;
    cursor: default;
  }

  .stat-card:hover { border-color: ${COLORS.borderLight}; transform: translateY(-1px); }
  .stat-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
  }
  .stat-card.green::before { background: ${COLORS.accent}; }
  .stat-card.blue::before { background: ${COLORS.blue}; }
  .stat-card.gold::before { background: ${COLORS.gold}; }
  .stat-card.red::before { background: ${COLORS.red}; }

  .stat-label {
    font-size: 10px;
    color: ${COLORS.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.8px;
    font-family: 'IBM Plex Mono', monospace;
    margin-bottom: 8px;
  }

  .stat-value {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 26px;
    color: ${COLORS.white};
    line-height: 1;
    margin-bottom: 6px;
  }

  .stat-sub {
    font-size: 11px;
    color: ${COLORS.textMuted};
  }

  .stat-icon {
    position: absolute;
    top: 16px; right: 16px;
    font-size: 20px;
    opacity: 0.3;
  }

  /* BUTTONS */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    border: none;
    transition: all 0.15s;
    font-family: 'Inter', sans-serif;
    white-space: nowrap;
  }

  .btn-primary {
    background: ${COLORS.accent};
    color: ${COLORS.bg};
  }
  .btn-primary:hover { background: ${COLORS.accentDark}; }

  .btn-ghost {
    background: transparent;
    color: ${COLORS.textMuted};
    border: 1px solid ${COLORS.border};
  }
  .btn-ghost:hover { background: ${COLORS.surfaceHover}; color: ${COLORS.text}; border-color: ${COLORS.borderLight}; }

  .btn-danger {
    background: rgba(239,68,68,0.15);
    color: ${COLORS.red};
    border: 1px solid rgba(239,68,68,0.3);
  }
  .btn-danger:hover { background: rgba(239,68,68,0.25); }

  .btn-sm { padding: 5px 10px; font-size: 11px; }

  /* TABLE */
  .data-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 12.5px;
  }

  .data-table th {
    text-align: left;
    padding: 10px 16px;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: ${COLORS.textMuted};
    font-family: 'IBM Plex Mono', monospace;
    background: rgba(30,45,69,0.3);
    border-bottom: 1px solid ${COLORS.border};
    font-weight: 500;
  }

  .data-table td {
    padding: 12px 16px;
    border-bottom: 1px solid rgba(30,45,69,0.5);
    color: ${COLORS.text};
    vertical-align: middle;
  }

  .data-table tr:last-child td { border-bottom: none; }

  .data-table tr:hover td { background: rgba(30,45,69,0.3); }

  /* BADGES */
  .badge {
    display: inline-flex;
    align-items: center;
    padding: 2px 8px;
    border-radius: 20px;
    font-size: 10px;
    font-weight: 500;
    font-family: 'IBM Plex Mono', monospace;
    letter-spacing: 0.3px;
    white-space: nowrap;
  }

  .badge-green { background: rgba(0,212,170,0.12); color: ${COLORS.accent}; border: 1px solid rgba(0,212,170,0.2); }
  .badge-blue { background: rgba(59,130,246,0.12); color: ${COLORS.blue}; border: 1px solid rgba(59,130,246,0.2); }
  .badge-gold { background: rgba(245,166,35,0.12); color: ${COLORS.gold}; border: 1px solid rgba(245,166,35,0.2); }
  .badge-red { background: rgba(239,68,68,0.12); color: ${COLORS.red}; border: 1px solid rgba(239,68,68,0.2); }
  .badge-gray { background: rgba(107,122,153,0.12); color: ${COLORS.textMuted}; border: 1px solid rgba(107,122,153,0.2); }

  /* FORMS */
  .form-grid { display: grid; gap: 16px; }
  .form-grid-2 { grid-template-columns: 1fr 1fr; }
  .form-grid-3 { grid-template-columns: 1fr 1fr 1fr; }

  .form-group { display: flex; flex-direction: column; gap: 6px; }

  .form-label {
    font-size: 11px;
    font-weight: 500;
    color: ${COLORS.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    font-family: 'IBM Plex Mono', monospace;
  }

  .form-input {
    background: ${COLORS.bg};
    border: 1px solid ${COLORS.border};
    border-radius: 8px;
    padding: 9px 12px;
    color: ${COLORS.text};
    font-size: 13px;
    font-family: 'Inter', sans-serif;
    outline: none;
    transition: border-color 0.2s;
    width: 100%;
  }

  .form-input:focus { border-color: ${COLORS.accent}; box-shadow: 0 0 0 3px ${COLORS.accentGlow}; }
  .form-input::placeholder { color: ${COLORS.textDim}; }

  select.form-input option { background: ${COLORS.surface}; }

  /* MODAL */
  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.75);
    backdrop-filter: blur(4px);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    animation: fadeIn 0.2s ease;
  }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }

  .modal {
    background: ${COLORS.surface};
    border: 1px solid ${COLORS.border};
    border-radius: 16px;
    width: 100%;
    max-width: 640px;
    max-height: 85vh;
    overflow-y: auto;
    animation: slideUp 0.25s ease;
  }

  .modal-lg { max-width: 800px; }

  .modal-header {
    padding: 20px 24px;
    border-bottom: 1px solid ${COLORS.border};
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .modal-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 16px;
    color: ${COLORS.white};
  }

  .modal-close {
    width: 28px; height: 28px;
    border-radius: 6px;
    border: 1px solid ${COLORS.border};
    background: transparent;
    color: ${COLORS.textMuted};
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    font-size: 16px;
    transition: all 0.15s;
  }

  .modal-close:hover { background: ${COLORS.surfaceHover}; color: ${COLORS.text}; }

  .modal-body { padding: 24px; }

  .modal-footer {
    padding: 16px 24px;
    border-top: 1px solid ${COLORS.border};
    display: flex;
    justify-content: flex-end;
    gap: 10px;
  }

  /* TABS */
  .tabs {
    display: flex;
    gap: 2px;
    border-bottom: 1px solid ${COLORS.border};
    margin-bottom: 20px;
    padding: 0 20px;
  }

  .tab {
    padding: 10px 14px;
    font-size: 12px;
    font-weight: 500;
    color: ${COLORS.textMuted};
    cursor: pointer;
    border-bottom: 2px solid transparent;
    transition: all 0.15s;
    white-space: nowrap;
  }

  .tab:hover { color: ${COLORS.text}; }
  .tab.active { color: ${COLORS.accent}; border-bottom-color: ${COLORS.accent}; }

  /* SECTION HEADER */
  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
    gap: 12px;
  }

  .section-title {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 24px;
    color: ${COLORS.white};
  }

  .section-sub { font-size: 14px; color: ${COLORS.textMuted}; margin-top: 2px; }

  /* SEARCH BAR */
  .search-bar {
    display: flex;
    align-items: center;
    gap: 10px;
    background: ${COLORS.surface};
    border: 1px solid ${COLORS.border};
    border-radius: 10px;
    padding: 0 14px;
    height: 38px;
    flex: 1;
    max-width: 360px;
    transition: border-color 0.2s;
  }
  .search-bar:focus-within { border-color: ${COLORS.accent}; }
  .search-bar input { background: none; border: none; outline: none; color: ${COLORS.text}; font-size: 13px; width: 100%; }
  .search-bar input::placeholder { color: ${COLORS.textMuted}; }

  /* EMPTY STATE */
  .empty-state {
    text-align: center;
    padding: 48px 20px;
    color: ${COLORS.textMuted};
  }

  .empty-icon { font-size: 36px; margin-bottom: 12px; opacity: 0.4; }
  .empty-text { font-size: 13px; }

  /* MPESA */
  .mpesa-pulse {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: rgba(0,212,170,0.08);
    border: 1px solid rgba(0,212,170,0.2);
    border-radius: 20px;
    padding: 4px 12px;
    font-size: 11px;
    color: ${COLORS.accent};
    font-family: 'IBM Plex Mono', monospace;
  }

  .pulse-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: ${COLORS.accent};
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.85); }
  }

  /* TIMELINE */
  .timeline { display: flex; flex-direction: column; gap: 0; }

  .timeline-item {
    display: flex;
    gap: 12px;
    position: relative;
    padding-bottom: 16px;
  }

  .timeline-item:last-child { padding-bottom: 0; }

  .timeline-line {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .timeline-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: ${COLORS.accent};
    margin-top: 4px;
    flex-shrink: 0;
  }

  .timeline-connector {
    width: 1px;
    flex: 1;
    background: ${COLORS.border};
    margin-top: 4px;
  }

  .timeline-item:last-child .timeline-connector { display: none; }

  .timeline-content { flex: 1; }
  .timeline-label { font-size: 12px; font-weight: 500; color: ${COLORS.text}; }
  .timeline-date { font-size: 10px; color: ${COLORS.textMuted}; font-family: 'IBM Plex Mono', monospace; margin-top: 2px; }

  /* PROGRESS BAR */
  .progress-bar-wrap {
    height: 5px;
    background: ${COLORS.border};
    border-radius: 20px;
    overflow: hidden;
    margin-top: 4px;
  }

  .progress-bar-fill {
    height: 100%;
    border-radius: 20px;
    background: linear-gradient(90deg, ${COLORS.accent}, ${COLORS.blue});
    transition: width 0.5s ease;
  }

  /* GRID LAYOUTS */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 16px; }

  /* DETAIL ROW */
  .detail-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 8px 0;
    border-bottom: 1px solid rgba(30,45,69,0.5);
    font-size: 13px;
    gap: 12px;
  }
  .detail-row:last-child { border-bottom: none; }
  .detail-key { color: ${COLORS.textMuted}; font-size: 11px; font-family: 'IBM Plex Mono', monospace; flex-shrink: 0; }
  .detail-val { color: ${COLORS.text}; text-align: right; font-weight: 500; }

  /* CHART */
  .bar-chart { display: flex; align-items: flex-end; gap: 6px; height: 80px; }
  .bar-col { display: flex; flex-direction: column; align-items: center; gap: 4px; flex: 1; }
  .bar-fill { width: 100%; background: linear-gradient(180deg, ${COLORS.accent}, rgba(0,212,170,0.3)); border-radius: 3px 3px 0 0; transition: height 0.5s ease; min-height: 4px; }
  .bar-label { font-size: 8px; color: ${COLORS.textMuted}; font-family: 'IBM Plex Mono', monospace; }

  /* TOAST */
  .toast-container {
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 2000;
    display: flex;
    flex-direction: column;
    gap: 8px;
    pointer-events: none;
  }

  .toast {
    background: ${COLORS.surface};
    border: 1px solid ${COLORS.border};
    border-radius: 10px;
    padding: 12px 16px;
    font-size: 13px;
    color: ${COLORS.text};
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 260px;
    max-width: 380px;
    animation: slideUp 0.3s ease;
    box-shadow: 0 8px 32px rgba(0,0,0,0.4);
    pointer-events: all;
  }

  .toast.success { border-left: 3px solid ${COLORS.accent}; }
  .toast.error { border-left: 3px solid ${COLORS.red}; }
  .toast.info { border-left: 3px solid ${COLORS.blue}; }

  /* LOAN CARD */
  .loan-mini-card {
    background: ${COLORS.bg};
    border: 1px solid ${COLORS.border};
    border-radius: 10px;
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
    transition: border-color 0.2s;
  }
  .loan-mini-card:hover { border-color: ${COLORS.borderLight}; }

  /* SELECT FILTER */
  .filter-row {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  /* MONO TEXT */
  .mono { font-family: 'IBM Plex Mono', monospace; font-size: 12px; }

  /* AVATAR */
  .avatar {
    width: 32px; height: 32px;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 12px;
    font-weight: 700;
    flex-shrink: 0;
    background: linear-gradient(135deg, ${COLORS.blue}, ${COLORS.accent});
    color: ${COLORS.bg};
  }

  /* SECTION DIVIDER */
  .divider {
    height: 1px;
    background: ${COLORS.border};
    margin: 20px 0;
  }

  /* REPORT CARD */
  .report-card {
    background: ${COLORS.surface};
    border: 1px solid ${COLORS.border};
    border-radius: 12px;
    padding: 20px;
    display: flex;
    align-items: center;
    gap: 16px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .report-card:hover { border-color: ${COLORS.accent}; background: ${COLORS.accentGlow}; transform: translateY(-1px); }

  .report-icon {
    width: 44px; height: 44px;
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
    flex-shrink: 0;
  }

  /* NOTIFICATION DOT */
  .notif-dot {
    width: 7px; height: 7px;
    border-radius: 50%;
    background: ${COLORS.red};
    flex-shrink: 0;
  }

  .text-accent { color: ${COLORS.accent}; }
  .text-muted { color: ${COLORS.textMuted}; }
  .text-red { color: ${COLORS.red}; }
  .text-gold { color: ${COLORS.gold}; }
  .text-white { color: ${COLORS.white}; }
  .font-mono { font-family: 'IBM Plex Mono', monospace; }
  .font-syne { font-family: 'Syne', sans-serif; }
  .fw-700 { font-weight: 700; }
  .fs-12 { font-size: 12px; }
  .fs-11 { font-size: 11px; }
  .mb-4 { margin-bottom: 16px; }
  .mb-6 { margin-bottom: 24px; }
  .flex-center { display: flex; align-items: center; }
  .gap-8 { gap: 8px; }
`;

// ─── SEED DATA ─────────────────────────────────────────────────────────────────
const SEED_CLIENTS = [
  { id: "C001", name: "Wanjiku Kamau", phone: "0712 345 678", idNumber: "29384756", gender: "Female", dob: "1988-03-14", address: "Kiambu Road, Nairobi", status: "Active", joinDate: "2024-01-15", nextOfKin: { name: "James Kamau", relationship: "Spouse", phone: "0723 456 789", id: "28374651" }, guarantor: { name: "Peter Mwangi", phone: "0734 567 890", id: "30192837", address: "Thika Town" }, loans: ["L001", "L003"] },
  { id: "C002", name: "Otieno Odhiambo", phone: "0722 456 789", idNumber: "34567891", gender: "Male", dob: "1983-07-22", address: "Kisumu, Kondele", status: "Active", joinDate: "2024-02-08", nextOfKin: { name: "Grace Otieno", relationship: "Spouse", phone: "0733 567 890", id: "33456780" }, guarantor: { name: "David Owino", phone: "0711 234 567", id: "32345679", address: "Kisumu CBD" }, loans: ["L002"] },
  { id: "C003", name: "Fatuma Hassan", phone: "0733 567 890", idNumber: "40123456", gender: "Female", dob: "1991-11-05", address: "Mombasa, Old Town", status: "Active", joinDate: "2024-03-01", nextOfKin: { name: "Ali Hassan", relationship: "Sibling", phone: "0744 678 901", id: "39012345" }, guarantor: { name: "Amina Said", phone: "0755 789 012", id: "41234567", address: "Nyali, Mombasa" }, loans: ["L004"] },
  { id: "C004", name: "Kipchoge Ruto", phone: "0755 678 901", idNumber: "26789012", gender: "Male", dob: "1979-04-30", address: "Eldoret, Langas", status: "Inactive", joinDate: "2023-11-10", nextOfKin: { name: "Nancy Ruto", relationship: "Spouse", phone: "0766 789 012", id: "25678901" }, guarantor: { name: "Samuel Kibet", phone: "0777 890 123", id: "27890123", address: "Eldoret Town" }, loans: [] },
  { id: "C005", name: "Amelia Njoroge", phone: "0744 789 012", idNumber: "35678901", gender: "Female", dob: "1995-08-17", address: "Nakuru, Section 58", status: "Active", joinDate: "2024-04-20", nextOfKin: { name: "George Njoroge", relationship: "Parent", phone: "0755 890 123", id: "34567890" }, guarantor: { name: "Lucy Waweru", phone: "0766 901 234", id: "36789012", address: "Nakuru CBD" }, loans: ["L005"] },
];

const SEED_LOANS = [
  { id: "L001", clientId: "C001", amount: 50000, interestRate: 15, duration: 12, disbursedDate: "2024-01-20", status: "Active", balance: 28500, repaid: 21500, purpose: "Business expansion", schedule: "Monthly", guarantorId: "C002" },
  { id: "L002", clientId: "C002", amount: 30000, interestRate: 18, duration: 6, disbursedDate: "2024-02-15", status: "Active", balance: 18900, repaid: 11100, purpose: "Stock purchase", schedule: "Monthly", guarantorId: "C003" },
  { id: "L003", clientId: "C001", amount: 20000, interestRate: 15, duration: 6, disbursedDate: "2023-06-01", status: "Completed", balance: 0, repaid: 23000, purpose: "School fees", schedule: "Monthly", guarantorId: null },
  { id: "L004", clientId: "C003", amount: 75000, interestRate: 12, duration: 24, disbursedDate: "2024-03-10", status: "Active", balance: 65200, repaid: 9800, purpose: "Land purchase", schedule: "Monthly", guarantorId: "C004" },
  { id: "L005", clientId: "C005", amount: 15000, interestRate: 20, duration: 3, disbursedDate: "2024-04-25", status: "Defaulted", balance: 14200, repaid: 800, purpose: "Emergency", schedule: "Monthly", guarantorId: null },
];

const SEED_PAYMENTS = [
  { id: "P001", loanId: "L001", clientId: "C001", amount: 4500, date: "2024-05-15", method: "M-Pesa", txCode: "QGH7J8K3L1", reference: "L001", phone: "0712345678", auto: true },
  { id: "P002", loanId: "L002", clientId: "C002", amount: 5600, date: "2024-05-14", method: "M-Pesa", txCode: "RHJ8K9L2M4", reference: "L002", phone: "0722456789", auto: true },
  { id: "P003", loanId: "L001", clientId: "C001", amount: 4500, date: "2024-04-15", method: "M-Pesa", txCode: "SIK9L0M3N5", reference: "L001", phone: "0712345678", auto: true },
  { id: "P004", loanId: "L004", clientId: "C003", amount: 3500, date: "2024-05-10", method: "Cash", txCode: "CASH-0045", reference: "L004", phone: "0733567890", auto: false },
  { id: "P005", loanId: "L002", clientId: "C002", amount: 5600, date: "2024-04-14", method: "M-Pesa", txCode: "TJL0M1N4O6", reference: "L002", phone: "0722456789", auto: true },
  { id: "P006", loanId: "L001", clientId: "C001", amount: 4500, date: "2024-03-15", method: "M-Pesa", txCode: "UKM1N2O5P7", reference: "L001", phone: "0712345678", auto: true },
  { id: "P007", loanId: "L004", clientId: "C003", amount: 3500, date: "2024-04-10", method: "M-Pesa", txCode: "VLN2O3P6Q8", reference: "L004", phone: "0733567890", auto: true },
];

// ─── HELPERS ───────────────────────────────────────────────────────────────────
const fmt = (n) => "KES " + Number(n).toLocaleString();
const fmtDate = (d) => new Date(d).toLocaleDateString("en-KE", { day: "2-digit", month: "short", year: "numeric" });
const initials = (name) => name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
const loanStatus = (s) => ({ Active: "badge-green", Pending: "badge-gold", Completed: "badge-blue", Defaulted: "badge-red", Approved: "badge-green" }[s] || "badge-gray");
const randTxCode = () => Array.from({ length: 10 }, () => "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"[Math.floor(Math.random() * 36)]).join("");

// ─── COMPONENTS ────────────────────────────────────────────────────────────────

function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span>{t.type === "success" ? "✓" : t.type === "error" ? "✗" : "ℹ"}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}

function Modal({ title, onClose, children, size }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`modal${size === "lg" ? " modal-lg" : ""}`}>
        <div className="modal-header">
          <div className="modal-title">{title}</div>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── DASHBOARD ─────────────────────────────────────────────────────────────────
function Dashboard({ clients, loans, payments }) {
  const active = loans.filter(l => l.status === "Active");
  const defaulted = loans.filter(l => l.status === "Defaulted");
  const totalPortfolio = loans.reduce((s, l) => s + l.amount, 0);
  const totalBalance = active.reduce((s, l) => s + l.balance, 0);
  const todayPayments = payments.filter(p => p.date === "2024-05-15");
  const dailyCollection = todayPayments.reduce((s, p) => s + p.amount, 0);
  const recent = [...payments].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
  const chartData = months.map((m, i) => ({ label: m, value: Math.floor(Math.random() * 80 + 20) }));
  const maxVal = Math.max(...chartData.map(d => d.value));

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <div className="section-title">Dashboard</div>
          <div className="section-sub">Overview of your loan portfolio</div>
        </div>
        <div className="mpesa-pulse">
          <div className="pulse-dot" />
          M-Pesa Paybill Active
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-label">Active Loans</div>
          <div className="stat-value">{active.length}</div>
          <div className="stat-sub">Portfolio: {fmt(totalPortfolio)}</div>
          <div className="stat-icon">💰</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Total Clients</div>
          <div className="stat-value">{clients.length}</div>
          <div className="stat-sub">{clients.filter(c => c.status === "Active").length} active borrowers</div>
          <div className="stat-icon">👥</div>
        </div>
        <div className="stat-card gold">
          <div className="stat-label">Today's Collections</div>
          <div className="stat-value">{fmt(dailyCollection)}</div>
          <div className="stat-sub">{todayPayments.length} transactions</div>
          <div className="stat-icon">📥</div>
        </div>
        <div className="stat-card red">
          <div className="stat-label">Overdue Loans</div>
          <div className="stat-value">{defaulted.length}</div>
          <div className="stat-sub">Balance: {fmt(defaulted.reduce((s, l) => s + l.balance, 0))}</div>
          <div className="stat-icon">⚠️</div>
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 20 }}>
        <div className="card">
          <div className="card-header">
            <div className="card-title">Recent Payments</div>
            <div className="mpesa-pulse" style={{ fontSize: 10, padding: "3px 8px" }}>
              <div className="pulse-dot" />AUTO-SYNC
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {recent.map(p => {
                const cl = clients.find(c => c.id === p.clientId);
                return (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="avatar" style={{ width: 24, height: 24, fontSize: 9 }}>{cl ? initials(cl.name) : "?"}</div>
                        <span style={{ fontSize: 12 }}>{cl?.name || "Unknown"}</span>
                      </div>
                    </td>
                    <td><span className="text-accent font-mono" style={{ fontSize: 12 }}>{fmt(p.amount)}</span></td>
                    <td>
                      <span className={`badge ${p.method === "M-Pesa" ? "badge-green" : "badge-blue"}`}>{p.method}</span>
                    </td>
                    <td><span className="text-muted" style={{ fontSize: 11 }}>{fmtDate(p.date)}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-header">
            <div className="card-title">Monthly Collections</div>
            <span className="text-muted" style={{ fontSize: 11 }}>2024</span>
          </div>
          <div className="card-body">
            <div className="bar-chart">
              {chartData.map((d, i) => (
                <div className="bar-col" key={i}>
                  <div className="bar-fill" style={{ height: `${(d.value / maxVal) * 70}px` }} />
                  <div className="bar-label">{d.label}</div>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                <div className="stat-label">Outstanding Balance</div>
                <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, color: COLORS.white }}>{fmt(totalBalance)}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className="stat-label">Repayment Rate</div>
                <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, color: COLORS.accent }}>84.2%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">Active Loans Overview</div>
        </div>
        <table className="data-table">
          <thead>
            <tr>
              <th>Loan #</th>
              <th>Client</th>
              <th>Principal</th>
              <th>Balance</th>
              <th>Progress</th>
              <th>Status</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {loans.filter(l => l.status !== "Completed").map(loan => {
              const cl = clients.find(c => c.id === loan.clientId);
              const pct = Math.round((loan.repaid / (loan.amount * (1 + loan.interestRate / 100))) * 100);
              return (
                <tr key={loan.id}>
                  <td><span className="font-mono text-accent">{loan.id}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div className="avatar" style={{ width: 26, height: 26, fontSize: 10 }}>{cl ? initials(cl.name) : "?"}</div>
                      <span>{cl?.name || "—"}</span>
                    </div>
                  </td>
                  <td className="font-mono">{fmt(loan.amount)}</td>
                  <td><span className={loan.status === "Defaulted" ? "text-red font-mono" : "font-mono"}>{fmt(loan.balance)}</span></td>
                  <td style={{ width: 120 }}>
                    <div style={{ fontSize: 10, color: COLORS.textMuted, marginBottom: 3 }}>{pct}%</div>
                    <div className="progress-bar-wrap"><div className="progress-bar-fill" style={{ width: pct + "%" }} /></div>
                  </td>
                  <td><span className={`badge ${loanStatus(loan.status)}`}>{loan.status}</span></td>
                  <td><span className="text-muted" style={{ fontSize: 11 }}>{fmtDate(loan.disbursedDate)}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── CLIENTS PAGE ───────────────────────────────────────────────────────────────
function ClientsPage({ clients, loans, setClients, showToast }) {
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "", idNumber: "", gender: "Female", dob: "", address: "", nokName: "", nokRel: "", nokPhone: "", nokId: "", gName: "", gPhone: "", gId: "", gAddress: "" });

  const filtered = clients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search) ||
    c.idNumber.includes(search)
  );

  const handleAdd = () => {
    if (!form.name || !form.phone || !form.idNumber) return showToast("Fill required fields", "error");
    const newClient = {
      id: "C" + String(clients.length + 1).padStart(3, "0"),
      ...form,
      status: "Active",
      joinDate: new Date().toISOString().split("T")[0],
      nextOfKin: { name: form.nokName, relationship: form.nokRel, phone: form.nokPhone, id: form.nokId },
      guarantor: { name: form.gName, phone: form.gPhone, id: form.gId, address: form.gAddress },
      loans: [],
    };
    setClients(prev => [...prev, newClient]);
    setShowAdd(false);
    setForm({ name: "", phone: "", idNumber: "", gender: "Female", dob: "", address: "", nokName: "", nokRel: "", nokPhone: "", nokId: "", gName: "", gPhone: "", gId: "", gAddress: "" });
    showToast("Client registered successfully", "success");
  };

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <div className="section-title">Clients</div>
          <div className="section-sub">{clients.length} registered clients</div>
        </div>
        <div className="filter-row">
          <div className="search-bar">
            <span style={{ color: COLORS.textMuted }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name, phone, ID..." />
          </div>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ New Client</button>
        </div>
      </div>

      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Client</th>
              <th>Phone</th>
              <th>ID Number</th>
              <th>Loans</th>
              <th>Status</th>
              <th>Joined</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={7}><div className="empty-state"><div className="empty-icon">👤</div><div className="empty-text">No clients found</div></div></td></tr>
            ) : filtered.map(c => (
              <tr key={c.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="avatar">{initials(c.name)}</div>
                    <div>
                      <div style={{ fontWeight: 500 }}>{c.name}</div>
                      <div style={{ fontSize: 10, color: COLORS.textMuted, fontFamily: "IBM Plex Mono" }}>{c.id}</div>
                    </div>
                  </div>
                </td>
                <td className="font-mono" style={{ fontSize: 12 }}>{c.phone}</td>
                <td className="font-mono" style={{ fontSize: 12 }}>{c.idNumber}</td>
                <td>
                  <span className="badge badge-blue">{c.loans.length} loan{c.loans.length !== 1 ? "s" : ""}</span>
                </td>
                <td><span className={`badge ${c.status === "Active" ? "badge-green" : "badge-gray"}`}>{c.status}</span></td>
                <td><span className="text-muted" style={{ fontSize: 11 }}>{fmtDate(c.joinDate)}</span></td>
                <td>
                  <button className="btn btn-ghost btn-sm" onClick={() => setSelected(c)}>View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <Modal title="Register New Client" onClose={() => setShowAdd(false)} size="lg">
          <div className="modal-body">
            <div style={{ marginBottom: 12, fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: 1 }}>Personal Information</div>
            <div className="form-grid form-grid-3" style={{ marginBottom: 16 }}>
              <div className="form-group" style={{ gridColumn: "span 2" }}>
                <label className="form-label">Full Name *</label>
                <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="e.g. Wanjiku Kamau" />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-input" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
                  <option>Female</option><option>Male</option><option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="07XX XXX XXX" />
              </div>
              <div className="form-group">
                <label className="form-label">National ID *</label>
                <input className="form-input" value={form.idNumber} onChange={e => setForm({ ...form, idNumber: e.target.value })} placeholder="ID Number" />
              </div>
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input className="form-input" type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} />
              </div>
              <div className="form-group" style={{ gridColumn: "span 3" }}>
                <label className="form-label">Address</label>
                <input className="form-input" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Physical address" />
              </div>
            </div>
            <div className="divider" />
            <div style={{ marginBottom: 12, fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: 1 }}>Next of Kin</div>
            <div className="form-grid form-grid-2" style={{ marginBottom: 16 }}>
              <div className="form-group">
                <label className="form-label">Name</label>
                <input className="form-input" value={form.nokName} onChange={e => setForm({ ...form, nokName: e.target.value })} placeholder="Full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Relationship</label>
                <select className="form-input" value={form.nokRel} onChange={e => setForm({ ...form, nokRel: e.target.value })}>
                  <option value="">Select...</option>
                  <option>Spouse</option><option>Parent</option><option>Sibling</option><option>Child</option><option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" value={form.nokPhone} onChange={e => setForm({ ...form, nokPhone: e.target.value })} placeholder="07XX XXX XXX" />
              </div>
              <div className="form-group">
                <label className="form-label">ID Number</label>
                <input className="form-input" value={form.nokId} onChange={e => setForm({ ...form, nokId: e.target.value })} />
              </div>
            </div>
            <div className="divider" />
            <div style={{ marginBottom: 12, fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: 1 }}>Guarantor</div>
            <div className="form-grid form-grid-2">
              <div className="form-group">
                <label className="form-label">Guarantor Name</label>
                <input className="form-input" value={form.gName} onChange={e => setForm({ ...form, gName: e.target.value })} placeholder="Full name" />
              </div>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input className="form-input" value={form.gPhone} onChange={e => setForm({ ...form, gPhone: e.target.value })} placeholder="07XX XXX XXX" />
              </div>
              <div className="form-group">
                <label className="form-label">ID Number</label>
                <input className="form-input" value={form.gId} onChange={e => setForm({ ...form, gId: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Address</label>
                <input className="form-input" value={form.gAddress} onChange={e => setForm({ ...form, gAddress: e.target.value })} />
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-ghost" onClick={() => setShowAdd(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleAdd}>Register Client</button>
          </div>
        </Modal>
      )}

      {selected && (
        <Modal title="Client Profile" onClose={() => setSelected(null)} size="lg">
          <div className="modal-body">
            <div style={{ display: "flex", gap: 16, marginBottom: 20, alignItems: "flex-start" }}>
              <div className="avatar" style={{ width: 56, height: 56, fontSize: 20 }}>{initials(selected.name)}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 20, color: COLORS.white }}>{selected.name}</div>
                <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
                  <span className="badge badge-blue">{selected.id}</span>
                  <span className={`badge ${selected.status === "Active" ? "badge-green" : "badge-gray"}`}>{selected.status}</span>
                  <span className="badge badge-gray">{selected.gender}</span>
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "IBM Plex Mono" }}>MEMBER SINCE</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.text }}>{fmtDate(selected.joinDate)}</div>
              </div>
            </div>
            <div className="tabs" style={{ marginLeft: -24, marginRight: -24, paddingLeft: 24 }}>
              {["Details", "Loans", "Guarantor"].map(t => (
                <div key={t} className="tab active" style={{ cursor: "default" }}>{t}</div>
              ))}
            </div>
            <div className="grid-2">
              <div>
                <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Personal</div>
                {[
                  ["Phone", selected.phone],
                  ["National ID", selected.idNumber],
                  ["Date of Birth", selected.dob ? fmtDate(selected.dob) : "—"],
                  ["Address", selected.address],
                ].map(([k, v]) => <div key={k} className="detail-row"><span className="detail-key">{k}</span><span className="detail-val">{v}</span></div>)}
              </div>
              <div>
                <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Next of Kin</div>
                {[
                  ["Name", selected.nextOfKin?.name || "—"],
                  ["Relationship", selected.nextOfKin?.relationship || "—"],
                  ["Phone", selected.nextOfKin?.phone || "—"],
                  ["ID Number", selected.nextOfKin?.id || "—"],
                ].map(([k, v]) => <div key={k} className="detail-row"><span className="detail-key">{k}</span><span className="detail-val">{v}</span></div>)}
              </div>
            </div>
            <div className="divider" />
            <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Loan History</div>
            {loans.filter(l => l.clientId === selected.id).length === 0 ? (
              <div style={{ fontSize: 12, color: COLORS.textMuted, padding: "8px 0" }}>No loans yet</div>
            ) : loans.filter(l => l.clientId === selected.id).map(l => (
              <div key={l.id} className="loan-mini-card" style={{ marginBottom: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span className="font-mono text-accent">{l.id}</span>
                  <span className={`badge ${loanStatus(l.status)}`}>{l.status}</span>
                </div>
                <div style={{ display: "flex", gap: 16 }}>
                  <span style={{ fontSize: 12 }}>Principal: <b>{fmt(l.amount)}</b></span>
                  <span style={{ fontSize: 12 }}>Balance: <b style={{ color: l.balance > 0 ? COLORS.gold : COLORS.accent }}>{fmt(l.balance)}</b></span>
                </div>
              </div>
            ))}
          </div>
          <div className="modal-footer">
            <button className="btn btn-ghost" onClick={() => setSelected(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── LOANS PAGE ─────────────────────────────────────────────────────────────────
function LoansPage({ clients, loans, setLoans, setClients, payments, showToast }) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ clientId: "", amount: "", interestRate: "15", duration: "12", purpose: "", schedule: "Monthly" });

  const filtered = loans.filter(l => {
    const cl = clients.find(c => c.id === l.clientId);
    const matchSearch = l.id.includes(search) || (cl?.name || "").toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || l.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleAdd = () => {
    if (!form.clientId || !form.amount) return showToast("Fill required fields", "error");
    const loanId = "L" + String(loans.length + 1).padStart(3, "0");
    const newLoan = {
      id: loanId,
      clientId: form.clientId,
      amount: Number(form.amount),
      interestRate: Number(form.interestRate),
      duration: Number(form.duration),
      disbursedDate: new Date().toISOString().split("T")[0],
      status: "Pending",
      balance: Number(form.amount) * (1 + Number(form.interestRate) / 100),
      repaid: 0,
      purpose: form.purpose,
      schedule: form.schedule,
      guarantorId: null,
    };
    setLoans(prev => [...prev, newLoan]);
    setClients(prev => prev.map(c => c.id === form.clientId ? { ...c, loans: [...c.loans, loanId] } : c));
    setShowAdd(false);
    setForm({ clientId: "", amount: "", interestRate: "15", duration: "12", purpose: "", schedule: "Monthly" });
    showToast("Loan application created", "success");
  };

  const handleApprove = (loanId) => {
    setLoans(prev => prev.map(l => l.id === loanId ? { ...l, status: "Active" } : l));
    setSelected(null);
    showToast("Loan approved and disbursed", "success");
  };

  const loanPayments = selected ? payments.filter(p => p.loanId === selected.id) : [];

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <div className="section-title">Loans</div>
          <div className="section-sub">{loans.length} total loans · {loans.filter(l => l.status === "Active").length} active</div>
        </div>
        <div className="filter-row">
          <div className="search-bar">
            <span style={{ color: COLORS.textMuted }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search loans..." />
          </div>
          <select className="form-input" style={{ width: 130 }} value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
            <option>All</option><option>Pending</option><option>Active</option><option>Completed</option><option>Defaulted</option>
          </select>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ New Loan</button>
        </div>
      </div>

      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Loan #</th>
              <th>Client</th>
              <th>Principal</th>
              <th>Interest</th>
              <th>Balance</th>
              <th>Repaid</th>
              <th>Status</th>
              <th>Disbursed</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={9}><div className="empty-state"><div className="empty-icon">📋</div><div className="empty-text">No loans found</div></div></td></tr>
            ) : filtered.map(l => {
              const cl = clients.find(c => c.id === l.clientId);
              return (
                <tr key={l.id}>
                  <td><span className="font-mono text-accent">{l.id}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div className="avatar" style={{ width: 26, height: 26, fontSize: 10 }}>{cl ? initials(cl.name) : "?"}</div>
                      <span>{cl?.name || "Unknown"}</span>
                    </div>
                  </td>
                  <td className="font-mono">{fmt(l.amount)}</td>
                  <td className="font-mono text-muted">{l.interestRate}%</td>
                  <td className="font-mono">{fmt(l.balance)}</td>
                  <td><span className="text-accent font-mono">{fmt(l.repaid)}</span></td>
                  <td><span className={`badge ${loanStatus(l.status)}`}>{l.status}</span></td>
                  <td><span className="text-muted" style={{ fontSize: 11 }}>{fmtDate(l.disbursedDate)}</span></td>
                  <td>
                    <button className="btn btn-ghost btn-sm" onClick={() => setSelected(l)}>View</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <Modal title="New Loan Application" onClose={() => setShowAdd(false)}>
          <div className="modal-body">
            <div className="form-grid form-grid-2">
              <div className="form-group" style={{ gridColumn: "span 2" }}>
                <label className="form-label">Client *</label>
                <select className="form-input" value={form.clientId} onChange={e => setForm({ ...form, clientId: e.target.value })}>
                  <option value="">Select client...</option>
                  {clients.filter(c => c.status === "Active").map(c => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Loan Amount (KES) *</label>
                <input className="form-input" type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="e.g. 50000" />
              </div>
              <div className="form-group">
                <label className="form-label">Interest Rate (%)</label>
                <input className="form-input" type="number" value={form.interestRate} onChange={e => setForm({ ...form, interestRate: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Duration (months)</label>
                <select className="form-input" value={form.duration} onChange={e => setForm({ ...form, duration: e.target.value })}>
                  <option value="3">3 months</option><option value="6">6 months</option><option value="12">12 months</option><option value="24">24 months</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Repayment Schedule</label>
                <select className="form-input" value={form.schedule} onChange={e => setForm({ ...form, schedule: e.target.value })}>
                  <option>Monthly</option><option>Weekly</option><option>Bi-weekly</option>
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: "span 2" }}>
                <label className="form-label">Purpose</label>
                <input className="form-input" value={form.purpose} onChange={e => setForm({ ...form, purpose: e.target.value })} placeholder="e.g. Business expansion" />
              </div>
            </div>
            {form.amount && form.interestRate && (
              <div style={{ marginTop: 16, padding: "12px 14px", background: COLORS.accentGlow, border: `1px solid rgba(0,212,170,0.2)`, borderRadius: 8 }}>
                <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", marginBottom: 6 }}>LOAN SUMMARY</div>
                <div className="detail-row">
                  <span className="detail-key">Total Repayable</span>
                  <span className="detail-val text-accent">{fmt(Number(form.amount) * (1 + Number(form.interestRate) / 100))}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-key">Monthly Installment</span>
                  <span className="detail-val">{fmt(Math.round(Number(form.amount) * (1 + Number(form.interestRate) / 100) / Number(form.duration || 1)))}</span>
                </div>
              </div>
            )}
          </div>
          <div className="modal-footer">
            <button className="btn btn-ghost" onClick={() => setShowAdd(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleAdd}>Submit Application</button>
          </div>
        </Modal>
      )}

      {selected && (
        <Modal title={`Loan ${selected.id}`} onClose={() => setSelected(null)} size="lg">
          <div className="modal-body">
            {(() => {
              const cl = clients.find(c => c.id === selected.clientId);
              const total = selected.amount * (1 + selected.interestRate / 100);
              const pct = Math.round((selected.repaid / total) * 100);
              return (
                <>
                  <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
                    <span className={`badge ${loanStatus(selected.status)}`} style={{ fontSize: 12, padding: "4px 12px" }}>{selected.status}</span>
                    {selected.status === "Pending" && (
                      <button className="btn btn-primary btn-sm" onClick={() => handleApprove(selected.id)}>✓ Approve & Disburse</button>
                    )}
                  </div>
                  <div className="grid-2" style={{ marginBottom: 16 }}>
                    <div>
                      <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", marginBottom: 8, textTransform: "uppercase" }}>Loan Details</div>
                      {[
                        ["Client", cl?.name || "—"],
                        ["Principal", fmt(selected.amount)],
                        ["Interest", selected.interestRate + "%"],
                        ["Duration", selected.duration + " months"],
                        ["Purpose", selected.purpose || "—"],
                        ["Disbursed", fmtDate(selected.disbursedDate)],
                      ].map(([k, v]) => <div key={k} className="detail-row"><span className="detail-key">{k}</span><span className="detail-val">{v}</span></div>)}
                    </div>
                    <div>
                      <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", marginBottom: 8, textTransform: "uppercase" }}>Repayment Status</div>
                      <div style={{ marginBottom: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                          <span style={{ fontSize: 12, color: COLORS.textMuted }}>Progress</span>
                          <span style={{ fontSize: 12, color: COLORS.accent }}>{pct}%</span>
                        </div>
                        <div className="progress-bar-wrap" style={{ height: 8 }}><div className="progress-bar-fill" style={{ width: pct + "%" }} /></div>
                      </div>
                      {[
                        ["Total Repayable", fmt(total)],
                        ["Amount Repaid", fmt(selected.repaid)],
                        ["Outstanding Balance", fmt(selected.balance)],
                        ["Monthly Installment", fmt(Math.round(total / selected.duration))],
                      ].map(([k, v]) => <div key={k} className="detail-row"><span className="detail-key">{k}</span><span className="detail-val">{v}</span></div>)}
                    </div>
                  </div>
                  <div className="divider" />
                  <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", marginBottom: 10, textTransform: "uppercase" }}>Payment History</div>
                  {loanPayments.length === 0 ? (
                    <div style={{ fontSize: 12, color: COLORS.textMuted }}>No payments recorded yet</div>
                  ) : (
                    <table className="data-table">
                      <thead><tr><th>Tx Code</th><th>Amount</th><th>Method</th><th>Date</th><th>Source</th></tr></thead>
                      <tbody>
                        {loanPayments.map(p => (
                          <tr key={p.id}>
                            <td className="font-mono" style={{ fontSize: 11 }}>{p.txCode}</td>
                            <td className="font-mono text-accent">{fmt(p.amount)}</td>
                            <td><span className={`badge ${p.method === "M-Pesa" ? "badge-green" : "badge-blue"}`}>{p.method}</span></td>
                            <td><span className="text-muted" style={{ fontSize: 11 }}>{fmtDate(p.date)}</span></td>
                            <td><span className={`badge ${p.auto ? "badge-green" : "badge-gray"}`}>{p.auto ? "Auto" : "Manual"}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </>
              );
            })()}
          </div>
          <div className="modal-footer">
            <button className="btn btn-ghost" onClick={() => setSelected(null)}>Close</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── REPAYMENTS PAGE ────────────────────────────────────────────────────────────
function RepaymentsPage({ clients, loans, payments, setPayments, setLoans, showToast }) {
  const [showAdd, setShowAdd] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ loanId: "", amount: "", method: "Cash", date: new Date().toISOString().split("T")[0] });

  const filtered = payments.filter(p => {
    const cl = clients.find(c => c.id === p.clientId);
    return p.txCode.includes(search) || (cl?.name || "").toLowerCase().includes(search.toLowerCase()) || p.loanId.includes(search);
  });

  const handleAdd = () => {
    if (!form.loanId || !form.amount) return showToast("Fill required fields", "error");
    const loan = loans.find(l => l.id === form.loanId);
    if (!loan) return showToast("Loan not found", "error");
    const amt = Number(form.amount);
    const newPayment = {
      id: "P" + String(payments.length + 1).padStart(3, "0"),
      loanId: form.loanId,
      clientId: loan.clientId,
      amount: amt,
      date: form.date,
      method: form.method,
      txCode: form.method === "Cash" ? "CASH-" + String(payments.length + 1).padStart(4, "0") : randTxCode(),
      reference: form.loanId,
      phone: clients.find(c => c.id === loan.clientId)?.phone || "",
      auto: false,
    };
    setPayments(prev => [...prev, newPayment]);
    setLoans(prev => prev.map(l => l.id === form.loanId ? {
      ...l,
      balance: Math.max(0, l.balance - amt),
      repaid: l.repaid + amt,
      status: (l.balance - amt <= 0) ? "Completed" : l.status,
    } : l));
    setShowAdd(false);
    setForm({ loanId: "", amount: "", method: "Cash", date: new Date().toISOString().split("T")[0] });
    showToast("Payment recorded successfully", "success");
  };

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <div className="section-title">Repayments</div>
          <div className="section-sub">{payments.length} transactions recorded</div>
        </div>
        <div className="filter-row">
          <div className="search-bar">
            <span style={{ color: COLORS.textMuted }}>🔍</span>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by Tx code, client, loan #..." />
          </div>
          <button className="btn btn-primary" onClick={() => setShowAdd(true)}>+ Record Payment</button>
        </div>
      </div>

      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Tx Code</th>
              <th>Client</th>
              <th>Loan #</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Date</th>
              <th>Source</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={7}><div className="empty-state"><div className="empty-icon">💳</div><div className="empty-text">No payments found</div></div></td></tr>
            ) : filtered.sort((a, b) => new Date(b.date) - new Date(a.date)).map(p => {
              const cl = clients.find(c => c.id === p.clientId);
              return (
                <tr key={p.id}>
                  <td><span className="font-mono" style={{ fontSize: 11 }}>{p.txCode}</span></td>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div className="avatar" style={{ width: 24, height: 24, fontSize: 9 }}>{cl ? initials(cl.name) : "?"}</div>
                      <span>{cl?.name || "Unknown"}</span>
                    </div>
                  </td>
                  <td><span className="font-mono text-accent">{p.loanId}</span></td>
                  <td><span className="font-mono text-accent">{fmt(p.amount)}</span></td>
                  <td><span className={`badge ${p.method === "M-Pesa" ? "badge-green" : "badge-blue"}`}>{p.method}</span></td>
                  <td><span className="text-muted" style={{ fontSize: 11 }}>{fmtDate(p.date)}</span></td>
                  <td><span className={`badge ${p.auto ? "badge-green" : "badge-gray"}`}>{p.auto ? "M-Pesa Auto" : "Manual"}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showAdd && (
        <Modal title="Record Manual Payment" onClose={() => setShowAdd(false)}>
          <div className="modal-body">
            <div className="form-grid form-grid-2">
              <div className="form-group" style={{ gridColumn: "span 2" }}>
                <label className="form-label">Loan # *</label>
                <select className="form-input" value={form.loanId} onChange={e => setForm({ ...form, loanId: e.target.value })}>
                  <option value="">Select active loan...</option>
                  {loans.filter(l => l.status === "Active").map(l => {
                    const cl = clients.find(c => c.id === l.clientId);
                    return <option key={l.id} value={l.id}>{l.id} – {cl?.name} (Bal: {fmt(l.balance)})</option>;
                  })}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Amount (KES) *</label>
                <input className="form-input" type="number" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} placeholder="e.g. 5000" />
              </div>
              <div className="form-group">
                <label className="form-label">Payment Method</label>
                <select className="form-input" value={form.method} onChange={e => setForm({ ...form, method: e.target.value })}>
                  <option>Cash</option><option>M-Pesa</option><option>Bank Transfer</option>
                </select>
              </div>
              <div className="form-group" style={{ gridColumn: "span 2" }}>
                <label className="form-label">Date</label>
                <input className="form-input" type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-ghost" onClick={() => setShowAdd(false)}>Cancel</button>
            <button className="btn btn-primary" onClick={handleAdd}>Record Payment</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── MPESA PAGE ─────────────────────────────────────────────────────────────────
function MpesaPage({ clients, loans, payments, setPayments, setLoans, showToast }) {
  const [simForm, setSimForm] = useState({ amount: "", phone: "", reference: "", senderName: "" });
  const [simulating, setSimulating] = useState(false);
  const [selected, setSelected] = useState(null);
  const [linkModal, setLinkModal] = useState(null); // payment to manually link
  const [linkLoanId, setLinkLoanId] = useState("");
  const [tab, setTab] = useState("inbox"); // inbox | log | howto

  const mpesaPayments = payments.filter(p => p.method === "M-Pesa");
  const matched = mpesaPayments.filter(p => p.clientId);
  const unmatched = mpesaPayments.filter(p => !p.clientId);

  const fmtTime = (iso) => {
    if (!iso) return "—";
    const d = new Date(iso);
    return d.toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };
  const fmtDateTime = (iso) => {
    if (!iso) return "—";
    const d = new Date(iso);
    return d.toLocaleDateString("en-KE", { day: "2-digit", month: "short", year: "numeric" }) + " · " +
      d.toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  };

  const handleSimulate = async () => {
    if (!simForm.amount || !simForm.phone || !simForm.reference) return showToast("Fill all fields", "error");
    setSimulating(true);
    await new Promise(r => setTimeout(r, 1800));

    const ref = simForm.reference.toUpperCase().trim();
    const loan = loans.find(l => l.id === ref);
    // also try matching by phone
    const clientByPhone = clients.find(c => c.phone.replace(/\s/g, "") === simForm.phone.replace(/\s/g, ""));
    const resolvedClient = loan ? clients.find(c => c.id === loan.clientId) : clientByPhone;
    const amt = Number(simForm.amount);
    const txCode = randTxCode();
    const now = new Date().toISOString();

    const newPayment = {
      id: "P" + String(payments.length + 1).padStart(3, "0"),
      loanId: loan?.id || "",
      clientId: resolvedClient?.id || "",
      amount: amt,
      date: now.split("T")[0],
      datetime: now,
      method: "M-Pesa",
      txCode,
      reference: simForm.reference,
      phone: simForm.phone,
      senderName: simForm.senderName || resolvedClient?.name || "Unknown Sender",
      auto: true,
      matched: !!loan,
    };

    setPayments(prev => [...prev, newPayment]);
    if (loan) {
      setLoans(prev => prev.map(l => l.id === loan.id ? {
        ...l,
        balance: Math.max(0, l.balance - amt),
        repaid: l.repaid + amt,
        status: (l.balance - amt <= 0) ? "Completed" : l.status,
      } : l));
    }
    setSimulating(false);
    setSimForm({ amount: "", phone: "", reference: "", senderName: "" });
    showToast(loan
      ? `✓ KES ${amt.toLocaleString()} from ${newPayment.senderName} matched to ${loan.id}`
      : `⚠ Payment received but no loan matched for reference "${ref}"`, loan ? "success" : "info");
  };

  const handleManualLink = () => {
    if (!linkLoanId || !linkModal) return;
    const loan = loans.find(l => l.id === linkLoanId);
    if (!loan) return showToast("Loan not found", "error");
    const amt = linkModal.amount;
    setPayments(prev => prev.map(p => p.id === linkModal.id ? {
      ...p,
      loanId: loan.id,
      clientId: loan.clientId,
      matched: true,
      senderName: p.senderName || clients.find(c => c.id === loan.clientId)?.name || p.senderName,
    } : p));
    setLoans(prev => prev.map(l => l.id === loan.id ? {
      ...l,
      balance: Math.max(0, l.balance - amt),
      repaid: l.repaid + amt,
      status: (l.balance - amt <= 0) ? "Completed" : l.status,
    } : l));
    setLinkModal(null);
    setLinkLoanId("");
    showToast(`Payment ${linkModal.txCode} linked to ${loan.id}`, "success");
  };

  const recentMpesa = [...mpesaPayments]
    .sort((a, b) => new Date(b.datetime || b.date) - new Date(a.datetime || a.date))
    .slice(0, 20);

  return (
    <div className="page">
      <style>{`@keyframes spin { to { transform: rotate(360deg); } } @keyframes slideInRight { from { opacity:0; transform:translateX(20px);} to {opacity:1; transform:translateX(0);} }`}</style>

      <div className="section-header">
        <div>
          <div className="section-title">M-Pesa Paybill</div>
          <div className="section-sub">Live payment tracking and client matching</div>
        </div>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {unmatched.length > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(245,166,35,0.1)", border: "1px solid rgba(245,166,35,0.3)", borderRadius: 20, padding: "4px 12px", fontSize: 11, color: COLORS.gold }}>
              <span>⚠</span> {unmatched.length} unmatched payment{unmatched.length > 1 ? "s" : ""}
            </div>
          )}
          <div className="mpesa-pulse">
            <div className="pulse-dot" />
            Paybill 247247 Live
          </div>
        </div>
      </div>

      {/* STATS ROW */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Total Received", value: fmt(mpesaPayments.reduce((s,p)=>s+p.amount,0)), sub: `${mpesaPayments.length} transactions`, color: COLORS.accent },
          { label: "Auto-Matched", value: matched.length, sub: "linked to loans & clients", color: COLORS.blue },
          { label: "Unmatched", value: unmatched.length, sub: "need manual linking", color: unmatched.length > 0 ? COLORS.gold : COLORS.textMuted },
          { label: "Today", value: fmt(mpesaPayments.filter(p => p.date === new Date().toISOString().split("T")[0]).reduce((s,p)=>s+p.amount,0)), sub: "collected today", color: COLORS.white },
        ].map(s => (
          <div key={s.label} style={{ background: COLORS.surface, border: `1px solid ${COLORS.border}`, borderRadius: 10, padding: "14px 16px" }}>
            <div style={{ fontSize: 10, color: COLORS.textMuted, fontFamily: "IBM Plex Mono", textTransform: "uppercase", marginBottom: 6 }}>{s.label}</div>
            <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 22, color: s.color }}>{s.value}</div>
            <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 3 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* HOW CLIENT PAYS - INSTRUCTION BANNER */}
      <div style={{ background: "linear-gradient(135deg, rgba(0,212,170,0.06), rgba(59,130,246,0.06))", border: `1px solid rgba(0,212,170,0.2)`, borderRadius: 12, padding: "16px 20px", marginBottom: 20 }}>
        <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>📱 HOW A CLIENT MAKES PAYMENT</div>
        <div style={{ display: "flex", gap: 0, alignItems: "center", flexWrap: "wrap" }}>
          {[
            ["1", "Open M-Pesa", "Go to Lipa na M-Pesa"],
            ["2", "Select Paybill", "Choose 'Pay Bill' option"],
            ["3", "Business No.", "Enter: 247247"],
            ["4", "Account No.", "Enter their Loan # e.g. L001"],
            ["5", "Amount", "Enter repayment amount"],
            ["6", "PIN & Send", "Confirm with M-Pesa PIN"],
          ].map((step, i, arr) => (
            <div key={i} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ textAlign: "center", minWidth: 90 }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: COLORS.accent, color: COLORS.bg, fontFamily: "Syne", fontWeight: 800, fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 5px" }}>{step[0]}</div>
                <div style={{ fontSize: 11, fontWeight: 600, color: COLORS.white }}>{step[1]}</div>
                <div style={{ fontSize: 10, color: COLORS.textMuted, marginTop: 2 }}>{step[2]}</div>
              </div>
              {i < arr.length - 1 && <div style={{ width: 24, height: 1, background: COLORS.border, flexShrink: 0 }} />}
            </div>
          ))}
          <div style={{ marginLeft: "auto", padding: "10px 16px", background: COLORS.accentGlow, border: `1px solid rgba(0,212,170,0.25)`, borderRadius: 8, fontSize: 12 }}>
            <div style={{ fontSize: 10, color: COLORS.textMuted, marginBottom: 3 }}>System then automatically:</div>
            <div style={{ color: COLORS.accent, fontSize: 12 }}>✓ Receives Safaricom callback</div>
            <div style={{ color: COLORS.accent, fontSize: 12 }}>✓ Matches Account # → Loan ID</div>
            <div style={{ color: COLORS.accent, fontSize: 12 }}>✓ Updates balance instantly</div>
          </div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 16 }}>
        {/* LEFT: PAYMENT INBOX */}
        <div>
          <div className="card">
            <div className="card-header">
              <div className="card-title">Payment Inbox</div>
              <div style={{ display: "flex", gap: 6 }}>
                {["inbox","log","howto"].map(t => (
                  <button key={t} className={`btn btn-sm ${tab === t ? "btn-primary" : "btn-ghost"}`} onClick={() => setTab(t)}>
                    {t === "inbox" ? "Live Feed" : t === "log" ? "Full Log" : "Integration"}
                  </button>
                ))}
              </div>
            </div>

            {tab === "inbox" && (
              <div>
                {recentMpesa.length === 0 ? (
                  <div className="empty-state"><div className="empty-icon">📥</div><div className="empty-text">No M-Pesa payments yet. Use the simulator →</div></div>
                ) : recentMpesa.map((p, i) => {
                  const client = clients.find(c => c.id === p.clientId);
                  const loan = loans.find(l => l.id === p.loanId);
                  const isNew = i === 0;
                  return (
                    <div key={p.id} onClick={() => setSelected(p)} style={{
                      display: "flex", alignItems: "flex-start", gap: 12, padding: "14px 20px",
                      borderBottom: `1px solid rgba(30,45,69,0.5)`, cursor: "pointer",
                      background: isNew ? "rgba(0,212,170,0.03)" : "transparent",
                      transition: "background 0.15s",
                      animation: i === 0 ? "slideInRight 0.4s ease" : "none",
                    }}
                      onMouseEnter={e => e.currentTarget.style.background = COLORS.surfaceHover}
                      onMouseLeave={e => e.currentTarget.style.background = isNew ? "rgba(0,212,170,0.03)" : "transparent"}
                    >
                      {/* Avatar / status icon */}
                      <div style={{ position: "relative", flexShrink: 0 }}>
                        <div className="avatar" style={{ width: 38, height: 38, fontSize: 14, background: client ? `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.accent})` : `linear-gradient(135deg, #374151, #4B5563)` }}>
                          {client ? initials(client.name) : "?"}
                        </div>
                        <div style={{ position: "absolute", bottom: -2, right: -2, width: 14, height: 14, borderRadius: "50%", background: p.matched ? COLORS.accent : COLORS.gold, border: `2px solid ${COLORS.surface}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 7 }}>
                          {p.matched ? "✓" : "!"}
                        </div>
                      </div>

                      {/* Main info */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                          <div>
                            <span style={{ fontWeight: 600, fontSize: 13, color: COLORS.white }}>{p.senderName || "Unknown Sender"}</span>
                            {isNew && <span style={{ marginLeft: 8, background: COLORS.accent, color: COLORS.bg, fontSize: 9, fontFamily: "IBM Plex Mono", padding: "1px 6px", borderRadius: 10, fontWeight: 700 }}>NEW</span>}
                          </div>
                          <span style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 15, color: COLORS.accent, flexShrink: 0 }}>{fmt(p.amount)}</span>
                        </div>
                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                          <span style={{ fontSize: 11, color: COLORS.textMuted }}>📞 {p.phone}</span>
                          <span style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "IBM Plex Mono" }}>#{p.txCode}</span>
                          {loan && <span style={{ fontSize: 11, color: COLORS.blue }}>→ {loan.id}</span>}
                        </div>
                        <div style={{ display: "flex", gap: 8, marginTop: 5, alignItems: "center" }}>
                          <span style={{ fontSize: 10, color: COLORS.textDim, fontFamily: "IBM Plex Mono" }}>
                            {p.datetime ? fmtDateTime(p.datetime) : fmtDate(p.date)}
                          </span>
                          <span className={`badge ${p.matched ? "badge-green" : "badge-gold"}`} style={{ fontSize: 9 }}>
                            {p.matched ? "Matched" : "Unmatched"}
                          </span>
                          {client && <span className="badge badge-blue" style={{ fontSize: 9 }}>{client.name}</span>}
                        </div>
                      </div>

                      {!p.matched && (
                        <button className="btn btn-ghost btn-sm" style={{ flexShrink: 0 }}
                          onClick={e => { e.stopPropagation(); setLinkModal(p); }}>
                          Link
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {tab === "log" && (
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Tx Code</th>
                    <th>Sender</th>
                    <th>Phone</th>
                    <th>Amount</th>
                    <th>Ref</th>
                    <th>Client</th>
                    <th>Loan</th>
                    <th>Date & Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {mpesaPayments.sort((a,b) => new Date(b.datetime||b.date) - new Date(a.datetime||a.date)).map(p => {
                    const client = clients.find(c => c.id === p.clientId);
                    const loan = loans.find(l => l.id === p.loanId);
                    return (
                      <tr key={p.id} style={{ cursor: "pointer" }} onClick={() => setSelected(p)}>
                        <td className="font-mono" style={{ fontSize: 11 }}>{p.txCode}</td>
                        <td style={{ fontSize: 12 }}>{p.senderName || "—"}</td>
                        <td className="font-mono" style={{ fontSize: 11 }}>{p.phone}</td>
                        <td className="font-mono text-accent">{fmt(p.amount)}</td>
                        <td className="font-mono" style={{ fontSize: 11 }}>{p.reference}</td>
                        <td>{client ? <span style={{ fontSize: 12 }}>{client.name}</span> : <span className="text-muted">—</span>}</td>
                        <td>{loan ? <span className="font-mono text-blue">{loan.id}</span> : <span className="text-muted">—</span>}</td>
                        <td><span className="font-mono text-muted" style={{ fontSize: 10 }}>{p.datetime ? fmtDateTime(p.datetime) : fmtDate(p.date)}</span></td>
                        <td>
                          <span className={`badge ${p.matched ? "badge-green" : "badge-gold"}`}>{p.matched ? "Matched" : "Unmatched"}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}

            {tab === "howto" && (
              <div className="card-body">
                <div style={{ fontSize: 13, color: COLORS.text, fontWeight: 600, marginBottom: 12 }}>Backend Integration (Production)</div>
                <div style={{ background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, padding: 16, marginBottom: 16 }}>
                  <div style={{ fontSize: 10, color: COLORS.accent, fontFamily: "IBM Plex Mono", marginBottom: 8 }}>SAFARICOM CALLBACK PAYLOAD → YOUR SERVER</div>
                  <pre style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "IBM Plex Mono", lineHeight: 1.7, overflow: "auto" }}>{`POST /api/mpesa/callback
{
  "Body": {
    "stkCallback": {
      "MerchantRequestID": "...",
      "ResultCode": 0,
      "CallbackMetadata": {
        "Item": [
          { "Name": "Amount", "Value": 4500 },
          { "Name": "MpesaReceiptNumber", "Value": "QGH7J8K3L1" },
          { "Name": "TransactionDate", "Value": 20240515075522 },
          { "Name": "PhoneNumber", "Value": 254712345678 }
        ]
      }
    }
  }
}`}</pre>
                </div>
                <div className="timeline">
                  {[
                    ["Receive callback", "Safaricom POSTs to /api/mpesa/callback"],
                    ["Validate & parse", "Verify ResultCode=0, extract Amount, TxCode, Phone, AccountRef"],
                    ["Match to loan", "Query DB: SELECT * FROM loans WHERE id = AccountRef"],
                    ["Match to client", "Via loan.clientId or phone number lookup"],
                    ["Update balance", "loans.balance -= amount, payments.insert(...)"],
                    ["Push notification", "WebSocket or Server-Sent Events to dashboard"],
                  ].map(([label, sub], i) => (
                    <div key={i} className="timeline-item">
                      <div className="timeline-line">
                        <div className="timeline-dot" />
                        <div className="timeline-connector" />
                      </div>
                      <div className="timeline-content">
                        <div className="timeline-label">{label}</div>
                        <div className="timeline-date">{sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: SIMULATOR */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div className="card">
            <div className="card-header">
              <div className="card-title">Paybill Simulator</div>
              <span className="badge badge-gold">TEST MODE</span>
            </div>
            <div className="card-body">
              <div style={{ background: "rgba(0,212,170,0.05)", border: `1px solid rgba(0,212,170,0.15)`, borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
                <div style={{ fontSize: 10, color: COLORS.accent, fontFamily: "IBM Plex Mono", marginBottom: 6 }}>PAYBILL DETAILS</div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12 }}>
                  <span className="text-muted">Business Number</span>
                  <span style={{ fontFamily: "IBM Plex Mono", fontWeight: 600, color: COLORS.white }}>247247</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginTop: 4 }}>
                  <span className="text-muted">Account Format</span>
                  <span style={{ fontFamily: "IBM Plex Mono", fontWeight: 600, color: COLORS.accent }}>Loan # (e.g. L001)</span>
                </div>
              </div>

              <div className="form-grid" style={{ gap: 12 }}>
                <div className="form-group">
                  <label className="form-label">Sender Name</label>
                  <input className="form-input" value={simForm.senderName} onChange={e => setSimForm({...simForm, senderName: e.target.value})} placeholder="e.g. Wanjiku Kamau" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input className="form-input" value={simForm.phone} onChange={e => setSimForm({...simForm, phone: e.target.value})} placeholder="e.g. 0712345678" />
                </div>
                <div className="form-group">
                  <label className="form-label">Amount (KES) *</label>
                  <input className="form-input" type="number" value={simForm.amount} onChange={e => setSimForm({...simForm, amount: e.target.value})} placeholder="e.g. 4500" />
                </div>
                <div className="form-group">
                  <label className="form-label">Account Reference *</label>
                  <select className="form-input" value={simForm.reference} onChange={e => setSimForm({...simForm, reference: e.target.value})}>
                    <option value="">— Select Loan # —</option>
                    {loans.filter(l => l.status === "Active").map(l => {
                      const cl = clients.find(c => c.id === l.clientId);
                      return <option key={l.id} value={l.id}>{l.id} – {cl?.name} (Bal: {fmt(l.balance)})</option>;
                    })}
                    <option value="INVALID">INVALID999 (test unmatched)</option>
                  </select>
                </div>
              </div>

              <button className="btn btn-primary" onClick={handleSimulate} disabled={simulating}
                style={{ width: "100%", justifyContent: "center", marginTop: 14, opacity: simulating ? 0.7 : 1 }}>
                {simulating ? (
                  <><span style={{ display: "inline-block", width: 12, height: 12, border: "2px solid rgba(0,0,0,0.3)", borderTopColor: COLORS.bg, borderRadius: "50%", animation: "spin 0.8s linear infinite" }} /> Processing...</>
                ) : "📱 Send M-Pesa Payment"}
              </button>
            </div>
          </div>

          {/* Quick reference of active loans */}
          <div className="card">
            <div className="card-header"><div className="card-title">Active Loan Refs</div></div>
            <div style={{ padding: "8px 0" }}>
              {loans.filter(l => l.status === "Active").map(l => {
                const cl = clients.find(c => c.id === l.clientId);
                return (
                  <div key={l.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 16px", borderBottom: `1px solid rgba(30,45,69,0.4)` }}>
                    <div>
                      <span style={{ fontFamily: "IBM Plex Mono", fontSize: 12, color: COLORS.accent }}>{l.id}</span>
                      <span style={{ fontSize: 12, color: COLORS.text, marginLeft: 8 }}>{cl?.name}</span>
                    </div>
                    <span style={{ fontSize: 11, color: COLORS.textMuted, fontFamily: "IBM Plex Mono" }}>{fmt(l.balance)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* PAYMENT DETAIL MODAL */}
      {selected && (() => {
        const client = clients.find(c => c.id === selected.clientId);
        const loan = loans.find(l => l.id === selected.loanId);
        return (
          <Modal title="Payment Receipt" onClose={() => setSelected(null)}>
            <div className="modal-body">
              {/* Receipt header */}
              <div style={{ textAlign: "center", padding: "10px 0 20px", borderBottom: `1px solid ${COLORS.border}`, marginBottom: 20 }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: selected.matched ? "rgba(0,212,170,0.15)" : "rgba(245,166,35,0.15)", border: `2px solid ${selected.matched ? COLORS.accent : COLORS.gold}`, margin: "0 auto 10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>
                  {selected.matched ? "✓" : "⚠"}
                </div>
                <div style={{ fontFamily: "Syne", fontWeight: 800, fontSize: 28, color: COLORS.accent }}>{fmt(selected.amount)}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted, marginTop: 4 }}>M-Pesa Payment</div>
                <span className={`badge ${selected.matched ? "badge-green" : "badge-gold"}`} style={{ marginTop: 8, fontSize: 11 }}>
                  {selected.matched ? "✓ Matched to Loan" : "⚠ Unmatched – Needs Linking"}
                </span>
              </div>

              {/* Sender details */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Sender Details</div>
                {[
                  ["Sender Name", selected.senderName || "Unknown"],
                  ["Phone Number", selected.phone],
                  ["Transaction Code", selected.txCode],
                  ["Account Reference", selected.reference],
                ].map(([k,v]) => (
                  <div key={k} className="detail-row">
                    <span className="detail-key">{k}</span>
                    <span className="detail-val font-mono" style={{ fontSize: 12 }}>{v}</span>
                  </div>
                ))}
              </div>

              {/* Payment timing */}
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Date & Time</div>
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ flex: 1, padding: "12px 14px", background: COLORS.bg, borderRadius: 8, border: `1px solid ${COLORS.border}`, textAlign: "center" }}>
                    <div style={{ fontSize: 10, color: COLORS.textMuted, marginBottom: 4 }}>DATE</div>
                    <div style={{ fontFamily: "IBM Plex Mono", fontSize: 13, fontWeight: 600, color: COLORS.white }}>{fmtDate(selected.date)}</div>
                  </div>
                  <div style={{ flex: 1, padding: "12px 14px", background: COLORS.bg, borderRadius: 8, border: `1px solid ${COLORS.border}`, textAlign: "center" }}>
                    <div style={{ fontSize: 10, color: COLORS.textMuted, marginBottom: 4 }}>TIME</div>
                    <div style={{ fontFamily: "IBM Plex Mono", fontSize: 13, fontWeight: 600, color: COLORS.white }}>{selected.datetime ? fmtTime(selected.datetime) : "—"}</div>
                  </div>
                </div>
              </div>

              {/* Linked client & loan */}
              {client && (
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Linked Client</div>
                  <div style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 14px", background: COLORS.bg, borderRadius: 8, border: `1px solid ${COLORS.border}` }}>
                    <div className="avatar" style={{ width: 40, height: 40, fontSize: 15 }}>{initials(client.name)}</div>
                    <div>
                      <div style={{ fontWeight: 600, color: COLORS.white }}>{client.name}</div>
                      <div style={{ fontSize: 11, color: COLORS.textMuted }}>{client.phone} · {client.id}</div>
                    </div>
                    <span className={`badge ${client.status === "Active" ? "badge-green" : "badge-gray"}`} style={{ marginLeft: "auto" }}>{client.status}</span>
                  </div>
                </div>
              )}

              {loan && (
                <div>
                  <div style={{ fontSize: 11, color: COLORS.accent, fontFamily: "IBM Plex Mono", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Loan Applied To</div>
                  <div style={{ padding: "12px 14px", background: COLORS.bg, borderRadius: 8, border: `1px solid ${COLORS.border}` }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span className="font-mono text-accent">{loan.id}</span>
                      <span className={`badge ${loanStatus(loan.status)}`}>{loan.status}</span>
                    </div>
                    {[
                      ["Principal", fmt(loan.amount)],
                      ["Remaining Balance", fmt(loan.balance)],
                      ["This Payment", fmt(selected.amount)],
                    ].map(([k,v]) => (
                      <div key={k} className="detail-row" style={{ padding: "5px 0" }}>
                        <span className="detail-key">{k}</span>
                        <span className="detail-val">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {!selected.matched && (
                <div style={{ marginTop: 16, padding: "12px 14px", background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.25)", borderRadius: 8 }}>
                  <div style={{ fontSize: 12, color: COLORS.gold }}>⚠ This payment has not been linked to any loan.</div>
                  <div style={{ fontSize: 11, color: COLORS.textMuted, marginTop: 4 }}>Use the "Link" button to manually associate it with a loan.</div>
                </div>
              )}
            </div>
            <div className="modal-footer">
              {!selected.matched && (
                <button className="btn btn-primary" onClick={() => { setSelected(null); setLinkModal(selected); }}>Link to Loan</button>
              )}
              <button className="btn btn-ghost" onClick={() => showToast("Receipt printed", "success")}>🖨 Print Receipt</button>
              <button className="btn btn-ghost" onClick={() => setSelected(null)}>Close</button>
            </div>
          </Modal>
        );
      })()}

      {/* MANUAL LINK MODAL */}
      {linkModal && (
        <Modal title="Link Payment to Loan" onClose={() => { setLinkModal(null); setLinkLoanId(""); }}>
          <div className="modal-body">
            <div style={{ padding: "12px 14px", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8, marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span className="text-muted" style={{ fontSize: 12 }}>Transaction</span>
                <span className="font-mono" style={{ fontSize: 11 }}>{linkModal.txCode}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span className="text-muted" style={{ fontSize: 12 }}>Sender</span>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{linkModal.senderName || linkModal.phone}</span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span className="text-muted" style={{ fontSize: 12 }}>Amount</span>
                <span className="text-accent font-mono">{fmt(linkModal.amount)}</span>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Select Loan to Link *</label>
              <select className="form-input" value={linkLoanId} onChange={e => setLinkLoanId(e.target.value)}>
                <option value="">— Choose a loan —</option>
                {loans.filter(l => l.status === "Active").map(l => {
                  const cl = clients.find(c => c.id === l.clientId);
                  return <option key={l.id} value={l.id}>{l.id} – {cl?.name} (Balance: {fmt(l.balance)})</option>;
                })}
              </select>
            </div>
          </div>
          <div className="modal-footer">
            <button className="btn btn-ghost" onClick={() => { setLinkModal(null); setLinkLoanId(""); }}>Cancel</button>
            <button className="btn btn-primary" onClick={handleManualLink}>Confirm Link</button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ─── REPORTS PAGE ───────────────────────────────────────────────────────────────
function ReportsPage({ clients, loans, payments, showToast }) {
  const [activeReport, setActiveReport] = useState(null);

  const defaulters = loans.filter(l => l.status === "Defaulted");
  const totalPortfolio = loans.reduce((s, l) => s + l.amount, 0);
  const totalRepaid = payments.reduce((s, p) => s + p.amount, 0);

  const reports = [
    { key: "portfolio", icon: "📊", title: "Loan Portfolio Report", desc: "Overview of all loans, status, and performance", color: COLORS.accent },
    { key: "statements", icon: "📄", title: "Client Loan Statements", desc: "Individual repayment history per client", color: COLORS.blue },
    { key: "repayment", icon: "💰", title: "Repayment Report", desc: "All payments received by date range", color: COLORS.gold },
    { key: "defaulters", icon: "⚠️", title: "Defaulters List", desc: "Clients with overdue or defaulted loans", color: COLORS.red },
    { key: "daily", icon: "📅", title: "Daily Transactions", desc: "Transactions grouped by day", color: "#a855f7" },
  ];

  const renderReport = () => {
    switch (activeReport) {
      case "portfolio":
        return (
          <div>
            <div style={{ marginBottom: 16, display: "flex", gap: 12 }}>
              {[
                ["Total Loans", loans.length],
                ["Active", loans.filter(l => l.status === "Active").length],
                ["Completed", loans.filter(l => l.status === "Completed").length],
                ["Defaulted", defaulters.length],
              ].map(([k, v]) => (
                <div key={k} style={{ flex: 1, padding: "12px 14px", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8 }}>
                  <div style={{ fontSize: 10, color: COLORS.textMuted, fontFamily: "IBM Plex Mono", textTransform: "uppercase" }}>{k}</div>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 22, color: COLORS.white, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
            <table className="data-table">
              <thead><tr><th>Loan</th><th>Client</th><th>Principal</th><th>Interest</th><th>Repaid</th><th>Balance</th><th>Status</th></tr></thead>
              <tbody>
                {loans.map(l => {
                  const cl = clients.find(c => c.id === l.clientId);
                  return (
                    <tr key={l.id}>
                      <td className="font-mono text-accent">{l.id}</td>
                      <td>{cl?.name || "—"}</td>
                      <td className="font-mono">{fmt(l.amount)}</td>
                      <td className="font-mono text-muted">{l.interestRate}%</td>
                      <td className="font-mono">{fmt(l.repaid)}</td>
                      <td className="font-mono">{fmt(l.balance)}</td>
                      <td><span className={`badge ${loanStatus(l.status)}`}>{l.status}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div style={{ marginTop: 12, padding: "10px 14px", background: COLORS.accentGlow, border: `1px solid rgba(0,212,170,0.2)`, borderRadius: 8, display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 12, color: COLORS.textMuted }}>Total Portfolio Value</span>
              <span style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 16, color: COLORS.accent }}>{fmt(totalPortfolio)}</span>
            </div>
          </div>
        );
      case "defaulters":
        return (
          <div>
            {defaulters.length === 0 ? (
              <div className="empty-state"><div className="empty-icon">🎉</div><div className="empty-text">No defaulters — great repayment rate!</div></div>
            ) : (
              <table className="data-table">
                <thead><tr><th>Loan</th><th>Client</th><th>Phone</th><th>Amount</th><th>Balance</th><th>Disbursed</th></tr></thead>
                <tbody>
                  {defaulters.map(l => {
                    const cl = clients.find(c => c.id === l.clientId);
                    return (
                      <tr key={l.id}>
                        <td className="font-mono text-red">{l.id}</td>
                        <td>{cl?.name || "—"}</td>
                        <td className="font-mono" style={{ fontSize: 11 }}>{cl?.phone || "—"}</td>
                        <td className="font-mono">{fmt(l.amount)}</td>
                        <td><span className="text-red font-mono">{fmt(l.balance)}</span></td>
                        <td><span className="text-muted" style={{ fontSize: 11 }}>{fmtDate(l.disbursedDate)}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        );
      case "repayment":
        return (
          <div>
            <div style={{ marginBottom: 12, display: "flex", gap: 12 }}>
              {[["Total Collected", fmt(totalRepaid)], ["Transactions", payments.length], ["M-Pesa", payments.filter(p => p.method === "M-Pesa").length + " txns"]].map(([k, v]) => (
                <div key={k} style={{ flex: 1, padding: "12px 14px", background: COLORS.bg, border: `1px solid ${COLORS.border}`, borderRadius: 8 }}>
                  <div style={{ fontSize: 10, color: COLORS.textMuted, fontFamily: "IBM Plex Mono", textTransform: "uppercase" }}>{k}</div>
                  <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 18, color: COLORS.accent, marginTop: 4 }}>{v}</div>
                </div>
              ))}
            </div>
            <table className="data-table">
              <thead><tr><th>Tx Code</th><th>Client</th><th>Loan</th><th>Amount</th><th>Method</th><th>Date</th></tr></thead>
              <tbody>
                {payments.sort((a, b) => new Date(b.date) - new Date(a.date)).map(p => {
                  const cl = clients.find(c => c.id === p.clientId);
                  return (
                    <tr key={p.id}>
                      <td className="font-mono" style={{ fontSize: 11 }}>{p.txCode}</td>
                      <td>{cl?.name || "—"}</td>
                      <td className="font-mono text-accent">{p.loanId}</td>
                      <td className="font-mono text-accent">{fmt(p.amount)}</td>
                      <td><span className={`badge ${p.method === "M-Pesa" ? "badge-green" : "badge-blue"}`}>{p.method}</span></td>
                      <td><span className="text-muted" style={{ fontSize: 11 }}>{fmtDate(p.date)}</span></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      case "daily":
        const byDate = {};
        payments.forEach(p => { if (!byDate[p.date]) byDate[p.date] = []; byDate[p.date].push(p); });
        return (
          <div>
            {Object.entries(byDate).sort((a, b) => new Date(b[0]) - new Date(a[0])).map(([date, ps]) => (
              <div key={date} style={{ marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: COLORS.white }}>{fmtDate(date)}</div>
                  <div style={{ fontSize: 12, color: COLORS.accent, fontFamily: "IBM Plex Mono" }}>{fmt(ps.reduce((s, p) => s + p.amount, 0))}</div>
                </div>
                {ps.map(p => {
                  const cl = clients.find(c => c.id === p.clientId);
                  return (
                    <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: COLORS.bg, borderRadius: 6, marginBottom: 4, border: `1px solid ${COLORS.border}` }}>
                      <span style={{ fontSize: 12 }}>{cl?.name || "—"}</span>
                      <span className="font-mono text-accent" style={{ fontSize: 12 }}>{fmt(p.amount)}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        );
      default: return null;
    }
  };

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <div className="section-title">Reports</div>
          <div className="section-sub">Generate and export reports</div>
        </div>
        {activeReport && (
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-ghost" onClick={() => setActiveReport(null)}>← Back</button>
            <button className="btn btn-primary" onClick={() => showToast("Report exported as PDF", "success")}>⬇ Export PDF</button>
            <button className="btn btn-ghost" onClick={() => showToast("Report exported as Excel", "success")}>⬇ Export Excel</button>
          </div>
        )}
      </div>

      {!activeReport ? (
        <div className="grid-2" style={{ gap: 14 }}>
          {reports.map(r => (
            <div key={r.key} className="report-card" onClick={() => setActiveReport(r.key)}>
              <div className="report-icon" style={{ background: r.color + "18" }}>
                <span>{r.icon}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "Syne", fontWeight: 700, fontSize: 14, color: COLORS.white, marginBottom: 3 }}>{r.title}</div>
                <div style={{ fontSize: 12, color: COLORS.textMuted }}>{r.desc}</div>
              </div>
              <span style={{ color: COLORS.textDim, fontSize: 16 }}>›</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="card">
          <div className="card-header">
            <div className="card-title">{reports.find(r => r.key === activeReport)?.title}</div>
          </div>
          <div className="card-body">{renderReport()}</div>
        </div>
      )}
    </div>
  );
}

// ─── USERS PAGE ─────────────────────────────────────────────────────────────────
function UsersPage({ showToast }) {
  const users = [
    { id: 1, name: "Alice Njoroge", role: "Admin", email: "alice@microfinance.ke", lastLogin: "2024-05-15", status: "Active" },
    { id: 2, name: "Brian Omondi", role: "Manager", email: "brian@microfinance.ke", lastLogin: "2024-05-14", status: "Active" },
    { id: 3, name: "Carol Wambui", role: "Loan Officer", email: "carol@microfinance.ke", lastLogin: "2024-05-13", status: "Active" },
    { id: 4, name: "Dennis Korir", role: "Loan Officer", email: "dennis@microfinance.ke", lastLogin: "2024-05-10", status: "Inactive" },
  ];

  const roleColor = { Admin: "badge-red", Manager: "badge-gold", "Loan Officer": "badge-blue" };

  return (
    <div className="page">
      <div className="section-header">
        <div>
          <div className="section-title">Users & Roles</div>
          <div className="section-sub">Manage system access and permissions</div>
        </div>
        <button className="btn btn-primary" onClick={() => showToast("User creation coming soon", "info")}>+ Add User</button>
      </div>
      <div className="card">
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Last Login</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div className="avatar">{initials(u.name)}</div>
                    <span>{u.name}</span>
                  </div>
                </td>
                <td className="text-muted" style={{ fontSize: 12 }}>{u.email}</td>
                <td><span className={`badge ${roleColor[u.role]}`}>{u.role}</span></td>
                <td><span className="text-muted" style={{ fontSize: 11 }}>{fmtDate(u.lastLogin)}</span></td>
                <td><span className={`badge ${u.status === "Active" ? "badge-green" : "badge-gray"}`}>{u.status}</span></td>
                <td>
                  <button className="btn btn-ghost btn-sm" onClick={() => showToast("Edit user: " + u.name, "info")}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 20 }}>
        <div style={{ fontSize: 13, fontFamily: "Syne", fontWeight: 700, color: COLORS.white, marginBottom: 12 }}>Role Permissions</div>
        <div className="card">
          <div className="card-body">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Permission</th>
                  <th>Admin</th>
                  <th>Manager</th>
                  <th>Loan Officer</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Register Clients", true, true, true],
                  ["Create Loans", true, true, true],
                  ["Approve Loans", true, true, false],
                  ["Record Payments", true, true, true],
                  ["View Reports", true, true, false],
                  ["Export Reports", true, true, false],
                  ["Manage Users", true, false, false],
                  ["System Settings", true, false, false],
                ].map(([p, a, m, l]) => (
                  <tr key={p}>
                    <td>{p}</td>
                    <td>{a ? "✓" : <span className="text-muted">—</span>}</td>
                    <td>{m ? "✓" : <span className="text-muted">—</span>}</td>
                    <td>{l ? "✓" : <span className="text-muted">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AUDIT LOG ──────────────────────────────────────────────────────────────────
function AuditPage() {
  const logs = [
    { id: 1, user: "Alice Njoroge", action: "Approved Loan L004", time: "2024-05-15 09:32:14", type: "Loan" },
    { id: 2, user: "Carol Wambui", action: "Registered client Amelia Njoroge", time: "2024-05-15 08:14:05", type: "Client" },
    { id: 3, user: "System", action: "M-Pesa payment QGH7J8K3L1 auto-matched to L001", time: "2024-05-15 07:55:22", type: "Payment" },
    { id: 4, user: "Brian Omondi", action: "Generated Loan Portfolio Report", time: "2024-05-14 16:40:11", type: "Report" },
    { id: 5, user: "Carol Wambui", action: "Updated client C002 phone number", time: "2024-05-14 11:23:47", type: "Client" },
    { id: 6, user: "System", action: "M-Pesa payment RHJ8K9L2M4 auto-matched to L002", time: "2024-05-14 10:05:33", type: "Payment" },
    { id: 7, user: "Alice Njoroge", action: "Flagged Loan L005 as Defaulted", time: "2024-05-13 14:18:29", type: "Loan" },
  ];
  const typeColor = { Loan: "badge-blue", Client: "badge-green", Payment: "badge-gold", Report: "badge-gray" };
  return (
    <div className="page">
      <div className="section-header">
        <div>
          <div className="section-title">Audit Log</div>
          <div className="section-sub">All major system actions are recorded here</div>
        </div>
      </div>
      <div className="card">
        <table className="data-table">
          <thead><tr><th>User</th><th>Action</th><th>Type</th><th>Timestamp</th></tr></thead>
          <tbody>
            {logs.map(l => (
              <tr key={l.id}>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div className="avatar" style={{ width: 24, height: 24, fontSize: 9, background: l.user === "System" ? COLORS.accentGlow : undefined }}>{l.user === "System" ? "⚙" : initials(l.user)}</div>
                    <span style={{ fontSize: 12 }}>{l.user}</span>
                  </div>
                </td>
                <td style={{ fontSize: 12 }}>{l.action}</td>
                <td><span className={`badge ${typeColor[l.type]}`}>{l.type}</span></td>
                <td><span className="font-mono text-muted" style={{ fontSize: 11 }}>{l.time}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── APP ────────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("dashboard");
  const [clients, setClients] = useState(SEED_CLIENTS);
  const [loans, setLoans] = useState(SEED_LOANS);
  const [payments, setPayments] = useState(SEED_PAYMENTS);
  const [toasts, setToasts] = useState([]);
  const [searchGlobal, setSearchGlobal] = useState("");

  const showToast = (msg, type = "info") => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  };

  const NAV = [
    { id: "dashboard", label: "Dashboard", icon: "◻", section: "OVERVIEW" },
    { id: "clients", label: "Clients", icon: "👥", section: "CORE" },
    { id: "loans", label: "Loans", icon: "💼", section: "CORE" },
    { id: "repayments", label: "Repayments", icon: "💳", section: "CORE" },
    { id: "mpesa", label: "M-Pesa", icon: "📱", section: "INTEGRATIONS" },
    { id: "reports", label: "Reports", icon: "📊", section: "ANALYTICS" },
    { id: "users", label: "Users & Roles", icon: "🔑", section: "ADMIN" },
    { id: "audit", label: "Audit Log", icon: "🛡", section: "ADMIN" },
  ];

  const sections = [...new Set(NAV.map(n => n.section))];
  const overdueCount = loans.filter(l => l.status === "Defaulted").length;

  const pageTitles = { dashboard: "Dashboard", clients: "Clients", loans: "Loans", repayments: "Repayments", mpesa: "M-Pesa Integration", reports: "Reports", users: "Users & Roles", audit: "Audit Log" };

  return (
    <>
      <style>{css}</style>
      <div className="app-shell">
        <nav className="sidebar">
          <div className="sidebar-brand">
            <div className="brand-logo">
              <div className="brand-icon">🏦</div>
              <div>
                <div className="brand-name">MicroFin Kenya</div>
              </div>
            </div>
            <div className="brand-sub">Management System</div>
          </div>

          <div className="sidebar-nav">
            {sections.map(sec => (
              <div key={sec}>
                <div className="nav-section-label">{sec}</div>
                {NAV.filter(n => n.section === sec).map(n => (
                  <div key={n.id} className={`nav-item${page === n.id ? " active" : ""}`} onClick={() => setPage(n.id)}>
                    <span className="nav-icon">{n.icon}</span>
                    {n.label}
                    {n.id === "loans" && overdueCount > 0 && <span className="nav-badge">{overdueCount}</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="sidebar-footer">
            <div className="user-pill">
              <div className="user-avatar">AN</div>
              <div className="user-info">
                <div className="user-name">Alice Njoroge</div>
                <div className="user-role">Admin</div>
              </div>
            </div>
          </div>
        </nav>

        <main className="main-content">
          <div className="topbar">
            <div className="topbar-title">{pageTitles[page]}</div>
            <div className="topbar-search">
              <span style={{ color: COLORS.textMuted, fontSize: 13 }}>🔍</span>
              <input value={searchGlobal} onChange={e => setSearchGlobal(e.target.value)} placeholder="Global search..." />
            </div>
            <div className="mpesa-pulse" style={{ fontSize: 10, padding: "3px 10px" }}>
              <div className="pulse-dot" />Live
            </div>
          </div>

          {page === "dashboard" && <Dashboard clients={clients} loans={loans} payments={payments} />}
          {page === "clients" && <ClientsPage clients={clients} loans={loans} setClients={setClients} showToast={showToast} />}
          {page === "loans" && <LoansPage clients={clients} loans={loans} setLoans={setLoans} setClients={setClients} payments={payments} showToast={showToast} />}
          {page === "repayments" && <RepaymentsPage clients={clients} loans={loans} payments={payments} setPayments={setPayments} setLoans={setLoans} showToast={showToast} />}
          {page === "mpesa" && <MpesaPage clients={clients} loans={loans} payments={payments} setPayments={setPayments} setLoans={setLoans} showToast={showToast} />}
          {page === "reports" && <ReportsPage clients={clients} loans={loans} payments={payments} showToast={showToast} />}
          {page === "users" && <UsersPage showToast={showToast} />}
          {page === "audit" && <AuditPage />}
        </main>
      </div>
      <Toast toasts={toasts} />
    </>
  );
}