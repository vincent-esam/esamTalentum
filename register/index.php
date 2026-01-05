<?php
// DEBUG: activa para ver errores mientras pruebas. Quita estas 3 líneas en producción.
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

session_start();
require '../config/database.php';

// Listados para selects
$queryProfesiones = "SELECT idProfesion, nombreProfesion FROM profesiones";
$stmtProfesiones = $pdo->query($queryProfesiones);
$profesiones = $stmtProfesiones->fetchAll(PDO::FETCH_ASSOC);

$queryPaises = "SELECT idPais, nombre FROM paises";
$stmtPaises = $pdo->query($queryPaises);
$paises = $stmtPaises->fetchAll(PDO::FETCH_ASSOC);

// Inicializar variables
$errors = [];
$usuario = '';
$password = '';
$nombres = '';
$apellidoPaterno = '';
$apellidoMaterno = '';
$correo = '';
$documento = '';
$ciudadRadicacion = '';
$idPais = '';
$idProfesion = '';
$telefono = '';
$diaNacimiento = '';
$mesNacimiento = '';
$anioNacimiento = '';
$profileImagePath = '';
$facturacion = 0;

// Rutas por defecto
$defaultFoto = '../assets/images/perfil-docente-pordefecto.png';
$uploadDir = __DIR__ . '/../uploads/profiles/';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        // Recoger y sanitizar
        $usuario = trim($_POST['usuario'] ?? '');
        $password = $_POST['password'] ?? '';
        $nombres = trim($_POST['nombres'] ?? '');
        $apellidoPaterno = trim($_POST['apellidoPaterno'] ?? '');
        $apellidoMaterno = trim($_POST['apellidoMaterno'] ?? '');
        $correo = trim($_POST['correo'] ?? '');
        $documento = trim($_POST['documento'] ?? '');
        $ciudadRadicacion = trim($_POST['ciudadRadicacion'] ?? '');
        $idPais = $_POST['idPais'] !== '' ? intval($_POST['idPais']) : null;
        $idProfesion = $_POST['idProfesion'] !== '' ? intval($_POST['idProfesion']) : null;
        $telefono = trim($_POST['telefono'] ?? '');
        $diaNacimiento = $_POST['diaNacimiento'] ?? '';
        $mesNacimiento = $_POST['mesNacimiento'] ?? '';
        $anioNacimiento = $_POST['anioNacimiento'] ?? '';

        // Facturacion (hidden + checkbox pattern)
        $facturacion = (isset($_POST['facturacion']) && ($_POST['facturacion'] === '1' || $_POST['facturacion'] === 1)) ? 1 : 0;

        // Construir fechaNacimiento si vienen los 3
        $fechaNacimiento = null;
        if ($anioNacimiento && $mesNacimiento && $diaNacimiento) {
            $m = str_pad((string)$mesNacimiento, 2, '0', STR_PAD_LEFT);
            $d = str_pad((string)$diaNacimiento, 2, '0', STR_PAD_LEFT);
            if (checkdate((int)$m, (int)$d, (int)$anioNacimiento)) {
                $fechaNacimiento = sprintf('%04d-%02d-%02d', (int)$anioNacimiento, (int)$m, (int)$d);
            } else {
                $errors[] = 'La fecha de nacimiento no es válida.';
            }
        }

        // Validaciones básicas
        if ($usuario === '' || $correo === '' || $password === '' || $documento === '') {
            $errors[] = 'Los campos Usuario, Correo, Contraseña y Documento de identidad son obligatorios.';
        }

        if ($correo && !filter_var($correo, FILTER_VALIDATE_EMAIL)) {
            $errors[] = 'El correo no tiene un formato válido.';
        }

        // Verificar unicidad usuario
        if (empty($errors)) {
            $stmt = $pdo->prepare("SELECT COUNT(*) FROM docentes WHERE usuario = ?");
            $stmt->execute([$usuario]);
            if ($stmt->fetchColumn() > 0) {
                $errors[] = 'El usuario ya está registrado.';
            }
        }

        // Verificar unicidad correo
        if (empty($errors)) {
            $stmt = $pdo->prepare("SELECT COUNT(*) FROM docentes WHERE correo = ?");
            $stmt->execute([$correo]);
            if ($stmt->fetchColumn() > 0) {
                $errors[] = 'El correo ya está registrado.';
            }
        }

        // Obtener role_id
        if (empty($errors)) {
            $r = $pdo->prepare("SELECT idRol FROM roles WHERE nombreRol = 'docente' LIMIT 1");
            $r->execute();
            $role_id = $r->fetchColumn();
            if (!$role_id) {
                $errors[] = 'No se encontró el rol "docente" en la base de datos.';
            }
        }

        // Procesar subida de imagen (input name="fotografia")
        $fotografia = $_FILES['fotografia'] ?? null;
        $profileImagePath = $defaultFoto; // valor por defecto
        if ($fotografia && is_array($fotografia) && $fotografia['error'] === UPLOAD_ERR_OK) {
            if (!is_dir($uploadDir) && !mkdir($uploadDir, 0755, true)) {
                $errors[] = 'No se pudo crear la carpeta de subidas.';
            } else {
                $tmpName = $fotografia['tmp_name'];
                $ext = strtolower(pathinfo($fotografia['name'], PATHINFO_EXTENSION));
                if (!in_array($ext, ['jpg', 'jpeg', 'png', 'gif'], true)) {
                    $errors[] = 'Formato de imagen no permitido. Usa jpg, png o gif.';
                } else {
                    $basename = bin2hex(random_bytes(8));
                    $filename = $basename . '.' . $ext;
                    $destination = $uploadDir . $filename;
                    if (move_uploaded_file($tmpName, $destination)) {
                        // ruta relativa que guardamos en DB
                        $profileImagePath = 'uploads/profiles/' . $filename;
                    } else {
                        $errors[] = 'Error al mover la imagen subida.';
                    }
                }
            }
        }

        // Insertar en DB si sin errores
        if (empty($errors)) {
            $password_hash = password_hash($password, PASSWORD_DEFAULT);

            $insertUser = $pdo->prepare("
                INSERT INTO docentes (
                    usuario, password, nombres, apellidoPaterno, apellidoMaterno,
                    correo, numeroDocumento, ciudadRadicacion, idPais, idProfesion,
                    telefono, fechaNacimiento, fotografia, idRol, aniosDocencia, facturacion
                ) VALUES (
                    :usuario, :password, :nombres, :apellidoPaterno, :apellidoMaterno,
                    :correo, :numeroDocumento, :ciudadRadicacion, :idPais, :idProfesion,
                    :telefono, :fechaNacimiento, :fotografia, :role_id, 0, :facturacion
                )
            ");

            $insertUser->execute([
                'usuario' => $usuario,
                'password' => $password_hash,
                'nombres' => $nombres,
                'apellidoPaterno' => $apellidoPaterno,
                'apellidoMaterno' => $apellidoMaterno,
                'correo' => $correo,
                'numeroDocumento' => $documento,
                'ciudadRadicacion' => $ciudadRadicacion,
                'idPais' => $idPais,
                'idProfesion' => $idProfesion,
                'telefono' => $telefono,
                'fechaNacimiento' => $fechaNacimiento,
                'fotografia' => $profileImagePath,
                'role_id' => $role_id,
                'facturacion' => $facturacion,
            ]);

            $user_id = $pdo->lastInsertId();
            header('Location: ../login/?registered=1');
            exit;
        }
    } catch (PDOException $ex) {
        error_log("DB ERROR: " . $ex->getMessage());
        $errors[] = 'Error en la base de datos: ' . $ex->getMessage();
    } catch (Exception $ex) {
        error_log("ERROR: " . $ex->getMessage());
        $errors[] = 'Error: ' . $ex->getMessage();
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Registrate | Sistema de Docentes ESAM</title>
    <link rel="stylesheet" href="../styles/register.css">
</head>
<body>
    <main class="login-container">
        <div class="login-container">
            <div class="register-box">
                <h1 class="login-title">Formulario de Registro</h1>

                <?php if (!empty($errors)): ?>
                    <ul class="error-list">
                        <?php foreach ($errors as $e): ?>
                            <li class="login-error"><?= htmlspecialchars($e) ?></li>
                        <?php endforeach; ?>
                    </ul>
                <?php endif; ?>

                <form action="index.php" method="POST" class="login-form" enctype="multipart/form-data">
                    <div style="margin-top: 15px; text-align: center; margin-bottom: 15px;">
                        <img id="profilePreview" src="<?= htmlspecialchars($profileImagePath ?: $defaultFoto) ?>"
                             alt="Previsualización" width="100" height="100"
                             style="border: 1px solid #ccc; border-radius: 8px; object-fit: cover;" />
                        <input type="file" name="fotografia" id="profileImageInput" accept="image/*" />
                    </div>

                    <input type="text" name="usuario" placeholder="Usuario" value="<?= htmlspecialchars($usuario) ?>" class="login-input" required />

                    <div class="form-group input__group">
                        <div class="password-group" style="position:relative;">
                            <input type="password" id="password" name="password" placeholder="Ingrese su contraseña" required>
                            <button type="button" class="toggle-pass" aria-label="Mostrar contraseña"
                                style="position:absolute; top:50%; right:1rem; transform:translateY(-50%); background:none; border:none; padding:0; cursor:pointer;">
                                <svg viewBox="0 0 18.83105 12.87469" width="20" height="20" id="eyeClosed"><path d="M18.55371,5.77533C17.5166,4.561,13.791.6,9.415.6A8.26832,8.26832,0,0,0,6.6322,1.116l.78461.78454A7.08766,7.08766,0,0,1,9.415,1.6c3.627,0,6.84277,3.11474,8.09277,4.5A17.8194,17.8194,0,0,1,14.372,8.85577l.71374.71369a19.0434,19.0434,0,0,0,3.468-3.14423L18.83105,6.1Z"></path><path d="M13.26428,9.52747,11.33307,7.55786,7.97455,4.13263,6.22418,2.34747l-.73651-.7511L3.92242,0l-.714.70007L4.577,2.09583A18.45961,18.45961,0,0,0,.27734,5.77533L0,6.1l.27734.32519C1.31445,7.6391,5.03809,11.6,9.415,11.6a8.74763,8.74763,0,0,0,3.63623-.86164l2.09467,2.13629.714-.70007-1.873-1.91028ZM1.32324,6.1a17.94969,17.94969,0,0,1,3.971-3.27271L7.34,4.91376A2.46694,2.46694,0,0,0,7.6424,7.75452a2.2748,2.2748,0,0,0,2.96307.4895l1.70026,1.734C6.54523,12.57184,1.32324,6.1,1.32324,6.1Z"></path></svg>
                                <svg viewBox="0 0 18.83105 11" width="20" height="20" id="eyeOpen" style="display:none;"><ellipse cx="9.41549" cy="5.5" rx="2.37411" ry="2.49117"></ellipse><path d="M9.41553,11C5.03809,11,1.31445,7.03906.27734,5.82471L0,5.5l.27734-.32471C1.31445,3.96143,5.03809,0,9.41553,0,13.791,0,17.5166,3.96094,18.55371,5.17529L18.83105,5.5l-.27734.32471C17.5166,7.03906,13.791,11,9.41553,11ZM1.32324,5.5C2.57275,6.88477,5.78857,10,9.41553,10c3.62646,0,6.84228-3.11523,8.09228-4.5C16.25781,4.11475,13.042,1,9.41553,1,5.78857,1,2.57275,4.11475,1.32324,5.5Z"></path></svg>
                            </button>
                        </div>
                    </div>

                    <input type="text" name="nombres" placeholder="Nombres" value="<?= htmlspecialchars($nombres) ?>" class="login-input" required />
                    <input type="text" name="apellidoPaterno" placeholder="Apellido Paterno" value="<?= htmlspecialchars($apellidoPaterno) ?>" class="login-input" required />
                    <input type="text" name="apellidoMaterno" placeholder="Apellido Materno" value="<?= htmlspecialchars($apellidoMaterno) ?>" class="login-input" />
                    <input type="email" name="correo" placeholder="Correo" value="<?= htmlspecialchars($correo) ?>" class="login-input" required />
                    <input type="text" name="documento" placeholder="Documento de identidad" value="<?= htmlspecialchars($documento) ?>" class="login-input" required />
                    <input type="text" name="ciudadRadicacion" placeholder="Ciudad de Radicación" value="<?= htmlspecialchars($ciudadRadicacion) ?>" class="login-input" required />

                    <div class="form-group input__group">
                        <div class="country-select-group">
                            <select class="country-select" name="idPais" id="idPais" required>
                                <option value="">Seleccionar País</option>
                                <?php foreach ($paises as $pais): ?>
                                    <option value="<?= $pais['idPais'] ?>" <?= ($idPais == $pais['idPais']) ? 'selected' : '' ?>>
                                        <?= htmlspecialchars($pais['nombre']) ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                    </div>
<div class="country-selectt-group" style="position: relative;">
  <input 
    type="text"
    class="country-selectt"
    id="idProfesionInput"
    placeholder="Escribe o selecciona una profesión"
  >
  <ul id="profesionSuggestions" class="suggestions hidden"></ul>
  <input type="hidden" name="idProfesion" id="idProfesionHidden">
</div>

<script>
    const profesiones = <?= json_encode($profesiones) ?>; // [{idProfesion:1, nombreProfesion:'Ing. Sistemas'}, ...]

const input = document.getElementById('idProfesionInput');
const suggestions = document.getElementById('profesionSuggestions');
const hidden = document.getElementById('idProfesionHidden');

input.addEventListener('input', () => {
  const term = input.value.toLowerCase();
  suggestions.innerHTML = '';
  if (!term) {
    suggestions.classList.add('hidden');
    hidden.value = '';
    return;
  }

  const results = profesiones.filter(p => p.nombreProfesion.toLowerCase().includes(term));
  
  results.forEach(p => {
    const li = document.createElement('li');
    li.textContent = p.nombreProfesion;
    li.addEventListener('click', () => {
      input.value = p.nombreProfesion;
      hidden.value = p.idProfesion; // guardamos el ID real
      suggestions.classList.add('hidden');
    });
    suggestions.appendChild(li);
  });

  suggestions.classList.remove('hidden');
});

// Ocultar lista al hacer click fuera
document.addEventListener('click', e => {
  if (!input.contains(e.target) && !suggestions.contains(e.target)) {
    suggestions.classList.add('hidden');
  }
});

</script>


                    <input type="text" name="telefono" placeholder="Numero de contacto" class="login-input" id="telefono" value="<?= htmlspecialchars($telefono) ?>" />

                    <label class="label-text">Fecha de nacimiento</label>
                    <div class="form-date-row">
                        <div class="form-date">
                            <select class="date-select" id="diaNacimiento" name="diaNacimiento" required>
                                <option value="">Día</option>
                                <?php for ($i = 1; $i <= 31; $i++): ?>
                                    <option value="<?= $i ?>" <?= ($diaNacimiento == $i) ? 'selected' : '' ?>><?= $i ?></option>
                                <?php endfor; ?>
                            </select>
                        </div>
                        <div class="form-date">
                            <select class="date-select" id="mesNacimiento" name="mesNacimiento" required>
                                <option value="">Mes</option>
                                <?php for ($i = 1; $i <= 12; $i++): ?>
                                    <option value="<?= $i ?>" <?= ($mesNacimiento == $i) ? 'selected' : '' ?>><?= $i ?></option>
                                <?php endfor; ?>
                            </select>
                        </div>
                        <div class="form-date">
                            <select class="date-select" id="anioNacimiento" name="anioNacimiento" required>
                                <option value="">Año</option>
                                <?php for ($i = 1950; $i <= 2025; $i++): ?>
                                    <option value="<?= $i ?>" <?= ($anioNacimiento == $i) ? 'selected' : '' ?>><?= $i ?></option>
                                <?php endfor; ?>
                            </select>
                        </div>
                    </div>

                    <!-- Facturación: hidden + checkbox -->
                    <div class="form-group" style="margin-top: .5rem;">
                        <input type="hidden" name="facturacion" value="0">
                        <label style="display:flex; align-items:center; gap:.5rem;">
                            <input type="checkbox" name="facturacion" id="facturacion" value="1" <?= ($facturacion == 1) ? 'checked' : '' ?>>
                            <span>¿Usted cuenta con registro vigente en Impuestos Nacionales para la emisión de facturas en Bolivia?</span>
                        </label>
                        <p class="small-muted">Marca si emites facturas .</p>
                    </div>

                    <button type="submit" class="register-button">Registrarse</button>
                </form>

                <p class="register-message">
                    ¿Ya tienes una cuenta?
                    <a href="../login/" class="register-link">Iniciar Sesion</a>
                </p>
            </div>
        </div>
    </main>

<script>
    // Toggle password
    const toggleBtn = document.querySelector('.toggle-pass');
    const pwdInput = document.getElementById('password');
    const eyeOpen = document.getElementById('eyeOpen');
    const eyeClosed = document.getElementById('eyeClosed');
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const isHidden = pwdInput.type === 'password';
            pwdInput.type = isHidden ? 'text' : 'password';
            eyeClosed.style.display = isHidden ? 'none' : 'block';
            eyeOpen.style.display = isHidden ? 'block' : 'none';
        });
    }

    // Preview de imagen antes de enviar
    const inputImg = document.getElementById('profileImageInput');
    const previewImg = document.getElementById('profilePreview');
    if (inputImg) {
        inputImg.addEventListener('change', () => {
            const file = inputImg.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = e => previewImg.src = e.target.result;
            reader.readAsDataURL(file);
        });
    }
</script>
</body>
</html>
