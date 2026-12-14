---
name: Falafli POS
description: iPad cashier (index.html) and customer QR menu (menu.html) for a small falafel shop in Iraq. Arabic RTL, low-vision owner, works offline.
colors:
  shop-black: "#121212"
  sign-yellow: "#f5c400"
  sign-yellow-pressed: "#ddb000"
  on-yellow: "#141414"
  fryer-orange: "#f08a1c"
  paper: "#f2f2ef"
  panel: "#ffffff"
  panel-2: "#f7f7f4"
  ink: "#14211a"
  muted: "#4d5a52"
  hairline: "#dcdcd6"
  good: "#0b7a4b"
  warn: "#f2cf7a"
  bad: "#b3261e"
typography:
  label:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 18px
    fontWeight: 600
  body:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: tnum
  title:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 20px
    fontWeight: 700
  headline:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 26px
    fontWeight: 700
  display:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 32px
    fontWeight: 700
  display-xl:
    fontFamily: IBM Plex Sans Arabic
    fontSize: 40px
    fontWeight: 700
rounded:
  sm: 10px
  md: 14px
  lg: 18px
  xl: 22px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
components:
  button:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: 48px
    padding: 0 16px
  button-small:
    height: 44px
    padding: 0 12px
  button-primary:
    backgroundColor: "{colors.sign-yellow}"
    textColor: "{colors.on-yellow}"
    rounded: "{rounded.md}"
    height: 48px
  button-primary-big:
    backgroundColor: "{colors.sign-yellow}"
    textColor: "{colors.on-yellow}"
    typography: "{typography.title}"
    height: 64px
  item-tile:
    textColor: "#ffffff"
    typography: "{typography.title}"
    rounded: "{rounded.lg}"
    padding: 14px
  kpi-main:
    backgroundColor: "{colors.shop-black}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
  dialog:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.xl}"
    padding: 18px
---

# Design System: Falafli POS

## Overview

**North star: the shop sign.** Black and yellow, read from across the counter. The cashier is a tool used all day by one person, often the owner, who has low vision. Every screen opens straight into work: items to sell, orders, money. Nothing decorates; size, weight and the yellow carry the hierarchy.

Mode: Operate (cashier, reports, settings). The customer QR menu (menu.html) is the one Persuade surface: same yellow and black, louder display face (Lalezar) and food photos.

Key rules:
- Arabic RTL first. Use logical properties (`inset-inline-*`, `margin-inline-*`), never left/right for layout.
- Works offline exactly like online. Design never waits on the network: status is shown, never blocking.
- Big and clear. Nothing under 18px on iPad (v12, Hussein's rule). Phone layout (under 760px) may drop to 14px where space runs out. Receipts keep their own print sizes.

## Colors

### Primary
- **Sign yellow** (#f5c400): the one primary action per area (pay, print receipt, save). Text on it is always near-black (#141414).
- **Shop black** (#121212): top bar, the main KPI card, the "amount due" panel.

### Secondary
- **Fryer orange** (#f08a1c): the second action that moves an order forward ("ready, call number"), focus ring, caret, the extras link in the cart.

### Neutral
- **Paper** (#f2f2ef) page background, **Panel** (#fff) cards and cart, **Panel 2** (#f7f7f4) quiet buttons, **Hairline** (#dcdcd6) borders.
- **Ink** (#14211a) text, **Muted** (#4d5a52) secondary text: 7:1 on white, still AA in dark mode (#a9b8ae on #1a1a1a).
- Dark mode uses `light-dark()` pairs on the same tokens; the user can pin light or dark.

### Status
- good #0b7a4b, warn #f2cf7a, bad #b3261e. Always with a word: "متوفر" / "خلص اليوم", "4 تنبيهات".

### Named Rules
**The amber-before-red rule.** Alerts are amber (something to check). Red only when something already ran out or failed.

**Category colours are the menu's own.** Item tiles take their category colour; white text on them must stay ≥4.5:1.

## Typography

One family: IBM Plex Sans Arabic (system Arabic fallback when offline). Numbers use tabular figures.

### Hierarchy
- **Label** (600, 18px): tags, badges, time stamps on order rows. Nothing else.
- **Body** (400–700, 18px): buttons, inputs, list text, KPI labels, cart extras, table headers.
- **Title** (700, 20px): item names on tiles, dialog titles, card headings, quantity, phone-sized numbers.
- **Headline** (700, 26px): page titles, cart total, KPI values.
- **Display** (700, 32/40px): amount due, change to give back, hero KPIs, customer-facing screen. 52px only on the customer display's "ready" numbers.

Do not add sizes between steps (no 15, 17, 18, 22, 24). Make emphasis with weight or colour.

## Layout

- Spacing steps 4 / 8 / 12 / 16 / 24.
- iPad (≥761px): sell screen = item grid + 400px cart (360px under 1180px). Pages max 1100px wide.
- Phone (≤760px): top bar becomes two rows (status buttons scroll sideways, nav below). Category pills get their own row; phone order and calculator sit under them as two equal buttons. Cart is a bottom sheet with a fixed pay bar.
- Horizontal lists (categories, segmented tabs) scroll and fade at the end edge so it is clear there is more.

## Elevation & Depth

Mostly flat with tonal layers (paper → panel → panel 2). Item tiles have a soft two-layer shadow (1px + 6px blur); dialogs float with a large soft shadow over a dark scrim. No hard offset shadows.

## Shapes

Radius 10 (small chips), 14 (buttons, inputs, rows), 18 (tiles, cards), 22 (dialogs, customer screens), pill for tags and prices on tiles.

## Components

- **Buttons:** 48px tall (44px small, 64px big), same height across a row. One yellow button per area. Secondary actions are quiet panel-2 buttons; a group of secondary actions sits in a 2-column grid under the primary.
- **Item tile:** colour block, line icon or photo, name at 20px, price pill. Count badge pops in when added. Sold out shows the word "خلص" plus reduced opacity.
- **Cart line:** name 18px bold, unit price + "+ إضافات" link at 18px, 44px quantity buttons.
- **KPI cards:** reports lead with 3 hero cards (net sales in black, expenses, net profit); the rest are smaller below. Zero values turn muted so real numbers stand out.
- **Segmented control:** for choosing one of a few (order type, payment method, range, tabs); scrolls on phone, never squeezes text.
- **Dialogs:** open with a 200ms rise + fade. Close button 44px.

### Motion
- 140ms for colour and press feedback, 200ms for dialogs, badges and the cart sheet. Ease `cubic-bezier(.2,.8,.2,1)`.
- Only transform and opacity. No idle motion except the online-order button pulse, which means "a customer is waiting".
- `prefers-reduced-motion` turns all of it off.

## Do's and Don'ts

- Do keep every control at least 44px and every text at least 18px (iPad).
- Do pair every status colour with a word.
- Do show pictures (screenshots) when presenting a design to Hussein.
- Don't use `transition: all`, gradient text, side-stripe borders or emoji as icons.
- Don't hide a working feature to make a screen cleaner; group it instead.
- Don't let anything (sync, backup, online orders) block selling.
