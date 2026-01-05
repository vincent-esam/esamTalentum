<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

session_start();


require __DIR__ . '/../../config/database.php';

function jexit(int $code, array $payload): void {
    http_response_code($code);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

try {
    // Auth
    if (empty($_SESSION['logged_in']) || (int)($_SESSION['role'] ?? 0) !== 4) {
        jexit(401, ['success' => false, 'message' => 'No autorizado']);
    }

    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        jexit(405, ['success' => false, 'message' => 'Método no permitido']);
    }

    // DB (ajusta si tu ruta difiere)
    require __DIR__ . '/../../config/database.php';
    if (!isset($pdo)) {
        jexit(500, ['success' => false, 'message' => 'No se pudo inicializar la conexión PDO']);
    }

    $user_id = (int)($_SESSION['user_id'] ?? 0);
    if ($user_id <= 0) {
        jexit(400, ['success' => false, 'message' => 'Sesión inválida (user_id)']);
    }

    // Inputs
    $nombreEmpresa = trim((string)($_POST['nombreEmpresa'] ?? ''));
    $cargo         = trim((string)($_POST['cargo'] ?? ''));
    $ciudad        = trim((string)($_POST['ciudad'] ?? ''));
    $idPais        = isset($_POST['idPais']) && $_POST['idPais'] !== '' ? (int)$_POST['idPais'] : null;
    $fechaInicio   = trim((string)($_POST['fechaInicio'] ?? ''));
    $fechaFinal    = trim((string)($_POST['fechaFinal'] ?? ''));
    $descripcion   = trim((string)($_POST['descripcion'] ?? ''));

    $esActual = isset($_POST['esActual']) && $_POST['esActual'] == '1';
    if ($esActual) $fechaFinal = '';

    $refNombreCompleto = trim((string)($_POST['refNombreCompleto'] ?? ''));
    $refCargo          = trim((string)($_POST['refCargo'] ?? ''));
    $refNumeroContacto = trim((string)($_POST['refNumeroContacto'] ?? ''));

    // Validación mínima
    $errors = [];
    if ($nombreEmpresa === '') $errors[] = 'Empresa es obligatoria';
    if ($cargo === '') $errors[] = 'Cargo es obligatorio';
    if ($fechaInicio === '') $errors[] = 'Fecha inicio es obligatoria';
    if ($fechaInicio !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $fechaInicio)) $errors[] = 'Fecha inicio inválida';

    if ($fechaFinal !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $fechaFinal)) $errors[] = 'Fecha final inválida';

    if ($fechaInicio !== '' && $fechaFinal !== '' && $fechaFinal < $fechaInicio) {
        $errors[] = 'Fecha final no puede ser menor a la fecha inicio';
    }

    if ($errors) {
        jexit(422, ['success' => false, 'message' => implode(', ', $errors)]);
    }

    // Transacción
    $pdo->beginTransaction();

    // 1) Insert referencia (opcional)
    $idReferencia = null;
    $tieneRef = ($refNombreCompleto !== '' || $refCargo !== '' || $refNumeroContacto !== '');
    if ($tieneRef) {
        $stmtRef = $pdo->prepare("
            INSERT INTO referencias (nombreCompleto, cargo, numeroContacto)
            VALUES (:nombreCompleto, :cargo, :numeroContacto)
        ");
        $stmtRef->execute([
            ':nombreCompleto'  => $refNombreCompleto !== '' ? $refNombreCompleto : null,
            ':cargo'           => $refCargo !== '' ? $refCargo : null,
            ':numeroContacto'  => $refNumeroContacto !== '' ? $refNumeroContacto : null,
        ]);
        $idReferencia = (int)$pdo->lastInsertId();
    }

    // 2) Insert experiencialaboral
    $stmtExp = $pdo->prepare("
        INSERT INTO experiencialaboral
            (nombreEmpresa, cargo, ciudad, fechaInicio, fechaFinal, descripcion, idPais, idReferencia)
        VALUES
            (:nombreEmpresa, :cargo, :ciudad, :fechaInicio, :fechaFinal, :descripcion, :idPais, :idReferencia)
    ");

    $stmtExp->execute([
        ':nombreEmpresa' => $nombreEmpresa,
        ':cargo'         => $cargo,
        ':ciudad'        => $ciudad !== '' ? $ciudad : null,
        ':fechaInicio'   => $fechaInicio,
        ':fechaFinal'    => $fechaFinal !== '' ? $fechaFinal : null,
        ':descripcion'   => $descripcion !== '' ? $descripcion : null,
        ':idPais'        => $idPais,
        ':idReferencia'  => $idReferencia,
    ]);

    $idExperienciaLaboral = (int)$pdo->lastInsertId();

    // 3) Vincular con usuario_experiencias
    $stmtLink = $pdo->prepare("
        INSERT INTO usuario_experiencias (idDocente, idExperienciaLaboral)
        VALUES (:idDocente, :idExperienciaLaboral)
    ");
    $stmtLink->execute([
        ':idDocente' => $user_id,
        ':idExperienciaLaboral' => $idExperienciaLaboral
    ]);

    $pdo->commit();

    jexit(200, [
        'success' => true,
        'message' => 'Experiencia guardada correctamente',
        'idExperienciaLaboral' => $idExperienciaLaboral
    ]);

} catch (Throwable $e) {
    if (isset($pdo) && $pdo instanceof PDO && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    error_log("saveExperienceLaboral.php ERROR: " . $e->getMessage());
    jexit(500, [
        'success' => false,
        'message' => 'Error del servidor (saveExperienceLaboral). Revisa el log.',
        'debug' => 'Revisar error_log de PHP/Apache'
    ]);
}
