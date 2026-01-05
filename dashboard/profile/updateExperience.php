<?php
header('Content-Type: application/json');
session_start();
require '../../config/database.php';
$id = intval($_POST['id'] ?? 0);
$univ = $_POST['university'];
$materia = $_POST['materia'];
$calidad = $_POST['calidad_id'];
$inicioEl = $_POST['inicioEl'];
if (!isset($_POST['current'])) {
    $finEl = $_POST['finEl'];
    $current = 0;
} else {
    $finEl = null;
    $current = 1;
}

$stmt = $pdo->prepare("
  UPDATE experienciadocente
    SET universidad = :univ, materia = :materia, idCalidadInvitacion = :calidad, inicioEl = :inicioEl, concluidoEl = :concluidoEl, esActual = :current
  WHERE idExperienciaDocente = :id
");
$success = $stmt->execute(['univ' => $univ, 'materia' => $materia, 'calidad' => $calidad, 'inicioEl' => $inicioEl, 'concluidoEl' => $finEl, 'current' => $current, 'id' => $id]);
echo json_encode(['success' => $success]);