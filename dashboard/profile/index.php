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

// Obtener datos del usuario (básico)
$stmt = $pdo->prepare("SELECT nombres, apellidoPaterno, apellidoMaterno, correo FROM usuarios WHERE id = :uid");
$stmt->execute(['uid' => $_SESSION['user_id']]);
$usuario = $stmt->fetch(PDO::FETCH_ASSOC);

if (!$usuario) {
    session_destroy();
    header('Location: ../../login.php?error=usuario_no_encontrado');
    exit();
}

$userName = trim($usuario['nombres'] . ' ' . $usuario['apellidoPaterno'] . ' ' . $usuario['apellidoMaterno']);
$userEmail = $usuario['correo'] ?? '';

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

// Países (para selects)
$countryStmt = $pdo->prepare("
    SELECT idPais, nombre 
    FROM paises 
    ORDER BY nombre
");
$countryStmt->execute();
$countries = $countryStmt->fetchAll(PDO::FETCH_ASSOC);


// =========================
// EXPERIENCIA LABORAL (GET)
// =========================
$experienceStmt = $pdo->prepare("
    SELECT 
        el.idExperienciaLaboral,
        el.nombreEmpresa,
        el.cargo,
        el.ciudad,
        el.fechaInicio,
        el.fechaFinal,
        el.descripcion,
        el.idPais,
        pa.nombre AS pais,
        el.idReferencia,
        r.nombreCompleto AS refNombreCompleto,
        r.cargo AS refCargo,
        r.numeroContacto AS refNumeroContacto
    FROM usuario_experiencias ue
    INNER JOIN experiencialaboral el 
        ON ue.idExperienciaLaboral = el.idExperienciaLaboral
    LEFT JOIN paises pa 
        ON el.idPais = pa.idPais
    LEFT JOIN referencias r
        ON el.idReferencia = r.idReferencia
    WHERE ue.idDocente = :uid
    ORDER BY el.fechaInicio DESC
");
$experienceStmt->execute(['uid' => $user_id]);
$experience = $experienceStmt->fetchAll(PDO::FETCH_ASSOC);

// Docente data (para modal perfil, foto, etc.)
$docenteStmt = $pdo->prepare("
    SELECT id, nombres, apellidoPaterno, apellidoMaterno, fotografia, fechaNacimiento, genero, telefono, correo, numeroDocumento,
           aniosDocencia, ciudadRadicacion, extension, direccion, facturacion, idPais
    FROM usuarios 
    WHERE id = :uid
");
$docenteStmt->execute(['uid' => $user_id]);
$docenteData = $docenteStmt->fetch(PDO::FETCH_ASSOC);
if ($docenteData === false) {
    die("Usuario no encontrado con ID: " . htmlspecialchars($user_id));
}

// ------------------------------
// FOTO DE PERFIL (URL pública)
// ------------------------------
$fotoDB = trim((string)($docenteData['fotografia'] ?? ''));
$fotoDB = basename($fotoDB);

$FOTO_DEFAULT_URL = '/esamtalento/assets/images/perfil-docente-pordefecto.png';

$candidates = [
  [
    'dir' => __DIR__ . '/uploads/perfiles/',
    'url' => '/esamtalento/dashboard/profile/uploads/perfiles/',
  ],
  [
    'dir' => __DIR__ . '/../uploads/perfiles/',
    'url' => '/esamtalento/dashboard/uploads/perfiles/',
  ],
];

$fotoPerfilUrl = $FOTO_DEFAULT_URL;
if ($fotoDB !== '') {
  foreach ($candidates as $c) {
    $full = $c['dir'] . $fotoDB;
    if (is_file($full)) {
      $fotoPerfilUrl = $c['url'] . $fotoDB;
      break;
    }
  }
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
        <?php renderHeader($userName, $userEmail, $userInitials); ?>

        <!-- ENCABEZADO DEL PERFIL -->
        <section class="profile-header glass-base">
            <div class="profile-left">
                <div class="profile-avatar">
                    <img src="<?= htmlspecialchars($fotoPerfilUrl) ?>" alt="Foto de perfil" />
                </div>
                <div class="profile-info">
                    <h2 class="profile-name"><?= htmlspecialchars($userName) ?></h2>
                    <p class="profile-role">Ing Sistemas</p>
                    <p class="profile-location">Cochabamba, Bolivia</p>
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
                        Desarrollador web frontend y backend de react y php con más de 5 años de experiencia en la creación de aplicaciones web dinámicas y responsivas...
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

                <!-- BOTÓN AGREGAR -->
                <div style="display:flex; justify-content:flex-end; margin-bottom:12px;">
                    <button class="btn-primary" id="btnAddExperience" type="button">+ Agregar experiencia</button>
                </div>

                <div class="experience-list">

                    <?php if (empty($experience)): ?>
                        <article class="experience-item glass-base">
                            <h4>Sin experiencia registrada</h4>
                            <p class="exp-meta">Aún no agregaste experiencia laboral.</p>
                        </article>
                    <?php else: ?>
                        <?php foreach ($experience as $exp): ?>
                            <?php
                            $empresa = $exp['nombreEmpresa'] ?? '';
                            $cargo   = $exp['cargo'] ?? '';
                            $ciudad  = $exp['ciudad'] ?? '';
                            $pais    = $exp['pais'] ?? '';

                            $inicio = !empty($exp['fechaInicio']) ? date('Y', strtotime($exp['fechaInicio'])) : '—';
                            $final  = !empty($exp['fechaFinal']) ? date('Y', strtotime($exp['fechaFinal'])) : 'Actualidad';

                            $descripcion = $exp['descripcion'] ?? '';

                            $tieneRef = !empty($exp['refNombreCompleto']) || !empty($exp['refNumeroContacto']) || !empty($exp['refCargo']);
                            ?>

                            <article class="experience-item glass-base">
                                <h4>
                                    <?= htmlspecialchars($cargo) ?>
                                    <?= $empresa ? ' · ' . htmlspecialchars($empresa) : '' ?>
                                </h4>

                                <p class="exp-meta">
                                    <?= htmlspecialchars(trim($inicio . ' – ' . $final)) ?>
                                    <?= ($ciudad || $pais) ? ' · ' . htmlspecialchars(trim($ciudad . ($ciudad && $pais ? ', ' : '') . $pais)) : '' ?>
                                </p>

                                <?php if (!empty($descripcion)): ?>
                                    <p><?= nl2br(htmlspecialchars($descripcion)) ?></p>
                                <?php endif; ?>

                                <?php if ($tieneRef): ?>
                                    <div class="exp-ref" style="margin-top:10px; opacity:.9;">
                                        <strong>Referencia:</strong>
                                        <div>
                                            <?= htmlspecialchars($exp['refNombreCompleto'] ?? '—') ?>
                                            <?= !empty($exp['refCargo']) ? ' · ' . htmlspecialchars($exp['refCargo']) : '' ?>
                                        </div>
                                        <?php if (!empty($exp['refNumeroContacto'])): ?>
                                            <div>Contacto: <?= htmlspecialchars($exp['refNumeroContacto']) ?></div>
                                        <?php endif; ?>
                                    </div>
                                <?php endif; ?>

                                <!-- BOTONES EDITAR / ELIMINAR -->
                                <div style="display:flex; gap:10px; margin-top:12px;">
                                    <button
                                            type="button"
                                            class="btn-secondary btn-edit-exp"
                                            data-exp='<?= htmlspecialchars(json_encode($exp, JSON_UNESCAPED_UNICODE), ENT_QUOTES, "UTF-8") ?>'
                                    >
                                        Editar
                                    </button>

                                    <button
                                            type="button"
                                            class="btn-secondary btn-delete-exp"
                                            data-id="<?= (int)$exp['idExperienciaLaboral'] ?>"
                                            style="background:#f44336; color:#fff; border:none;"
                                    >
                                        Eliminar
                                    </button>
                                </div>

                            </article>
                        <?php endforeach; ?>
                    <?php endif; ?>

                </div>
            </div>

    <!-- TAB 3: EDUCACIÓN -->
       <!-- TAB 3: EDUCACIÓN -->
<?php 
// INCLUIR COMPONENTE COMPLETO DE EDUCACIÓN (CON MODAL Y SCRIPT)
include __DIR__ . '/components/educacion_perfil.php';
?>

            <!-- TAB 4: PORTAFOLIO -->
            <div class="tab-content" id="extras">
                <div class="portfolio-grid">
                    <div class="portfolio-card glass-base glass-highlight">
                        <h4>No encontrado</h4>
                        <p>No encontrado.</p>
                    </div>
                </div>
            </div>

            <!-- TAB 5: CUENTA -->
            <div class="tab-content" id="cuenta">
                <div class="account-section">
                    <h3>Datos de Cuenta</h3>
                    <div class="account-field">
                        <label>Correo</label>
                        <input type="text" value="<?= htmlspecialchars($userEmail) ?>" />
                    </div>
                </div>
            </div>
        </div>
    </main>
</div>

<!-- MODAL PERFIL -->
<?php require_once 'components/modal_editar_perfil.php'; ?>

<!-- MODAL EXPERIENCIA LABORAL (Agregar/Editar) -->
<div id="experienceModal" class="modal-overlay hidden">
    <div class="modal-panel glass-base glass-highlight">

        <div class="modal-header">
            <h2 class="modal-title" id="experienceModalTitle">Agregar experiencia</h2>
            <button type="button" class="modal-close" id="closeExpModalX">✕</button>
        </div>

        <form id="experienceForm">
            <input type="hidden" name="idExperienciaLaboral" id="idExperienciaLaboral" value="">

            <div class="modal-inner-frame">
                <div class="modal-fields">

                    <div class="form-grid">
                        <div class="field">
                            <label>Empresa <span class="required">*</span></label>
                            <input type="text" name="nombreEmpresa" id="nombreEmpresa" required>
                        </div>

                        <div class="field">
                            <label>Cargo <span class="required">*</span></label>
                            <input type="text" name="cargo" id="cargo" required>
                        </div>

                        <div class="field">
                            <label>Ciudad</label>
                            <input type="text" name="ciudad" id="ciudad">
                        </div>

                      <div class="field">
              <label>País</label>
              <select id="idPais" name="idPais">
                <?php foreach ($countries as $country): ?>
                  <option
                    value="<?= htmlspecialchars((string)$country['idPais']) ?>"
                    <?= (isset($docenteData['idPais']) && (string)$docenteData['idPais'] === (string)$country['idPais']) ? 'selected' : '' ?>
                  >
                    <?= htmlspecialchars((string)$country['nombre']) ?>
                  </option>
                <?php endforeach; ?>
              </select>
            </div>

                        <div class="field">
                            <label>Fecha inicio <span class="required">*</span></label>
                            <input type="date" name="fechaInicio" id="fechaInicio" required>
                        </div>

                        <div class="field">
                            <label>Fecha final</label>
                            <input type="date" name="fechaFinal" id="fechaFinal">
                        </div>

                        <div class="field checkbox-field" style="grid-column: 1 / -1;">
                            <label>
                                <input type="checkbox" id="esActual" name="esActual" value="1">
                                Actualmente trabajo aquí
                            </label>
                        </div>

                        <div class="field" style="grid-column: 1 / -1;">
                            <label>Descripción</label>
                            <textarea name="descripcion" id="descripcion" rows="4" style="width:100%;"></textarea>
                        </div>

                        <hr style="grid-column: 1 / -1; opacity:.2; margin:10px 0;">

                        <div class="field">
                            <label>Referencia (Nombre completo)</label>
                            <input type="text" name="refNombreCompleto" id="refNombreCompleto">
                        </div>

                        <div class="field">
                            <label>Referencia (Cargo)</label>
                            <input type="text" name="refCargo" id="refCargo">
                        </div>

                        <div class="field">
                            <label>Referencia (Número contacto)</label>
                            <input type="text" name="refNumeroContacto" id="refNumeroContacto">
                        </div>
                    </div>

                </div>
            </div>

            <div class="modal-actions">
                <button type="button" class="btn-cancel" id="closeExpModalBtn">Cancelar</button>
                <button type="submit" class="btn-confirm" id="saveExpBtn">Guardar</button>
            </div>

            <div id="expFormMessage" class="form-message"></div>
        </form>
    </div>
</div>




<script src="../../assets/js/profile.js"></script>

<script>
// ================================
// EDUCACIÓN CRUD (Modal) - GLOBAL
// ================================
document.addEventListener("DOMContentLoaded", function () {
    console.log("Script de educación cargado");
    
const eduModal = document.getElementById("educationModal");

if (eduModal && eduModal.parentElement !== document.body) {
  document.body.appendChild(eduModal); // lo saca del tab y lo pone al final del body
}
    const btnAddEducation = document.getElementById("btnAddEducation");
    const closeEduModalX = document.getElementById("closeEduModalX");
    const closeEduModalBtn = document.getElementById("closeEduModalBtn");
    const educationForm = document.getElementById("educationForm");
    const eduFormMessage = document.getElementById("eduFormMessage");
    const saveEduBtn = document.getElementById("saveEduBtn");
    const eduModalTitle = document.getElementById("educationModalTitle");

    if (!eduModal) {
        console.error("Modal de educación no encontrado");
        return;
    }

    console.log("Elementos encontrados:", {
        eduModal: !!eduModal,
        btnAddEducation: !!btnAddEducation,
        educationForm: !!educationForm
    });

    function openEduModal() {
        console.log("Abriendo modal de educación");
        eduModal.classList.remove("hidden");
        eduModal.classList.add("show");
        document.body.style.overflow = "hidden";
    }

    function closeEduModal() {
        console.log("Cerrando modal de educación");
        eduModal.classList.remove("show");
        eduModal.classList.add("hidden");
        document.body.style.overflow = "auto";
        if (eduFormMessage) {
            eduFormMessage.innerHTML = "";
            eduFormMessage.className = "form-message";
        }
    }

    function setEduMessage(msg, type = "info") {
        if (!eduFormMessage) return;
        eduFormMessage.innerHTML = `<p>${msg}</p>`;
        eduFormMessage.className = `form-message ${type}`;
    }

    function resetEducationForm() {
        console.log("Reseteando formulario de educación");
        if (educationForm) {
            educationForm.reset();
        }
        const idInput = document.getElementById("edu_id");
        if (idInput) idInput.value = "";
    }

    // Abrir modal para AGREGAR (delegación de eventos)
    document.addEventListener("click", function (e) {
        const btnAdd = e.target.closest("#btnAddEducation");
        if (!btnAdd) return;

        e.preventDefault();
        console.log("Botón agregar educación clickeado");
        resetEducationForm();
        if (eduModalTitle) eduModalTitle.textContent = "Agregar educación";
        openEduModal();
    });

    // CERRAR MODAL
    if (closeEduModalX) {
        closeEduModalX.addEventListener("click", function(e) {
            e.preventDefault();
            closeEduModal();
        });
    }
    
    if (closeEduModalBtn) {
        closeEduModalBtn.addEventListener("click", function(e) {
            e.preventDefault();
            closeEduModal();
        });
    }

    // Cerrar al hacer click fuera (overlay)
    if (eduModal) {
        eduModal.addEventListener("click", function (e) {
            if (e.target === eduModal) {
                closeEduModal();
            }
        });
    }

    // EDITAR educación (delegación de eventos)
    document.addEventListener("click", function (e) {
        const btnEdit = e.target.closest(".btn-edit-edu");
        if (!btnEdit) return;

        e.preventDefault();
        console.log("Botón editar educación clickeado");
        
        const raw = btnEdit.getAttribute("data-edu");
        if (!raw) {
            console.error("No hay data-edu en el botón");
            return;
        }

        let edu;
        try {
            edu = JSON.parse(raw);
            console.log("Datos de educación parseados:", edu);
        } catch (err) {
            console.error("No se pudo parsear data-edu", err);
            return;
        }

        resetEducationForm();
        if (eduModalTitle) eduModalTitle.textContent = "Editar educación";

        // Inputs text
        const setVal = (id, val) => {
            const el = document.getElementById(id);
            if (el) el.value = val ?? "";
        };

        setVal("edu_id", edu.idEstudioSuperior || "");
        setVal("edu_degree", edu.nombre || "");
        setVal("edu_university", edu.universidad || "");
        setVal("edu_career", edu.carrera || "");
        setVal("edu_year", edu.fecha || "");

        // Selects
        const setSelectValue = (selectId, value) => {
            const select = document.getElementById(selectId);
            if (!select) {
                console.warn(`Select ${selectId} no encontrado`);
                return;
            }
            select.value = value ? String(value) : "";
        };

        setSelectValue("edu_country", edu.idPais);
        setSelectValue("edu_profession", edu.idProfesion);
        setSelectValue("edu_grade", edu.idGrado);
        setSelectValue("edu_modalidad", edu.idModalidad);
        setSelectValue("edu_tipo", edu.idTipoEstudio);
        setSelectValue("edu_university_id", edu.idUniversidad);

        openEduModal();
    });

    // ELIMINAR educación
    document.addEventListener("click", async function (e) {
        const btnDel = e.target.closest(".btn-delete-edu");
        if (!btnDel) return;

        e.preventDefault();
        const id = btnDel.getAttribute("data-id");
        if (!id) return;

        if (!confirm("¿Seguro que deseas eliminar esta educación?")) return;

        try {
            console.log("Eliminando educación ID:", id);
            const fd = new FormData();
            fd.append("id", id);

            const res = await fetch("deleteEducation.php", {
                method: "POST",
                body: fd
            });

            const data = await res.json();
            console.log("Respuesta eliminación:", data);
            
            if (!res.ok || !data.success) {
                alert(data.message || "No se pudo eliminar.");
                return;
            }

            location.reload();
        } catch (err) {
            console.error(err);
            alert("Error de conexión al eliminar.");
        }
    });

    // SUBMIT (Agregar o Editar)
    if (educationForm && saveEduBtn) {
        educationForm.addEventListener("submit", async function (e) {
            e.preventDefault();
            console.log("Enviando formulario de educación");

            if (!educationForm.checkValidity()) {
                educationForm.reportValidity();
                return;
            }

            const id = document.getElementById("edu_id").value.trim();
            const endpoint = id ? "updateEducation.php" : "saveEducation.php";
            console.log("Endpoint:", endpoint, "ID:", id);

            const original = saveEduBtn.textContent;
            saveEduBtn.textContent = "Guardando...";
            saveEduBtn.disabled = true;

            try {
                setEduMessage("Procesando...", "processing");

                const fd = new FormData(educationForm);
                console.log("Datos del formulario:", Object.fromEntries(fd));

                const res = await fetch(endpoint, {
                    method: "POST",
                    body: fd
                });

                const data = await res.json();
                console.log("Respuesta del servidor:", data);

                if (!res.ok || !data.success) {
                    setEduMessage(`❌ ${data.message || "Error al guardar"}`, "error");
                    saveEduBtn.textContent = original;
                    saveEduBtn.disabled = false;
                    return;
                }

                setEduMessage(`✅ ${data.message || "Guardado correctamente"}`, "success");

                setTimeout(() => {
                    closeEduModal();
                    location.reload();
                }, 700);

            } catch (err) {
                console.error(err);
                setEduMessage("❌ Error de conexión. Intente nuevamente.", "error");
                saveEduBtn.textContent = original;
                saveEduBtn.disabled = false;
            }
        });
    }

    console.log("Script de educación inicializado correctamente");
});
</script>

<script>
// ===============================
// EXPERIENCIA LABORAL CRUD (Modal)
// ===============================
const expModal = document.getElementById("experienceModal");
const btnAddExperience = document.getElementById("btnAddExperience");
const closeExpModalX = document.getElementById("closeExpModalX");
const closeExpModalBtn = document.getElementById("closeExpModalBtn");

const experienceForm = document.getElementById("experienceForm");
const expFormMessage = document.getElementById("expFormMessage");
const saveExpBtn = document.getElementById("saveExpBtn");
const expModalTitle = document.getElementById("experienceModalTitle");

const esActualChk = document.getElementById("esActual");
const fechaFinalInput = document.getElementById("fechaFinal");

function openExpModal() {
  expModal.classList.remove("hidden");
  expModal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closeExpModal() {
  expModal.classList.remove("show");
  expModal.classList.add("hidden");
  document.body.style.overflow = "auto";

  if (expFormMessage) {
    expFormMessage.innerHTML = "";
    expFormMessage.className = "form-message";
  }
}

function setExpMessage(msg, type = "processing") {
  if (!expFormMessage) return;
  expFormMessage.innerHTML = `<p>${msg}</p>`;
  expFormMessage.className = `form-message ${type}`;
}

function resetExperienceForm() {
  experienceForm.reset();
  document.getElementById("idExperienciaLaboral").value = "";
  if (fechaFinalInput) fechaFinalInput.disabled = false;
}

// Abrir modal para AGREGAR
if (btnAddExperience) {
  btnAddExperience.addEventListener("click", () => {
    resetExperienceForm();
    expModalTitle.textContent = "Agregar experiencia";
    openExpModal();
  });
}

// Cerrar modal
if (closeExpModalX) closeExpModalX.addEventListener("click", closeExpModal);
if (closeExpModalBtn) closeExpModalBtn.addEventListener("click", closeExpModal);

// Cerrar al hacer click fuera
if (expModal) {
  expModal.addEventListener("click", (e) => {
    if (e.target === expModal) closeExpModal();
  });
}

// Checkbox esActual: deshabilita fechaFinal
if (esActualChk && fechaFinalInput) {
  esActualChk.addEventListener("change", () => {
    if (esActualChk.checked) {
      fechaFinalInput.value = "";
      fechaFinalInput.disabled = true;
    } else {
      fechaFinalInput.disabled = false;
    }
  });
}

// Abrir modal para EDITAR
document.addEventListener("click", (e) => {
  const btnEdit = e.target.closest(".btn-edit-exp");
  if (!btnEdit) return;

  const raw = btnEdit.getAttribute("data-exp");
  if (!raw) return;

  let exp;
  try {
    exp = JSON.parse(raw);
  } catch (err) {
    console.error("No se pudo parsear data-exp", err);
    return;
  }

  resetExperienceForm();
  expModalTitle.textContent = "Editar experiencia";

  document.getElementById("idExperienciaLaboral").value = exp.idExperienciaLaboral || "";
  document.getElementById("nombreEmpresa").value = exp.nombreEmpresa || "";
  document.getElementById("cargo").value = exp.cargo || "";
  document.getElementById("ciudad").value = exp.ciudad || "";
  document.getElementById("idPais").value = exp.idPais || "";
  document.getElementById("fechaInicio").value = exp.fechaInicio || "";
  document.getElementById("fechaFinal").value = exp.fechaFinal || "";
  document.getElementById("descripcion").value = exp.descripcion || "";

  document.getElementById("refNombreCompleto").value = exp.refNombreCompleto || "";
  document.getElementById("refCargo").value = exp.refCargo || "";
  document.getElementById("refNumeroContacto").value = exp.refNumeroContacto || "";

  const isActual = !exp.fechaFinal;
  esActualChk.checked = isActual;
  fechaFinalInput.disabled = isActual;

  openExpModal();
});

// ELIMINAR
document.addEventListener("click", async (e) => {
  const btnDel = e.target.closest(".btn-delete-exp");
  if (!btnDel) return;

  const id = btnDel.getAttribute("data-id");
  if (!id) return;

  if (!confirm("¿Seguro que deseas eliminar esta experiencia?")) return;

  try {
    const fd = new FormData();
    fd.append("idExperienciaLaboral", id);

    const res = await fetch("deleteExperienceLaboral.php", {
      method: "POST",
      body: fd
    });

    const data = await res.json();
    if (!res.ok || !data.success) {
      alert(data.message || "No se pudo eliminar.");
      return;
    }

    location.reload();
  } catch (err) {
    console.error(err);
    alert("Error de conexión al eliminar.");
  }
});

// SUBMIT (Agregar o Editar)
if (experienceForm && saveExpBtn) {
  experienceForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!experienceForm.checkValidity()) {
      experienceForm.reportValidity();
      return;
    }

    const id = document.getElementById("idExperienciaLaboral").value.trim();
    const endpoint = id ? "updateExperienceLaboral.php" : "saveExperienceLaboral.php";

    const original = saveExpBtn.textContent;
    saveExpBtn.textContent = "Guardando...";
    saveExpBtn.disabled = true;

    try {
      setExpMessage("Procesando...", "processing");

      const fd = new FormData(experienceForm);

      const res = await fetch(endpoint, {
        method: "POST",
        body: fd
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setExpMessage(`❌ ${data.message || "Error al guardar"}`, "error");
        saveExpBtn.textContent = original;
        saveExpBtn.disabled = false;
        return;
      }

      setExpMessage(`✅ ${data.message || "Guardado"}`, "success");

      setTimeout(() => {
        closeExpModal();
        location.reload();
      }, 700);

    } catch (err) {
      console.error(err);
      setExpMessage("❌ Error de conexión. Intente nuevamente.", "error");
      saveExpBtn.textContent = original;
      saveExpBtn.disabled = false;
    }
  });
}
</script>

</body>
</html>
