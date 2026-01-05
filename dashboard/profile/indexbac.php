<?php
session_start();

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    header('Location: ../../login/');
    exit;
}
$user_id = $_SESSION['user_id'];

require_once '../../config/database.php';
require_once '../../components/aside.php';
require_once '../../components/navbar.php';

$activeSection = 'perfil';
$userName = $_SESSION['user_name'] ?? 'Usuario';


// Obtener datos del usuario (CORREGIDO)
$stmt = $pdo->prepare("SELECT nombres, apellidoPaterno, apellidoMaterno, correo FROM usuarios WHERE id = :uid");
$stmt->execute(['uid' => $_SESSION['user_id']]);
$usuario = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$usuario) {
    session_destroy();
    header('Location: ../../login.php?error=usuario_no_encontrado');
    exit();
}

// Construir el nombre completo correctamente
$userName = trim($usuario['nombres'] . ' ' . $usuario['apellidoPaterno'] . ' ' . $usuario['apellidoMaterno']);
$userEmail = $usuario['correo'] ?? '';

// Sección activa (para el sidebar)


// Iniciales para avatar
function getInitials($name) {
    if (empty($name)) return 'US';
    $names = explode(' ', $name);
    $initials = '';
    foreach ($names as $n) {
        if (!empty($n)) {
            $initials .= strtoupper(substr($n, 0, 1));
            if (strlen($initials) >= 2) break;
        }
    }
    return $initials ?: 'US';
}

$userInitials = getInitials($userName);
?>
<?php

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

$languageStmt = $pdo->prepare("SELECT idIdioma, idioma FROM idiomas ORDER BY idioma");
$languageStmt->execute();
$languages = $languageStmt->fetchAll(PDO::FETCH_ASSOC);

$tiposPublicacionStmt = $pdo->prepare("SELECT idTipoPublicacion, tipo FROM tipospublicaciones ORDER BY tipo");
$tiposPublicacionStmt->execute();
$tiposPublicaciones = $tiposPublicacionStmt->fetchAll(PDO::FETCH_ASSOC);

$educationStmt = $pdo->prepare("SELECT e.idEstudioSuperior, e.universidad, e.carrera, e.fecha, e.nombre, e.idPais, e.idGrado, e.idModalidad, e.idTipoEstudio
    FROM estudiossuperiores e
    INNER JOIN usuarios_estudios de ON e.idEstudioSuperior = de.idEstudioSuperior
    WHERE de.idDocente = :uid");
$educationStmt->execute(['uid' => $user_id]);
$education = $educationStmt->fetchAll(PDO::FETCH_ASSOC);

$experienceStmt = $pdo->prepare("SELECT e.idExperienciaDocente, e.materia, e.idCalidadInvitacion, e.universidad, e.inicioEl, e.concluidoEl, cd.calidad
    FROM experienciadocente e
    INNER JOIN usuario_experienciadocente de ON e.idExperienciaDocente = de.idExperienciaDocente
    INNER JOIN calidadinvitaciondocente cd ON e.idCalidadInvitacion = cd.id
    WHERE de.idDocente = :uid");
$experienceStmt->execute(['uid' => $user_id]);
$experience = $experienceStmt->fetchAll(PDO::FETCH_ASSOC);

$skillsStmt = $pdo->prepare("SELECT idHabilidadBlanda, habilidad
    FROM habilidadesblandas WHERE idDocentes = :uid");
$skillsStmt->execute(['uid' => $user_id]);
$skills = $skillsStmt->fetchAll(PDO::FETCH_ASSOC);

$languagesDocenteStmt = $pdo->prepare("SELECT i.idIdioma, i.idioma, id.escritura, id.oral, id.lectura, id.escucha, id.idIdiomaDocente
    FROM idiomas i
    INNER JOIN idiomas_docente id ON i.idIdioma = id.idIdioma
    WHERE id.idDocente = :uid");
$languagesDocenteStmt->execute(['uid' => $user_id]);
$languagesDocente = $languagesDocenteStmt->fetchAll(PDO::FETCH_ASSOC);

$publicationsStmt = $pdo->prepare("SELECT p.idProduccionIntelectual, p.nombre, p.enlaceEditorial, p.idTipoPublicacion, p.fecha, tp.tipo, p.idPais
    FROM produccionesintelectuales p
    INNER JOIN usuarios_publicacionesintelectuales dp ON p.idProduccionIntelectual = dp.idProduccionIntelectual
    INNER JOIN tipospublicaciones tp ON p.idTipoPublicacion = tp.idTipoPublicacion
    INNER JOIN paises pa ON p.idPais = pa.idPais
    WHERE dp.idDocente = :uid");
$publicationsStmt->execute(['uid' => $user_id]);
$publications = $publicationsStmt->fetchAll(PDO::FETCH_ASSOC);

$docenteStmt = $pdo->prepare("SELECT id, nombres, apellidoPaterno, apellidoMaterno, fotografia, fechaNacimiento, genero, telefono, correo, numeroDocumento, aniosDocencia
  FROM usuarios 
  WHERE id = :uid");
$docenteStmt->execute(['uid' => $user_id]);
$docenteData = $docenteStmt->fetch(PDO::FETCH_ASSOC);
if ($docenteData === false) {
    die("Usuario no encontrado con ID: " . htmlspecialchars($user_id));
}

$aniosDocencia = (int) $docenteData['aniosDocencia'];

$areasStmt = $pdo->prepare(
    "SELECT a.idArea, a.nombre
       FROM areas a
       JOIN areas_usuarios ad ON a.idArea = ad.idArea
      WHERE ad.idDocente = :uid"
);
$areasStmt->execute(['uid' => $user_id]);
$areas = $areasStmt->fetchAll(PDO::FETCH_ASSOC);

$allAreasStmt = $pdo->prepare("SELECT idArea, nombre FROM areas");
$allAreasStmt->execute();
$allAreas = $allAreasStmt->fetchAll(PDO::FETCH_ASSOC);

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
    <title>Tu perfil | ESAM Talentum</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="stylesheet" href="../../assets/css/dashboard.css">
    <link rel="stylesheet" href="../../assets/css/profile.css">
</head>

<body>
    <div id="app" class="app-shell visible">
            <?php renderSidebar($activeSection, $userName); ?>
        <main class="main glass-base">
            <!-- HEADER -->
         <?php renderHeader($userName, $userEmail, $userInitials); ?>

                <!-- ENCABEZADO DEL PERFIL -->
                <section class="profile-header glass-base">
                    <div class="profile-left">
                        <div class="profile-avatar">
                            <img src="" alt="Foto de perfil" />
                        </div>
                        <div class="profile-info">
                            <h2 class="profile-name">Rodrigo Bustillos Torrez</h2>
                            <p class="profile-role">Ing Sistemas</p>
                            <p class="profile-location">Cochabamaba, Bolivia</p>

  <!-- 
                            <div class="profile-tags">
                                <span class="tag">React</span>
                                <span class="tag">UI/UX</span>
                                <span class="tag">PHP</span>
                                <span class="tag">Dev Senior</span>
                            </div>
                            -->
                        </div>
                    </div>

                    <div class="profile-right">
                        <div class="profile-completion">
                            <div class="completion-label">Compleción del perfil</div>
                            <div class="completion-bar">
                                <div class="completion-progress" style="width: 86%"></div>
                            </div>
                            <span class="completion-percent">56%</span>
                        </div>

                        <button class="btn-primary" id="openProfileModal">Editar Perfil ✎</button>
                    </div>
                </section>

                <!-- ESTADÍSTICAS -->
                <section class="profile-stats">
                    <div class="stat-card glass-base glass-highlight">
                        <h3 class="stat-number">No encontrado</h3>
                        <p class="stat-label">Match promedio</p>
                    </div>
                    <div class="stat-card glass-base glass-highlight">
                        <h3 class="stat-number">No encontrado</h3>
                        <p class="stat-label">Empresas interesadas</p>
                    </div>
                    <div class="stat-card glass-base glass-highlight">
                        <h3 class="stat-number">No encontrado</h3>
                        <p class="stat-label">Postulaciones activas</p>
                    </div>
                    <div class="stat-card glass-base glass-highlight">
                        <h3 class="stat-number">No encontrado</h3>
                        <p class="stat-label">Entrevistas próximas</p>
                    </div>
                </section>
                

                <!-- CONTENIDO EN TABS -->
                <div class="profile-content glass-base">
                    <div class="profile-tabs">
                        <button class="tab-btn active" data-tab="profesional">Perfil Profesional</button>
                        <button class="tab-btn" data-tab="experiencia">Experiencia</button>
                        <button class="tab-btn" data-tab="educacion">Educación</button>
                        <button class="tab-btn" data-tab="extras">Portafolio / Certificados</button>
                        <button class="tab-btn" data-tab="cuenta">Información de Cuenta</button>
                    </div>

                    <!-- TAB 1: PERFIL PROFESIONAL -->
                    <div class="tab-content active" id="profesional">
                        <div class="panel-section">
                            <h3>Resumen Profesional</h3>
                            <p>
                               Desarrollador web frontend y backend de react y php con más de 5 años de experiencia en la creación de aplicaciones web dinámicas y responsivas. Experto en el diseño de interfaces de usuario atractivas y funcionales, así como en la implementación de soluciones backend robustas utilizando PHP y bases de datos MySQL. Apasionado por la optimización del rendimiento web y la mejora continua de la experiencia del usuario.
                            </p>
                        </div>

                        <div class="panel-section">
                            <h3>Habilidades Destacadas</h3>
                            <div class="skills-grid">
                                <span class="skill">React</span>
                                <span class="skill">Astro</span>
                                <span class="skill">PHP / MySQL</span>
                             
                            </div>
                        </div>
                    </div>

                    <!-- TAB 2: EXPERIENCIA -->
                    <div class="tab-content" id="experiencia">
                        <div class="experience-list">

                            <article class="experience-item glass-base">
                                <h4>Desarrollador fullstack · ESAM </h4>
                                <p class="exp-meta">2024 – Actualidad · cochabmaba, Bolivia</p>
                                <p>
                                    Desarrollo de sistemas 
                                </p>
                            </article>

                            <article class="experience-item glass-base">
                                <h4>Full Stack  · Jalasoft</h4>
                                <p class="exp-meta">2020 – 2023</p>
                                <p>
                                    Diseño e implementación de sistemas web complejos, APIs y módulos
                                    de ingeniería digital.
                                </p>
                            </article>

                        </div>
                    </div>

                    <!-- TAB 3: EDUCACIÓN -->
                    <div class="tab-content" id="educacion">
                        <div class="education-list">

                            <article class="education-item glass-base">
                                <h4>No encontrado</h4>
                                <p class="exp-meta">No encontrado</p>
                            </article>

                            <article class="education-item glass-base">
                                <h4>No encontrado</h4>
                                <p class="exp-meta">No encontrado</p>
                            </article>

                            <article class="education-item glass-base">
                                <h4>No encontrado</h4>
                                <p class="exp-meta">No encontrado</p>
                            </article>

                        </div>
                    </div>

                    <!-- TAB 4: PORTAFOLIO -->
                    <div class="tab-content" id="extras">
                        <div class="portfolio-grid">
                            <div class="portfolio-card glass-base glass-highlight">
                                <h4>No encontrado</h4>
                                <p>No encontrado.</p>
                            </div>

                            <div class="portfolio-card glass-base glass-highlight">
                                <h4>No encontrado</h4>
                                <p>No encontrado</p>
                            </div>

                            <div class="portfolio-card glass-base glass-highlight">
                                <h4>No encontrado</h4>
                                <p>No encontrado</p>
                            </div>
                        </div>
                    </div>

                    <!-- TAB 5: INFORMACIÓN DE CUENTA -->
                    <div class="tab-content" id="cuenta">
                        <div class="account-section">
                            <h3>Datos de Cuenta</h3>

                            <div class="account-field">
                                <label>Correo</label>
                                <input type="text" value="rodrigo@gmail.com" />
                            </div>

                            <div class="account-field">
                                <label>Teléfono</label>
                                <input type="text" value="+591 6548132" />
                            </div>

                            <div class="account-field">
                                <label>Contraseña</label>
                                <button class="btn-secondary">Cambiar contraseña</button>
                            </div>

                        </div>
                    </div>

                </div>

            </div>
        </main>
    </div>
    <!-- MODAL EDITAR PERFIL -->
    <div id="profileModal" class="modal-overlay hidden">
        <div class="modal-panel glass-base glass-highlight">

            <!-- TÍTULO -->
            <div class="modal-header">
                <h2 class="modal-title">Editar Perfil</h2>
                <button class="modal-close" id="closeModal">✕</button>
            </div>
            <form id="profileForm" enctype="multipart/form-data">
                <!-- MARCO INTERNO -->
                <div class="modal-inner-frame">
                    <div class="modal-fields">

                        <div class="avatar-section">
                            <img src="../../assets/images/perfil-docente-pordefecto.png" id="imgPreview"
                                class="avatar-preview">
                            <label for="fotografia" class="avatar-label">Foto de perfil</label>
                            <p class="avatar-desc">Debe ser JPG, fondo blanco</p>
                            <input type="file" id="fotografia" name="fotografia" accept="image/*">
                        </div>

                        <div class="form-grid">
                            <div class="field">
                                <label>Nombres</label>
                                <input type="text" id="nombres" name="nombres">
                            </div>
                            <div class="field">
                                <label>Apellido Paterno</label>
                                <input type="text" id="apellidoPaterno" name="apellidoPaterno">
                            </div>
                            <div class="field">
                                <label>Apellido Materno</label>
                                <input type="text" id="apellidoMaterno" name="apellidoMaterno">
                            </div>

                            <div class="field">
                                <label>Correo electrónico</label>
                                <input type="email" id="correo" name="correo">
                            </div>

                            <div class="field">
                                <label>Ciudad</label>
                                <input type="text" id="ciudadRadicacion" name="ciudadRadicacion">
                            </div>

                            <div class="field">
                                <label>CI</label>
                                <input type="text" id="numeroDocumento" name="numeroDocumento">
                            </div>

                            <div class="field">
                                <label>CI Expedido</label>
                                <input type="text" id="extension" name="extension">
                            </div>

                            <div class="field">
                                <label>Dirección</label>
                                <input type="text" id="direccion" name="direccion">
                            </div>

                            <div class="field">
                                <label>Teléfono</label>
                                <input type="tel" id="telefono" name="telefono">
                            </div>

                            <div class="field">
                                <label>País</label>
                                <select id="idPais" name="idPais">
                                    <option value="Bolivia">Bolivia</option>
                                </select>
                            </div>

                            <div class="field">
                                <label>Fecha Nacimiento</label>
                                <input type="date" id="fechaNacimiento" name="fechaNacimiento">
                            </div>

                            <div class="field">
                                <label>Género</label>
                                <select id="genero" name="genero">
                                    <option value="Masculino">Masculino</option>
                                    <option value="Femenino">Femenino</option>
                                    <option value="Otro">Otro</option>
                                </select>
                            </div>

                            <div class="field checkbox-field">
                                <label>
                                    <input type="checkbox" id="facturacion" name="facturacion">
                                    ¿Usted emite factura?
                                </label>
                            </div>
                        </div>

                    </div>
                </div>
                <!-- BOTONES -->
                <div class="modal-actions">
                    <button type="button" class="btn-cancel" id="closeModal">Cancelar</button>
                    <button type="submit" class="btn-confirm">Guardar</button>
                </div>
            </form>
        </div>
    </div>


    <script src="../../assets/js/profile.js"></script>
</body>

</html>