---
name: FrankieJValdez.com
description: A living machine-room transcript for practical web design and technical work.
colors:
  tube-black: "#010703"
  tube-black-soft: "#031008"
  phosphor: "#87f99b"
  phosphor-strong: "#b7ffc2"
  afterimage: "#65b971"
  dim-signal: "#4e9259"
  shadow-green: "#0a3013"
  fault-amber: "#f4c95d"
typography:
  display:
    fontFamily: "ui-monospace, SFMono-Regular, Cascadia Mono, Segoe UI Mono, Menlo, Monaco, Consolas, monospace"
    fontSize: "clamp(2.45rem, 4.3vw, 4.7rem)"
    fontWeight: 760
    lineHeight: 0.97
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "ui-monospace, SFMono-Regular, Cascadia Mono, Segoe UI Mono, Menlo, Monaco, Consolas, monospace"
    fontSize: "clamp(2rem, 4.4vw, 4.5rem)"
    fontWeight: 700
    lineHeight: 1.03
    letterSpacing: "-0.035em"
  body:
    fontFamily: "ui-monospace, SFMono-Regular, Cascadia Mono, Segoe UI Mono, Menlo, Monaco, Consolas, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Cascadia Mono, Segoe UI Mono, Menlo, Monaco, Consolas, monospace"
    fontSize: "0.72rem"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.08em"
rounded:
  square: "0px"
  tube: "4rem"
spacing:
  xs: "0.375rem"
  sm: "0.75rem"
  md: "1.125rem"
  lg: "1.75rem"
  xl: "2.75rem"
  section: "clamp(5rem, 10vw, 10rem)"
components:
  button-primary:
    backgroundColor: "{colors.phosphor-strong}"
    textColor: "{colors.tube-black}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.72rem 1rem"
    height: "2.8rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.phosphor-strong}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.72rem 1rem"
    height: "2.8rem"
  status-chip:
    backgroundColor: "{colors.phosphor}"
    textColor: "{colors.tube-black}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "0.45rem 0.65rem"
---

# Design System: FrankieJValdez.com

## Overview

**Creative North Star: "The Machine Room Log"**

FrankieJValdez.com behaves like a green-phosphor operator terminal in a midnight machine room. It is a continuous, readable record of real problems observed, systems built, and outcomes checked. The terminal is an evidence device—not a costume: every state prints itself, every link reads as an action, and every project is documented like a useful entry in an operations history.

The system is dense but calm, technical but welcoming. It uses one visual voice, one grid, and a small state vocabulary to connect portfolio, resume, services, and contact without making visitors learn a fake command line.

**Key Characteristics:**

- Near-black curved-glass ground with phosphor text and restrained bloom.
- A continuous transcript whose indentation, rules, and status labels create hierarchy.
- Human explanations beside technical evidence, with no invented commercial claims.
- Keyboard-friendly navigation and state changes that remain conventional underneath the terminal language.
- Capability-aware scanlines, glow, and afterimages that disappear under reduced motion or constrained rendering.

## Colors

The palette is committed rather than ornamental: phosphor green owns the interface, while brightness and persistence communicate hierarchy and history. Tube Black and Tube Black Soft create the page and component grounds. Phosphor and Phosphor Strong carry current information and action. Afterimage and Dim Signal hold supporting copy and structure. Fault Amber appears only for verified metadata or attention states.

**The Phosphor Law.** Color communicates recency and state: bright means current, dim means history, amber means attention. Do not distribute accents for variety.

## Typography

**Display Font:** the terminal mono stack.
**Body Font:** the same terminal mono stack.
**Label/Mono Font:** the same terminal mono stack.

One legible monospaced family carries the entire experience. Display lines gain presence through scale, weight, bloom, and tight tracking; working copy stays open and readable at a 65–70 character measure.

- **Display:** The direct human offer; capped at the display token and never rendered as ASCII art.
- **Headline:** Section-level statements with the same structural weight as printed system output.
- **Body:** Explanations, evidence, and biographies at the body token with generous leading.
- **Label:** Uppercase metadata, commands, statuses, and controls at the label token.

**The One-Face Rule.** No serif, geometric sans, or novelty pixel font enters the system; hierarchy comes from scale, weight, case, indentation, and full-width rules.

## Layout

Desktop uses a two-column terminal field: a sticky 14.5–19rem system rail and a fluid transcript. The transcript is one vertical history with section separation at the section spacing token. Content splits only when comparison or evidence benefits from it: project selector beside readout, portrait beside biography, and paired credentials.

At 780px, the rail becomes a sticky mobile header with an explicit menu control and the transcript becomes one column. At 520px, actions stack and multi-column process, archive, and game layouts linearize. Ordinary content never requires horizontal terminal scrolling.

## Elevation & Depth

Depth comes from the curved tube frame, inset glass falloff, restrained phosphor bloom, scanlines, and current-versus-afterimage contrast. Content regions do not float. Buttons may lift by two pixels on hover; the primary action carries a low offset shadow, while individual components never receive decorative halos.

**The Curved-Glass Rule.** Atmospheric glow belongs to the tube as a whole; component glow is reserved for cursor and active signal states.

## Shapes

The outer tube uses a large elliptical radius. Inside it, controls, readouts, selectors, and chips are square and grid-aligned. One-pixel rules, dashed separators, brackets, carets, and cursor blocks provide the recurring geometry. Pills and rounded application cards do not belong to this system.

## Components

### Buttons

- **Primary:** Bright inverse phosphor block using the primary button token; it carries the one unmistakable page action.
- **Secondary:** Transparent, one-pixel Afterimage border using the secondary button token.
- **Hover / Focus:** Both invert to a bright phosphor field, lift two pixels, and retain a visible two-pixel focus outline.

### Status chips

- **Style:** Compact inverse labels using the status-chip token.
- **Use:** Current readiness and small state outputs only; not decorative section badges.

### Project selector and case readout

- **Selector:** A flat printed index with bottom rules. The active row gains a faint phosphor field and stronger text.
- **Readout:** A square bordered transcript region with a header rule, large title, and definition-list evidence rows. It never becomes a floating card.

### Navigation

- **Desktop:** Sticky rail links are dim at rest and invert on hover or current location.
- **Mobile:** A conventional button expands a full-width list. The content remains in the DOM and the button reports `aria-expanded`.

### Transcript details

- Native `details` and `summary` elements reveal the full project archive, experience proof, and game playground. Their printed labels name the action and remain keyboard-operable.

## Do's and Don'ts

### Do:

- **Do** make every major section readable as ordinary semantic web content before effects are applied.
- **Do** use brightness, indentation, and printed state to express hierarchy.
- **Do** let one orchestrated tube-on sequence establish the material, then keep the page calm.
- **Do** retain conventional anchors, buttons, focus rings, and reduced-motion behavior beneath the terminal vocabulary.

### Don't:

- **Don't** turn the page into a fake shell that requires visitors to know commands.
- **Don't** use glowing card grids, floating glass panels, or cyberpunk gradients.
- **Don't** let games or technical novelty obscure the local-business website service.
- **Don't** animate text in a way that delays access to content or harms readability.
