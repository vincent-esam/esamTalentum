<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
ini_set('display_errors', '0');
ini_set('log_errors', '1');
session_start();
require_once __DIR__ . '/../../config/database.php';

function respond(bool $success, string $message, array $extra = [], int $code = 200): void {
    http_response_code($code);
    echo json_encode(array_merge(['success'=>$success,'message'=>$message], $extra), JSON_UNESCAPED_UNICODE);
    exit;
}

if (empty($_SESSION['logged_in']) || (int)($_SESSION['role'] ?? 0) !== 4) {
    respond(false, 'No autorizado', [], 401);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(false, 'Método no permitido', [], 405);
}


$user_id = (int)($_SESSION['user_id'] ?? 0);
$idExperienciaLaboral = isset($_POST['idExperienciaLaboral']) ? (int)$_POST['idExperienciaLaboral'] : 0;
if ($user_id <= 0 || $idExperienciaLaboral <= 0) respond(false, 'Datos inválidos', [], 400);

try {
    // Verificar pertenencia y obtener referencia
    $check = $pdo->prepare("
        SELECT el.idReferencia
        FROM usuario_experiencias ue
        INNER JOIN experiencialaboral el ON ue.idExperienciaLaboral = el.idExperienciaLaboral
        WHERE ue.idDocente = :uid AND ue.idExperienciaLaboral = :eid
        LIMIT 1
    ");
    $check->execute([':uid'=>$user_id, ':eid'=>$idExperienciaLaboral]);
    $row = $check->fetch(PDO::FETCH_ASSOC);
    if (!$row) respond(false, 'No encontrado o no tienes permiso', [], 404);

    $idReferencia = $row['idReferencia'] !== null ? (int)$row['idReferencia'] : null;

    $pdo->beginTransaction();

    // 1) borrar relación
    $delLink = $pdo->prepare("
        DELETE FROM usuario_experiencias 
        WHERE idDocente = :uid AND idExperienciaLaboral = :eid
    ");
    $delLink->execute([':uid'=>$user_id, ':eid'=>$idExperienciaLaboral]);

    // 2) borrar experiencia
    $delExp = $pdo->prepare("
        DELETE FROM experiencialaboral 
        WHERE idExperienciaLaboral = :eid
    ");
    $delExp->execute([':eid'=>$idExperienciaLaboral]);

    // 3) borrar referencia (opcional)
    // Solo si existe y no está usada por otra experiencia (para no romper datos compartidos)
    if ($idReferencia) {
        $count = $pdo->prepare("SELECT COUNT(*) FROM experiencialaboral WHERE idReferencia = :rid");
        $count->execute([':rid'=>$idReferencia]);
        $usos = (int)$count->fetchColumn();
        if ($usos === 0) {
            $delRef = $pdo->prepare("DELETE FROM referencias WHERE idReferencia = :rid");
            $delRef->execute([':rid'=>$idReferencia]);
        }
    }

    $pdo->commit();
    respond(true, 'Experiencia eliminada');

} catch (Throwable $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    error_log("deleteExperienceLaboral error: " . $e->getMessage());
    respond(false, 'Error del servidor al eliminar experiencia', [], 500);
}
