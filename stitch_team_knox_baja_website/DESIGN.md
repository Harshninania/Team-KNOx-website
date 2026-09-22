---
name: Team KNOx Tactical Racing
colors:
  surface: '#111317'
  surface-dim: '#111317'
  surface-bright: '#37393d'
  surface-container-lowest: '#0c0e11'
  surface-container-low: '#1a1c1f'
  surface-container: '#1e2023'
  surface-container-high: '#282a2d'
  surface-container-highest: '#333538'
  on-surface: '#e2e2e6'
  on-surface-variant: '#e5beb2'
  inverse-surface: '#e2e2e6'
  inverse-on-surface: '#2f3034'
  outline: '#ac897e'
  outline-variant: '#5c4037'
  surface-tint: '#ffb59c'
  primary: '#ffb59c'
  on-primary: '#5c1900'
  primary-container: '#ff5708'
  on-primary-container: '#511500'
  inverse-primary: '#aa3600'
  secondary: '#ffb690'
  on-secondary: '#552100'
  secondary-container: '#ec6a06'
  on-secondary-container: '#4a1c00'
  tertiary: '#b9c8de'
  on-tertiary: '#233143'
  tertiary-container: '#8392a6'
  on-tertiary-container: '#1c2b3c'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdbcf'
  primary-fixed-dim: '#ffb59c'
  on-primary-fixed: '#390c00'
  on-primary-fixed-variant: '#822700'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb690'
  on-secondary-fixed: '#341100'
  on-secondary-fixed-variant: '#783200'
  tertiary-fixed: '#d4e4fa'
  tertiary-fixed-dim: '#b9c8de'
  on-tertiary-fixed: '#0d1c2d'
  on-tertiary-fixed-variant: '#39485a'
  background: '#111317'
  on-background: '#e2e2e6'
  surface-variant: '#333538'
typography:
  display-hero:
    fontFamily: Barlow Condensed
    fontSize: 72px
    fontWeight: '800'
    lineHeight: 72px
  display-hero-mobile:
    fontFamily: Barlow Condensed
    fontSize: 44px
    fontWeight: '800'
    lineHeight: 46px
  headline-xl:
    fontFamily: Barlow Condensed
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 52px
  headline-xl-mobile:
    fontFamily: Barlow Condensed
    fontSize: 34px
    fontWeight: '800'
    lineHeight: 38px
  headline-lg:
    fontFamily: Barlow Condensed
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Barlow Condensed
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 32px
  headline-sm:
    fontFamily: Barlow Condensed
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 26px
  body-lg:
    fontFamily: Chivo
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Chivo
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Chivo
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  telemetry-data:
    fontFamily: JetBrains Mono
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 24px
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
  label-tag:
    fontFamily: Barlow Condensed
    fontSize: 13px
    fontWeight: '700'
    lineHeight: 14px
spacing:
  gutter: 1.5rem
  margin: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

This design system embodies the high-octane, precision-engineered world of collegiate BAJA SAE off-road motorsport. Built for speed, brutal terrain durability, and telemetry-grade clarity, the visual narrative combines dark industrial aesthetics with technical pit-lane functionality.

### Personality & Emotional Response
- **Brutal & Uncompromising:** Evoking the rugged mechanical strength of chromoly tube roll-cages, knobby ATV mud tires, and custom machined aluminum suspension arms.
- **Precision Engineering:** Conveying strict adherence to SAE standards through technical HUD callouts, coordinate systems, telemetry metrics, and specification plaques.
- **Electric Adrenaline:** Highlighting race-ready energy with luminous safety orange accents cutting through deep carbon-black surfaces.

### Design Movement & Aesthetic Style
The system adopts an **Aggressive Technical Industrial** design language with elements of **Tactile Pit-Lane Brutalism** and **Aviation HUD Telemetry**:
- Pitch matte black, carbon-fiber textured surfaces, and brushed cold steel.
- Laser-sharp geometric chamfers (`clip-path: polygon(...)`), crosshair reticles, and mechanical notch corners instead of generic soft rounds.
- High-contrast visual hierarchies optimized for pit-crew data readability, engineering diagrams, and high-impact sponsor displays.

## Colors

The color palette reflects off-road motorsport realities: track mud, carbon fiber chassis, machined aluminum, and high-visibility safety orange.

### Color Roles & Meaning
- **Primary (`#FF5500`):** Electric Kinetic Orange. Derived directly from the brand logo's energetic stroke and track warning flags. Used for primary race CTAs, active telemetry indicators, tachometer redlines, and critical performance alerts.
- **Secondary (`#F97316`):** Apex Amber. A balanced, high-visibility orange used for secondary interactive states, badge fills, hover states, and dynamic status tags.
- **Tertiary (`#94A3B8`):** Billet Aluminum. Represents raw suspension metal, unpainted steel linkages, and CNC-milled structural components. Used for secondary labels, grid lines, and technical borders.
- **Neutral Surface Hierarchy:**
  - `Base Floor (#060709)`: Deep void background reminiscent of engine bays and pit garages.
  - `Chassis Surface (#0D0F12)`: The primary container canvas with subtle carbon-weave microtextures.
  - `Component Elevated (#161A20)`: Raised mechanical card backgrounds.
  - `Machined Border (#252B35)`: Crisp structural boundaries framing data and visuals.

## Typography

The typographical framework communicates technical motorsport authority:
- **Headlines & Display:** Set in `Barlow Condensed` uppercase. Delivers the urgent, aerodynamic compression of track billboards, pit-board numbers, and chassis stencils. It packs dense information into high-impact visual stamps.
- **Body:** Set in `Chivo`. A confident, high-legibility geometric neo-grotesque that ensures clarity for vehicle specs, team bios, and engineering reports.
- **Telemetry & Technical HUD:** Set in `JetBrains Mono`. Dedicated to sensor readouts (RPM, torque curves, suspension travel, lap timing, SAE rulebook citations). Monospaced alignment ensures tabular numbers do not jitter during live telemetry updates.

## Layout & Spacing

The layout is built on a 12-column dynamic motorsport grid with visible technical graph guidelines reminiscent of CAD blueprints and dyno charts:
- **Outer Canvas & Sections:** Desktop margins start at `2rem` (32px), expanding to `4rem` on wide ultra-wide workstations used by CAD engineers.
- **Telemetry Rhythm:** Gaps adhere strictly to an 8-point system. Critical real-time telemetry pods use tighter spacing (`space-sm` / 8px) to bundle cohesive sensor clusters, while marketing cards and gallery elements breathe with `space-xl` (40px).
- **Engineering Cutlines:** Layout modules are separated by razor-thin, 1px segmented borders with corner reticles (`+`) rather than empty whitespace, preserving a cockpit/telemetry dashboard aesthetic.

## Elevation & Depth

This system avoids soft, floating cloud shadows in favor of **Tonal Mechanical Tiering** and **Machined Edge Accents**:
- **Layer 0 (Pit Ground):** `#060709` matte finish with a faint 24px blueprint grid overlay (`rgba(148, 163, 184, 0.04)`).
- **Layer 1 (Card Chassis):** `#0D0F12` with a 1px border of `#252B35` and angled corner cutouts.
- **Layer 2 (Interactive Modules):** `#161A20` with a dynamic 1px border highlight (`#FF5500` at 40% opacity on hover).
- **Glow & Energy:** High-intensity elements (e.g., active telemetry, win state badges) emit an aggressive neon orange core glow: `0 0 20px rgba(255, 85, 0, 0.35), inset 0 0 1px rgba(255, 85, 0, 0.8)`.

## Shapes

Rounding is set to `0` (Sharp). Curvature undermines the rugged industrial character of tubular steel cages and laser-cut aluminum gussets.
- **Chamfered Geometry:** Cards, interactive action buttons, and hero banners feature diagonal 45-degree chamfered corners (`clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))`).
- **Tread Indents:** Segmented border notches inspired by heavy-duty off-road tire lugs accent divider rules and status tabs.

## Components

### Buttons
- **Primary "Launch / Ignition" Button:** Solid `#FF5500` background, uppercase `Barlow Condensed` (bold, italicized slant), jet-black text (`#060709`), 45° chamfer on top-right and bottom-left corners. Hover triggers a high-contrast orange energy glow with rapid slide-in chevron icons (`>>>`).
- **Secondary "Telemetry / Spec" Button:** Transparent surface, 1px `#333C4D` border, cold white text, orange left-accent stripe. Hover fills with 12% orange wash.

### Technical Badges & Status Chips
- Chamfered micro-tags displaying SAE validation codes, endurance lap stats, or subsystem categories (e.g., `POWERTRAIN`, `SUSPENSION`, `CHASSIS`).
- Monospaced typography with a pulsing indicator dot (`#FF5500`) for live race data.

### Telemetry & Vehicle Spec Cards
- Structured dark containers (`#0D0F12`) framed with corner bracket graphics (`┌ ┐ └ ┘`).
- Metric value in large monospace with small orange unit subscript (e.g., `58.4` `NM @ 3800 RPM`).
- Technical wireframe diagrams and component cutaways integrated with carbon-matte background plates.

### Form Inputs & Controls
- Industrial inputs with dark recessed backgrounds (`#080A0D`), crisp 1px structural steel borders, and label prefixes formatted like terminal variables (`[PARAM_01]: INPUT_NAME`).
- Checkboxes and radio switches feature sharp square outlines and solid orange diamond selectors.

### Pit-Board Lists & Timers
- Split-flap or LED digital inspired tabular layouts for lap time comparisons, sponsor tiers, and team roster roles.