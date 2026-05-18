---
name: Velvet & Grain
colors:
  surface: '#161212'
  surface-dim: '#161212'
  surface-bright: '#3d3838'
  surface-container-lowest: '#110d0d'
  surface-container-low: '#1f1b1b'
  surface-container: '#231f1f'
  surface-container-high: '#2d2929'
  surface-container-highest: '#393433'
  on-surface: '#eae0e0'
  on-surface-variant: '#ddc0bd'
  inverse-surface: '#eae0e0'
  inverse-on-surface: '#342f2f'
  outline: '#a48b89'
  outline-variant: '#564240'
  surface-tint: '#ffb3ae'
  primary: '#ffb3ae'
  on-primary: '#630d11'
  primary-container: '#630d11'
  on-primary-container: '#ec746e'
  inverse-primary: '#a23c3a'
  secondary: '#cec6b2'
  on-secondary: '#353022'
  secondary-container: '#4e4939'
  on-secondary-container: '#c0b8a4'
  tertiary: '#e8c086'
  on-tertiary: '#432c00'
  tertiary-container: '#432c00'
  on-tertiary-container: '#b6935c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad7'
  primary-fixed-dim: '#ffb3ae'
  on-primary-fixed: '#410004'
  on-primary-fixed-variant: '#822525'
  secondary-fixed: '#ebe2cd'
  secondary-fixed-dim: '#cec6b2'
  on-secondary-fixed: '#1f1b0f'
  on-secondary-fixed-variant: '#4c4637'
  tertiary-fixed: '#ffdeae'
  tertiary-fixed-dim: '#e8c086'
  on-tertiary-fixed: '#281800'
  on-tertiary-fixed-variant: '#5d4213'
  background: '#161212'
  on-background: '#eae0e0'
  surface-variant: '#393433'
typography:
  headline-xl:
    fontFamily: Playfair Display
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Playfair Display
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: 0.05em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-desktop: 80px
  margin-mobile: 20px
  section-gap: 120px
---

## Brand & Style

The visual identity of the design system is anchored in the "Modern-Classic" aesthetic. It balances the rich, heritage-inspired tones of a traditional European cafe with the clean, airy layouts of contemporary digital design. 

The personality is **sophisticated, artisanal, and welcoming**. It avoids the clinical coldness of modern tech by utilizing warm color theory and organic textures. The goal is to evoke the sensory experience of a high-end cafe: the smell of roasted beans, the weight of a heavy ceramic mug, and the comfort of a dimly lit corner. 

The style utilizes high-contrast color pairings and generous whitespace to create a premium, editorial feel that prioritizes quality over quantity.

## Colors

The palette is derived directly from the provided brand mark, expanded to ensure digital accessibility and depth.

*   **Primary (Vintage Maroon):** Used for large-scale backgrounds and brand-heavy components. It provides the "cozy" foundation.
*   **Secondary (Clotted Cream):** The main surface color for light sections and the primary text color when used on maroon. It is warmer than pure white, reducing eye strain and feeling more "organic."
*   **Tertiary (Antique Brass):** An accent color used sparingly for interactive elements like links, active states, and decorative flourishes to imply a premium, "metallic" quality.
*   **Neutral (Roasted Bean):** A near-black with warm undertones used for high-contrast text on cream backgrounds and deep shadows.

## Typography

The typography strategy relies on a high-contrast pairing between a sophisticated Serif and a friendly, modern Sans-Serif.

*   **Display Typography:** **Playfair Display** is used for all headlines. Its high stroke contrast and elegant serifs communicate a premium, literary tone. For large displays, use negative letter spacing to tighten the visual impact.
*   **Interface & Body:** **Plus Jakarta Sans** provides a clean, highly readable counterpoint. Its open apertures and friendly curves keep the interface feeling contemporary and approachable.
*   **Labels:** Use SemiBold weights of the sans-serif, often in all-caps with increased tracking for a "menu-style" navigational feel.

## Layout & Spacing

This design system employs a **Fluid Grid** model with a heavy emphasis on "Boutique Margins."

*   **Grid:** A 12-column layout for desktop, transitioning to 1 column for mobile. 
*   **Rhythm:** We use a generous 8px base unit. To maintain a premium feel, whitespace is treated as a design element rather than "empty space."
*   **Sectioning:** High vertical gaps (120px+) between major landing page sections help the content "breathe" and prevent the deep colors from feeling claustrophobic.
*   **Desktop vs. Mobile:** On desktop, use asymmetrical layouts (e.g., text in 5 columns, image in 7) to create visual interest. On mobile, revert to centered stacks with 20px side margins to ensure the focus remains on the photography.

## Elevation & Depth

Depth is conveyed through **Tonal Layering** and **Soft Ambient Shadows**, rather than heavy skeuomorphism.

*   **Surfaces:** Use "Surface-on-Surface" styling. On maroon backgrounds, use a slightly lighter or more saturated maroon for cards to create subtle depth.
*   **Shadows:** When used (primarily on product shots or buttons), shadows should be long, diffused, and tinted with the primary maroon color (e.g., `rgba(99, 13, 17, 0.15)`) rather than pure gray. This maintains the "warmth" of the design.
*   **Borders:** Use thin (1px), low-opacity cream borders to define containers without creating harsh visual breaks.

## Shapes

The shape language is **Softened Geometric**. 

*   **Base Corner Radius:** 0.5rem (8px). This is applied to buttons, cards, and input fields.
*   **Container Radius:** For larger layout sections or prominent feature cards, use `rounded-xl` (1.5rem / 24px) to create a gentle, inviting frame.
*   **Imagery:** Images of coffee or cafe interiors should follow the corner radius rules or, in special editorial moments, use a "pill" or "arch" mask to reference classic cafe window architecture.

## Components

*   **Buttons:** 
    *   *Primary:* Cream background with Maroon text. No border. Bold and high-contrast.
    *   *Secondary:* Maroon background with a thin Cream border and Cream text.
*   **Cards:** Use for menu categories or "About Us" highlights. Ensure a minimum padding of 32px to maintain the premium feel.
*   **Menu Lists:** Title (Serif, Bold) on the left, Price (Sans, Medium) on the right, connected by a subtle dotted leader line. Descriptions should be small, lower-opacity sans-serif text below the title.
*   **Input Fields:** Ghost-style inputs with a simple bottom border or a subtle cream outline. Focus states should transition the border to the Antique Brass color.
*   **Chips/Tags:** Used for dietary labels (e.g., "Vegan", "Gluten-Free"). Use the Brass accent color with very small, capitalized sans-serif text.