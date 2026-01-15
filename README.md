# MHRM Theme 2026 - Productive Elegance

A modern, professional Odoo 19 backend theme featuring **Bento UI**, **Glassmorphism**, and **Native Dark Mode**.

## Features

### Design Philosophy

**Productive Elegance** - A design system focused on:
- Clarity and reduced cognitive load
- Beautiful glassmorphism effects
- Smooth micro-interactions
- Mobile-first responsive design
- WCAG 2.1 AA accessibility compliance

### Core Components

#### 1. Bento UI Design System
- Modular grid layout with rounded corners (10-15px)
- Card-based interface for better information hierarchy
- Consistent spacing system (8pt grid)
- Hover effects with subtle elevation changes

#### 2. Glassmorphism Effects
- Semi-transparent panels with backdrop blur
- Layered depth perception
- Glass borders with subtle gradients
- Shadow system for elevation

#### 3. Native Dark Mode
- Deep dark background (#0d0d0d) for reduced eye strain
- High contrast text (#e5e5e5)
- Carefully calibrated color palette
- Custom scrollbars

#### 4. Design Tokens
Comprehensive SCSS variable system:
- **Spacing**: 8pt grid system (xs to 3xl)
- **Typography**: Modern font stack with 7 size scales
- **Colors**: Full grayscale + semantic colors (success, warning, error, info)
- **Shadows**: 6-level elevation system
- **Transitions**: Consistent timing (150ms, 250ms, 350ms)
- **Breakpoints**: Mobile-first (sm, md, lg, xl, 2xl)

### Components

#### Rotting Record Widget
Visual indicator for stale/outdated records:
```xml
<field name="write_date" widget="rotting_indicator" options="{'threshold_days': 7}"/>
```

Features:
- Three status levels: fresh, warning, critical
- Animated pulse for attention
- Progress bar indicator
- Configurable thresholds
- Full error handling

#### Mobile Enhancements
- Floating quick actions toolbar
- Touch-optimized tap targets (44px minimum)
- Pull-to-refresh interface
- Search overlay
- Toast notifications
- Responsive card layouts

### Utility Classes

#### Layout
```css
.flex, .grid, .block, .inline-flex
.items-center, .justify-between
.flex-col, .flex-row
.grid-cols-{1-12}
```

#### Spacing
```css
.p-{0-8}, .px-{2-6}, .py-{1-4}
.m-{0-4}, .mx-auto, .my-{2-4}
.gap-{1-6}
```

#### Colors
```css
.bg-gray-800/40, .bg-red-500/20
.text-white, .text-gray-400
.border-white/10
```

#### Effects
```css
.backdrop-blur-md
.shadow-lg, .shadow-xl
.rounded-xl, .rounded-full
.opacity-{0-100}
```

#### Animations
```css
.animate-pulse, .animate-spin
.animate-fade-in, .animate-slide-up
.hover-lift, .hover-glow
.transition-all
```

### Advanced Features

#### Animations
- Entrance: fadeIn, fadeInUp, scaleIn
- Exit: fadeOut, fadeOutDown
- Attention: shake, bounce, pulse, heartbeat
- Loading: spin, shimmer, skeleton
- Staggered list animations
- Button ripple effects
- Scroll reveal animations

#### Interactive Elements
- Smooth hover transitions
- Glassmorphism panels
- Bento cards with lift effect
- Icon buttons with scale
- Dropdown menus with slide
- Modal dialogs with backdrop blur

#### Form Controls
- Custom styled inputs with focus states
- Select dropdowns with custom arrows
- Checkboxes/radios with brand accent
- Disabled state handling
- Validation feedback

#### Tables & Lists
- Sticky headers with glassmorphism
- Row hover effects
- Rounded row borders
- Selected row highlighting
- Responsive column layout

### Accessibility

- WCAG 2.1 AA compliant contrast ratios
- Focus ring indicators (3px, brand accent)
- Reduced motion support
- Semantic HTML structure
- Touch target optimization (44px)
- Screen reader friendly

### Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- iOS Safari 14+
- Chrome Mobile

### Performance

- GPU-accelerated animations
- Optimized CSS with specificity control
- Lazy-loaded components
- Minimal JavaScript footprint
- Asset compression ready

## Installation

1. Place the module in your Odoo addons directory
2. Update apps list
3. Install "MHRM Theme 2026"
4. Refresh the page

## File Structure

```
mhrm_theme_2026/
├── static/
│   └── src/
│       ├── scss/
│       │   ├── primary_variables.scss    # Design tokens
│       │   └── backend_styles.scss       # Main styles
│       ├── css/
│       │   ├── tailwind_custom.css       # Utility classes
│       │   └── animations.css            # Animation library
│       ├── js/
│       │   └── components/
│       │       └── rotting_record_widget.js
│       └── xml/
│           └── mobile_toolbar.xml        # Mobile templates
├── __init__.py
├── __manifest__.py
└── README.md
```

## Customization

### Changing Brand Colors

Edit `primary_variables.scss`:
```scss
$brand-primary: #00bcd4;  // Your brand color
$brand-primary-light: #4dd0e1;
$brand-primary-dark: #0097a7;
```

### Adjusting Border Radius

```scss
$border-radius: 12px;      // Default
$border-radius-lg: 15px;   // Cards
$border-radius-xl: 20px;   // Modals
```

### Custom Spacing

```scss
$spacing-custom: 2.5rem;
```

### Theme Variants

For light mode support, override:
```scss
$body-bg: #ffffff;
$body-color: #0d0d0d;
$o-view-background-color: rgba(255, 255, 255, 0.9);
```

## Best Practices

1. **Use Design Tokens**: Always reference SCSS variables
2. **Mobile First**: Design for mobile, enhance for desktop
3. **Semantic Classes**: Prefer utility classes over custom CSS
4. **Accessibility**: Test with keyboard navigation
5. **Performance**: Use CSS transforms over position changes

## Support

For issues or feature requests, please contact the development team.

## License

LGPL-3

## Credits

Developed for MHRM using modern web design principles and Odoo best practices.

---

**Version**: 19.0.1.0.0
**Odoo Compatibility**: 19.0
**Last Updated**: January 2026
