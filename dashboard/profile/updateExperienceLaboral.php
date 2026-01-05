<?php
header('Content-Type: application/json');
session_start();

if (empty($_SESSION['logged_in']) || ($_SESSION['role'] ?? null) != 4) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}

require __DIR__ . '/../../config/database.php';

$user_id = (int)($_SESSION['user_id'] ?? 0);

// OJO: tu front debe mandar este campo
$idExp = (int)($_POST['idExperienciaLaboral'] ?? 0);

if ($user_id <= 0 || $idExp <= 0) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'ID inválido']);
    exit;
}

// Campos experiencia
$nombreEmpresa = trim($_POST['nombreEmpresa'] ?? '');
$cargo         = trim($_POST['cargo'] ?? '');
$ciudad        = trim($_POST['ciudad'] ?? '');
$fechaInicio   = $_POST['fechaInicio'] ?? null;
$fechaFinal    = $_POST['fechaFinal'] ?? null;
$descripcion   = trim($_POST['descripcion'] ?? '');
$idPais        = ($_POST['idPais'] ?? null);
$idPais        = ($idPais === '' || $idPais === null) ? null : (int)$idPais;

// Si tienes checkbox "actualidad" en el form:
$esActual = (int)($_POST['esActual'] ?? 0);
if ($esActual === 1) {
    $fechaFinal = null;
}

// Campos referencia (opcional)
$refNombreCompleto = trim($_POST['refNombreCompleto'] ?? '');
$refCargo          = trim($_POST['refCargo'] ?? '');
$refNumeroContacto = trim($_POST['refNumeroContacto'] ?? '');

// Validación mínima (ajusta si quieres)
$errors = [];
if ($nombreEmpresa === '') $errors[] = 'La empresa es obligatoria.';
if ($cargo === '') $errors[] = 'El cargo es obligatorio.';
if (!$fechaInicio) $errors[] = 'La fecha de inicio es obligatoria.';

if ($errors) {
    http_response_code(422);
    echo json_encode(['success' => false, 'message' => implode(' ', $errors)]);
    exit;
}

try {
    // 1) Verificar pertenencia de la experiencia al usuario
    $ownStmt = $pdo->prepare("
        SELECT 1
        FROM usuario_experiencias
        WHERE idDocente = :uid AND idExperienciaLaboral = :idExp
        LIMIT 1
    ");
    $ownStmt->execute(['uid' => $user_id, 'idExp' => $idExp]);
    if (!$ownStmt->fetchColumn()) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Experiencia no encontrada para este usuario.']);
        exit;
    }

    // 2) Obtener idReferencia actual
    $refStmt = $pdo->prepare("SELECT idReferencia FROM experiencialaboral WHERE idExperienciaLaboral = :idExp LIMIT 1");
    $refStmt->execute(['idExp' => $idExp]);
    $idReferenciaActual = (int)($refStmt->fetchColumn() ?? 0);

    $pdo->beginTransaction();

    // 3) Manejo de referencia:
    // - si el usuario llenó al menos un campo de referencia => insert/update
    // - si no llenó nada => NO tocamos referencia (puedes cambiar esto si quieres borrar)
    $hayReferencia = ($refNombreCompleto !== '' || $refCargo !== '' || $refNumeroContacto !== '');

    $idReferenciaFinal = $idReferenciaActual;

    if ($hayReferencia) {
        if ($idReferenciaActual > 0) {
            // Update referencia existente
            $upRef = $pdo->prepare("
                UPDATE referencias
                SET nombreCompleto = :nombreCompleto,
                    cargo = :cargo,
                    numeroContacto = :numeroContacto
                WHERE idReferencia = :idRef
            ");
            $upRef->execute([
                'nombreCompleto' => $refNombreCompleto,
                'cargo' => $refCargo,
                'numeroContacto' => $refNumeroContacto,
                'idRef' => $idReferenciaActual
            ]);
        } else {
            // Insert nueva referencia y enlazar
            $insRef = $pdo->prepare("
                INSERT INTO referencias (nombreCompleto, cargo, numeroContacto)
                VALUES (:nombreCompleto, :cargo, :numeroContacto)
            ");
            $insRef->execute([
                'nombreCompleto' => $refNombreCompleto,
                'cargo' => $refCargo,
                'numeroContacto' => $refNumeroContacto
            ]);
            $idReferenciaFinal = (int)$pdo->lastInsertId();
        }
    }

    // 4) Update experiencialaboral
    $sql = "
        UPDATE experiencialaboral
        SET nombreEmpresa = :nombreEmpresa,
            cargo = :cargo,
            ciudad = :ciudad,
            fechaInicio = :fechaInicio,
            fechaFinal = :fechaFinal,
            descripcion = :descripcion,
            idPais = :idPais,
            idReferencia = :idReferencia
        WHERE idExperienciaLaboral = :idExp
    ";

    $upExp = $pdo->prepare($sql);
    $upExp->execute([
        'nombreEmpresa' => $nombreEmpresa,
        'cargo' => $cargo,
        'ciudad' => $ciudad,
        'fechaInicio' => $fechaInicio,
        'fechaFinal' => $fechaFinal,
        'descripcion' => $descripcion,
        'idPais' => $idPais,
        // si no hay referencia y no había antes, queda null
        'idReferencia' => ($hayReferencia ? $idReferenciaFinal : ($idReferenciaActual > 0 ? $idReferenciaActual : null)),
        'idExp' => $idExp
    ]);

    $pdo->commit();

    echo json_encode([
        'success' => true,
        'message' => 'Experiencia actualizada correctamente.',
        'updated' => [
            'idExperienciaLaboral' => $idExp,
            'nombreEmpresa' => $nombreEmpresa,
            'cargo' => $cargo,
            'ciudad' => $ciudad,
            'fechaInicio' => $fechaInicio,
            'fechaFinal' => $fechaFinal,
            'descripcion' => $descripcion,
            'idPais' => $idPais,
            'idReferencia' => ($hayReferencia ? $idReferenciaFinal : ($idReferenciaActual > 0 ? $idReferenciaActual : null)),
            'refNombreCompleto' => $refNombreCompleto,
            'refCargo' => $refCargo,
            'refNumeroContacto' => $refNumeroContacto,
        ]
    ]);
    exit;

} catch (Throwable $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    http_response_code(500);
    // Esto te salva la vida para depurar:
    echo json_encode([
        'success' => false,
        'message' => 'Error del servidor (updateExperienceLaboral).',
        'debug' => $e->getMessage()
    ]);
    exit;
}
