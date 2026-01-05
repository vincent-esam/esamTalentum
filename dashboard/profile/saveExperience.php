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
$university = trim($_POST['university'] ?? '');
$materia = trim($_POST['materia'] ?? '');
$calidad = $_POST['calidad_id'] ?? null;
$inicioEl = $_POST['inicioEl'] ?? null;
$finEl = $_POST['finEl'] ?? null;
$current = $_POST['current'] ?? null;

// 3. Validación básica
$errors = [];
if ($university === '')
    $errors[] = 'La universidad es obligatoria.';
if ($materia === '')
    $errors[] = 'La materia es obligatoria.';
if ($inicioEl === '')
    $errors[] = 'La fecha de inicio es obligatoria.';

if ($errors) {
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

if ($current === 1) {
    $finEl = null;
}

$sql = "INSERT INTO experienciadocente
    (materia, idCalidadInvitacion, universidad, inicioEl, concluidoEl, esActual)
  VALUES
    (:materia, :idCalidadInvitacion, :universidad, :inicioEl, :concluidoEl, :esActual)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    'materia' => $materia,
    'idCalidadInvitacion' => $calidad,
    'universidad' => $university,
    'inicioEl' => $inicioEl,
    'concluidoEl' => $finEl,
    'esActual' => $current,
]);
$id = $pdo->lastInsertId();

$sql = "INSERT INTO usuario_experienciadocente
    (idDocente, idExperienciaDocente)
  VALUES
    (:idDocente, :idExperienciaDocente)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    'idDocente' => $user_id,
    'idExperienciaDocente' => $id,
]);

// 5. Devolver datos insertados para AJAX
$experience = [
    'id' => $id,
    'universidad' => $university,
    'materia' => $materia,
    'calidad' => $calidad,
    'inicioEl' => $inicioEl,
    'concluidoEl' => $finEl,
    'current' => $current,
];

echo json_encode(['success' => true, 'experience' => $experience]);
