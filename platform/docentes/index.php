<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Docentes Admin | Sistema Académico - Docentes ESAM</title>
    <link rel="stylesheet" href="../../styles/dashboard.css">
    <link rel="stylesheet" href="../../styles/profile.css">
</head>

<body>
    <!-- Navbar -->
    <?php include '../../components/navbarAdmin.php';
    $queryDocentes = "SELECT * FROM docentes
        WHERE idRol = 4 AND estado = 'aprobado'";
    $stmt = $pdo->prepare($queryDocentes);
    $stmt->execute();
    $education = $stmt->fetchAll(PDO::FETCH_ASSOC);
    ?>

    <!-- Sidebar -->
    <?php include '../../components/asideAdmin.php'; ?>

    <!-- Contenido principal -->
    <main class="main">

        <div class="profile-info docentes">
            <h2>Docentes</h2>
            <?php foreach ($education as $edu): ?>
            <div class="section">
                <p><strong>Docente:</strong>
                    <?= htmlspecialchars($edu['nombres']) . ' ' . htmlspecialchars($edu['apellidoPaterno']) . ' ' . htmlspecialchars($edu['apellidoMaterno']) ?>
                </p>
                <p><strong><?= htmlspecialchars($edu['aniosDocencia']) ?> años de docencia</strong></p>
                <p><strong>Correo:</strong> <?= htmlspecialchars($edu['correo']) ?></p>
                <p><strong>CI:</strong> <?= htmlspecialchars($edu['numeroDocumento']) ?></p>
                <p><strong>Telefono:</strong> <?= htmlspecialchars($edu['telefono']) ?></p>
                <a href="../info-docente/?idDocente=<?= $edu['idDocente'] ?>" class="btn btn-primary">Ver perfil
                </a>
            </div>
            <?php endforeach; ?>
        </div>
    </main>
</body>

</html>