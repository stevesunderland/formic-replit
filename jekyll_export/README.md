# Jekyll + DatoCMS Export

This directory contains the refactored code ready for your Jekyll + DatoCMS site.

## Directory Structure

- `_layouts/default.html`: The main layout template containing the Header and Footer.
- `core.html`: The Formic Core page template.
- `cortex.html`: The Formic Cortex page template.
- `assets/`: Contains the CSS and Images.

## DatoCMS Integration

The `core.html` and `cortex.html` files use Jekyll Front Matter (YAML) to define their content. This maps 1:1 with DatoCMS "Modular Content" or "Structured Text" fields.

### Recommended DatoCMS Models:

1.  **Page Model (`core`, `cortex`)**:
    *   `hero` (Block/Record): `tagline`, `headline`, `subheadline`, `primary_cta`
    *   `pillars` (Modular Content - Multiple): `title`, `icon`, `items` (List of strings)
    *   `impact` (Block/Record): `headline`, `subheadline`, `features` (Modular Content), `stats_data` (Modular Content)
    *   `cta` (Block/Record): `headline`, `description`, `button_text`

## Tailwind CSS

The `assets/css/main.css` file contains the Tailwind directives. Ensure your Jekyll build pipeline (e.g., via PostCSS) is configured to process this file using the Tailwind configuration.
