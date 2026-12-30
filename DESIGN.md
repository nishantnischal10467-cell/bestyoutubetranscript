---
version: alpha
name: NotchBuddy Warm Minimal
description: A soft, editorial light-mode system with warm neutrals, bold charcoal contrast, and a single vivid orange accent.
colors:
  primary: "#c2542a"
  secondary: "#17150f"
  tertiary: "#953c20"
  neutral: "#faf6ef"
  surface: "#fffefc"
  on-surface: "#17150f"
  error: "#953c20"
  border: "#ebe3d7"
  border-strong: "#ddd2c2"
  muted: "#423c33"
  accent-soft: "#f9bc9e"
typography:
  headline-display:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "68px"
    fontWeight: 700
    lineHeight: "70.72px"
    letterSpacing: "-2.38px"
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "47px"
    fontWeight: 700
    lineHeight: "56px"
    letterSpacing: "-1.08px"
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: "38px"
    letterSpacing: "-0.4px"
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: "30px"
    letterSpacing: "-0.2px"
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: "28px"
    letterSpacing: "0px"
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "24px"
    letterSpacing: "0px"
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "0px"
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "0px"
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: "18px"
    letterSpacing: "0px"
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "0px"
  eyebrow:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: "12px"
    letterSpacing: "0.04em"
  nav-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: "18px"
    letterSpacing: "0px"
rounded:
  none: 0px
  sm: 6px
  md: 12px
  lg: 24px
  xl: 32px
  full: 9999px
spacing:
  xs: 6px
  sm: 14px
  md: 24px
  lg: 32px
  xl: 48px
  gutter: 24px
  section: 96px
components:
  button-primary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
    height: "52px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-lg}"
    rounded: "{rounded.full}"
    padding: "14px 28px"
    height: "52px"
  button-link:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.none}"
    padding: "0px"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "32px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.full}"
    padding: "12px 16px"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label-md}"
    rounded: "{rounded.full}"
    padding: "8px 12px"
---

# NotchBuddy Warm Minimal

## Overview
NotchBuddy feels playful at the brand level but disciplined in execution: a premium productivity tool with a warm, friendly front and a highly functional core. The visual tone is light, spacious, and approachable, aimed at Mac users who want utility without a heavy enterprise feel. Contrast is used carefully so the interface stays calm, modern, and easy to scan.

## Colors
- **Primary (#c2542a):** A raucous orange used for highlights, active chips, small badges, and brand moments. It gives the system warmth and energy without overpowering the page.
- **Secondary (#17150f):** The deep charcoal-black used for primary buttons, key headings, and high-contrast UI elements. It anchors the whole experience and keeps the product feeling polished.
- **Tertiary (#953c20):** A darker autumn red used sparingly for stronger emphasis and error-adjacent tonal depth. It supports the orange accent without introducing a second competing hue.
- **Neutral (#faf6ef):** The foggy pith background that softens the page and creates a gentle, editorial canvas. It keeps the layout feeling airy rather than stark white.
- **Surface (#fffefc):** The off-white card and control surface color. It is slightly brighter than the page background, making panels and buttons feel subtly lifted.
- **On-surface (#17150f):** The main text and icon color on light surfaces. It ensures clarity and strong readability across the interface.
- **Border (#ebe3d7):** A faint warm border for cards, pills, and inputs. It adds structure without visual weight.
- **Border-strong (#ddd2c2):** A slightly stronger divider tone for outlines, links, and secondary control edges. It provides definition in a very soft system.
- **Muted (#423c33):** A subdued brown-gray used for secondary text, nav labels, and supporting copy. It reads warmer than standard gray.
- **Accent-soft (#f9bc9e):** A pale orange tint used for supporting highlights and subtle brand warmth. It works well for soft badges and background glows.

## Typography
The system uses Plus Jakarta Sans throughout, giving it a rounded geometric voice that feels contemporary and product-focused. Headlines are bold and tightly tracked, especially the hero treatment, which uses strong negative letter spacing for a compact, confident look. Body text stays lightweight and readable, while labels and buttons rely on medium to semibold weights for clarity.

The main hierarchy is:
- `headline-display` for the large hero statement.
- `headline-lg` and `headline-md` for section-level emphasis and supporting marketing copy.
- `body-lg`, `body-md`, and `body-sm` for paragraph content and fine print.
- `label-lg`, `label-md`, and `label-sm` for buttons, navigation, badges, and utility text.

Uppercase styling is minimal; the only clearly visible case treatment is compact badge/eyebrow usage, which benefits from the slightly increased letter spacing in `eyebrow`.

## Layout
The composition is centered and marketing-led, with a fixed-feeling max-width hero column and generous vertical spacing. Content is arranged in a strong top-to-bottom narrative: nav, announcement chips, headline, supporting copy, CTA row, then product preview. Horizontal spacing is restrained, while vertical rhythm is open and intentional.

Use a spacing scale that favors medium-to-large jumps: `xs` and `sm` for micro gaps in chips and nav, `md` and `lg` for grouping buttons and text blocks, and `xl` plus `section` for major page separations. Cards and panels should use comfortable internal padding, with `32px` as the default card inset and wider section breathing room for landing pages.

## Elevation & Depth
The design is mostly flat, relying on contrast, borders, and tonal separation instead of heavy shadows. Depth comes from the difference between `surface` and `neutral`, plus thin warm borders that define interactive elements. When depth is needed, keep it subtle and soft; avoid glossy or dramatic shadow stacks.

The product screenshot uses a layered presentation style: a framed app preview sits over a warm illustrated background, but the UI itself remains clean and restrained. This balance keeps the brand feeling premium without becoming ornate.

## Shapes
The shape language is soft and pill-heavy. Buttons, chips, and many controls use `rounded.full`, which gives the interface a friendly, modern SaaS feel. Cards use a larger but still controlled `rounded.lg` radius, creating smooth edges without looking overly bubbly.

Overall, the system favors approachable curves over sharp corners. Use only minimal square geometry for links or structural dividers.

## Components
Buttons should be the most visually expressive component in the system:
- `button-primary` is the dominant call to action: dark background, light text, pill shape, and generous horizontal padding.
- `button-secondary` is the light alternative: white surface, dark text, thin warm border, and the same pill silhouette.
- `button-primary-hover` and `button-secondary-hover` should shift tone subtly rather than animate dramatically.
- Buttons should remain around `52px` tall for the main landing-page pattern.

Cards use the `card` token: white surface, warm border, `32px` padding, and rounded corners. They should feel like clean containers rather than elevated tiles.

Inputs should follow the same warm, soft language as cards:
- light surface
- gentle border
- pill radius
- readable body sizing
- enough internal padding to feel touch-friendly

Chips and badges should be compact but legible. Use the `chip` style for announcement pills, social proof pills, and status tags. Keep the orange accent for the most important attention cue, while secondary chips can remain neutral with subtle borders.

Navigation links are understated and text-first. They should use the muted color palette and avoid button-like framing unless they are primary actions. This keeps the header calm and helps the main CTA stand out.

## Do's and Don'ts
- Do keep the page light, spacious, and centered around one primary narrative.
- Do use `secondary` for strong contrast and `primary` for small but intentional brand accents.
- Do preserve the pill-shaped button language for key actions and chips.
- Do use warm borders instead of heavy shadows to separate surfaces.
- Don't introduce cool blues, grays, or neon accents that fight the warm palette.
- Don't make cards or buttons sharp-cornered; the system depends on soft radii.
- Don't overuse orange on large surfaces; it works best as an accent, not a fill color.
- Don't crowd the layout with dense text blocks or tight vertical rhythm.