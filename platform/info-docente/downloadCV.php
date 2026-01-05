<?php
ob_start();
session_start();

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    header('HTTP/1.1 403 Forbidden');
    exit('Acceso denegado');
}

require '../../controller/dompdf/autoload.inc.php';
require __DIR__ . '/../../config/database.php';

use Dompdf\Dompdf;
use Dompdf\Options;

$idDocente = intval($_GET['idDocente'] ?? 0);
if ($idDocente <= 0) {
    exit('Docente inválido');
}

$stmt = $pdo->prepare("
  SELECT nombres, apellidoPaterno, apellidoMaterno, numeroDocumento, correo, telefono, fotografia
  FROM docentes
  WHERE idDocente = :id
");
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

$imgPath = __DIR__ . '/../../' . $docente['fotografia'];
if (file_exists($imgPath)) {
    $type = pathinfo($imgPath, PATHINFO_EXTENSION);         // jpg, png...
    $data = file_get_contents($imgPath);
    $base64 = 'data:image/' . $type . ';base64,' . base64_encode($data);
} else {
    $base64 = 'data:image/png;base64,' . base64_encode(file_get_contents(__DIR__ . '/../../assets/images/perfil-docente-pordefecto.png'));
}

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

<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <style>
    body {
        font-family: Arial, sans-serif;
        color: #333;
    }

    .cv-container {
        width: 100%;
        overflow: hidden;
    }

    .cv-sidebar {
        float: left;
        width: 30%;
        background: #1f2a44;
        color: #fff;
        padding: 1rem;
    }

    .cv-details {
        float: left;
        width: 70%;
        padding: 1rem;
    }

    .clearfix::after {
        content: "";
        display: table;
        clear: both;
    }

    .cv-photo img {
        width: 120px;
        height: 120px;
        border-radius: 50%;
    }

    h2 {
        margin-top: 0;
    }

    .cv-section {
        margin-bottom: 1rem;
    }

    .cv-section h4 {
        margin-bottom: 0.5rem;
        border-bottom: 1px solid #ccc;
    }

    .section-item p {
        margin: 0.25rem 0;
    }
    </style>
</head>

<body>
    <div class="clearfix cv-container">
        <aside class="cv-sidebar">
            <div class="cv-photo">
                <img src="<?= $base64 ?>" alt="Foto">
            </div>
            <div class="cv-personal">
                <h2><?= htmlspecialchars($docente['nombres']) . ' ' . htmlspecialchars($docente['apellidoPaterno']) . ' ' . htmlspecialchars($docente['apellidoMaterno']) ?>
                </h2>
                <p class="info-item">
                    <svg class="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
                    <svg class="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M3 7a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-10z" />
                        <path d="M3 7l9 6l9 -6" />
                    </svg>
                    <span><?= htmlspecialchars($docente['correo']) ?></span>
                </p>
                <p class="info-item">
                    <svg class="info-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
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
</body>

</html>
<?php
$html = ob_get_clean();

$options = new Options();
$options->set('isRemoteEnabled', true);
$dompdf = new Dompdf($options);
$dompdf->loadHtml($html);
$dompdf->setPaper('A4', 'portrait');
$dompdf->render();

// 8) Envía el PDF directamente: esto **no** debe llevar nada de salida previa
$filename = 'CV_' . preg_replace('/[^a-zA-Z0-9_-]/', '_', $docente['nombres']) . $docente['apellidoPaterno'] . $docente['apellidoMaterno'] . '.pdf';
$dompdf->stream($filename, ['Attachment' => true]);
exit;