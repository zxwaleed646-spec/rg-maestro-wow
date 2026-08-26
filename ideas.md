# RG MAESTRO — Design Direction

## Three possible directions

### Theme Name: Tactical Broadcast
Very Brief Intro: A dark, high-contrast tournament broadcast system with sharp information panels, live status cues, and a cinematic arena mood. It treats every page like a control room for the next match.
Probability: 0.07

### Theme Name: Safe Zone Editorial
Very Brief Intro: A restrained editorial system built around map contours, cold blue safe-zone rings, and oversized typography. It feels more like a premium competition magazine than a game lobby.
Probability: 0.04

### Theme Name: Night Drop Protocol
Very Brief Intro: A kinetic, nocturnal interface with radar sweeps, alert color bursts, and a field-operations atmosphere. It makes registration, schedules, and standings feel like mission-critical information.
Probability: 0.09

## Selected Approach: Tactical Broadcast

### Design Movement
Contemporary esports broadcast design fused with military field-interface graphics and restrained neo-brutalist composition. The interface should feel like a premium tournament transmission, not a generic gaming landing page.

### Core Principles
1. **Information has rank:** live match state, countdowns, standings, and registration status must read before decorative copy.
2. **Safe-zone blue is the signature:** red and orange signal urgency, while `#1a4a6e` creates a recognizable strategic counterweight.
3. **Every surface looks engineered:** use clipped corners, data ticks, thin rules, and layered glass/steel textures instead of soft generic cards.
4. **Motion behaves like broadcast equipment:** scanlines, radar pulses, status blinks, and short staggered reveals; no noisy or weightless animation.

### Color Philosophy
`#07080a` is the command-room black that gives the interface depth. `#e8232f` is reserved for warnings, live states, and decisive CTAs so it keeps its voltage. `#ff7a1a` is tactical heat: a secondary marker for registration, objectives, and action. `#1a4a6e` is the ownable safe-zone color, used for radar rings, active navigation cues, map geometry, and calm strategic states. Steel whites and cool grays provide legible broadcast contrast.

### Layout Paradigm
Use an off-center command layout: asymmetric hero copy on the left, live match intelligence anchored on the right, and a horizontal transmission rail that cuts across the fold. Inner pages use a persistent left-side section index on desktop and stacked signal bands on mobile. Avoid placing every block in a centered equal-width grid; let the safe-zone ring and live data create visual direction.

### Signature Elements
- **Safe Zone Ring:** animated concentric radar circles around the mark, countdowns, key numbers, and empty-state moments.
- **Transmission Rail:** thin red/blue status line with channel label, date, and live signal indicator.
- **HUD Corners + Coordinates:** clipped card corners, tiny coordinate labels, and mono numerals that make content feel system-native.

### Interaction Philosophy
Interactions should confirm operational control. Hover states brighten the relevant signal and reveal a short data cue; buttons compress on press, tabs slide a blue safe-zone marker, and modals open like a broadcast panel rather than a floating generic dialog. Every action must have a visible outcome, including registration confirmation and language switching.

### Animation
Use 160–280ms cubic-bezier transitions for buttons, tabs, filters, and drawers. Use slow 8–14s radar rotations and scanline sweeps only as background atmosphere. Stagger page sections by 50ms when they enter the viewport. The hero video stays calm under a layered overlay; particles drift at low opacity, and the ring pulse stays subtle. Respect `prefers-reduced-motion` by freezing decorative effects and preserving only essential state transitions.

### Typography System
- **Display:** Rajdhani, 700/800, uppercase for English system labels and bold Arabic fallbacks for major headlines. Tight tracking, short line-height, intentional line breaks.
- **Body:** Inter, 400/500/600, generous line-height for Arabic and bilingual copy.
- **HUD Data:** JetBrains Mono, 500/700, for countdowns, coordinates, points, bracket IDs, and timestamps.
Hierarchy: eyebrow 11–12px mono; page title clamp 54–110px Rajdhani; section title 36–48px Rajdhani; card title 20–24px; body 14–17px Inter; data values 28–64px JetBrains Mono.

### Brand Essence
RG MAESTRO is the competitive broadcast layer for PUBG Mobile WOW players and organizers who want every match, bracket, and team update to feel official, immediate, and built for the next drop.
Personality: **precise, charged, commanding**.

### Brand Voice
Headlines are compact and declarative. CTAs are verbs with clear stakes. Microcopy is operational, specific, and never padded with generic welcome language.

Example lines:
- “ENTER THE SAFE ZONE / ادخل المنطقة الآمنة”
- “MATCH SIGNAL LOCKED — سجل فريقك قبل إغلاق البوابة”

### Wordmark & Logo
The mark is a sharp falcon-compass crest nested inside a segmented circular safe-zone ring. The wordmark uses a custom-styled `RG` lockup with a red slash and wide spacing, never the default browser font. The emblem appears at visible scale in the top navigation, hero radar, footer, and favicon.

### Signature Brand Color
`#1a4a6e` — **Maestro Safe Blue**, the strategic calm that distinguishes RG MAESTRO from red-only esports branding.

## Style Decisions
- Use the existing `1.mp4` as the hero motion source, but deepen it with a dark broadcast grade, particles, scanlines, and safe-zone geometry rather than replacing it.
- Use generated visual assets only where they carry major visual weight; keep data panels and information sections crisp and content-first.
- Keep Arabic and English as a first-class bilingual system with one language toggle, not duplicated pages.

## Style Decisions

- Maestro Safe Blue `#1a4a6e` becomes the dominant recurring system color for inner-page headings, active states, radar geometry, strategic containers, and calm status indicators; red remains for live danger, warnings, and decisive CTA moments.
- Major panels receive a more obvious engineered language through chamfered corners, HUD-frame utility, coordinate/tick details, inset rules, and transmission labels.
- Every inner page intro carries one immediate operational metric beside its title: registration slots, current match signal, active roster count, or live standings refresh.
- The crest is repeated at meaningful scale in the hero radar and inner-page title band so the brand is recognizable beyond typography.
