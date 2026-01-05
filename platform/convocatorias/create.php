<?php
session_start();
header('Content-Type: application/json');

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}

require __DIR__ . '/../../config/database.php';

$titulo = trim($_POST['titulo'] ?? '');
$descripcion = trim($_POST['descripcion'] ?? '');
$requisitos = trim($_POST['requisitos'] ?? '');
$fechaInicio = $_POST['fechaInicio'] ?? '';
$fechaFinal = $_POST['fechaFinal'] ?? '';
$idArea = intval($_POST['area'] ?? 0);
$idSector = intval($_POST['sector'] ?? 0);
$urlFormulario = trim($_POST['urlFormulario'] ?? '');
$link = bin2hex(random_bytes(16));

$errors = [];
if ($titulo === '')
    $errors[] = 'El título es obligatorio.';
if ($fechaInicio === '')
    $errors[] = 'La fecha de inicio es obligatoria.';
if ($fechaFinal === '')
    $errors[] = 'La fecha de fin es obligatoria.';
if ($idArea <= 0)
    $errors[] = 'Debes seleccionar un área.';

$imgPath = null;
if (!empty($_FILES['imagenPortada']['name'])) {
    if ($_FILES['imagenPortada']['error'] === UPLOAD_ERR_OK) {
        $ext = strtolower(pathinfo($_FILES['imagenPortada']['name'], PATHINFO_EXTENSION));
        $allowed = ['jpg', 'jpeg', 'png', 'gif'];
        if (!in_array($ext, $allowed, true)) {
            $errors[] = 'Formato de imagen no válido.';
        } else {
            $uploadDir = __DIR__ . '/../../uploads/convocatorias/';
            if (!is_dir($uploadDir) && !mkdir($uploadDir, 0755, true)) {
                $errors[] = 'Error al crear carpeta de subida.';
            } else {
                $fileName = 'conv_' . time() . '_' . bin2hex(random_bytes(5)) . '.' . $ext;
                $dest = $uploadDir . $fileName;
                if (move_uploaded_file($_FILES['imagenPortada']['tmp_name'], $dest)) {
                    $imgPath = 'uploads/convocatorias/' . $fileName;
                } else {
                    $errors[] = 'Error al guardar la imagen.';
                }
            }
        }
    } else {
        $errors[] = 'Error en la subida de la imagen.';
    }
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

// Insertar en BD
try {
    $sql = "INSERT INTO convocatorias (titulo, perfil, requisitos, fechaInicio, fechaFinal, idArea, idSector, formularioExterno, imagenPortada, estado, link)
            VALUES (:titulo, :descripcion, :requisitos, :fi, :ff, :area, :sector, :urlFormulario, :img, 'abierta', :link)";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        'titulo' => $titulo,
        'descripcion' => $descripcion,
        'requisitos' => $requisitos,
        'fi' => $fechaInicio,
        'ff' => $fechaFinal,
        'area' => $idArea,
        'sector' => $idSector,
        'urlFormulario' => $urlFormulario,
        'img' => $imgPath,
        'link' => $link
    ]);

    echo json_encode(['success' => true]);
} catch (Exception $e) {
    http_response_code(500);
    error_log('createConvocatoria error: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Error al crear convocatoria.']);
}
exit;