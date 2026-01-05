<?php
// components/modal_editar_perfil.php
$docenteData = $docenteData ?? [];
$countries   = $countries ?? [];

/**
 * FOTO: muestra la foto subida si existe físicamente,
 * si no, muestra la foto por defecto.
 *
 * En tu BD estás guardando SOLO el nombre:
 *   perfil_39_1766842803.jpg
 *
 * Y actualmente la estás guardando en:
 *   /esamtalento/dashboard/profile/uploads/perfiles/
 */
$FOTO_DEFAULT_URL = '/esamtalento/assets/images/perfil-docente-pordefecto.png';
$fotoDB = basename(trim((string)($docenteData['fotografia'] ?? '')));

// Candidatos por si en algún momento guardaste en otra carpeta.
// (Esto evita que falle si una foto antigua quedó en otro lugar)
$candidates = [
  // Carpeta esperada actual:
  [
    'dir' => __DIR__ . '/../uploads/perfiles/', // dashboard/profile/uploads/perfiles/
    'url' => '/esamtalento/dashboard/profile/uploads/perfiles/',
  ],
  // Posible carpeta alternativa (si en algún punto se guardó en dashboard/uploads/perfiles/)
  [
    'dir' => __DIR__ . '/../../uploads/perfiles/', // dashboard/uploads/perfiles/
    'url' => '/esamtalento/dashboard/uploads/perfiles/',
  ],
];

$fotoSrc = $FOTO_DEFAULT_URL;
if ($fotoDB !== '') {
  foreach ($candidates as $c) {
    if (is_file($c['dir'] . $fotoDB)) {
      $fotoSrc = $c['url'] . $fotoDB;
      break;
    }
  }
}
?>

<!-- MODAL EDITAR PERFIL -->
<div id="profileModal" class="modal-overlay hidden">
  <div class="modal-panel glass-base glass-highlight">

    <!-- TÍTULO -->
    <div class="modal-header">
      <h2 class="modal-title">Editar Perfil</h2>
      <button type="button" class="modal-close" id="closeModalX">✕</button>
    </div>

    <form
      id="profileForm"
      enctype="multipart/form-data"
      action="/esamtalento/dashboard/profile/update_profile.php"
      method="POST"
    >
      <!-- Campo oculto para ID del usuario -->
      <input type="hidden" name="user_id" value="<?= htmlspecialchars((string)($_SESSION['user_id'] ?? '')) ?>">

      <!-- MARCO INTERNO -->
      <div class="modal-inner-frame">
        <div class="modal-fields">

          <div class="avatar-section">
            <img
              src="<?= htmlspecialchars($fotoSrc) ?>"
              id="imgPreview"
              class="avatar-preview"
              alt="Foto de perfil"
            >
            <label for="fotografia" class="avatar-label">Foto de perfil</label>
            <p class="avatar-desc">Debe ser JPG, PNG o JPEG (Max. 2MB)</p>
            <input type="file" id="fotografia" name="fotografia" accept="image/*">
          </div>

          <div class="form-grid">
            <div class="field">
              <label>Nombres <span class="required">*</span></label>
              <input type="text" id="nombres" name="nombres" value="<?= htmlspecialchars($docenteData['nombres'] ?? '') ?>" required>
            </div>

            <div class="field">
              <label>Apellido Paterno <span class="required">*</span></label>
              <input type="text" id="apellidoPaterno" name="apellidoPaterno" value="<?= htmlspecialchars($docenteData['apellidoPaterno'] ?? '') ?>" required>
            </div>

            <div class="field">
              <label>Apellido Materno</label>
              <input type="text" id="apellidoMaterno" name="apellidoMaterno" value="<?= htmlspecialchars($docenteData['apellidoMaterno'] ?? '') ?>">
            </div>

            <div class="field">
              <label>Correo electrónico <span class="required">*</span></label>
              <input type="email" id="correo" name="correo" value="<?= htmlspecialchars($docenteData['correo'] ?? '') ?>" required>
            </div>

            <div class="field">
              <label>Ciudad</label>
              <input type="text" id="ciudadRadicacion" name="ciudadRadicacion" value="<?= htmlspecialchars($docenteData['ciudadRadicacion'] ?? '') ?>">
            </div>

            <div class="field">
              <label>CI <span class="required">*</span></label>
              <input type="text" id="numeroDocumento" name="numeroDocumento" value="<?= htmlspecialchars($docenteData['numeroDocumento'] ?? '') ?>" required>
            </div>

            <div class="field">
              <label>CI Expedido</label>
              <input type="text" id="extension" name="extension" value="<?= htmlspecialchars($docenteData['extension'] ?? '') ?>">
            </div>

            <div class="field">
              <label>Dirección</label>
              <input type="text" id="direccion" name="direccion" value="<?= htmlspecialchars($docenteData['direccion'] ?? '') ?>">
            </div>

            <div class="field">
              <label>Teléfono <span class="required">*</span></label>
              <input type="tel" id="telefono" name="telefono" value="<?= htmlspecialchars($docenteData['telefono'] ?? '') ?>" required>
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
              <label>Fecha Nacimiento</label>
              <input type="date" id="fechaNacimiento" name="fechaNacimiento" value="<?= htmlspecialchars($docenteData['fechaNacimiento'] ?? '') ?>">
            </div>

            <div class="field">
              <label>Género</label>
              <select id="genero" name="genero">
                <option value="Masculino" <?= (isset($docenteData['genero']) && $docenteData['genero'] === 'Masculino') ? 'selected' : '' ?>>Masculino</option>
                <option value="Femenino" <?= (isset($docenteData['genero']) && $docenteData['genero'] === 'Femenino') ? 'selected' : '' ?>>Femenino</option>
                <option value="Otro"      <?= (isset($docenteData['genero']) && $docenteData['genero'] === 'Otro') ? 'selected' : '' ?>>Otro</option>
              </select>
            </div>

            <div class="field checkbox-field">
              <label>
                <input
                  type="checkbox"
                  id="facturacion"
                  name="facturacion"
                  value="1"
                  <?= (!empty($docenteData['facturacion'])) ? 'checked' : '' ?>
                >
                ¿Usted emite factura?
              </label>
            </div>
          </div>

        </div>
      </div>

      <!-- BOTONES -->
      <div class="modal-actions">
        <button type="button" class="btn-cancel" id="closeModalBtn">Cancelar</button>
        <button type="submit" class="btn-confirm" id="submitBtn">Guardar</button>
      </div>

      <!-- Mensajes de respuesta -->
      <div id="formMessage" class="form-message"></div>
    </form>
  </div>
</div>
