---
version: alpha
name: AeroDesk
description: Airline operations dashboard for duty managers and gate agents (fictional brand, Cedar Coast).
colors:
  primary: "#3d4cf2"
  primary-hover: "#2e3ac7"
  primary-subtle: "#eef0ff"
  on-primary: "#ffffff"
  brand: "#0d1240"
  brand-raised: "#161d5c"
  on-brand: "#ffffff"
  on-brand-muted: "#b4b9e3"
  canvas: "#f1f3f6"
  surface: "#ffffff"
  subtle: "#f7f8fa"
  border: "#e6e9ef"
  border-strong: "#d3d8e1"
  text: "#11151f"
  text-secondary: "#333b4d"
  text-muted: "#4b5468"
  success: "#047857"
  success-bg: "#dcf7ea"
  warning: "#b45309"
  warning-bg: "#fef3c7"
  danger: "#b91c1c"
  danger-bg: "#fee2e2"
  accent-cyan: "#22d3e6"
  accent-magenta: "#f472d0"
  focus: "#5867ff"
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: 800
    lineHeight: 68px
  title:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
  body-strong:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
  body:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  label:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
  caption:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  data:
    fontFamily: Geist Mono
    fontSize: 13px
    fontWeight: 600
    lineHeight: 20px
rounded:
  sm: 4px
  md: 8px
  lg: 16px
  xl: 24px
  full: 999px
spacing:
  "1": 4px
  "2": 8px
  "3": 12px
  "4": 16px
  "5": 20px
  "6": 24px
  "8": 32px
  "10": 40px
  "12": 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-strong}"
    rounded: "{rounded.md}"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-danger:
    backgroundColor: "{colors.danger}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "{spacing.6}"
  stat-card:
    backgroundColor: "{colors.brand-raised}"
    textColor: "{colors.on-brand}"
    typography: "{typography.display}"
    rounded: "{rounded.lg}"
  badge-warning:
    backgroundColor: "{colors.warning-bg}"
    textColor: "{colors.warning}"
    rounded: "{rounded.full}"
  badge-success:
    backgroundColor: "{colors.success-bg}"
    textColor: "{colors.success}"
    rounded: "{rounded.full}"
  badge-danger:
    backgroundColor: "{colors.danger-bg}"
    textColor: "{colors.danger}"
    rounded: "{rounded.full}"
  badge-brand:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary}"
    rounded: "{rounded.full}"
  page:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text}"
  table-header:
    backgroundColor: "{colors.subtle}"
    textColor: "{colors.text-secondary}"
    typography: "{typography.label}"
  table-row:
    backgroundColor: "{colors.surface}"
    height: 44px
  divider:
    backgroundColor: "{colors.border}"
    height: 1px
  caption:
    textColor: "{colors.text-muted}"
    typography: "{typography.caption}"
  hero-label:
    backgroundColor: "{colors.brand}"
    textColor: "{colors.on-brand-muted}"
  stat-note-up:
    textColor: "{colors.accent-cyan}"
  count-pill:
    backgroundColor: "{colors.accent-magenta}"
    textColor: "{colors.brand}"
    rounded: "{rounded.full}"
  nav-item-active:
    backgroundColor: "{colors.primary-subtle}"
    textColor: "{colors.primary}"
---

# AeroDesk

## Overview

AeroDesk is the dashboard a duty manager keeps open for a whole shift, and the tool a gate agent uses to report problems. It should feel calm, dense and trustworthy. Calm: colour is for status, not decoration. Dense: show more rows, not more white space. Trustworthy: numbers line up, labels never disappear, and the same thing always looks the same.

Light mode is the default. Every screen must also work in dark mode (`data-theme="dark"`); the dark values live in `src/styles/tokens-dark.css`.

## Colors

- **Primary (#3d4cf2):** the main action. One primary button per view.
- **Brand (#0d1240):** the hero band and the sidebar only. Cards on it use Brand raised (#161d5c).
- **Canvas (#f1f3f6) and Surface (#ffffff):** canvas is the page behind the cards; surface is cards, tables and inputs.
- **Status colours:** success = on time, warning = delayed or gate change, danger = cancelled, errors and destructive actions. Never use a status colour for decoration.
- **Accents (cyan, magenta):** chart highlights and count pills only. Never for status.

In code, always use the CSS variable (`var(--color-action-primary)`), never the hex. The hex values here are for tools that read this file.

## Typography

Plus Jakarta Sans for everything people read. Geist Mono for flight codes, gates and times, so columns of data line up. At most two font weights in one card. Labels sit above fields and are never replaced by a placeholder.

## Layout

A 4px scale (`--space-1` to `--space-12`). Card padding and gaps between cards are `space-6`. Page margins are `space-12`. Table rows are 44px high. One hero band per screen, on the brand background.

## Elevation & Depth

Flat. Depth comes from the canvas and surface colours and a 1px border (`--color-border-default`), not from shadows. Inputs use `--color-border-strong`; keyboard focus is a 2px `--color-focus-ring` outline. Menus and modals are the only things that float.

## Shapes

`radius-md` (8px) for buttons and inputs, `radius-lg` (16px) for cards and panels, `radius-sm` (4px) for small tags, `radius-full` for badges, avatars and pills.

## Components

Use only the components in the `aero-ui` library (`projects/aero-ui`). Import from `'aero-ui'`, never from a file path.

| Need | Component | When |
|---|---|---|
| Any action | `button[adButton]` | variant primary / secondary / ghost / danger; size sm / md |
| Text field | `ad-input` | every form field; helper text below, an error replaces it |
| Container | `ad-card` | things you can act on; plain sections need no card |
| Headline number | `ad-stat-card` | hero band only |
| Data list (5+ rows) | `ad-table` + `tr[adTableRow]` | flights, rosters, logs |
| Status | `ad-badge` | on time = success, boarding = brand, delayed / gate change = warning, cancelled = danger |
| Person | `ad-avatar` | crew and staff |
| Nothing to show | `ad-empty-state` | every list has one |

If a screen needs something that is not in this table, stop and ask. If told to build it anyway, build it from tokens and mark it DRAFT.

## Do's and Don'ts

- Do use one primary button per view; everything else is secondary or ghost.
- Do give every list an empty state.
- Do check text contrast (4.5:1) in light and dark mode.
- Don't use a raw hex, rgb or px value in a component; use the tokens.
- Don't put a primary button inside a table row.
- Don't use a placeholder as a label.
- Don't build a new component silently.
