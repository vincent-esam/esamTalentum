<?php
// =======================================================
// COMPONENTE: EDUCACIÓN (perfil) - CON MODAL Y SCRIPT
// =======================================================

if (!isset($pdo) || !isset($user_id)) {
    return;
}

// =====================
// Catálogos (SELECTS)
// =====================

// Profesiones
$profStmt = $pdo->prepare("SELECT idProfesion, nombreProfesion FROM profesiones ORDER BY nombreProfesion");
$profStmt->execute();
$profesiones = $profStmt->fetchAll(PDO::FETCH_ASSOC);

// Grados
$gradoStmt = $pdo->prepare("SELECT idGrado, tipo FROM grados ORDER BY tipo");
$gradoStmt->execute();
$grados = $gradoStmt->fetchAll(PDO::FETCH_ASSOC);

// Modalidades
$modalidadStmt = $pdo->prepare("SELECT idModalidad, tipo FROM modalidades ORDER BY tipo");
$modalidadStmt->execute();
$modalidades = $modalidadStmt->fetchAll(PDO::FETCH_ASSOC);

// Tipo estudios
$tipoStmt = $pdo->prepare("SELECT idTipoEstudio, tipo FROM tiposestudios ORDER BY tipo");
$tipoStmt->execute();
$tiposEstudio = $tipoStmt->fetchAll(PDO::FETCH_ASSOC);

// Universidades
$uniStmt = $pdo->prepare("SELECT idUniversidad, nombre FROM universidades ORDER BY nombre");
$uniStmt->execute();
$universidades = $uniStmt->fetchAll(PDO::FETCH_ASSOC);

// Países (si no está definido en index.php)
if (!isset($countries)) {
    $countryStmt = $pdo->prepare("SELECT idPais, nombre FROM paises ORDER BY nombre");
    $countryStmt->execute();
    $countries = $countryStmt->fetchAll(PDO::FETCH_ASSOC);
}

// =========================
// EDUCACIÓN (GET / LISTADO)
// =========================
$eduStmt = $pdo->prepare("
    SELECT 
        es.idEstudioSuperior,
        es.universidad,
        es.carrera,
        es.idProfesion,
        es.fecha,
        es.nombre,
        es.idPais,
        es.idGrado,
        es.idModalidad,
        es.idTipoEstudio,
        es.idUniversidad,

        p.nombre AS paisNombre,
        pr.nombreProfesion AS profesionNombre,
        g.tipo AS gradoTipo,
        m.tipo AS modalidadTipo,
        te.tipo AS tipoEstudioTipo,
        u.nombre AS universidadNombre

    FROM usuarios_estudios ue
    INNER JOIN estudiossuperiores es 
        ON ue.idEstudioSuperior = es.idEstudioSuperior
    LEFT JOIN paises p
        ON p.idPais = es.idPais
    LEFT JOIN profesiones pr
        ON pr.idProfesion = es.idProfesion
    LEFT JOIN grados g
        ON g.idGrado = es.idGrado
    LEFT JOIN modalidades m
        ON m.idModalidad = es.idModalidad
    LEFT JOIN tiposestudios te
        ON te.idTipoEstudio = es.idTipoEstudio
    LEFT JOIN universidades u
        ON u.idUniversidad = es.idUniversidad

    WHERE ue.idDocente = :uid
    ORDER BY es.fecha DESC
");
$eduStmt->execute(['uid' => $user_id]);
$educaciones = $eduStmt->fetchAll(PDO::FETCH_ASSOC);
?>

<!-- TAB 3: EDUCACIÓN -->
<div class="tab-content" id="educacion">
    <div style="display:flex; justify-content:flex-end; margin-bottom:12px;">
        <button class="btn-primary" id="btnAddEducation" type="button">+ Agregar educación</button>
    </div>

    <div class="education-list">
        <?php if (empty($educaciones)): ?>
            <article class="education-item glass-base">
                <h4>Sin educación registrada</h4>
                <p class="exp-meta">Aún no agregaste estudios superiores.</p>
            </article>
        <?php else: ?>
            <?php foreach ($educaciones as $edu): ?>
                <article class="education-item glass-base">
                    <h4><?= htmlspecialchars($edu['nombre'] ?? 'Estudio'); ?></h4>

                    <p class="exp-meta">
                        <?= htmlspecialchars(($edu['universidadNombre'] ?? $edu['universidad'] ?? '') ?: ''); ?>
                        <?= !empty($edu['carrera']) ? ' · ' . htmlspecialchars($edu['carrera']) : '' ?>
                    </p>

                    <p class="exp-meta">
                        <?= !empty($edu['fecha']) ? htmlspecialchars($edu['fecha']) : '' ?>
                        <?= !empty($edu['paisNombre']) ? ' · ' . htmlspecialchars($edu['paisNombre']) : '' ?>
                        <?= !empty($edu['gradoTipo']) ? ' · ' . htmlspecialchars($edu['gradoTipo']) : '' ?>
                    </p>

                    <p class="exp-meta">
                        <?= !empty($edu['modalidadTipo']) ? htmlspecialchars($edu['modalidadTipo']) : '' ?>
                        <?= (!empty($edu['modalidadTipo']) && !empty($edu['tipoEstudioTipo'])) ? ' · ' : '' ?>
                        <?= !empty($edu['tipoEstudioTipo']) ? htmlspecialchars($edu['tipoEstudioTipo']) : '' ?>
                        <?= (!empty($edu['tipoEstudioTipo']) && !empty($edu['profesionNombre'])) ? ' · ' : '' ?>
                        <?= !empty($edu['profesionNombre']) ? htmlspecialchars($edu['profesionNombre']) : '' ?>
                    </p>

                    <div style="display:flex; gap:10px; margin-top:12px;">
                        <button
                            type="button"
                            class="btn-secondary btn-edit-edu"
                            data-edu='<?= htmlspecialchars(json_encode($edu, JSON_UNESCAPED_UNICODE), ENT_QUOTES, "UTF-8") ?>'
                        >
                            Editar
                        </button>

                        <button
                            type="button"
                            class="btn-secondary btn-delete-edu"
                            data-id="<?= (int)$edu['idEstudioSuperior'] ?>"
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

<!-- MODAL EDUCACIÓN (Agregar/Editar) -->
<div id="educationModal" class="modal-overlay hidden">
    <div class="modal-panel glass-base glass-highlight">

        <div class="modal-header">
            <h2 class="modal-title" id="educationModalTitle">Agregar educación</h2>
            <button type="button" class="modal-close" id="closeEduModalX">✕</button>
        </div>

        <form id="educationForm">
            <input type="hidden" name="id" id="edu_id" value="">

            <div class="modal-inner-frame">
                <div class="modal-fields">
                    <div class="form-grid">
                        <div class="field">
                            <label>Nombre del Estudio <span class="required">*</span></label>
                            <input type="text" name="degree" id="edu_degree" required>
                        </div>

                        <div class="field">
                            <label>Universidad/Institución <span class="required">*</span></label>
                            <input type="text" name="university" id="edu_university" required>
                        </div>

                        <div class="field">
                            <label>Carrera/Especialidad <span class="required">*</span></label>
                            <input type="text" name="career" id="edu_career" required>
                        </div>

                        <div class="field">
                            <label>Fecha (Año) <span class="required">*</span></label>
                            <input type="text" name="year" id="edu_year" placeholder="YYYY" required>
                        </div>

                        <div class="field">
                            <label>País</label>
                            <select name="country_id" id="edu_country" class="form-control">
                                <option value="">-- Seleccionar país --</option>
                                <?php foreach ($countries as $country): ?>
                                    <option value="<?= (int)$country['idPais'] ?>">
                                        <?= htmlspecialchars($country['nombre'], ENT_QUOTES, 'UTF-8') ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>
                        </div>

                        <div class="field">
                            <label>Profesión</label>
                            <select name="profession_id" id="edu_profession" class="form-control">
                                <option value="">-- Seleccionar profesión --</option>
                                <?php foreach ($profesiones as $prof): ?>
                                    <option value="<?= (int)$prof['idProfesion'] ?>">
                                        <?= htmlspecialchars($prof['nombreProfesion'], ENT_QUOTES, 'UTF-8') ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>
                        </div>

                        <div class="field">
                            <label>Grado</label>
                            <select name="grade_id" id="edu_grade" class="form-control">
                                <option value="">-- Seleccionar grado --</option>
                                <?php foreach ($grados as $grado): ?>
                                    <option value="<?= (int)$grado['idGrado'] ?>">
                                        <?= htmlspecialchars($grado['tipo'], ENT_QUOTES, 'UTF-8') ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>
                        </div>

                        <div class="field">
                            <label>Modalidad</label>
                            <select name="modalidad_id" id="edu_modalidad" class="form-control">
                                <option value="">-- Seleccionar modalidad --</option>
                                <?php foreach ($modalidades as $modalidad): ?>
                                    <option value="<?= (int)$modalidad['idModalidad'] ?>">
                                        <?= htmlspecialchars($modalidad['tipo'], ENT_QUOTES, 'UTF-8') ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>
                        </div>

                        <div class="field">
                            <label>Tipo de Estudio</label>
                            <select name="tipoEstudio_id" id="edu_tipo" class="form-control">
                                <option value="">-- Seleccionar tipo --</option>
                                <?php foreach ($tiposEstudio as $tipo): ?>
                                    <option value="<?= (int)$tipo['idTipoEstudio'] ?>">
                                        <?= htmlspecialchars($tipo['tipo'], ENT_QUOTES, 'UTF-8') ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>
                        </div>

                        <div class="field">
                            <label>Universidad (Catálogo)</label>
                            <select name="university_id" id="edu_university_id" class="form-control">
                                <option value="">-- Seleccionar universidad --</option>
                                <?php foreach ($universidades as $uni): ?>
                                    <option value="<?= (int)$uni['idUniversidad'] ?>">
                                        <?= htmlspecialchars($uni['nombre'], ENT_QUOTES, 'UTF-8') ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            <div class="modal-actions">
                <button type="button" class="btn-cancel" id="closeEduModalBtn">Cancelar</button>
                <button type="submit" class="btn-confirm" id="saveEduBtn">Guardar</button>
            </div>

            <div id="eduFormMessage" class="form-message"></div>
        </form>
    </div>
</div>
