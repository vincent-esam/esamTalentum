<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Convocatorias | Sistema Académico - Docentes ESAM</title>
    <link rel="stylesheet" href="../../styles/dashboard.css">
    <link rel="stylesheet" href="../../styles/card.css">
</head>

<body>
    <?php include '../../components/navbar.php'; ?>
    <?php include '../../components/aside.php';

    $stmt = $pdo->prepare("SELECT idConvocatoria, titulo, imagenPortada, fechaInicio, fechaFinal 
    FROM convocatorias 
    WHERE estado = 'abierta'");
    $stmt->execute();
    $convocatorias = $stmt->fetchAll(PDO::FETCH_ASSOC);
    ?>

    <main class="main">
        <h2>Convocatorias Abiertas</h2>
        <p>Revisa las convocatorias disponibles y envía tu postulación.</p>

        <?php if (empty($convocatorias)): ?>
            <p>No hay convocatorias abiertas en este momento.</p>
        <?php else: ?>
            <div class="conv-grid">
                <?php foreach ($convocatorias as $c): ?>
                    <div class="conv-card">
                        <a href="../info-notice/?id=<?= intval($c['idConvocatoria']) ?>">
                            <img src="<?= htmlspecialchars('../../' . $c['imagenPortada']) ?>"
                                alt="Portada <?= htmlspecialchars($c['titulo']) ?>">
                            <div class="conv-card-content">
                                <h4><?= strtoupper(htmlspecialchars($c['titulo'])) ?></h4>
                                <div class="conv-dates">
                                    Desde: <?= date('d/m/Y', strtotime($c['fechaInicio'])) ?><br>
                                    Hasta: <?= date('d/m/Y', strtotime($c['fechaFinal'])) ?>
                                </div>
                            </div>
                        </a>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </main>
</body>

</html>main