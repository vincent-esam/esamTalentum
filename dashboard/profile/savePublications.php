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
$publicacion = trim($_POST['publicacion'] ?? '');
$editorial = trim($_POST['editorial'] ?? '');
$tipoPublicacion = $_POST['tipoPublicacion_id'] ?? null;
$pais = $_POST['pais_id'] ?? null;
$fecha = $_POST['fecha'] ?? null;

// 3. Validación básica
$errors = [];
if ($publicacion === '')
    $errors[] = 'La publicación es obligatoria.';
if ($editorial === '')
    $errors[] = 'La editorial es obligatoria.';
if ($tipoPublicacion === '')
    $errors[] = 'El tipo de publicación es obligatorio.';
if ($pais === '')
    $errors[] = 'El país es obligatorio.';
if ($fecha === '')
    $errors[] = 'La fecha es obligatoria.';

if ($errors) {
    echo json_encode(['success' => false, 'errors' => $errors]);
    exit;
}

$sql = "INSERT INTO produccionesintelectuales
    (nombre, enlaceEditorial, idTipoPublicacion, idPais, fecha)
  VALUES
    (:nombre, :enlaceEditorial, :idTipoPublicacion, :idPais, :fecha)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    'nombre' => $publicacion,
    'enlaceEditorial' => $editorial,
    'idTipoPublicacion' => $tipoPublicacion,
    'idPais' => $pais,
    'fecha' => $fecha,
]);
$id = $pdo->lastInsertId();

$sql = "INSERT INTO usuarios_publicacionesintelectuales
    (idDocente, idProduccionIntelectual)
  VALUES
    (:idDocente, :idProduccionIntelectual)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    'idDocente' => $user_id,
    'idProduccionIntelectual' => $id,
]);

// 5. Devolver datos insertados para AJAX
$publication = [
    'id' => $id,
    'nombre' => $publicacion,
    'enlaceEditorial' => $editorial,
    'tipoPublicacion' => $tipoPublicacion,
    'pais' => $pais,
    'fecha' => $fecha,
];

echo json_encode(['success' => true, 'publication' => $publication]);
