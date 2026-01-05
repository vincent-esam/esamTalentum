<?php
session_start();
header('Content-Type: application/json');
if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}
require __DIR__ . '/../../config/database.php';

$id = intval($_POST['idDocente'] ?? 0);
$date = $_POST['date'] ?? '';
$link = trim($_POST['link'] ?? '');
$errors = [];
if ($id <= 0)
    $errors[] = 'Docente inválido';
if (!$date)
    $errors[] = 'Fecha requerida';
if (!filter_var($link, FILTER_VALIDATE_URL))
    $errors[] = 'Link inválido';

if ($errors) {
    echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
    exit;
}

$sql = "INSERT INTO agendas
  (idDocente, fecha, linkZoom)
  VALUES (:uid, :date, :link)";
$stmt = $pdo->prepare($sql);
$stmt->execute([
    'uid' => $id,
    'date' => $date,
    'link' => $link
]);

$sqlUpt = "UPDATE docentes SET agendado = 1 WHERE idDocente = :id";
$pdo->prepare($sqlUpt)->execute(['id' => $id]);

$telStmt = $pdo->prepare("SELECT telefono FROM docentes WHERE idDocente = :id");
$telStmt->execute(['id' => $id]);
$telefono = $telStmt->fetchColumn();
$telefono = preg_replace('/\D+/', '', $telefono);

$ts = strtotime($date);
$fecha = date('d/m/Y', $ts);
$hora = date('H:i', $ts);

$texto = "Estimado/a docente,%0A" .
    "después de apreciar su desarrollo formativo y su experiencia profesional, " .
    "usted ha sido seleccionado a una entrevista para completar la evaluación de selección, " .
    "dicha entrevista se realizará por Google Meet de 20 a 25 minutos.%0A" .
    "Queda agendada para el {$fecha} a las {$hora}.%0A" .
    "Enlace de Google Meet: {$link}";
$waUrl = "https://wa.me/{$telefono}?text={$texto}";

echo json_encode([
    'success' => true,
    'whatsappUrl' => $waUrl
]);