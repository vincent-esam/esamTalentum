<?php
$idConv = intval($_GET['id'] ?? 0);
if ($idConv <= 0) {
    echo 'ID de convocatoria inválido.';
    exit;
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Postulantes | Sistema Docentes ESAM</title>
    <link rel="stylesheet" href="../../styles/dashboard.css">
    <style>
    .main h2 {
        margin-bottom: 1rem;
    }

    .post-table {
        width: 100%;
        border-collapse: collapse;
    }

    .post-table th,
    .post-table td {
        padding: 0.75rem;
        border-bottom: 1px solid var(--glass-border);
        text-align: left;
        vertical-align: middle;
    }

    .post-table th {
        background: rgba(255, 255, 255, 0.1);
    }

    .btn-sm {
        padding: 0.3rem 0.6rem;
        background: var(--primary);
        color: #fff;
        border-radius: 0.4rem;
        text-decoration: none;
        font-size: 0.85rem;
    }
    </style>
</head>

<body>
    <?php include __DIR__ . '/../../components/navbarAdmin.php'; ?>
    <?php include __DIR__ . '/../../components/asideAdmin.php';

    $convStmt = $pdo->prepare("SELECT titulo FROM convocatorias WHERE idConvocatoria = :id");
    $convStmt->execute(['id' => $idConv]);
    $convData = $convStmt->fetch(PDO::FETCH_ASSOC);
    if (!$convData) {
        echo 'Convocatoria no encontrada.';
        exit;
    }

    $postStmt = $pdo->prepare(
        "SELECT pc.idDocente,
            d.nombres, d.apellidoPaterno, d.apellidoMaterno,
            d.correo, d.telefono,
            pc.fechaPostulacion
       FROM postulantes_convocatoria pc
  LEFT JOIN docentes d ON pc.idDocente = d.idDocente
      WHERE pc.idConvocatoria = :id
   ORDER BY pc.fechaPostulacion DESC"
    );
    $postStmt->execute(['id' => $idConv]);
    $postulantes = $postStmt->fetchAll(PDO::FETCH_ASSOC);
    ?>

    <main class="main">
        <h2>Postulantes para "<?= htmlspecialchars($convData['titulo']) ?>"</h2>

        <?php if (empty($postulantes)): ?>
        <p>No hay docentes postulados a esta convocatoria.</p>
        <?php else: ?>
        <table class="post-table">
            <thead>
                <tr>
                    <th>Docente</th>
                    <th>Correo</th>
                    <th>Teléfono</th>
                    <th>Fecha de postulación</th>
                    <th>Acciones</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($postulantes as $p): ?>
                <tr>
                    <td><?= htmlspecialchars($p['nombres'] . ' ' . $p['apellidoPaterno'] . ' ' . $p['apellidoMaterno']) ?>
                    </td>
                    <td><?= htmlspecialchars($p['correo']) ?></td>
                    <td><?= htmlspecialchars($p['telefono']) ?></td>
                    <td><?= date('d/m/Y H:i', strtotime($p['fechaPostulacion'])) ?></td>
                    <td>
                        <a href="../info-docente/?idDocente=<?= intval($p['idDocente']) ?>" class="btn-sm">Ver
                            perfil</a>
                    </td>
                </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
        <?php endif; ?>
    </main>
</body>

</html>