<?php
// public/upload-files/upload.php
header('Content-Type: application/json');
session_start();

// 1. Verificar sesión y rol docente
if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}

require __DIR__ . '/../../config/database.php';

// 2. Validar datos recibidos
$idDocente = intval($_POST['user_id'] ?? 0);
$tipo = trim($_POST['tipo'] ?? '');
if ($idDocente <= 0 || $tipo === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Datos inválidos']);
    exit;
}

// 3. Obtener idTipo_archivo según el nombre de tipo
$stmt = $pdo->prepare(
    'SELECT id_ta FROM tipo_archivo WHERE tipo = :tipo'
);
$stmt->execute(['tipo' => $tipo]);
$typeRow = $stmt->fetch(PDO::FETCH_ASSOC);
if (!$typeRow) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Categoría de archivo desconocida']);
    exit;
}
$idTipo = intval($typeRow['id_ta']);

// 4. Procesar archivo subido
if (!isset($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Error al recibir el archivo']);
    exit;
}

$file = $_FILES['file'];
$tmpPath = $file['tmp_name'];
$origName = $file['name'];
$extension = strtolower(pathinfo($origName, PATHINFO_EXTENSION));

// Validar extensiones permitidas
$allowedExt = ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx'];
if (!in_array($extension, $allowedExt, true)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Formato no permitido']);
    exit;
}

// Directorio destino
$uploadDir = __DIR__ . '/../../uploads/docenteUploads/';
if (!is_dir($uploadDir) && !mkdir($uploadDir, 0755, true)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'No se pudo crear carpeta de destino']);
    exit;
}

// Generar nombre único y mover archivo
$basename = bin2hex(random_bytes(8));
$filename = $basename . '.' . $extension;
$destination = $uploadDir . $filename;
if (!move_uploaded_file($tmpPath, $destination)) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'No se pudo guardar el archivo']);
    exit;
}

// Ruta relativa para BD
$relPath = '/uploads/docenteUploads/' . $filename;

// 5. Insertar registro en la BD
try {
    $sql = "INSERT INTO archivos_docentes
            (idDocente, nombre_archivo, ruta_archivo, idTipo_archivo)
            VALUES (:idDoc, :name, :path, :type)";
    $insert = $pdo->prepare($sql);
    $insert->execute([
        'idDoc' => $idDocente,
        'name' => $origName,
        'path' => $relPath,
        'type' => $idTipo
    ]);
    echo json_encode(['success' => true]);
} catch (Exception $e) {
    // Eliminar archivo si la inserción falla
    @unlink($destination);
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error al guardar en base de datos']);
}