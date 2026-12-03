---
name: 생각하는 배수
description: A classroom chalkboard where each multiples problem is a paper sheet held by magnets and the scratch pad is the board itself.
colors:
  board: "#1E4A3B"
  board-hi: "#26584A"
  board-lo: "#163A2E"
  chalk: "#F4F1E8"
  chalk-2: "#C9DDD1"
  chalk-3: "#9DBBAB"
  edge: "rgba(244,241,232,.34)"
  hair: "rgba(244,241,232,.14)"
  paper: "#F7F3E8"
  paper-2: "#EFE8D7"
  paper-line: "#DDD4C0"
  ink: "#1F2420"
  ink-2: "#4E574F"
  chalk-yellow: "#FFD84D"
  yellow-ink: "#2B2614"
  chalk-pink: "#FF9DB0"
  pink-ink: "#A32D4C"
  sky-chalk: "#93D2F6"
  mint: "#86DDAE"
  ok-ink: "#1B7347"
  magnet-red: "#E4483B"
  magnet-blue: "#2D7FD3"
  magnet-yellow: "#F2B230"
  magnet-green: "#2F9A62"
  magnet-purple: "#8C5BD6"
typography:
  display:
    fontFamily: "Jua, Apple SD Gothic Neo, sans-serif"
    fontSize: "64px"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "0"
  headline:
    fontFamily: "Jua, Apple SD Gothic Neo, sans-serif"
    fontSize: "44px"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Jua, Apple SD Gothic Neo, sans-serif"
    fontSize: "34px"
    fontWeight: 400
    lineHeight: 1.2
  problem:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "24px"
    fontWeight: 600
    lineHeight: 1.85
    letterSpacing: "-0.01em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
  label:
    fontFamily: "-apple-system, BlinkMacSystemFont, Apple SD Gothic Neo, Noto Sans KR, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "12px"
  xl: "14px"
  xxl: "18px"
  pill: "999px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "10px"
  lg: "14px"
  xl: "18px"
  xxl: "22px"
  screen: "20px"
components:
  button-primary:
    backgroundColor: "{colors.chalk-yellow}"
    textColor: "{colors.yellow-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.xl}"
    padding: "0 22px"
    height: "56px"
  button-primary-xl:
    backgroundColor: "{colors.chalk-yellow}"
    textColor: "{colors.yellow-ink}"
    rounded: "{rounded.xxl}"
    padding: "0 30px"
    height: "72px"
  button-primary-disabled:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-3}"
    rounded: "{rounded.xl}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.chalk}"
    rounded: "{rounded.xl}"
    padding: "0 22px"
    height: "56px"
  step-pill:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-2}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "8px 13px 8px 9px"
  step-pill-now:
    backgroundColor: "{colors.chalk-yellow}"
    textColor: "{colors.yellow-ink}"
    rounded: "{rounded.pill}"
  step-pill-done:
    backgroundColor: "{colors.hair}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.pill}"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "30px 28px 22px"
  tray:
    backgroundColor: "{colors.board-lo}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.xl}"
    padding: "18px"
  magnet-key:
    backgroundColor: "{colors.magnet-red}"
    textColor: "#FFFFFF"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    height: "60px"
  answer-slot:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    width: "62px"
    height: "72px"
  option:
    backgroundColor: "rgba(244,241,232,.05)"
    textColor: "{colors.chalk}"
    rounded: "{rounded.lg}"
    padding: "12px 18px"
    height: "58px"
  option-selected:
    backgroundColor: "rgba(255,216,77,.14)"
    textColor: "{colors.chalk}"
    rounded: "{rounded.lg}"
  found-chip:
    backgroundColor: "{colors.chalk-yellow}"
    textColor: "{colors.yellow-ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "44px"
  paper-chip:
    backgroundColor: "#FFFFFF"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "56px"
  pad-tool:
    backgroundColor: "transparent"
    textColor: "{colors.chalk-2}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "56px"
  pad-tool-on:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.board}"
    rounded: "{rounded.pill}"
  unit-row:
    backgroundColor: "{colors.board-hi}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.xl}"
    padding: "16px 20px"
  problem-tile:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "16px"
    height: "132px"
---

# Design System: 생각하는 배수

## Overview

**Creative North Star: "Magnets on the Chalkboard"**

The whole app is a classroom chalkboard. A flat green board is the ground of every screen. Problems arrive on cream paper sheets pinned by two round magnets. The scratch pad is not a panel laid over the board: it is the board, outlined by a single chalk hairline, and the Pencil writes in chalk white. Anything the child handles to build an answer is a primary-colored magnet tile: the 5x2 keypad, the unit badges, the corner pins. When a digit lands, it snaps into a paper slot.

The system is flat and tactile at once. The board carries no texture, no wood frame, and no gradient. Depth exists only where a physical object would sit above the board: paper sheets, magnets, and the yellow submit button. Chalk yellow is the single live color. It marks the current step, the selected option, the active slot, every found condition (as a highlighter-style chalk underline), and the primary action. Chalk pink is reserved for "look again", never for "wrong". The layout is dense enough to hold sheet, tray, and board in one landscape iPad viewport, but every target stays at or above 56px.

The direction explicitly rejects the white-card edu app with a blue accent. Blue exists only as one magnet among five.

**Key Characteristics:**
- Flat chalkboard green ground (#1E4A3B family) on every screen, overlays included.
- Cream paper sheets with soft two-layer shadows, held by red and blue magnet pins.
- Chalk yellow owns every live, selected, current, and found state.
- Five primary magnet colors cycle across keypad digits and unit badges.
- Jua (self-hosted subset) for numbers, problem IDs, and chalk-written lines; the platform Korean sans for reading text.
- Touch-first: 56px minimum targets, press feedback via a 2px downward nudge, no hover-only affordances.

## Colors

A dark matte green board with chalk tints, cream paper, one chalk yellow for everything live, and five saturated magnet primaries for handled objects.

### Primary
- **Chalk Yellow** (`chalk-yellow`): the only live color. Current step pill, the primary button, the active answer slot outline, the selected option border, found-condition chips, the found-condition underline on the problem text, focus rings, text selection, hint labels, the solution's winning line, and the hold-to-enter progress bar. Text on it is always **Yellow Ink** (`yellow-ink`), never white.

### Secondary
- **Chalk Pink** (`chalk-pink`): "look again" (다시 보기). Used for the recheck mark in the condition check list, the tray message in its retry state, the strike-through color on eliminated options, and the ✗ mark on chalk lines. Always paired with text.
- **Deep Pink Ink** (`pink-ink`): pink's text-safe partner on paper, for the ✗ badge in the rule tester and the brief "nope" flash on a mis-tapped segment.
- **Mint Chalk** (`mint`) with **Correct Ink** (`ok-ink`): the satisfied-condition check icon on the board, and check marks on paper.

### Tertiary
- **Magnet Red / Blue / Yellow / Green / Purple** (`magnet-red`, `magnet-blue`, `magnet-yellow`, `magnet-green`, `magnet-purple`): physical magnet tiles only. They cycle in order across keypad digits 1-5 and 6-0, and map to units A-E. Red and blue are the sheet's corner pins. White text on all of them except Magnet Yellow, which takes Yellow Ink. Magnet Blue also inks the digit a child placed in the solution scan table.
- **Sky Chalk** (`sky-chalk`): declared for info in the direction; in the build it appears only in the success chalk-dust burst. Info rows currently use the chalk hairline instead.

### Neutral
- **Chalkboard Green** (`board`): the ground of every screen and full-screen overlay; also the browser theme color.
- **Raised Board** (`board-hi`): unit rows on the home screen.
- **Recessed Board** (`board-lo`): the answer tray, read as a shallow ledge cut into the board.
- **Chalk White** (`chalk`): primary text on the board, the default Pencil color, the active pad tool fill.
- **Faded Chalk** (`chalk-2`): secondary text on the board (ledes, descriptions, inactive step pills, tool labels).
- **Dusty Chalk** (`chalk-3`): tertiary text and hints of absence (empty-pad prompt, "/10", scrollbar thumb, disabled submit text).
- **Chalk Edge** (`edge`) and **Chalk Hairline** (`hair`): translucent chalk for outlines (ghost buttons, options, step pills) and for the softest fills and dividers (done steps, pad outline, pressed states).
- **Cream Paper** (`paper`), **Worn Paper** (`paper-2`), **Ruled Line** (`paper-line`): sheet surfaces, inset tips and explanations on paper, and borders and table rules on paper.
- **Pencil Ink** (`ink`) and **Soft Ink** (`ink-2`): primary and secondary text on paper.

### Named Rules
**The One Live Chalk Rule.** Chalk yellow is the board's only highlight. It means "here, now, found" (plus the routine's step numerals, hint labels, and praise marks that point at the routine). No second accent hue joins it, and yellow surfaces always carry dark Yellow Ink text.

**The Pink Is Not Red Rule.** A condition the answer misses is shown in chalk pink with a sentence that names it. There is no error red in the UI; red belongs to a magnet.

**The Magnets Are Objects Rule.** The five magnet primaries are for things the child picks up or that pin something down. Never use them for text accents, backgrounds, or status.

## Typography

**Display Font:** Jua (self-hosted woff2 subset, `font-display: block`), with Apple SD Gothic Neo fallback
**Body Font:** the platform Korean sans (-apple-system, Apple SD Gothic Neo, Noto Sans KR)

**Character:** Jua is round, hand-lettered, and friendly, so it reads as chalk lettering on a classroom board. It carries numbers, problem IDs, and short chalk-written lines. Reading text stays in the platform sans at large sizes so a 10-year-old can read long sentences comfortably.

### Hierarchy
- **Display** (Jua 400, 64px, 1.05): the home title only, with the key word in chalk yellow.
- **Headline** (Jua 400, 44-48px, 1): the problem number in the top bar, problem-tile numbers, and the blank-digit number boxes (56px on the sheet).
- **Title** (Jua 400, 30-36px): screen and overlay titles, solution step headings, the correct-answer tray heading (36px, chalk yellow), keypad digits (32px), answer-slot digits (46px), unit counts, chalk-written solution lines (30px).
- **Problem** (sans 600, 24px, 1.85, -0.01em, `keep-all`): the problem sentence on the sheet. Compacts to 22px/1.6-1.7 on landscape screens 900px tall or less; never smaller.
- **Body** (sans 400-700, 17-19px, 1.5-1.75, `keep-all`): tray copy, check lists, hints, rule explanations (max 46em). Buttons use 19px/700.
- **Label** (sans 600, 14-16px): step pills, chips, legends, table headers, the "/10" denominator.

### Named Rules
**The Chalk Numbers Rule.** Digits the child reads as objects (problem numbers, slots, keys, cards, dice, scan-table numbers) are set in Jua. Digits inside a sentence stay in the body sans, with tabular numerals on by default.

**The Keep-All Rule.** All Korean running text breaks by word (`word-break: keep-all`), so a word never splits across lines.

## Layout

Every screen is a full-viewport flex column with 20px side padding plus safe-area insets, a top bar of at least 60px, and 12-14px gaps. Nothing scrolls the page itself; individual panes scroll.

The solve screen is a two-column grid: a left column of at least 430px (43%) holding the paper sheet and the answer tray, and the chalkboard pad filling the rest. In portrait, the sheet spans the full width on top, and the tray (at least 330px, 46%) sits beside the pad below. The fixed four-step strip sits at the top bar's right edge; on portrait or narrow landscape (1000px or less) inactive steps collapse to their number and only the current step shows its label. Landscape screens 900px tall or less step down sheet padding, problem size, slot size (54x60), and key height (52px) to keep sheet, tray, and keypad in one viewport.

Home is a 40% / 60% split (title, lede, routine, start button / unit list) and stacks into one scrolling column in portrait. Problem tiles form a 5-column grid (4 in portrait). The solution and rule overlays use a narrow left column (36% or 260px) next to a wide paper or board pane, stacking in portrait.

Spacing rhythm is tight within groups (6-10px between chips, keys, and pills) and wider between blocks (14-22px). Sheets use generous inner padding (28-32px).

## Elevation & Depth

The board is flat. Depth appears only where a physical object sits on the board, with soft, offset, two-layer shadows. Recessed areas, like the tray, use a darker board tone rather than an inner shadow. The pad uses only a hairline outline.

### Shadow Vocabulary
- **Paper on board** (`box-shadow: 0 2px 3px rgba(0,0,0,.18), 0 10px 24px rgba(0,0,0,.16)`): the problem sheet; tiles use a slightly tighter variant (`0 8px 18px rgba(0,0,0,.14)` far layer).
- **Raised button** (`box-shadow: 0 2px 3px rgba(0,0,0,.22), 0 8px 18px rgba(0,0,0,.18)`): the yellow primary button only.
- **Magnet lip** (`box-shadow: inset 0 -4px 0 rgba(0,0,0,.18), 0 2px 4px rgba(0,0,0,.28)`): keypad keys, unit magnets (`0 3px 6px` drop), and corner pins (`inset 0 -3px 0`). The inset bottom edge is the magnet's own thickness. On press it shrinks to `-2px` as the key moves down 2px.
- **Slot inset** (`box-shadow: inset 0 2px 0 rgba(0,0,0,.08)`): the answer slot, a shallow well in paper.

### Named Rules
**The Only Objects Lift Rule.** Paper, magnets, and the primary button cast shadows. Board regions, chips, pills, and outlines never do.

## Shapes

The form language is soft rectangles and circles. Paper is barely rounded (8px), like cut sheets. Controls on the board are rounder (12-14px; 18px for the oversized start button). Step pills, chips, and pad tools are full pills. Magnets, pins, step numbers, check icons, and progress dots are circles. Borders are 1.5-2px: solid translucent chalk on the board, solid ruled-line beige on paper, dashed for empty "not found yet" slots in the found list, and dashed beige between rule sections. The found-condition mark is a 38%-height yellow band drawn under the bottom of the text, which grows from left to right.

## Components

### Buttons
Chunky, short-labeled, and thumb-sized.
- **Shape:** gently rounded (14px), 56px minimum height; the home start button is 72px tall with 18px radius and 24px text.
- **Primary:** chalk yellow with yellow ink, 19px bold, the raised-button shadow. There is one per tray or footer.
- **Disabled primary:** becomes an empty outline (inset 2px hairline) with dusty-chalk text, so it reads as "not yet" rather than as a faded yellow.
- **Ghost:** transparent with a 2px chalk-edge border and chalk text; on paper, the border becomes the ruled line and the text becomes ink.
- **Paper button:** white on paper with a ruled-line border (48px), for in-sheet actions.
- **Press:** a 2px downward nudge (`transform .12s`). There are no hover states.
- **Icons:** authored inline SVG, 24px viewBox, 2.2px round stroke (3px for check and alert marks).

### Step Strip
Four pills (number circle + label) fixed at the top right. Upcoming steps are outlined in chalk edge, done steps fill with hairline chalk, and the current step is solid chalk yellow. The solution viewer reuses the same pills.

### Paper Sheet (signature)
Cream paper, 8px radius, paper shadow, with two 22px magnet pins (red left, blue right) at the top corners. It holds the problem text, number boxes with blank digits (3px ink outline), white number cards with ink borders, dice with pip faces, and rule chips. Tappable condition segments have a dotted ink underline until found; then the yellow chalk band slides in (`.45s`).

### Answer Tray
A recessed board-lo panel (14px radius, 18px padding) under the sheet. It has a step heading with a yellow number circle, short guidance, and then the active step's control: option list, found-condition chips, or slots + keypad + submit.

### Magnet Keypad (signature)
A 5x2 grid of 60px keys in the five magnet colors, cycling in order. Digits are white 32px Jua (yellow ink on the yellow magnet). Answer slots are paper wells (62x72, 10px radius, 46px Jua); the current slot gets a 3px chalk-yellow outline. When a digit lands, the slot plays the **snap** animation: it scales to 1.28, tilts -6deg, and flashes yellow, then settles in .38s. The toggle variant (for picking candidate digits) shows outlined chalk keys that become solid yellow when on.

### Options and Found Chips
Options are 58px outlined rows on the board; selected options get a yellow border and a 14% yellow tint. Eliminated options fade to 35% with a pink strike-through. Found-condition chips pop in solid yellow, and unfound placeholders are dashed outlines.

### Condition Check List
One row per condition: a 28px circle icon (mint with a check, pink with an alert bar, or hairline with info) followed by a full sentence. Satisfied rows are faded chalk, and the missed row is white so it reads first. Color always pairs with a sentence.

### Chalkboard Pad
The pad has a 2px hairline outline and 14px radius. Its tool row holds pill tools: chalk (white), yellow, pink, eraser, undo, and clear. The active tool inverts to a solid chalk pill with board-green text. Strokes are chalk at 94% alpha, 2.2-5.8px wide by Pencil pressure. Once a Pencil is seen, finger touches are ignored. An empty-state prompt in dusty-chalk Jua fades out on the first stroke.

### Unit Rows and Problem Tiles
Unit rows are raised-board rows: a 56px magnet with the unit letter, a title and description, ten progress dots (empty, half, full, or yellow star), and an "n/10" count in Jua. Problem tiles are paper cards in a 5-column grid with a 48px Jua number and a status line.

### Overlays
Overlays are full-screen, on the board, entering with a 12px rise and fade (.35s). Solution steps are written on a board pane line by line: each chalk line wipes in left to right via clip-path (.5s, 0.18s stagger). The winning line turns yellow.

## Do's and Don'ts

### Do:
- **Do** keep every screen on the flat chalkboard green (#1E4A3B) with no texture, grain, gradient, or wood frame.
- **Do** put problems and explanations on cream paper (#F7F3E8) with ink text, and let the board carry chalk-colored text.
- **Do** use chalk yellow (#FFD84D) with yellow ink (#2B2614) for every current, selected, and found state, and for the single primary action.
- **Do** mark found conditions with the 38%-height yellow chalk band under the text, not with a box or a color change.
- **Do** build answer input from magnet tiles snapping into paper slots, with the five magnet colors in fixed order.
- **Do** keep touch targets at 56px or more and give feedback by pressing down 2px, not by hovering.
- **Do** use the shared ease (`cubic-bezier(.16,1,.3,1)`) and honor reduced motion (animations off, dust removed).
- **Do** pair every check or recheck mark with a sentence, such as "3의 배수 ✓, 짝수 ✗".

### Don't:
- **Don't** build white cards with a blue accent; blue is one magnet, never the UI accent.
- **Don't** use red or the word "틀렸어요" alone for a miss; misses are chalk pink and named per condition.
- **Don't** use magnet primaries for text, backgrounds, or status outside handled objects (keys, unit magnets, pins, placed digits).
- **Don't** add shadows to board regions, chips, pills, or the pad; only paper, magnets, and the primary button lift.
- **Don't** set the problem sentence below 22px or body text below 17px on child-facing screens.
- **Don't** use glyphs or emoji as interface icons; UI icons are authored SVG with a 2.2px round stroke.
