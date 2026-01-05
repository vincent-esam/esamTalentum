<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Todas las Notificaciones</title>
    <link rel="stylesheet" href="../../styles/dashboard.css">
    <style>
    .notif-page {
        max-width: 800px;
        margin: 2rem auto;
    }

    .notif-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

    .notif-list {
        list-style: none;
        padding: 0;
        margin-top: 1rem;
    }

    .notif-item {
        display: flex;
        align-items: center;
        padding: 0.75rem 1rem;
        border-bottom: 1px solid var(--glass-border);
        background: var(--glass-bg);
        backdrop-filter: blur(6px);
        border-radius: 0.5rem;
        margin-bottom: 0.5rem;
    }

    .notif-item.unread {
        border-left: 4px solid #007bff;
    }

    .notif-img-wrap {
        flex-shrink: 0;
        margin-right: 1rem;
    }

    .notif-img {
        width: 48px;
        height: 48px;
        border-radius: 0.25rem;
        object-fit: cover;
    }

    .notif-content {
        flex: 1;
    }

    .notif-content a {
        font-weight: bold;
        color: var(--text-main);
        text-decoration: none;
    }

    .notif-meta {
        font-size: 0.85rem;
        color: var(--text-muted);
        margin-top: 0.25rem;
    }

    .notif-actions {
        margin-left: 1rem;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
    }

    .btn-small {
        padding: 0.3rem 0.6rem;
        font-size: 0.8rem;
        border-radius: 0.4rem;
        border: 1px solid var(--glass-border);
        background: var(--glass-bg);
        color: var(--text-main);
        cursor: pointer;
    }

    .btn-mark {
        color: #28a745;
    }

    .btn-delete {
        color: #dc3545;
    }

    .mark-all {
        margin-left: auto;
    }
    </style>
</head>

<body>
    <?php include __DIR__ . '/../../components/navbar.php'; ?>
    <?php include __DIR__ . '/../../components/aside.php';

    $stmt = $pdo->prepare(
        "SELECT n.idNotificacion, n.idConvocatoria, n.fechaNotificacion, n.estado, tn.descripcion AS notifType, c.titulo AS convTitle, c.imagenPortada
     FROM notificaciones n
     JOIN tipo_notificaciones tn ON n.idTipoNotificaciones = tn.idTipoNotificaciones
     JOIN convocatorias c ON n.idConvocatoria = c.idConvocatoria
     WHERE n.idDocente = :uid
     ORDER BY n.fechaNotificacion DESC"
    );
    $stmt->execute(['uid' => $user_id]);
    $notifications = $stmt->fetchAll(PDO::FETCH_ASSOC);
    ?>
    <main class="main notif-page">
        <div class="notif-header">
            <h2>Todas las Notificaciones</h2>
            <form action="markAllRead.php" method="POST">
                <button type="submit" class="btn btn-small mark-all">Marcar todas como leídas</button>
            </form>
        </div>

        <?php if (empty($notifications)): ?>
        <p>No tienes notificaciones.</p>
        <?php else: ?>
        <ul class="notif-list">
            <?php foreach ($notifications as $n): ?>
            <li class="notif-item <?= $n['estado'] === 'pendiente' ? 'unread' : '' ?>">
                <div class="notif-img-wrap">
                    <img src="../../<?= ltrim($n['imagenPortada'], '/') ?>"
                        alt="<?= htmlspecialchars($n['convTitle']) ?>" class="notif-img">
                </div>
                <div class="notif-content">
                    <a href="">
                        <?= htmlspecialchars($message) ?>
                    </a>
                    <div class="notif-meta">
                        <?= date('d/m/Y H:i', strtotime($n['fechaNotificacion'])) ?> &middot;
                        <?= $n['estado'] === 'pendiente' ? 'Pendiente' : 'Leída' ?>
                    </div>
                </div>
                <div class="notif-actions">
                    <?php if ($n['estado'] === 'pendiente'): ?>
                    <form action="markRead.php" method="POST">
                        <input type="hidden" name="notif_id" value="<?= $n['idNotificacion'] ?>">
                        <button type="submit" class="btn btn-small btn-mark">Marcar leída</button>
                    </form>
                    <?php endif; ?>
                    <form action="deleteNotification.php" method="POST"
                        onsubmit="return confirm('Eliminar notificación?');">
                        <input type="hidden" name="notif_id" value="<?= $n['idNotificacion'] ?>">
                        <button type="submit" class="btn btn-small btn-delete">Eliminar</button>
                    </form>
                </div>
            </li>
            <?php endforeach; ?>
        </ul>
        <?php endif; ?>
    </main>
</body>

</html>