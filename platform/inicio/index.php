<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8" />
    <title>Dashboard | ESAM Talentum</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="../../assets/css/dashboard.css" />
    <script src="../../assets/js/dashboard.js" defer></script>
</head>

<body>
    <!-- PANTALLA DE CARGA -->
    <div id="loader" class="loader-overlay">
        <div class="loader-card glass">
            <div class="loader-header">
                <div class="logo-pill">
                    <img src="../../assets/images/esam-talentum-wBackground.png" alt="ESAM Talentum" />
                </div>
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
        <aside class="sidebar glass-base glass-highlight">
            <div class="sidebar-top">
                <div class="brand">
                    <div class="brand-logo">
                        <img src="../../assets/images/esam-talentum-wBackground.png" alt="ESAM Talentum" />
                    </div>
                </div>
                <div>
                    <div class="nav-section-title">Principal</div>
                    <ul class="nav-list">
                        <li>
                            <button class="nav-item-btn active" data-section="inicio">
                                <span class="icon">🏠</span>
                                <span class="label">Inicio</span>
                                <span class="badge">Hoy</span>
                            </button>
                        </li>
                        <li>
                            <button class="nav-item-btn" data-section="postulaciones">
                                <span class="icon">📄</span>
                                <span class="label">Mis postulaciones</span>
                                <span class="badge">4</span>
                            </button>
                        </li>
                        <li>
                            <button class="nav-item-btn" data-section="oportunidades">
                                <span class="icon">✨</span>
                                <span class="label">Oportunidades sugeridas</span>
                            </button>
                        </li>
                    </ul>
                </div>
                <div>
                    <div class="nav-section-title">Relaciones</div>
                    <ul class="nav-list">
                        <li>
                            <button class="nav-item-btn" data-section="empresas">
                                <span class="icon">🏢</span>
                                <span class="label">Empresas interesadas</span>
                                <span class="badge">2</span>
                            </button>
                        </li>
                        <li>
                            <button class="nav-item-btn" data-section="mensajes">
                                <span class="icon">💬</span>
                                <span class="label">Mensajes</span>
                                <span class="badge">3</span>
                            </button>
                        </li>
                        <li>
                            <button class="nav-item-btn" data-section="config">
                                <span class="icon">⚙️</span>
                                <span class="label">Configuración</span>
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
            <div class="sidebar-bottom">
                <div class="sidebar-bottom-title">dad alto</div>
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

        <main class="main glass-base">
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
                        <div class="panel-tags">
                            <span class="tag">Filtrado: Ingeniería de Software</span>
                            <span class="tag">Remoto / Híbrido</span>
                        </div>
                    </div>

                    <div class="jobs-list" id="jobs-list">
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

                    <div class="panel-right-content">
                        <div>
                            <div class="panel-title panel-title-small">Próximas actividades</div>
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
                                        <div class="timeline-title">
                                            Revisión de portafolio – ESAM Innovation Lab
                                        </div>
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
                            <div class="panel-title panel-title-small">Resumen de perfil</div>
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
                                    <div class="skills-label">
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
                            <div class="panel-title panel-title-small">Últimas postulaciones</div>
                            <div class="table-wrap">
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
</body>

</html>