# Agency Starter Theme - Setup Guide

## Installation

1. **Download the theme folder** (`wordpress-theme`)
2. **Rename it** to `agency-starter`
3. **Upload** to `/wp-content/themes/` on your WordPress server
4. **Activate** via Appearance → Themes

## Requirements

- WordPress 6.4+
- PHP 8.0+
- Block Editor (Gutenberg) enabled

## Quick Start

1. Go to **Appearance → Editor** (Site Editor)
2. Create pages using the custom blocks in the "Agency Starter Blocks" category
3. Customize colors/fonts via **Styles → Edit styles**

## Available Blocks

| Block | Purpose |
|-------|---------|
| Main Banner | Hero sections with split or background layouts |
| CTA | Call-to-action sections |
| Image + Text | Side-by-side image and content |
| Services | Grid of service cards |
| Process | Timeline or horizontal steps |
| Testimonials | Client testimonial grid |
| FAQ | Accordion-style Q&A |
| Simple Banner | Page header with background |
| Section Wrapper | Container with nested blocks |

## Brand Customization

### Via Global Styles (Recommended)
1. Go to Appearance → Editor
2. Click the **Styles** icon (half-moon)
3. Customize colors, typography, and spacing
4. These changes apply to all blocks automatically

### Style Variations
The theme includes preset style variations. In the Site Editor:
1. Click Styles → Browse styles
2. Select a variation for instant brand swap

## Creating New Client Sites

1. Install the theme
2. Apply or customize style variation
3. Build pages with blocks
4. Export customizations if needed

## File Structure

```
agency-starter/
├── style.css           # Theme header
├── theme.json          # Design tokens
├── functions.php       # Theme setup
├── templates/          # Page templates
├── parts/              # Header/Footer
├── blocks/             # Custom blocks
│   ├── main-banner/
│   ├── cta/
│   ├── services/
│   ├── process/
│   ├── testimonials/
│   ├── faq/
│   ├── image-text/
│   ├── simple-banner/
│   └── wrapper/
└── assets/
    └── css/
        ├── main.css
        ├── blocks.css
        └── editor.css
```

## Extending the Theme

### Adding New Colors
Edit `theme.json` → `settings.color.palette`

### Adding New Blocks
1. Create folder in `/blocks/`
2. Add `block.json`, `index.js`, `render.php`
3. Block auto-registers via `functions.php`

## Support

For issues or customization requests, contact your developer.
