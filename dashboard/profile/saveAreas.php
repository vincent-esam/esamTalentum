<?php
header('Content-Type: application/json');
session_start();

// Verificar sesión y rol docente
if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 4) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}
require __DIR__ . '/../../config/database.php';

// Capturar datos
$idDocente = intval($_POST['idDocente'] ?? 0);
$newAreas = isset($_POST['areas']) ? array_map('intval', (array) $_POST['areas']) : [];

if ($idDocente <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID de docente inválido']);
    exit;
}

try {
    // Insertar solo las nuevas áreas (sin eliminar existentes)
    $checkStmt = $pdo->prepare(
        "SELECT 1 FROM areas_usuarios WHERE idDocente = :idDocente AND idArea = :idArea"
    );
    $insertStmt = $pdo->prepare(
        "INSERT INTO areas_usuarios (idDocente, idArea) VALUES (:idDocente, :idArea)"
    );

    foreach ($newAreas as $areaId) {
        // verificar que no exista
        $checkStmt->execute(['idDocente' => $idDocente, 'idArea' => $areaId]);
        if (!$checkStmt->fetch()) {
            $insertStmt->execute(['idDocente' => $idDocente, 'idArea' => $areaId]);
        }
    }

    // Obtener lista completa actualizada de áreas
    $stmt = $pdo->prepare(
        "SELECT a.idArea, a.nombre
         FROM areas_usuarios au
         JOIN areas a ON au.idArea = a.idArea
         WHERE au.idDocente = :idDocente
         ORDER BY a.nombre"
    );
    $stmt->execute(['idDocente' => $idDocente]);
    $updated = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(['success' => true, 'areas' => $updated]);
    exit;

} catch (Exception $e) {
    http_response_code(500);
    error_log('saveAreas error: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Error al guardar áreas']);
    exit;
}
