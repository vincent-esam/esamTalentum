<?php
session_start();
header('Content-Type: application/json');

// Seguridad
if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    http_response_code(403);
    echo json_encode(['success' => false, 'message' => 'Acceso denegado']);
    exit;
}

require __DIR__ . '/../../config/database.php';

// Recolección de datos
$idAgenda = intval($_POST['idAgenda'] ?? 0);
$idDocente = intval($_POST['idDocente'] ?? 0);
$date = $_POST['date'] ?? '';
$link = trim($_POST['link'] ?? '');

$errors = [];
if ($idAgenda <= 0)
    $errors[] = 'Agenda inválida';
if ($idDocente <= 0)
    $errors[] = 'Docente inválido';
if (!$date)
    $errors[] = 'Fecha requerida';
if (!filter_var($link, FILTER_VALIDATE_URL))
    $errors[] = 'Link inválido';

if ($errors) {
    echo json_encode(['success' => false, 'message' => implode(', ', $errors)]);
    exit;
}

// Actualización de la agenda
$sql = "UPDATE agendas
        SET fecha = :fecha, linkZoom = :link
        WHERE idAgenda = :idAgenda AND idDocente = :idDocente";
$stmt = $pdo->prepare($sql);
$success = $stmt->execute([
    'fecha' => $date,
    'link' => $link,
    'idAgenda' => $idAgenda,
    'idDocente' => $idDocente
]);

if (!$success) {
    echo json_encode(['success' => false, 'message' => 'No se pudo actualizar la agenda']);
    exit;
}

// Obtener número de teléfono
$telStmt = $pdo->prepare("SELECT telefono FROM docentes WHERE idDocente = :id");
$telStmt->execute(['id' => $idDocente]);
$telefono = $telStmt->fetchColumn();
$telefono = preg_replace('/\D+/', '', $telefono);

// Formatear fecha y hora
$ts = strtotime($date);
$fecha = date('d/m/Y', $ts);
$hora = date('H:i', $ts);

// Texto para WhatsApp
$texto = "Estimado/a docente,%0A" .
    "su entrevista ha sido reprogramada para completar el proceso de selección.%0A" .
    "La nueva fecha es el {$fecha} a las {$hora}.%0A" .
    "Enlace de Google Meet: {$link}";
$waUrl = "https://wa.me/{$telefono}?text={$texto}";

// Respuesta
echo json_encode([
    'success' => true,
    'message' => 'Agenda actualizada correctamente',
    'whatsappUrl' => $waUrl
]);