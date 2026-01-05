<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8" />
    <title>ESAM Talentum – Dashboard</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
    :root {
        --bg-gradient-1: #050816;
        --bg-gradient-2: #071827;
        --accent: #3cc8ff;
        --accent-soft: rgba(60, 200, 255, 0.3);
        --accent-strong: #00e0ff;
        --text-main: #f9fbff;
        --text-soft: #c4cedd;
        --danger: #ff5a7a;
        --success: #6be69a;
        --warning: #ffd26f;
        --border-glass: rgba(255, 255, 255, 0.22);
        --glass-bg: rgba(255, 255, 255, 0.08);
        --glass-bg-strong: rgba(255, 255, 255, 0.14);
        --radius-xl: 24px;
        --radius-lg: 18px;
        --shadow-soft: 0 18px 60px rgba(0, 0, 0, 0.45);
        --transition-fast: 180ms ease-out;
        --transition-mid: 260ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
    }

    html,
    body {
        height: 100%;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Inter", sans-serif;
        color: var(--text-main);
        background: radial-gradient(circle at top, #141b33 0, #050816 40%, #02040a 100%);
        overflow: hidden;
    }

    body {
        position: relative;
    }

    /* Fondo "liquid" */
    body::before,
    body::after {
        content: "";
        position: fixed;
        inset: -20%;
        background:
            radial-gradient(circle at 10% 10%, rgba(0, 255, 214, 0.08) 0, transparent 45%),
            radial-gradient(circle at 80% 20%, rgba(80, 120, 255, 0.12) 0, transparent 50%),
            radial-gradient(circle at 0% 80%, rgba(148, 93, 255, 0.12) 0, transparent 45%),
            radial-gradient(circle at 120% 120%, rgba(255, 180, 120, 0.16) 0, transparent 55%);
        filter: blur(30px);
        opacity: 0.85;
        z-index: -2;
    }

    body::after {
        filter: blur(80px);
        opacity: 0.65;
        mix-blend-mode: screen;
        animation: bg-flow 18s infinite alternate ease-in-out;
    }

    @keyframes bg-flow {
        0% {
            transform: translate3d(0, 0, 0) scale(1);
        }

        100% {
            transform: translate3d(-3%, 2%, 0) scale(1.05);
        }
    }

    /* Utilidades */
    .hidden {
        display: none !important;
    }

    .glass {
        background: linear-gradient(135deg,
                rgba(255, 255, 255, 0.16),
                rgba(255, 255, 255, 0.04));
        border: 1px solid var(--border-glass);
        box-shadow:
            0 22px 60px rgba(0, 0, 0, 0.5),
            0 0 0 1px rgba(255, 255, 255, 0.02);
        backdrop-filter: blur(28px);
        -webkit-backdrop-filter: blur(28px);
    }

    .pill {
        border-radius: 999px;
        padding: 4px 10px;
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
    }

    .tag {
        border-radius: 999px;
        padding: 3px 10px;
        font-size: 11px;
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.08);
    }

    /* PANTALLA DE CARGA */

    .loader-overlay {
        position: fixed;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 32px;
        z-index: 20;
        backdrop-filter: blur(40px);
        -webkit-backdrop-filter: blur(40px);
        background: radial-gradient(circle at top, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.95));
        color: var(--text-main);
    }

    .loader-card {
        max-width: 460px;
        width: 100%;
        padding: 28px 26px 24px;
        border-radius: 28px;
        position: relative;
        overflow: hidden;
    }

    .loader-card::before {
        content: "";
        position: absolute;
        top: -80px;
        right: -80px;
        width: 220px;
        height: 220px;
        background: radial-gradient(circle, rgba(60, 200, 255, 0.8), transparent 60%);
        opacity: 0.45;
        filter: blur(8px);
    }

    .loader-header {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-bottom: 18px;
        position: relative;
        z-index: 1;
    }

    .logo-pill {
        width: 48px;
        height: 48px;
        border-radius: 18px;
        border: 1px solid rgba(255, 255, 255, 0.35);
        background: radial-gradient(circle at 30% 0%, #ffffff, #d5f5ff);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow:
            0 10px 30px rgba(0, 0, 0, 0.7),
            0 0 0 1px rgba(255, 255, 255, 0.45);
        font-weight: 700;
        color: #0a1b30;
        letter-spacing: 0.06em;
        font-size: 12px;
    }

    .loader-title {
        font-size: 15px;
        font-weight: 600;
        letter-spacing: 0.02em;
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .loader-sub {
        font-size: 12px;
        color: var(--text-soft);
    }

    .loader-body {
        position: relative;
        z-index: 1;
    }

    .loader-label {
        font-size: 12px;
        margin-bottom: 6px;
        color: var(--text-soft);
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .loader-label span.dot {
        width: 8px;
        height: 8px;
        border-radius: 999px;
        background: var(--accent-strong);
        box-shadow: 0 0 16px rgba(0, 224, 255, 0.9);
    }

    .progress-track {
        width: 100%;
        height: 9px;
        border-radius: 999px;
        background: rgba(8, 14, 28, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.1);
        padding: 1px;
        overflow: hidden;
        margin-bottom: 8px;
    }

    .progress-bar {
        height: 100%;
        width: 0%;
        border-radius: 999px;
        background: linear-gradient(90deg, #3cc8ff, #00e0ff, #a6ffcb);
        box-shadow:
            0 0 10px rgba(0, 224, 255, 0.7),
            0 0 20px rgba(166, 255, 203, 0.5);
        transition: width 220ms ease-out;
    }

    .loader-meta {
        display: flex;
        justify-content: space-between;
        font-size: 11px;
        color: var(--text-soft);
        margin-bottom: 14px;
    }

    .loader-steps {
        font-size: 11px;
        color: var(--text-soft);
        display: flex;
        flex-direction: column;
        gap: 4px;
        margin-bottom: 4px;
    }

    .loader-step {
        display: flex;
        justify-content: space-between;
        align-items: center;
        opacity: 0.6;
    }

    .loader-step span.label {
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }

    .loader-step span.bullet {
        width: 6px;
        height: 6px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.24);
    }

    .loader-step.active {
        opacity: 1;
        color: var(--text-main);
    }

    .loader-step.active span.bullet {
        background: var(--accent-strong);
        box-shadow: 0 0 10px rgba(0, 224, 255, 0.9);
    }

    .loader-footer {
        margin-top: 10px;
        font-size: 10px;
        color: rgba(199, 209, 226, 0.9);
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .loader-chip {
        border-radius: 999px;
        padding: 3px 8px;
        border: 1px solid rgba(255, 255, 255, 0.32);
        background: rgba(4, 10, 24, 0.9);
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 10px;
    }

    .loader-chip-dot {
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: var(--success);
        box-shadow: 0 0 10px rgba(107, 230, 154, 0.9);
    }

    /* DASHBOARD */

    .app-shell {
        position: relative;
        width: 100%;
        height: 100%;
        padding: 18px;
        display: flex;
        gap: 18px;
        opacity: 0;
        transform: translateY(8px);
        pointer-events: none;
        transition: opacity 380ms var(--transition-mid), transform 380ms var(--transition-mid);
    }

    .app-shell.visible {
        opacity: 1;
        transform: translateY(0);
        pointer-events: auto;
    }

    .sidebar {
        width: 260px;
        min-width: 240px;
        border-radius: var(--radius-xl);
        padding: 18px 14px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }

    .sidebar-top {
        display: flex;
        flex-direction: column;
        gap: 18px;
    }

    .brand {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .brand-logo {
        width: 36px;
        height: 36px;
        border-radius: 14px;
        background: radial-gradient(circle at 20% 0, #fff, #d5f5ff);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 11px;
        font-weight: 700;
        color: #081321;
        box-shadow:
            0 10px 30px rgba(0, 0, 0, 0.65),
            0 0 0 1px rgba(255, 255, 255, 0.4);
    }

    .brand-text {
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    .brand-name {
        font-size: 13px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
    }

    .brand-tag {
        font-size: 11px;
        color: var(--text-soft);
    }

    .nav-section-title {
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.18em;
        color: rgba(196, 206, 221, 0.72);
        margin: 0 4px 6px;
    }

    .nav-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .nav-item-btn {
        width: 100%;
        border-radius: 999px;
        padding: 8px 10px;
        display: flex;
        align-items: center;
        gap: 10px;
        border: 1px solid transparent;
        background: transparent;
        color: inherit;
        font-size: 13px;
        cursor: pointer;
        transition: background var(--transition-fast), border-color var(--transition-fast), transform 150ms ease-out, box-shadow 150ms ease-out;
    }

    .nav-item-btn .icon {
        width: 22px;
        height: 22px;
        border-radius: 999px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        background: rgba(255, 255, 255, 0.04);
    }

    .nav-item-btn span.label {
        flex: 1;
        text-align: left;
    }

    .nav-item-btn span.badge {
        font-size: 11px;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.12);
    }

    .nav-item-btn:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(255, 255, 255, 0.16);
        transform: translateY(-1px);
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
    }

    .nav-item-btn.active {
        background: linear-gradient(90deg, rgba(60, 200, 255, 0.34), rgba(44, 136, 255, 0.32));
        border-color: rgba(180, 230, 255, 0.8);
        box-shadow:
            0 0 0 1px rgba(187, 234, 255, 0.8),
            0 12px 40px rgba(0, 0, 0, 0.6);
    }

    .nav-item-btn.active .icon {
        background: rgba(10, 24, 44, 0.88);
    }

    .sidebar-bottom {
        margin-top: 16px;
        padding: 10px 10px 6px;
        border-radius: 18px;
        background: radial-gradient(circle at top left, rgba(166, 255, 203, 0.16), rgba(9, 18, 36, 0.96));
        border: 1px solid rgba(188, 255, 226, 0.45);
        box-shadow:
            0 16px 40px rgba(0, 0, 0, 0.65),
            0 0 0 1px rgba(210, 255, 236, 0.42);
    }

    .sidebar-bottom-title {
        font-size: 12px;
        font-weight: 600;
        margin-bottom: 4px;
    }

    .sidebar-bottom-text {
        font-size: 11px;
        color: rgba(9, 24, 40, 0.85);
        margin-bottom: 8px;
    }

    .sidebar-bottom-btn {
        border: none;
        border-radius: 999px;
        padding: 5px 10px;
        font-size: 11px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        background: #091626;
        color: #d7fcef;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.75);
    }

    .sidebar-bottom-btn span.chip-dot {
        width: 8px;
        height: 8px;
        border-radius: 999px;
        background: var(--success);
        box-shadow: 0 0 10px rgba(107, 230, 154, 0.9);
    }

    /* MAIN */
    .main {
        flex: 1;
        border-radius: var(--radius-xl);
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 14px;
    }

    .main-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 4px;
    }

    .main-header-left {
        flex: 1;
    }

    .main-title {
        font-size: 18px;
        font-weight: 600;
        letter-spacing: 0.02em;
        margin-bottom: 2px;
    }

    .main-subtitle {
        font-size: 12px;
        color: var(--text-soft);
    }

    .main-header-right {
        display: flex;
        align-items: center;
        gap: 10px;
    }

    .search-input-wrap {
        position: relative;
    }

    .search-input {
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(0, 0, 0, 0.32);
        padding: 7px 9px 7px 26px;
        color: var(--text-main);
        font-size: 12px;
        min-width: 180px;
        outline: none;
        transition: border-color var(--transition-fast), background var(--transition-fast), box-shadow var(--transition-fast);
    }

    .search-input::placeholder {
        color: rgba(180, 194, 212, 0.85);
    }

    .search-input-icon {
        position: absolute;
        left: 9px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 12px;
        opacity: 0.7;
    }

    .search-input:focus {
        border-color: rgba(194, 234, 255, 0.9);
        box-shadow:
            0 0 0 1px rgba(171, 230, 255, 0.8),
            0 0 15px rgba(60, 200, 255, 0.6);
        background: rgba(0, 0, 0, 0.6);
    }

    .icon-button {
        width: 30px;
        height: 30px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(0, 0, 0, 0.4);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 14px;
        cursor: pointer;
        transition: background var(--transition-fast), transform 120ms ease-out, box-shadow 120ms ease-out, border-color var(--transition-fast);
    }

    .icon-button:hover {
        background: rgba(255, 255, 255, 0.08);
        transform: translateY(-1px);
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
    }

    .icon-button.alert {
        position: relative;
    }

    .icon-button.alert::after {
        content: "";
        position: absolute;
        top: 5px;
        right: 6px;
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: var(--danger);
        box-shadow: 0 0 10px rgba(255, 90, 122, 0.9);
    }

    .avatar {
        width: 32px;
        height: 32px;
        border-radius: 999px;
        background: radial-gradient(circle at 30% 0, #ffe6b3, #ffb878);
        border: 1px solid rgba(255, 255, 255, 0.6);
        box-shadow:
            0 10px 30px rgba(0, 0, 0, 0.7),
            0 0 0 1px rgba(255, 255, 255, 0.55);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 13px;
        font-weight: 600;
        color: #321814;
        cursor: pointer;
    }

    .avatar-status {
        position: relative;
    }

    .avatar-status::after {
        content: "";
        position: absolute;
        bottom: 0;
        right: -1px;
        width: 9px;
        height: 9px;
        border-radius: 999px;
        background: var(--success);
        box-shadow: 0 0 10px rgba(107, 230, 154, 0.9);
        border: 2px solid #050816;
    }

    /* GRID PRINCIPAL */
    .main-grid {
        flex: 1;
        display: grid;
        grid-template-columns: 2.1fr 1.4fr;
        gap: 12px;
        min-height: 0;
    }

    .panel {
        border-radius: var(--radius-lg);
        padding: 10px 11px;
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        font-size: 12px;
    }

    .panel-title {
        font-size: 13px;
        font-weight: 500;
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .panel-subtitle {
        font-size: 11px;
        color: var(--text-soft);
    }

    .chip {
        padding: 3px 9px;
        border-radius: 999px;
        border: 1px solid rgba(255, 255, 255, 0.22);
        font-size: 11px;
        background: rgba(5, 10, 24, 0.9);
        display: inline-flex;
        align-items: center;
        gap: 6px;
    }

    .chip-dot {
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: var(--accent-strong);
        box-shadow: 0 0 10px rgba(0, 224, 255, 0.9);
    }

    /* KPIs */
    .kpis {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
    }

    .kpi-card {
        border-radius: 18px;
        padding: 10px 10px 8px;
        background: radial-gradient(circle at top left, rgba(60, 200, 255, 0.24), rgba(5, 10, 24, 0.96));
        border: 1px solid rgba(184, 230, 255, 0.5);
        box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.7),
            0 0 0 1px rgba(196, 236, 255, 0.6);
        display: flex;
        flex-direction: column;
        gap: 2px;
        position: relative;
        overflow: hidden;
    }

    .kpi-card::after {
        content: "";
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at 120% -20%, rgba(255, 255, 255, 0.85), transparent 60%);
        opacity: 0.13;
        pointer-events: none;
    }

    .kpi-label {
        font-size: 11px;
        color: rgba(220, 234, 255, 0.9);
    }

    .kpi-value {
        font-size: 18px;
        font-weight: 600;
    }

    .kpi-meta {
        font-size: 11px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 2px;
    }

    .kpi-trend {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 11px;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(6, 28, 20, 0.9);
        color: var(--success);
        border: 1px solid rgba(144, 255, 197, 0.6);
    }

    .kpi-trend.down {
        background: rgba(38, 6, 13, 0.9);
        color: var(--danger);
        border-color: rgba(255, 144, 176, 0.6);
    }

    .kpi-icon {
        position: absolute;
        right: 8px;
        top: 8px;
        font-size: 14px;
        opacity: 0.8;
    }

    /* Lista de oportunidades */
    .jobs-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        max-height: 250px;
        overflow: auto;
        padding-right: 4px;
    }

    .job-card {
        border-radius: 16px;
        padding: 9px 9px 8px;
        background: rgba(4, 10, 24, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.12);
        display: grid;
        grid-template-columns: 1.9fr 1.2fr auto;
        gap: 8px;
        align-items: center;
        font-size: 12px;
        cursor: default;
        transition: background var(--transition-fast), border-color var(--transition-fast), transform 140ms ease-out, box-shadow 140ms ease-out;
    }

    .job-card:hover {
        background: rgba(10, 20, 40, 0.98);
        border-color: rgba(196, 236, 255, 0.7);
        box-shadow: 0 12px 40px rgba(0, 0, 0, 0.85);
        transform: translateY(-1px);
    }

    .job-main {
        display: flex;
        flex-direction: column;
        gap: 2px;
    }

    .job-title {
        font-size: 13px;
        font-weight: 500;
    }

    .job-company {
        font-size: 11px;
        color: var(--text-soft);
    }

    .job-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        margin-top: 2px;
    }

    .job-meta {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .job-salary {
        font-size: 12px;
        font-weight: 500;
        color: #e3f7ff;
    }

    .job-location {
        font-size: 11px;
        color: var(--text-soft);
    }

    .job-cta {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 4px;
    }

    .pill-status {
        padding: 3px 10px;
        border-radius: 999px;
        font-size: 11px;
        border: 1px solid rgba(255, 255, 255, 0.24);
        background: rgba(5, 16, 30, 0.96);
    }

    .btn-primary {
        border-radius: 999px;
        border: none;
        padding: 5px 11px;
        font-size: 11px;
        font-weight: 500;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        cursor: pointer;
        background: linear-gradient(90deg, #3cc8ff, #00e0ff, #a6ffcb);
        color: #02111a;
        box-shadow:
            0 14px 32px rgba(0, 0, 0, 0.9),
            0 0 0 1px rgba(151, 246, 255, 0.8);
        transition: transform 130ms ease-out, box-shadow 130ms ease-out, filter 130ms ease-out;
    }

    .btn-primary:hover {
        transform: translateY(-1px);
        filter: brightness(1.03);
        box-shadow:
            0 18px 40px rgba(0, 0, 0, 0.95),
            0 0 0 1px rgba(210, 255, 240, 0.9);
    }

    .btn-primary:active {
        transform: translateY(0);
        box-shadow:
            0 10px 24px rgba(0, 0, 0, 0.85),
            0 0 0 1px rgba(189, 249, 233, 0.9);
    }

    /* Timeline / Actividades */
    .timeline {
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 12px;
        max-height: 140px;
        overflow: auto;
        padding-right: 4px;
    }

    .timeline-item {
        display: grid;
        grid-template-columns: auto 1fr;
        gap: 8px;
        align-items: start;
    }

    .timeline-marker {
        width: 10px;
        display: flex;
        justify-content: center;
        position: relative;
        margin-top: 3px;
    }

    .timeline-marker-dot {
        width: 8px;
        height: 8px;
        border-radius: 999px;
        background: var(--accent-strong);
        box-shadow: 0 0 10px rgba(0, 224, 255, 0.9);
    }

    .timeline-marker-line {
        position: absolute;
        top: 8px;
        width: 1px;
        height: 100%;
        background: linear-gradient(to bottom, rgba(255, 255, 255, 0.38), transparent);
        opacity: 0.5;
    }

    .timeline-content {
        background: rgba(0, 0, 0, 0.3);
        border-radius: 12px;
        padding: 6px 8px;
        border: 1px solid rgba(255, 255, 255, 0.12);
    }

    .timeline-title {
        font-size: 12px;
        margin-bottom: 2px;
    }

    .timeline-meta {
        font-size: 11px;
        color: var(--text-soft);
        display: flex;
        justify-content: space-between;
    }

    /* Perfil resumen */
    .profile-summary {
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 12px;
    }

    .profile-row {
        display: flex;
        justify-content: space-between;
        gap: 6px;
    }

    .progress-inline-track {
        flex: 1;
        height: 6px;
        border-radius: 999px;
        background: rgba(0, 0, 0, 0.5);
        overflow: hidden;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }

    .progress-inline-bar {
        height: 100%;
        width: 0%;
        border-radius: inherit;
        background: linear-gradient(90deg, #3cc8ff, #a6ffcb);
        transition: width 300ms ease-out;
    }

    .skills-tags {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
    }

    /* Últimas postulaciones (tabla sencilla) */
    .table {
        width: 100%;
        border-spacing: 0;
        font-size: 11px;
    }

    .table thead {
        text-align: left;
        color: rgba(196, 206, 221, 0.9);
    }

    .table th,
    .table td {
        padding: 6px 4px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }

    .table tbody tr:last-child td {
        border-bottom: none;
    }

    .status-pill {
        padding: 3px 8px;
        border-radius: 999px;
        font-size: 10px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(5, 16, 30, 0.92);
    }

    .status-pill.accepted {
        background: rgba(15, 60, 40, 0.96);
        color: var(--success);
        border-color: rgba(144, 255, 197, 0.6);
    }

    .status-pill.interview {
        background: rgba(36, 38, 72, 0.96);
        color: #dad8ff;
        border-color: rgba(167, 163, 255, 0.7);
    }

    .status-pill.pending {
        background: rgba(65, 52, 18, 0.96);
        color: var(--warning);
        border-color: rgba(255, 210, 111, 0.7);
    }

    /* Scrolls sutiles */
    .jobs-list::-webkit-scrollbar,
    .timeline::-webkit-scrollbar {
        width: 5px;
    }

    .jobs-list::-webkit-scrollbar-track,
    .timeline::-webkit-scrollbar-track {
        background: transparent;
    }

    .jobs-list::-webkit-scrollbar-thumb,
    .timeline::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.18);
        border-radius: 999px;
    }

    /* Responsive */
    @media (max-width: 1024px) {
        .app-shell {
            padding: 12px;
        }

        .sidebar {
            display: none;
        }

        .main {
            padding: 10px;
        }

        .main-grid {
            grid-template-columns: 1fr;
        }

        .kpis {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .job-card {
            grid-template-columns: 1.6fr 1.2fr;
        }

        .job-cta {
            display: none;
        }
    }

    @media (max-width: 640px) {
        .loader-card {
            padding: 22px 18px 18px;
        }

        .kpis {
            grid-template-columns: 1fr;
        }

        .main-header {
            flex-direction: column;
            align-items: flex-start;
        }

        .main-header-right {
            width: 100%;
            justify-content: flex-start;
        }
    }
    </style>
</head>

<body>
    <!-- PANTALLA DE CARGA     no sirve de mucho  -->
    <div id="loader" class="loader-overlay">
        <div class="loader-card glass">
            <div class="loader-header">
                <div class="logo-pill">ET</div>
                <div class="loader-title">
                    <span>ESAM Talentum</span>
                    <span class="loader-sub">Preparando tu panel de oportunidades…</span>
                </div>
            </div>
            <div class="loader-body">
                <div class="loader-label">
                    <span class="dot"></span>
                    <span>Cargando recursos críticos</span>
                </div>
                <div class="progress-track">
                    <div id="progress-bar" class="progress-bar"></div>
                </div>
                <div class="loader-meta">
                    <span id="loader-task-label">Inicializando…</span>
                    <span id="progress-percent">0%</span>
                </div>

                <div class="loader-steps">
                    <div class="loader-step" data-step="0">
                        <span class="label">
                            <span class="bullet"></span>
                            <span>Imágenes del hero y branding</span>
                        </span>
                        <span>CDN</span>
                    </div>
                    <div class="loader-step" data-step="1">
                        <span class="label">
                            <span class="bullet"></span>
                            <span>Postulaciones y registros de BD</span>
                        </span>
                        <span>DB</span>
                    </div>
                    <div class="loader-step" data-step="2">
                        <span class="label">
                            <span class="bullet"></span>
                            <span>Oportunidades recomendadas</span>
                        </span>
                        <span>API</span>
                    </div>
                    <div class="loader-step" data-step="3">
                        <span class="label">
                            <span class="bullet"></span>
                            <span>Sincronizando caché de empresas</span>
                        </span>
                        <span>Cache</span>
                    </div>
                </div>

                <div class="loader-footer">
                    <span>Optimizando experiencia para tu perfil</span>
                    <span class="loader-chip">
                        <span class="loader-chip-dot"></span>
                        <span>Real-time matching activo</span>
                    </span>
                </div>
            </div>
        </div>
    </div>

    <!-- DASHBOARD -->
    <div id="app" class="app-shell hidden">
        <aside class="sidebar glass">
            <div class="sidebar-top">
                <div class="brand">
                    <div class="brand-logo">ET</div>
                    <div class="brand-text">
                        <span class="brand-name">ESAM Talentum</span>
                        <span class="brand-tag">Bolsa de Trabajo</span>
                    </div>
                </div>
                <div>
                    <div class="nav-section-title">Principal</div>
                    <ul class="nav-list">
                        <li><button class="nav-item-btn active" data-section="inicio">
                                <span class="icon">🏠</span>
                                <span class="label">Inicio</span>
                                <span class="badge">Hoy</span>
                            </button></li>
                        <li><button class="nav-item-btn" data-section="postulaciones">
                                <span class="icon">📄</span>
                                <span class="label">Mis postulaciones</span>
                                <span class="badge">4</span>
                            </button></li>
                        <li><button class="nav-item-btn" data-section="oportunidades">
                                <span class="icon">✨</span>
                                <span class="label">Oportunidades sugeridas</span>
                            </button></li>
                    </ul>
                </div>
                <div>
                    <div class="nav-section-title">Relaciones</div>
                    <ul class="nav-list">
                        <li><button class="nav-item-btn" data-section="empresas">
                                <span class="icon">🏢</span>
                                <span class="label">Empresas interesadas</span>
                                <span class="badge">2</span>
                            </button></li>
                        <li><button class="nav-item-btn" data-section="mensajes">
                                <span class="icon">💬</span>
                                <span class="label">Mensajes</span>
                                <span class="badge">3</span>
                            </button></li>
                        <li><button class="nav-item-btn" data-section="config">
                                <span class="icon">⚙️</span>
                                <span class="label">Configuración</span>
                            </button></li>
                    </ul>
                </div>
            </div>
            <div class="sidebar-bottom">
                <div class="sidebar-bottom-title">Nivel de visibilidad alto</div>
                <div class="sidebar-bottom-text">
                    Tu perfil es destacado para reclutadores ESAM Talentum. Mantén tus datos actualizados para
                    más entrevistas.
                </div>
                <button class="sidebar-bottom-btn">
                    <span class="chip-dot"></span>
                    Optimizar perfil ahora
                </button>
            </div>
        </aside>

        <main class="main glass">
            <header class="main-header">
                <div class="main-header-left">
                    <div class="main-title">Bienvenido de nuevo, Royer 👋</div>
                    <div class="main-subtitle">
                        Este es tu resumen de actividad en ESAM Talentum. Revisa nuevas oportunidades alineadas a tu
                        perfil.
                    </div>
                </div>
                <div class="main-header-right">
                    <div class="search-input-wrap">
                        <span class="search-input-icon">🔍</span>
                        <input class="search-input" placeholder="Buscar vacantes, empresas o palabras clave…" />
                    </div>
                    <button class="icon-button alert" aria-label="Notificaciones">
                        🔔
                    </button>
                    <div class="avatar avatar-status" title="Perfil">
                        RA
                    </div>
                </div>
            </header>

            <section class="panel glass">
                <div class="panel-header">
                    <div>
                        <div class="panel-title">
                            <span>Resumen general</span>
                        </div>
                        <div class="panel-subtitle">
                            Actividad de los últimos 7 días en la bolsa de trabajo.
                        </div>
                    </div>
                    <div>
                        <span class="chip">
                            <span class="chip-dot"></span>
                            Algoritmo de matching activo
                        </span>
                    </div>
                </div>
                <div class="kpis">
                    <div class="kpi-card">
                        <div class="kpi-label">Postulaciones activas</div>
                        <div class="kpi-value">4</div>
                        <div class="kpi-meta">
                            <span>2 en proceso de entrevista</span>
                            <span class="kpi-trend">▲ +25%</span>
                        </div>
                        <div class="kpi-icon">📄</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-label">Entrevistas próximas</div>
                        <div class="kpi-value">2</div>
                        <div class="kpi-meta">
                            <span>Esta semana</span>
                            <span class="kpi-trend">▲ +1</span>
                        </div>
                        <div class="kpi-icon">📅</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-label">Empresas interesadas</div>
                        <div class="kpi-value">3</div>
                        <div class="kpi-meta">
                            <span>Viendo tu perfil</span>
                            <span class="kpi-trend">▲ +12%</span>
                        </div>
                        <div class="kpi-icon">🏢</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-label">Mensajes sin leer</div>
                        <div class="kpi-value">3</div>
                        <div class="kpi-meta">
                            <span>Responde hoy</span>
                            <span class="kpi-trend down">▼ -1d</span>
                        </div>
                        <div class="kpi-icon">💬</div>
                    </div>
                </div>
            </section>

            <div class="main-grid">
                <section class="panel glass">
                    <div class="panel-header">
                        <div>
                            <div class="panel-title">Oportunidades recomendadas</div>
                            <div class="panel-subtitle">
                                Basadas en tu perfil de posgrado y tu historial de aplicaciones.
                            </div>
                        </div>
                        <div style="display:flex; gap:6px; align-items:center;">
                            <span class="tag">Filtrado: Ingeniería de Software</span>
                            <span class="tag">Remoto / Híbrido</span>
                        </div>
                    </div>

                    <div class="jobs-list" id="jobs-list">
                        <!-- Jobs simulados -->
                        <article class="job-card">
                            <div class="job-main">
                                <div class="job-title">Desarrollador Frontend Senior</div>
                                <div class="job-company">TechNova Solutions · Tiempo completo</div>
                                <div class="job-tags">
                                    <span class="tag">React</span>
                                    <span class="tag">UI/UX</span>
                                    <span class="tag">Bolivia / Remoto</span>
                                </div>
                            </div>
                            <div class="job-meta">
                                <div class="job-salary">Bs. 18,000 – 22,000</div>
                                <div class="job-location">Aplica hasta: 30 Nov</div>
                            </div>
                            <div class="job-cta">
                                <span class="pill-status">Match 92%</span>
                                <button class="btn-primary">
                                    Postular ahora
                                    <span>→</span>
                                </button>
                            </div>
                        </article>

                        <article class="job-card">
                            <div class="job-main">
                                <div class="job-title">Product Designer</div>
                                <div class="job-company">ESAM Innovation Lab · Medio tiempo</div>
                                <div class="job-tags">
                                    <span class="tag">Figma</span>
                                    <span class="tag">Design Systems</span>
                                    <span class="tag">Presencial</span>
                                </div>
                            </div>
                            <div class="job-meta">
                                <div class="job-salary">Bs. 10,000 – 13,000</div>
                                <div class="job-location">Aplica hasta: 5 Dic</div>
                            </div>
                            <div class="job-cta">
                                <span class="pill-status">Match 84%</span>
                                <button class="btn-primary">
                                    Ver detalles
                                    <span>→</span>
                                </button>
                            </div>
                        </article>

                        <article class="job-card">
                            <div class="job-main">
                                <div class="job-title">Full Stack Engineer</div>
                                <div class="job-company">Global Talent Hub · Tiempo completo</div>
                                <div class="job-tags">
                                    <span class="tag">Node.js</span>
                                    <span class="tag">PostgreSQL</span>
                                    <span class="tag">Remoto</span>
                                </div>
                            </div>
                            <div class="job-meta">
                                <div class="job-salary">Bs. 20,000 – 26,000</div>
                                <div class="job-location">Aplica hasta: 18 Dic</div>
                            </div>
                            <div class="job-cta">
                                <span class="pill-status">Match 79%</span>
                                <button class="btn-primary">
                                    Guardar
                                    <span>★</span>
                                </button>
                            </div>
                        </article>
                    </div>
                </section>

                <section class="panel glass">
                    <div class="panel-header">
                        <div>
                            <div class="panel-title">Agenda y perfil</div>
                            <div class="panel-subtitle">
                                Lo más relevante para hoy y el estado actual de tu perfil.
                            </div>
                        </div>
                    </div>

                    <div style="display:flex; flex-direction:column; gap:8px;">
                        <div>
                            <div class="panel-title" style="font-size:12px; margin-bottom:4px;">Próximas actividades
                            </div>
                            <div class="timeline">
                                <div class="timeline-item">
                                    <div class="timeline-marker">
                                        <div class="timeline-marker-dot"></div>
                                        <div class="timeline-marker-line"></div>
                                    </div>
                                    <div class="timeline-content">
                                        <div class="timeline-title">Entrevista técnica – TechNova Solutions</div>
                                        <div class="timeline-meta">
                                            <span>Mañana · 10:30</span>
                                            <span>Google Meet</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="timeline-item">
                                    <div class="timeline-marker">
                                        <div class="timeline-marker-dot"></div>
                                        <div class="timeline-marker-line"></div>
                                    </div>
                                    <div class="timeline-content">
                                        <div class="timeline-title">Revisión de portafolio – ESAM Innovation Lab</div>
                                        <div class="timeline-meta">
                                            <span>Jue · 16:00</span>
                                            <span>Presencial</span>
                                        </div>
                                    </div>
                                </div>
                                <div class="timeline-item">
                                    <div class="timeline-marker">
                                        <div class="timeline-marker-dot"></div>
                                    </div>
                                    <div class="timeline-content">
                                        <div class="timeline-title">Actualiza tu resumen profesional</div>
                                        <div class="timeline-meta">
                                            <span>Recomendado</span>
                                            <span>+12% visibilidad</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div class="panel-title" style="font-size:12px; margin-bottom:4px;">Resumen de perfil</div>
                            <div class="profile-summary">
                                <div class="profile-row">
                                    <span>Compleción del perfil</span>
                                    <span>86%</span>
                                </div>
                                <div class="progress-inline-track">
                                    <div class="progress-inline-bar" id="profile-progress"></div>
                                </div>
                                <div class="profile-row">
                                    <span>Match promedio con vacantes</span>
                                    <span>88%</span>
                                </div>
                                <div class="progress-inline-track">
                                    <div class="progress-inline-bar" id="match-progress"></div>
                                </div>
                                <div>
                                    <div style="font-size:11px; color:var(--text-soft); margin-bottom:4px;">
                                        Habilidades destacadas
                                    </div>
                                    <div class="skills-tags">
                                        <span class="tag">Frontend Avanzado</span>
                                        <span class="tag">UI/UX para SaaS</span>
                                        <span class="tag">React / R3F</span>
                                        <span class="tag">Design Systems</span>
                                        <span class="tag">Arquitectura SPA</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <div class="panel-title" style="font-size:12px; margin-bottom:4px;">Últimas postulaciones
                            </div>
                            <div style="max-height:120px; overflow:auto; padding-right:4px;">
                                <table class="table">
                                    <thead>
                                        <tr>
                                            <th>Puesto</th>
                                            <th>Empresa</th>
                                            <th>Estado</th>
                                            <th>Fecha</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Frontend Engineer</td>
                                            <td>Andes Cloud</td>
                                            <td><span class="status-pill interview">Entrevista</span></td>
                                            <td>18 Nov</td>
                                        </tr>
                                        <tr>
                                            <td>UI Engineer</td>
                                            <td>UXMotion Studio</td>
                                            <td><span class="status-pill pending">En revisión</span></td>
                                            <td>15 Nov</td>
                                        </tr>
                                        <tr>
                                            <td>Full Stack Dev</td>
                                            <td>Latam Digital</td>
                                            <td><span class="status-pill accepted">Oferta</span></td>
                                            <td>10 Nov</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                </section>
            </div>
        </main>
    </div>

    <script>
    // --- SIMULACIÓN DE CARGA PROGRESIVA ---
    const loader = document.getElementById("loader");
    const app = document.getElementById("app");
    const progressBar = document.getElementById("progress-bar");
    const progressPercent = document.getElementById("progress-percent");
    const loaderTaskLabel = document.getElementById("loader-task-label");

    const steps = [{
            label: "Cargando imágenes del hero y recursos visuales…",
            weight: 0.25
        },
        {
            label: "Sincronizando postulaciones y BD…",
            weight: 0.30
        },
        {
            label: "Consultando APIs externas de empresas…",
            weight: 0.25
        },
        {
            label: "Calibrando motor de recomendaciones…",
            weight: 0.20
        },
    ];

    let currentStep = 0;
    let progress = 0;

    function setActiveStep(index) {
        const stepEls = document.querySelectorAll(".loader-step");
        stepEls.forEach(el => el.classList.remove("active"));
        const active = document.querySelector(`.loader-step[data-step="${index}"]`);
        if (active) active.classList.add("active");
    }

    function animateLoading() {
        if (currentStep >= steps.length) {
            // Finalizar
            progress = 100;
            progressBar.style.width = progress + "%";
            progressPercent.textContent = progress + "%";
            loaderTaskLabel.textContent = "Listo. Renderizando dashboard…";

            setTimeout(() => {
                loader.classList.add("hidden");
                app.classList.remove("hidden");
                // Forzar reflow pequeño para que la transición se vea
                requestAnimationFrame(() => {
                    app.classList.add("visible");
                    // animar barras de perfil
                    document.getElementById("profile-progress").style.width = "86%";
                    document.getElementById("match-progress").style.width = "88%";
                });
            }, 500);
            return;
        }

        const step = steps[currentStep];
        setActiveStep(currentStep);
        loaderTaskLabel.textContent = step.label;

        let target = progress + step.weight * 100;
        const stepDuration = 700 + Math.random() * 900; // ms

        const start = performance.now();
        const startProgress = progress;

        function tick(now) {
            const elapsed = now - start;
            const t = Math.min(elapsed / stepDuration, 1);
            const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
            progress = Math.floor(startProgress + (target - startProgress) * eased);
            progressBar.style.width = progress + "%";
            progressPercent.textContent = progress + "%";

            if (t < 1) {
                requestAnimationFrame(tick);
            } else {
                currentStep++;
                setTimeout(animateLoading, 200 + Math.random() * 200);
            }
        }

        requestAnimationFrame(tick);
    }

    // Inicia la simulación de carga al montar
    window.addEventListener("load", () => {
        animateLoading();
    });

    // --- Interacciones ligeras ---
    const navButtons = document.querySelectorAll(".nav-item-btn");
    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            navButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        });
    });
    </script>
</body>

</html>