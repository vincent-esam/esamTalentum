<?php
// public/upload-files/editFile.php
header('Content-Type: application/json');
session_start();
if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}
require __DIR__ . '/../../config/database.php';

$id = intval($_POST['fileId'] ?? 0);
$newName = trim($_POST['nombre_archivo'] ?? '');
$tipo = trim($_POST['tipo'] ?? '');

if ($id <= 0 || $newName === ' ' || $tipo === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Datos inválidos']);
    exit;
}

// Obtener idTipo_archivo
$stmt = $pdo->prepare("SELECT idTipo_archivo FROM tipo_archivo WHERE tipo = :tipo");
$stmt->execute(['tipo' => $tipo]);
$row = $stmt->fetch(PDO::FETCH_ASSOC);
if (!$row) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Categoría desconocida']);
    exit;
}
$idTipo = intval($row['idTipo_archivo']);

// Actualizar DB
$upd = $pdo->prepare("
  UPDATE archivos_docentes
     SET nombre_archivo = :name,
         idTipo_archivo = :type
   WHERE id_ad = :id
");
$upd->execute(['name' => $newName, 'type' => $idTipo, 'id' => $id]);

echo json_encode(['success' => true]);