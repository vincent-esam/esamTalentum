<?php

function renderHeader(string $userName, string $userEmail = '', string $userInitials = 'US')
{
?>
<header class="main-header">
    <div class="main-header-left">
        <div class="main-title">
            Bienvenido de nuevo, <?= htmlspecialchars($userName) ?> 👋
        </div>

        <div class="main-subtitle">
            Este es tu resumen de actividad en ESAM Talentum.
            <?php if (!empty($userEmail)): ?>
                <small>Conectado como: <?= htmlspecialchars($userEmail) ?></small>
            <?php endif; ?>
        </div>
    </div>

    <div class="main-header-right">
        <div class="search-input-wrap">
            <span class="search-input-icon">🔍</span>
            <input
                class="search-input"
                placeholder="Buscar vacantes, empresas o palabras clave…"
            />
        </div>

        <button class="icon-button alert" aria-label="Notificaciones">
            🔔
        </button>

        <div class="avatar avatar-status" title="<?= htmlspecialchars($userName) ?>">
            <?= htmlspecialchars($userInitials) ?>
        </div>
    </div>
</header>
<?php
}
