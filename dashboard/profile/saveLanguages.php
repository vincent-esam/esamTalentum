<?php
header('Content-Type: application/json');
session_start();

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}

require __DIR__ . '/../../config/database.php';
$user_id = $_SESSION['user_id']; // usuarios.id

// 2. Recibir datos POST
$idioma = trim($_POST['idioma_id'] ?? '');
$lectura = $_POST['lectura'] ?? null;
$escritura = $_POST['escritura'] ?? null;
$oral = $_POST['oral'] ?? null;
$escucha = $_POST['escucha'] ?? null;

// 3. Validación básica
$errors = [];
if ($idioma === '')
    $errors[] = 'El idioma es obligatorio.';
if ($lectura === '')
    $errors[] = 'La lectura es obligatoria.';
if ($escritura === '')
    $errors[] = 'La escritura es obligatoria.';
if ($oral === '')
    $errors[] = 'El oral es obligatorio.';
if ($escucha === '')
    $errors[] = 'La escucha es obligatoria.';

if ($errors) {
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

$sql = "INSERT INTO idiomas_docente
    (idDocente, idIdioma, lectura, escritura, oral, escucha)
  VALUES
    (:idDocente, :idIdioma, :lectura, :escritura, :oral, :escucha)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    'idDocente' => $user_id,
    'idIdioma' => $idioma,
    'lectura' => $lectura,
    'escritura' => $escritura,
    'oral' => $oral,
    'escucha' => $escucha,
]);
$id = $pdo->lastInsertId();

// 5. Devolver datos insertados para AJAX
$language = [
    'id' => $id,
    'idioma' => $idioma,
    'lectura' => $lectura,
    'escritura' => $escritura,
    'oral' => $oral,
    'escucha' => $escucha,
];

echo json_encode(['success' => true, 'language' => $language]);
