<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
ini_set('display_errors', '0');
ini_set('log_errors', '1');
session_start();

require __DIR__ . '/../../config/database.php';

function respond(bool $success, string $message = '', array $extra = [], int $code = 200): void {
    http_response_code($code);
    echo json_encode(array_merge(['success' => $success, 'message' => $message], $extra), JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['logged_in']) || (int)($_SESSION['role'] ?? 0) !== 4) {
    respond(false, 'No autorizado', [], 401);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Método no permitido', [], 405);
}

$uid = (int)($_SESSION['user_id'] ?? 0);
$id  = (int)($_POST['id'] ?? 0);

if ($uid <= 0 || $id <= 0) respond(false, 'Datos inválidos', [], 400);

try {
    // Verificar que le pertenezca
    $check = $pdo->prepare("
        SELECT 1
        FROM usuarios_estudios
        WHERE idDocente = :uid AND idEstudioSuperior = :id
        LIMIT 1
    ");
    $check->execute(['uid' => $uid, 'id' => $id]);
    if (!$check->fetchColumn()) {
        respond(false, 'No encontrado o sin permiso', [], 404);
    }

    $pdo->beginTransaction();

    $delLink = $pdo->prepare("
        DELETE FROM usuarios_estudios
        WHERE idDocente = :uid AND idEstudioSuperior = :id
    ");
    $delLink->execute(['uid' => $uid, 'id' => $id]);

    $delEdu = $pdo->prepare("DELETE FROM estudiossuperiores WHERE idEstudioSuperior = :id");
    $delEdu->execute(['id' => $id]);

    $pdo->commit();
    respond(true, 'Educación eliminada');

} catch (Throwable $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    error_log("deleteEducation error: " . $e->getMessage());
    respond(false, 'Error del servidor', [], 500);
}
