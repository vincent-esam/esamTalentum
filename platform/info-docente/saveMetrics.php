<?php
session_start();
header('Content-Type: application/json');

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}

require __DIR__ . '/../../config/database.php';

$idDocente = intval($_POST['idDocente'] ?? 0);
$cotejos = $_POST['cotejo'] ?? [];
$observaciones = trim($_POST['observaciones'] ?? '');
$recomendaciones = trim($_POST['recomendaciones'] ?? '');

if ($idDocente <= 0 || empty($cotejos)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Faltan datos']);
    exit;
}

try {
    $pdo->beginTransaction();
    $stmt = $pdo->prepare("
    INSERT INTO metricas
      (idDocente, fecha, observaciones, recomendaciones)
    VALUES
      (:id, NOW(), :obs, :rec)
  ");
    $stmt->execute([
        'id' => $idDocente,
        'obs' => $observaciones,
        'rec' => $recomendaciones
    ]);
    $idMetrica = $pdo->lastInsertId();

    $stmt2 = $pdo->prepare("
    INSERT INTO metricas_criteriosevaluacion
      (idMetrica, idCriterio, cotejo)
    VALUES
      (:idm, :idc, :cot)
  ");
    foreach ($cotejos as $idC => $val) {
        $stmt2->execute([
            'idm' => $idMetrica,
            'idc' => intval($idC),
            'cot' => $val
        ]);
    }
    $pdo->commit();

    header('Location: ./?idDocente=' . $idDocente . '&saved=1');
    exit;

} catch (Exception $e) {
    $pdo->rollBack();
    error_log("Error al guardar métricas: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Error interno']);
}