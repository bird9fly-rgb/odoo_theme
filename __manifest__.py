# -*- coding: utf-8 -*-
{
    'name': 'MHRM Theme 2026 (Productive Elegance)',
    'version': '19.0.1.0.0',
    'category': 'Theme/Backend',
    'summary': 'Bento UI, Glassmorphism, Dark Mode for MHRM',
    'description': """
MHRM Theme 2026
========================================================

Концепція "Продуктивна елегантність":
* Bento UI (модульна сітка, округлення)
* Glassmorphism (напівпрозорість, розмиття)
* Native Dark Mode
* OWL Components (Rotting Records)
* Mobile-First UX

Розроблено згідно технічних вимог для Odoo 19.
    """,
    'author': 'Claude Code Agent',
    'website': 'https://github.com',
    'license': 'LGPL-3',
    'depends': ['web', 'mhrm'],
    'data': [
    ],
    'assets': {
        'web.assets_backend': [
            # SCSS Variables (must load first)
            'mhrm_theme_2026/static/src/scss/primary_variables.scss',

            # Main Styles
            'mhrm_theme_2026/static/src/scss/backend_styles.scss',

            # Utility Classes
            'mhrm_theme_2026/static/src/css/tailwind_custom.css',
            'mhrm_theme_2026/static/src/css/animations.css',

            # JavaScript Components
            'mhrm_theme_2026/static/src/js/components/*.js',

            # XML Templates
            'mhrm_theme_2026/static/src/xml/*.xml',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
}
