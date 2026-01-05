<?php
header('Content-Type: application/json');
session_start();

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}

$titulo = trim($_POST['titulo'] ?? '');
$descripcion = trim($_POST['descripcion'] ?? '');
$requisitos = trim($_POST['requisitos'] ?? '');
$fechaInicio = $_POST['fechaInicio'] ?? '';
$fechaFinal = $_POST['fechaFinal'] ?? '';
$area = intval($_POST['area'] ?? 0);

require __DIR__ . '/../../config/database.php';

$id = intval($_POST['id'] ?? 0);
if ($id <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID de convocatoria inválido']);
    exit;
}

$stmt = $pdo->prepare("SELECT imagenPortada FROM convocatorias WHERE idConvocatoria = :id");
$stmt->execute(['id' => $id]);
$old = $stmt->fetchColumn();

$newPath = null;
if (!empty($_FILES['portada']) && $_FILES['portada']['error'] === UPLOAD_ERR_OK) {
    $tmp = $_FILES['portada']['tmp_name'];
    $name = bin2hex(random_bytes(8)) . '_' . basename($_FILES['portada']['name']);
    $dest = __DIR__ . '/../../uploads/convocatorias/' . $name;

    if (!move_uploaded_file($tmp, $dest)) {
        echo json_encode(['success' => false, 'message' => 'Error al guardar la imagen']);
        exit;
    }
    $newPath = 'uploads/convocatorias/' . $name;

    if ($old && file_exists(__DIR__ . '/../../' . $old)) {
        @unlink(__DIR__ . '/../../' . $old);
    }
}

$sql = "UPDATE convocatorias SET
           titulo = :titulo,
           perfil = :descripcion,
           requisitos = :requisitos,
           fechaInicio = :fechaInicio,
           fechaFinal = :fechaFinal,
           idArea = :area";
if ($newPath) {
    $sql .= ", imagenPortada = :imagenPortada";
}
$sql .= " WHERE idConvocatoria = :id";

$params = [
    'titulo' => $titulo,
    'descripcion' => $descripcion,
    'requisitos' => $requisitos,
    'fechaInicio' => $fechaInicio,
    'fechaFinal' => $fechaFinal,
    'area' => $area,
    'id' => $id
];
if ($newPath) {
    $params['imagenPortada'] = $newPath;
}

$upd = $pdo->prepare($sql);
$ok = $upd->execute($params);

if ($ok) {
    echo json_encode(['success' => true]);
} else {
    echo json_encode(['success' => false, 'message' => 'No se pudo actualizar']);
}