<?php
$currentPath = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
function isActive($path, $current)
{
    return rtrim($current, '/') === rtrim($path, '/');
}
?>
<aside class="sidebar">
    <ul>
        <li><a href="../inicio/"
                class="<?= isActive('/sistemaDocentes/dashboard/inicio/', $currentPath) ? 'active' : '' ?>">Inicio</a>
        </li>
        <li><a href="../docentes/"
                class="<?= isActive('/sistemaDocentes/dashboard/docentes/', $currentPath) ? 'active' : '' ?>">Docentes</a>
        </li>
        <li><a href="../postulantes/"
                class="<?= isActive('/sistemaDocentes/dashboard/postulantes/', $currentPath) ? 'active' : '' ?>">Postulantes</a>
        </li>
        <li><a href="../convocatorias/"
                <?= isActive('/sistemaDocentes/dashboard/convocatorias/', $currentPath) ? 'class="active"' : '' ?>>Convocatorias</a>
        </li>
        <li><a href="#" <?= isActive('/sistemaDocentes/settings/', $currentPath) ? 'class="active"' : '' ?>>Ajustes</a>
        </li>
    </ul>
</aside>