<?php
header('Content-Type: text/html; charset=UTF-8');
$idDocente = isset($_GET['idDocente']) ? intval($_GET['idDocente']) : 0;
if ($idDocente <= 0) {
    die('ID de docente inválido.');
}
?>

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Docentes Admin | Sistema Académico - Docentes ESAM</title>
    <link rel="stylesheet" href="../../styles/dashboard.css">
    <link rel="stylesheet" href="../../styles/info-docente.css">
</head>

<body>
    <!-- Navbar -->
    <?php include '../../components/navbarAdmin.php';
    $queryDocentes = "SELECT * FROM docentes WHERE idDocente = :id";
    $stmt = $pdo->prepare($queryDocentes);
    $stmt->execute(['id' => $idDocente]);
    $docente = $stmt->fetch(PDO::FETCH_ASSOC);

    $gradeStmt = $pdo->prepare("SELECT idGrado, tipo FROM grados ORDER BY tipo");
    $gradeStmt->execute();
    $grades = $gradeStmt->fetchAll(PDO::FETCH_ASSOC);

    $countryStmt = $pdo->prepare("SELECT idPais, nombre FROM paises ORDER BY nombre");
    $countryStmt->execute();
    $countries = $countryStmt->fetchAll(PDO::FETCH_ASSOC);

    $modalidadStmt = $pdo->prepare("SELECT idModalidad, tipo FROM modalidades ORDER BY tipo");
    $modalidadStmt->execute();
    $modalidades = $modalidadStmt->fetchAll(PDO::FETCH_ASSOC);

    $tipoEstudioStmt = $pdo->prepare("SELECT idTipoEstudio, tipo FROM tiposestudios ORDER BY tipo");
    $tipoEstudioStmt->execute();
    $tiposEstudios = $tipoEstudioStmt->fetchAll(PDO::FETCH_ASSOC);

    $calidadDocenteStmt = $pdo->prepare("SELECT id, calidad FROM calidadinvitaciondocente ORDER BY calidad");
    $calidadDocenteStmt->execute();
    $calidadesDocentes = $calidadDocenteStmt->fetchAll(PDO::FETCH_ASSOC);

    $languageStmt = $pdo->prepare("SELECT i.idIdioma, idioma, escritura, oral, lectura, escucha FROM idiomas i
    INNER JOIN idiomas_docente id ON i.idIdioma = id.idIdioma
    WHERE id.idDocente = :uid
    ORDER BY idioma");
    $languageStmt->execute(['uid' => $idDocente]);
    $languages = $languageStmt->fetchAll(PDO::FETCH_ASSOC);

    $tiposPublicacionStmt = $pdo->prepare("SELECT idTipoPublicacion, tipo FROM tipospublicaciones ORDER BY tipo");
    $tiposPublicacionStmt->execute();
    $tiposPublicaciones = $tiposPublicacionStmt->fetchAll(PDO::FETCH_ASSOC);

    $pregradoStmt = $pdo->prepare("SELECT e.idEstudioSuperior, e.universidad, e.carrera, e.fecha, e.nombre, e.idPais, e.idGrado, e.idModalidad, e.idTipoEstudio, p.nombre AS pais, g.tipo AS grado, m.tipo AS modalidad, te.tipo AS tipoEstudio
    FROM estudiossuperiores e
    INNER JOIN docentes_estudios de ON e.idEstudioSuperior = de.idEstudioSuperior
    INNER JOIN grados g ON e.idGrado = g.idGrado
    INNER JOIN modalidades m ON e.idModalidad = m.idModalidad
    INNER JOIN tiposestudios te ON e.idTipoEstudio = te.idTipoEstudio
    INNER JOIN paises p ON e.idPais = p.idPais
    WHERE de.idDocente = :uid AND e.idTipoEstudio = 1");
    $pregradoStmt->execute(['uid' => $idDocente]);
    $pregrados = $pregradoStmt->fetchAll(PDO::FETCH_ASSOC);

    $postgradoStmt = $pdo->prepare("SELECT e.idEstudioSuperior, e.universidad, e.carrera, e.fecha, e.nombre, e.idPais, e.idGrado, e.idModalidad, e.idTipoEstudio, p.nombre AS pais, m.tipo
    FROM estudiossuperiores e
    INNER JOIN docentes_estudios de ON e.idEstudioSuperior = de.idEstudioSuperior
    INNER JOIN grados g ON e.idGrado = g.idGrado
    INNER JOIN modalidades m ON e.idModalidad = m.idModalidad
    INNER JOIN tiposestudios te ON e.idTipoEstudio = te.idTipoEstudio
    INNER JOIN paises p ON e.idPais = p.idPais
    WHERE de.idDocente = :uid AND e.idTipoEstudio = 2");
    $postgradoStmt->execute(['uid' => $idDocente]);
    $postgrados = $postgradoStmt->fetchAll(PDO::FETCH_ASSOC);

    $experienceStmt = $pdo->prepare("SELECT e.idExperienciaDocente, e.materia, e.idCalidadInvitacion, e.universidad, e.inicioEl, e.concluidoEl, cd.calidad, e.esActual
    FROM experienciadocente e
    INNER JOIN docente_experienciadocente de ON e.idExperienciaDocente = de.idExperienciaDocente
    INNER JOIN calidadinvitaciondocente cd ON e.idCalidadInvitacion = cd.id
    WHERE de.idDocente = :uid");
    $experienceStmt->execute(['uid' => $idDocente]);
    $experiences = $experienceStmt->fetchAll(PDO::FETCH_ASSOC);

    $skillsStmt = $pdo->prepare("SELECT idHabilidadBlanda, habilidad
    FROM habilidadesblandas WHERE idDocentes = :uid");
    $skillsStmt->execute(['uid' => $idDocente]);
    $skills = $skillsStmt->fetchAll(PDO::FETCH_ASSOC);

    $publicationsStmt = $pdo->prepare("SELECT p.idProduccionIntelectual, p.nombre, p.enlaceEditorial, p.idTipoPublicacion, p.fecha, tp.tipo
    FROM produccionesintelectuales p
    INNER JOIN docentes_publicacionesintelectuales dp ON p.idProduccionIntelectual = dp.idProduccionIntelectual
    INNER JOIN tipospublicaciones tp ON p.idTipoPublicacion = tp.idTipoPublicacion
    WHERE dp.idDocente = :uid");
    $publicationsStmt->execute(['uid' => $idDocente]);
    $publications = $publicationsStmt->fetchAll(PDO::FETCH_ASSOC);

    $queryAgenda = $pdo->prepare("SELECT idAgenda, fecha, idDocente, linkZoom FROM agendas 
    WHERE idDocente = :idDocente");
    $queryAgenda->execute(['idDocente' => $idDocente]);
    $agenda = $queryAgenda->fetch(PDO::FETCH_ASSOC);

    $filesStmt = $pdo->prepare(
        "SELECT nombre_archivo, ruta_archivo, updatedAt
         FROM archivos_docentes
         WHERE idDocente = :id"
    );
    $filesStmt->execute(['id' => $idDocente]);
    $files = $filesStmt->fetchAll(PDO::FETCH_ASSOC);
    function getProficiencyLabel(int $value): string
    {
        if ($value <= 19)
            return 'Muy bajo';
        if ($value <= 39)
            return 'Bajo';
        if ($value <= 59)
            return 'Intermedio';
        if ($value <= 79)
            return 'Alto';
        return 'Experto';
    }
    ?>

    <?php include '../../components/asideAdmin.php'; ?>
    <style>
        .file-item {
            margin: 0.5rem 0;
            padding: 0.5rem;
            border-radius: 5px;
            border: 1px solid var(--primary);
        }

        .file-item a {
            color: #fff;
            text-decoration: none;
        }

        .file-item small {
            display: block;
            color: #fff;
            font-size: 0.75rem;
        }
    </style>
    <main class="main">
        <div class="action-buttons">
            <?php if ($docente['estado'] === 'postulante'): ?>
                <a href="updateStatus.php?idDocente=<?= $idDocente ?>&status=aprobado" class="btn" id="btnApprove">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#28a745" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M3 16m0 1a1 1 0 0 1 1 -1h1a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1z" />
                        <path
                            d="M6 20a1 1 0 0 0 1 1h3.756a1 1 0 0 0 .958 -.713l1.2 -3c.09 -.303 .133 -.63 -.056 -.884c-.188 -.254 -.542 -.403 -.858 -.403h-2v-2.467a1.1 1.1 0 0 0 -2.015 -.61l-1.985 3.077v4z" />
                        <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                        <path d="M5 12.1v-7.1a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-2.3" />
                    </svg>
                    Aprobar
                </a>
                <a href="updateStatus.php?idDocente=<?= $idDocente ?>&status=rechazado" class="btn" id="btnReject">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dc3545" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M3 14m0 1a1 1 0 0 1 1 -1h1a1 1 0 0 1 1 1v3a1 1 0 0 1 -1 1h-1a1 1 0 0 1 -1 -1z" />
                        <path
                            d="M6 15a1 1 0 0 1 1 -1h3.756a1 1 0 0 1 .958 .713l1.2 3c.09 .303 .133 .63 -.056 .884c-.188 .254 -.542 .403 -.858 .403h-2v2.467a1.1 1.1 0 0 1 -2.015 .61l-1.985 -3.077v-4z" />
                        <path d="M14 3v4a1 1 0 0 0 1 1h4" />
                        <path d="M5 11v-6a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2h-2.5" />
                    </svg>
                    Rechazar
                </a>
            <?php endif; ?>
            <button id="btnMeeting" class="btn <?= $agenda ? 'btn-secondary' : 'btn-primary' ?>"
                data-date="<?= $agenda ? htmlspecialchars($agenda['fecha']) : '' ?>"
                data-link="<?= $agenda ? htmlspecialchars($agenda['linkZoom']) : '' ?>">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path
                        d="M21 8.5V11a3.75 3.75 0 1 0-5.55 5h-.95a2.5 2.5 0 0 0-2.5 2.5v.5c0 .7.17 1.379.488 2H6.25A3.25 3.25 0 0 1 3 17.75V8.5h18ZM17.75 3A3.25 3.25 0 0 1 21 6.25V7H3v-.75A3.25 3.25 0 0 1 6.25 3h11.5Z"
                        fill="#17a2b8" />
                    <path
                        d="M23 18.5a1.5 1.5 0 0 0-1.5-1.5h-7a1.5 1.5 0 0 0-1.5 1.5v.5c0 1.971 1.86 4 5 4 3.14 0 5-2.029 5-4v-.5ZM20.75 13.25a2.75 2.75 0 1 0-5.5 0 2.75 2.75 0 0 0 5.5 0Z"
                        fill="#17a2b8" />
                </svg>
                <?= $agenda ? 'Reunión agendada' : 'Agendar reunión' ?>
            </button>
            <a href="downloadCV.php?idDocente=<?= $idDocente ?>" class="btn">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path
                        d="M7.503 13.002a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 1 0v-.5H8.5a1.5 1.5 0 0 0 0-3h-.997Zm.997 2h-.497v-1H8.5a.5.5 0 1 1 0 1ZM14.998 13.501a.5.5 0 0 1 .5-.499h1.505a.5.5 0 1 1 0 1h-1.006l-.001 1.002h1.007a.5.5 0 0 1 0 1h-1.007l.002.497a.5.5 0 0 1-1 .002l-.003-.998v-.002l.003-2.002ZM11.5 13.002h.498a2 2 0 0 1 0 4H11.5a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5Zm.5 3a1 1 0 0 0 0-2v2Z"
                        fill="#f32b3f" />
                    <path
                        d="M12 8V2H6a2 2 0 0 0-2 2v6.668c-.591.281-1 .884-1 1.582v5.5c0 .698.409 1.3 1 1.582V20a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.668c.591-.281 1-.884 1-1.582v-5.5c0-.698-.409-1.3-1-1.582V10h-6a2 2 0 0 1-2-2Zm-7.25 4h14.5a.25.25 0 0 1 .25.25v5.5a.25.25 0 0 1-.25.25H4.75a.25.25 0 0 1-.25-.25v-5.5a.25.25 0 0 1 .25-.25Z"
                        fill="#212121" />
                    <path d="M13.5 8V2.5l6 6H14a.5.5 0 0 1-.5-.5Z" fill="#212121" />
                </svg>
                Descargar CV
            </a>
            <button class="btn" id="btnMetrics">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path
                        d="M2 6.75A2.75 2.75 0 0 1 4.75 4h14.5A2.75 2.75 0 0 1 22 6.75v10.5A2.75 2.75 0 0 1 19.25 20H4.75A2.75 2.75 0 0 1 2 17.25V6.75ZM12 7a2 2 0 0 0-2 2v6a2 2 0 1 0 4 0V9a2 2 0 0 0-2-2Zm-5 5a2 2 0 0 0-2 2v1a2 2 0 1 0 4 0v-1a2 2 0 0 0-2-2Zm8 0v3a2 2 0 1 0 4 0v-3a2 2 0 1 0-4 0Z"
                        fill="#145fb4" />
                </svg>
                Métricas
            </button>
            <button id="filesBtn" class="btn">
                <svg th="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path
                        d="M7 3a5 5 0 0 1 4.995 4.783L12 8v11a3 3 0 0 1-5.995.176L6 19V9a1 1 0 0 1 1.993-.117L8 9v10a1 1 0 0 0 1.993.117L10 19V8a3 3 0 0 0-5.995-.176L4 8v9a1 1 0 0 1-1.993.117L2 17V8a5 5 0 0 1 5-5Zm8 14h2a1 1 0 0 1 .117 1.993L17 19h-2a1 1 0 0 1-.117-1.993L15 17h2-2Zm0-4h5.5a1 1 0 0 1 .117 1.993L20.5 15H15a1 1 0 0 1-.117-1.993L15 13h5.5H15Zm0-4h5.5a1 1 0 0 1 .117 1.993L20.5 11H15a1 1 0 0 1-.117-1.993L15 9h5.5H15Zm0-4h5.5a1 1 0 0 1 .117 1.993L20.5 7H15a1 1 0 0 1-.117-1.993L15 5h5.5H15Z"
                        fill="#2a2b2c" />
                </svg>
                Archivos
            </button>
        </div>
        <div class="cv-container">
            <aside class="cv-sidebar">
                <div class="cv-photo">
                    <img src="<?php if (isset($docente['fotografia']))
                        echo htmlspecialchars($docente['fotografia']);
                    else
                        echo '/assets/images/perfil-docente-pordefecto.png'; ?>"
                        alt="Foto de <?= htmlspecialchars($docente['nombres']) ?>">
                </div>
                <div class="cv-personal">
                    <h2><?= htmlspecialchars($docente['nombres']) . ' ' . htmlspecialchars($docente['apellidoPaterno']) . ' ' . htmlspecialchars($docente['apellidoMaterno']) ?>
                    </h2>
                    <strong><?= htmlspecialchars($docente['aniosDocencia']) ?> años de docencia</strong>
                    <p class="info-item">
                        <svg class="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M3 4m0 3a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v10a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3z" />
                            <path d="M9 10m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                            <path d="M15 8l2 0" />
                            <path d="M15 12l2 0" />
                            <path d="M7 16l10 0" />
                        </svg>
                        <span><?= htmlspecialchars($docente['numeroDocumento']) ?></span>
                    </p>
                    <p class="info-item">
                        <svg class="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" />
                            <path d="M3 7l9 6l9 -6" />
                        </svg>
                        <span><?= htmlspecialchars($docente['correo']) ?></span>
                    </p>
                    <p class="info-item">
                        <svg class="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                            <path
                                d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
                        </svg>
                        <span><?= htmlspecialchars($docente['telefono']) ?></span>
                    </p>
                </div>
            </aside>

            <section class="cv-details">
                <div class="cv-section">
                    <h4>Estudios de pregrado</h4>
                    <?php if ($pregrados): ?>
                        <?php foreach ($pregrados as $pre): ?>
                            <div class="section-item">
                                <p><strong>Carrera:</strong> <?= htmlspecialchars($pre['carrera']) ?></p>
                                <p><strong>Universidad:</strong> <?= htmlspecialchars($pre['universidad']) ?></p>
                                <p><strong>País:</strong> <?= htmlspecialchars($pre['pais']) ?></p>
                                <p><strong>Año:</strong> <?= htmlspecialchars($pre['fecha']) ?></p>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <p>No hay estudios de pregrado registrados.</p>
                    <?php endif; ?>
                </div>

                <div class="cv-section">
                    <h4>Estudios de postgrado</h4>
                    <?php if ($postgrados): ?>
                        <?php foreach ($postgrados as $post): ?>
                            <div class="section-item">
                                <p><strong>Carrera:</strong> <?= htmlspecialchars($post['carrera']) ?></p>
                                <p><strong>Universidad:</strong> <?= htmlspecialchars($post['universidad']) ?></p>
                                <p><strong>País:</strong> <?= htmlspecialchars($post['pais']) ?></p>
                                <p><strong>Año:</strong> <?= htmlspecialchars($post['fecha']) ?></p>
                                <p><strong>Modalidad:</strong> <?= htmlspecialchars($post['tipo']) ?></p>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <p>No hay estudios de postgrado registrados.</p>
                    <?php endif; ?>
                </div>

                <div class="cv-section">
                    <h4>Experiencia como docente</h4>
                    <?php if ($experiences): ?>
                        <?php foreach ($experiences as $x): ?>
                            <div class="section-item">
                                <p><strong>Materia:</strong> <?= htmlspecialchars($x['materia']) ?></p>
                                <p><strong>Fecha de inicio:</strong> <?= htmlspecialchars($x['inicioEl']) ?></p>
                                <p><strong>Finalización:</strong> <?php if ($x['concluidoEl'])
                                    echo htmlspecialchars($x['concluidoEl']);
                                else
                                    echo 'Da clases actualmente'; ?></p>
                                <p><strong>En calidad de:</strong> <?= htmlspecialchars($x['calidad']) ?></p>
                                <p><strong>Universidad:</strong> <?= htmlspecialchars($x['universidad']) ?></p>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <p>No hay experiencias como docente registradas.</p>
                    <?php endif; ?>
                </div>

                <div class="cv-section">
                    <h4>Idiomas</h4>
                    <?php if ($languages): ?>
                        <?php foreach ($languages as $l): ?>
                            <div class="section-item">
                                <p><strong>Idioma:</strong> <?= htmlspecialchars($l['idioma']) ?></p>
                                <p><strong>Lectura:</strong> <?= htmlspecialchars(getProficiencyLabel($l['lectura'])) ?></p>
                                <p><strong>Escritura:</strong> <?= htmlspecialchars(getProficiencyLabel($l['escritura'])) ?></p>
                                <p><strong>Oral:</strong> <?= htmlspecialchars(getProficiencyLabel($l['oral'])) ?></p>
                                <p><strong>Escucha:</strong> <?= htmlspecialchars(getProficiencyLabel($l['escucha'])) ?></p>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <p>No hay idiomas registrados.</p>
                    <?php endif; ?>
                </div>

                <div class="cv-section">
                    <h4>Habilidades Blandas</h4>
                    <?php if ($skills): ?>
                        <?php foreach ($skills as $s): ?>
                            <div class="section-item">
                                <p><strong>Habilidad:</strong> <?= htmlspecialchars($s['habilidad']) ?></p>
                            </div>
                        <?php endforeach; ?>
                    <?php else: ?>
                        <p>No hay habilidades blandas registradas.</p>
                    <?php endif; ?>
                </div>
            </section>
        </div>
        <div class="modal-overlay" id="meetingModal" style="display:none;">
            <div class="modal">
                <h4 style="color: #fff">Agendar reunión</h4>
                <form id="meetingForm">
                    <div class="form-group">
                        <label for="meetingDate" style="color: #fff">Fecha y hora</label>
                        <input type="datetime-local" id="meetingDate" name="date" required>
                    </div>
                    <div class="form-group">
                        <label for="meetingLink" style="color: #fff">Enlace de la reunión</label>
                        <input type="url" id="meetingLink" name="link" placeholder="https://..." required>
                    </div>
                    <div style="text-align:right; margin-top:1rem;">
                        <button type="button" class="close-btn" id="meetingCancel">Cancelar</button>
                        <button type="submit" class="btn"><?= $agenda ? 'Reprogramar' : 'Guardar' ?></button>
                    </div>
                </form>
            </div>
        </div>

        <div class="modal-overlay" id="filesModal">
            <div class="modal modal-large">
                <button class="close-btn" id="closeFiles">&times;</button>
                <h4>Archivos subidos</h4>
                <?php if (empty($files)): ?>
                    <p>No hay archivos subidos.</p>
                <?php else: ?>
                    <?php foreach ($files as $f): ?>
                        <div class="file-item">
                            <a href="<?= htmlspecialchars('../../' . ltrim($f['ruta_archivo'], '/')) ?>" target="_blank">
                                <?= htmlspecialchars($f['nombre_archivo']) ?>
                            </a>
                            <small>Subido el <?= date('d/m/Y H:i', strtotime($f['updatedAt'])) ?></small>
                            <a href="<?= htmlspecialchars('../../' . ltrim($f['ruta_archivo'], '/')) ?>" download>
                                Descargar
                            </a>
                        </div>
                    <?php endforeach; ?>
                <?php endif; ?>
            </div>
        </div>

        <?php include 'modalMetricas.php'; ?>
    </main>
</body>
<script>
    document.getElementById('btnApprove')?.addEventListener('click', function (e) {
        if (!confirm('¿Seguro que quieres APROBAR a este docente?')) {
            e.preventDefault();
        }
    });

    document.getElementById('btnReject')?.addEventListener('click', function (e) {
        if (!confirm('¿Seguro que quieres RECHAZAR a este docente?')) {
            e.preventDefault();
        }
    });

    const btnMeeting = document.getElementById('btnMeeting');
    const meetingModal = document.getElementById('meetingModal');
    const meetingForm = document.getElementById('meetingForm');
    const meetingCancel = document.getElementById('meetingCancel');

    const idDocente = <?= json_encode($idDocente, JSON_HEX_TAG) ?>;
    const docentePhone = <?= json_encode($docente['telefono'], JSON_HEX_TAG) ?>;
    const docenteEmail = <?= json_encode($docente['correo'], JSON_HEX_TAG) ?>;

    btnMeeting.addEventListener('click', () => {
        if (btnMeeting.textContent === 'Agendar reunión') {
            meetingModal.style.display = 'flex';
        } else {
            document.getElementById('meetingDate').value = btnMeeting.dataset.date;
            document.getElementById('meetingLink').value = btnMeeting.dataset.link;
            meetingModal.style.display = 'flex';
        }
    });

    meetingCancel.addEventListener('click', () => {
        meetingModal.style.display = 'none';
    });
    meetingModal.addEventListener('click', e => {
        if (e.target === meetingModal) meetingModal.style.display = 'none';
    });

    meetingForm.addEventListener('submit', e => {
        e.preventDefault();
        let isAgendaExisting = <?= $agenda ? 'true' : 'false' ?>;
        console.log('isAgendaExisting:', isAgendaExisting);
        const confirmMsg = isAgendaExisting ? '¿Confirmas reprogramar la reunión?' : '¿Confirmas agendar la reunión?';
        if (!confirm(confirmMsg)) return;

        const data = new URLSearchParams(new FormData(meetingForm));
        data.append('idDocente', idDocente);

        if ($agenda && isset($agenda['idAgenda'])) {
            data.append('idAgenda', <?= $agenda['idAgenda'] ?>);
        }
        const endpoint = isAgendaExisting ? './updateMeeting.php' : './scheduleMeeting.php';

        fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: data.toString()
        })
            .then(res => {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })

            .then(res => res.json())
            .then(json => {
                if (json.success) {
                    isAgendaExisting = true;
                    window.open(json.whatsappUrl, '_blank');
                    alert(isAgendaExisting ? 'Reunión reprogramada correctamente.' : 'Reunión agendada y notificaciones enviadas.');
                    meetingModal.style.display = 'none';

                    btnMeeting.textContent = 'Reprogramar reunión';
                    btnMeeting.classList.remove('btn-primary');
                    btnMeeting.classList.add('btn-secondary');

                    // Actualizar dataset
                    btnMeeting.dataset.date = document.getElementById('meetingDate').value;
                    btnMeeting.dataset.link = document.getElementById('meetingLink').value;
                } else {
                    alert('Error: ' + (json.message || 'No se pudo procesar la solicitud'));
                }
            })
            .catch(err => {
                console.error(err);
                alert('Error de red al procesar la solicitud');
            });
    });


    filesBtn.addEventListener('click', () => filesModal.style.display = 'flex');
    closeFiles.addEventListener('click', () => filesModal.style.display = 'none');
    filesModal.addEventListener('click', e => {
        if (e.target === filesModal) filesModal.style.display = 'none';
    });
</script>

</html>