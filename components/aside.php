<?php

class Sidebar
{
    private string $activeSection;
    private ?string $userName;
    private ?string $userAvatar;

    public function __construct(
        string $activeSection = 'inicio',
        ?string $userName = null,
        ?string $userAvatar = null
    ) {
        $this->activeSection = $activeSection;
        $this->userName = $userName;
        $this->userAvatar = $userAvatar;
    }

    private function getMenuItems(): array
    {
        return [
            'principal' => [
                'title' => 'Principal',
                'items' => [
                    'inicio' => [
                        'icon' => '🏠',
                        'label' => 'Inicio',
                        'url'   => '../inicio/index.php'
                    ],
                    'perfil' => [
                        'icon' => '👤',
                        'label' => 'Perfil',
                        'url'   => '../profile/index.php'
                    ],
                    'postulaciones' => [
                        'icon' => '📄',
                        'label' => 'Mis postulaciones',
                        'badge'=> '4',
                        'url'  => '../postulaciones/index.php'
                    ],
                    'oportunidades' => [
                        'icon' => '✨',
                        'label' => 'Oportunidades',
                        'url'   => '../oportunidades/index.php'
                    ]
                ]
            ],
            'relaciones' => [
                'title' => 'Relaciones',
                'items' => [
                    'empresas' => [
                        'icon' => '🏢',
                        'label' => 'Empresas',
                        'badge'=> '2',
                        'url'  => '../empresas/index.php'
                    ],
                    'mensajes' => [
                        'icon' => '💬',
                        'label' => 'Mensajes',
                        'badge'=> '3',
                        'url'  => '../mensajes/index.php'
                    ],
                    'config' => [
                        'icon' => '⚙️',
                        'label' => 'Configuración',
                        'url'   => '../config/index.php'
                    ]
                ]
            ]
        ];
    }

    public function render(): string
    {
        $menuItems = $this->getMenuItems();
        ob_start();
        ?>
        <aside class="sidebar glass-base glass-highlight">
            <div class="sidebar-top">

                <div class="brand">
                    <div class="brand-logo">
                        <img src="../../assets/images/esam-talentum-wBackground.png" alt="ESAM Talentum">
                    </div>
                </div>

                <?php foreach ($menuItems as $menu): ?>
                    <div class="nav-section">
                        <div class="nav-section-title">
                            <?= htmlspecialchars($menu['title']) ?>
                        </div>

                        <ul class="nav-list">
                            <?php foreach ($menu['items'] as $section => $item): ?>
                                <li>
                                    <a href="<?= htmlspecialchars($item['url']) ?>"
                                       class="nav-item-btn <?= $section === $this->activeSection ? 'active' : '' ?>">
                                        <span class="icon"><?= $item['icon'] ?></span>
                                        <span class="label"><?= htmlspecialchars($item['label']) ?></span>

                                        <?php if (!empty($item['badge'])): ?>
                                            <span class="badge"><?= htmlspecialchars($item['badge']) ?></span>
                                        <?php endif; ?>
                                    </a>
                                </li>
                            <?php endforeach; ?>
                        </ul>
                    </div>
                    

 <a href="../../controller/logout.php" class="btn">cerrar sesión</a>
                <?php endforeach; ?>

                <?php if ($this->userName): ?>
                    <div class="user-profile-sidebar">
                        <div class="user-avatar-small">
                            <div class="avatar-initials">
                                <?= strtoupper(substr($this->userName, 0, 2)) ?>
                            </div>
                        </div>
                        <div class="user-info-small">
                            <div class="user-name"><?= htmlspecialchars($this->userName) ?></div>
                            <div class="user-status">Online</div>
                        </div>
                    </div>
                <?php endif; ?>

            </div>

            <div class="sidebar-bottom">
                <div class="sidebar-bottom-title">Visibilidad alta</div>
                <div class="sidebar-bottom-text">
                    Tu perfil está siendo destacado para reclutadores.
                </div>
                <button class="sidebar-bottom-btn">
                    Optimizar perfil
                </button>
            </div>
        </aside>
        <?php
        return ob_get_clean();
    }
}

/* =====================================================
   FUNCIÓN HELPER (IMPRIME DIRECTAMENTE)
   ===================================================== */
function renderSidebar(
    string $activeSection = 'inicio',
    ?string $userName = null,
    ?string $userAvatar = null
): void {
    $sidebar = new Sidebar($activeSection, $userName, $userAvatar);
    echo $sidebar->render();
}
