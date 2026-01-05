<?php
session_start();

if (empty($_SESSION['logged_in']) || $_SESSION['role'] !== 2) {
    header('Location: ../../login/');
    exit;
}
$user_id = $_SESSION['user_id'];

require __DIR__ . '/../config/database.php';
$stmt = $pdo->prepare(
    "SELECT nombres, apellidoPaterno, apellidoMaterno, fotografia
     FROM docentes d
     WHERE d.idDocente = :uid"
);
$stmt->execute(['uid' => $user_id]);
$docente = $stmt->fetch();

$messageTemplates = [
    'postulacion' => 'hay un nuevo postulante para "%s".',
];

$notifStmt = $pdo->prepare(
    "SELECT n.idNotificacion, n.idConvocatoria, n.fechaNotificacion, n.estado, tn.descripcion AS notifType, n.idDocente, c.titulo AS convTitle, c.imagenPortada
     FROM notificaciones n
     JOIN tipo_notificaciones tn ON n.idTipoNotificaciones = tn.idTipoNotificaciones
     JOIN convocatorias c ON n.idConvocatoria = c.idConvocatoria
     ORDER BY n.fechaNotificacion DESC
     LIMIT 5"
);
$notifStmt->execute();
$notifications = $notifStmt->fetchAll(PDO::FETCH_ASSOC);
// Contar pendientes
$unreadCount = 0;
foreach ($notifications as $n) {
    if ($n['estado'] === 'pendiente') {
        $unreadCount++;
    }
}
function timeAgo($datetime)
{
    $ts = strtotime($datetime);
    $diff = time() - $ts;
    if ($diff < 60)
        return 'Hace unos segundos';
    if ($diff < 3600)
        return 'Hace ' . floor($diff / 60) . ' minutos';
    if ($diff < 86400)
        return 'Hace ' . floor($diff / 3600) . ' horas';
    return 'Hace ' . floor($diff / 86400) . ' días';
}

if ($n['notifType'] === 'postulacion') {
    $url = "../convocatorias/postulantes.php?id="
        . intval($n['idConvocatoria'])
        . "#doc-" . intval($n['idDocente']);
} else {
    $url = "#";
}
?>
<nav class="navbar">
    <div class="brand">
        <a href="../inicio/">
            <img src="../../assets/images/logo-esam-dashboard.avif" alt="Logo">
        </a>
    </div>
    <div class="nav-items">
        <img src="<?= htmlspecialchars("../../" . $docente['fotografia'] ?? '../../assets/images/perfil-docente-pordefecto.png') ?>"
            alt="Perfil" class="profile-img">
        <div class="notifications">
            <button class="btn" id="notifBtn">
                Notificaciones<span class="badge"><?= $unreadCount ?? 0 ?></span>
            </button>
            <div class="dropdown-menu" id="notifMenu">
                <div class="dropdown-header">Notificaciones</div>

                <?php if (empty($notifications)): ?>
                <div class="dropdown-item empty">No hay notificaciones</div>
                <?php else: ?>
                <?php foreach ($notifications as $n): ?>
                <?php
                        $template = $messageTemplates[$n['notifType']] ?? '%s';
                        $message = sprintf($template, $n['convTitle']);
                        $imgUrl = '/' . ltrim($n['imagenPortada'], '/');
                        ?>
                <a href="<?= htmlspecialchars($url) ?>"
                    class="dropdown-item<?= $n['estado'] === 'pendiente' ? ' unread' : '' ?>"
                    <?php if($n['estado']==='pendiente'): ?> data-notif-id="<?= intval($n['idNotificacion']) ?>"
                    <?php endif; ?>>
                    <div class="notif-img-wrap">
                        <img src="../../<?= htmlspecialchars($imgUrl) ?>" alt="Notificación" class="notif-img">
                    </div>
                    <div class="notif-text">
                        <div class="notif-msg"><?= htmlspecialchars($message) ?></div>
                        <div class="notif-time"><?= timeAgo($n['fechaNotificacion']) ?></div>
                    </div>
                </a>
                <?php endforeach; ?>
                <?php endif; ?>

                <div class="dropdown-footer">
                    <a href="../notificaciones/">Ver todas</a>
                </div>
            </div>
        </div>
        <a href="../../controller/logout.php" class="btn">Cerrar sesión</a>
    </div>
</nav>

<script>
const notifBtn = document.getElementById('notifBtn');
const notifCont = notifBtn.closest('.notifications');

notifBtn.addEventListener('click', e => {
    e.stopPropagation();
    notifCont.classList.toggle('open');
});

document.addEventListener('click', () => {
    notifCont.classList.remove('open');
});

document.querySelectorAll('.dropdown-item[data-notif-id]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const notifId = link.dataset.notifId;
        const targetUrl = link.getAttribute('href');

        fetch('./markRead.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded'
                },
                body: `notif_id=${encodeURIComponent(notifId)}`
            })
            .then(res => res.json())
            .finally(() => {
                window.location.href = targetUrl;
            });
    });
});
</script>