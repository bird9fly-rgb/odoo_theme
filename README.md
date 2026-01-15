# MHRM Theme 2026 - Productive Elegance

A modern, elegant backend theme for Odoo 19 featuring Bento UI, Glassmorphism, and Native Dark Mode.

![Version](https://img.shields.io/badge/version-19.0.1.0.0-blue)
![License](https://img.shields.io/badge/license-LGPL--3-green)
![Odoo](https://img.shields.io/badge/Odoo-19.0-purple)

## Features

### 🎨 Modern Design Principles

- **Bento UI**: Modular grid layout with elegant rounded corners
- **Glassmorphism**: Semi-transparent panels with beautiful blur effects
- **Native Dark Mode**: Deep dark color scheme optimized for reduced eye strain
- **Mobile-First UX**: Responsive design that works seamlessly across devices

### 🧩 OWL Components

- **Rotting Records Widget**: Intelligent field widget that highlights records not updated in over 5 days
  - Visual alerts with pulsing animation
  - Automatic date calculation with error handling
  - Graceful handling of missing or invalid data

### 🎯 Design System

- **CSS Custom Properties**: Easy theme customization through CSS variables
- **SCSS Variables**: Consistent design tokens throughout the application
- **Tailwind-inspired Utilities**: Lightweight utility classes for rapid development

## Installation

### Requirements

- Odoo 19.0 or higher
- Web module (included in Odoo)

### Installation Steps

1. Clone or copy this module to your Odoo addons directory:
   ```bash
   cd /path/to/odoo/addons
   git clone <repository-url> odoo_theme
   ```

2. Update your Odoo apps list:
   ```bash
   odoo-bin -u all -d your_database
   ```
   Or use the Odoo UI: Apps → Update Apps List

3. Install the module:
   - Go to Apps
   - Search for "MHRM Theme 2026"
   - Click Install

## Usage

### Theme Activation

Once installed, the theme is automatically applied to the Odoo backend. No additional configuration is required.

### Using the Rotting Records Widget

Add the widget to any view that includes a `write_date` field:

```xml
<field name="write_date" widget="rotting_indicator"/>
```

The widget will:
- Display how many days ago the record was last updated
- Show a warning indicator if the record hasn't been updated in over 5 days
- Handle missing or invalid dates gracefully

### Customizing Colors

You can customize the theme colors by overriding CSS custom properties in your own module:

```css
:root {
    --brand-accent: #ff6b6b;  /* Change primary accent color */
    --brand-accent-rgb: 255, 107, 107;  /* Update RGB values accordingly */
}
```

Available CSS variables:
- `--brand-accent`: Primary brand color
- `--glass-border`: Border style for glass effects
- `--backdrop-blur`: Blur intensity for glassmorphism
- `--card-bg`: Card background color
- `--input-bg`: Input field background
- `--text-muted`: Muted text color

## Architecture

### File Structure

```
odoo_theme/
├── static/
│   └── src/
│       ├── scss/
│       │   ├── primary_variables.scss    # Design tokens and CSS variables
│       │   └── backend_styles.scss       # Component styling
│       ├── css/
│       │   └── tailwind_custom.css       # Utility classes
│       └── js/
│           └── components/
│               └── rotting_record_widget.js  # OWL widget component
├── __init__.py
├── __manifest__.py
└── README.md
```

### Asset Loading Order

1. `primary_variables.scss` - Loads design tokens first
2. `backend_styles.scss` - Applies styling using the variables
3. `tailwind_custom.css` - Provides utility classes
4. `*.js` - Loads JavaScript components
5. `*.xml` - Loads component templates

## Development

### Prerequisites

- Basic knowledge of SCSS/CSS
- Understanding of Odoo's OWL framework for custom components
- Familiarity with Odoo module development

### Modifying Styles

1. Edit `static/src/scss/primary_variables.scss` to change design tokens
2. Edit `static/src/scss/backend_styles.scss` to modify component styles
3. Restart Odoo and refresh your browser (may need to clear cache)

### Creating New Components

Follow the pattern established in `rotting_record_widget.js`:

```javascript
/** @odoo-module */
import { Component, xml } from "@odoo/owl";
import { registry } from "@web/core/registry";

export class YourWidget extends Component {
    static template = xml`...`;
    static props = {...};
}

registry.category("fields").add("your_widget_name", {
    component: YourWidget,
});
```

## Design Philosophy

This theme embodies the concept of "Productive Elegance" - combining aesthetic beauty with functional clarity:

- **Visual Hierarchy**: Clear distinction between primary and secondary elements
- **Reduced Cognitive Load**: Dark mode reduces eye strain during extended use
- **Subtle Animations**: Smooth transitions that feel natural without being distracting
- **Information Density**: Balanced layout that shows necessary information without overwhelming

## Compatibility

- **Odoo Version**: 19.0
- **Browser Support**: Modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- **Mobile Support**: Responsive design works on tablets and smartphones

## Troubleshooting

### Theme not applying

1. Clear your browser cache
2. Check that the module is installed and activated
3. Verify asset bundles are being loaded in browser developer tools

### Widgets not appearing

1. Ensure the field name in your view matches the expected field (e.g., `write_date`)
2. Check browser console for JavaScript errors
3. Verify the OWL component is properly registered

### Custom colors not updating

1. Make sure CSS variable overrides are loaded after the theme assets
2. Use `!important` if necessary to override theme defaults
3. Clear browser cache and hard refresh (Ctrl+Shift+R)

## Contributing

Contributions are welcome! Please follow these guidelines:

1. Maintain the existing code style
2. Test changes thoroughly in Odoo 19
3. Update documentation for new features
4. Ensure backwards compatibility where possible

## License

This module is licensed under LGPL-3. See LICENSE file for details.

## Author

Claude Code Agent

## Support

For issues, questions, or contributions, please visit the project repository.

---

**Note**: This theme is designed for backend use only. It does not affect the Odoo frontend/website theme.
