<?php
// changePassword.php
session_start();
header('Content-Type: application/json');

// Debe estar autenticado
if (empty($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode([
        'success' => false,
        'message' => 'Acceso denegado. Debe iniciar sesión.'
    ]);
    exit;
}

// Recogemos y validamos entradas
$new = $_POST['newPassword'] ?? '';
$confirm = $_POST['confirmPassword'] ?? '';
$errors = [];

if (strlen($new) < 8) {
    $errors[] = 'La contraseña debe tener al menos 8 caracteres.';
}
if ($new !== $confirm) {
    $errors[] = 'Las contraseñas no coinciden.';
}

if ($errors) {
    echo json_encode([
        'success' => false,
        'errors' => $errors
    ]);
    exit;
}

require __DIR__ . '/../../config/database.php';

// Hasheamos la nueva contraseña
$hash = password_hash($new, PASSWORD_DEFAULT);

// Actualizamos en la base de datos
$stmt = $pdo->prepare("
    UPDATE docentes
    SET password = :password, reset = 0
    WHERE idDocente = :id
");
$ok = $stmt->execute([
    'password' => $hash,
    'id' => $_SESSION['user_id']
]);

if ($ok) {
    echo json_encode([
        'success' => true,
        'message' => 'Contraseña actualizada correctamente.'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Ocurrió un error al actualizar la contraseña.'
    ]);
}