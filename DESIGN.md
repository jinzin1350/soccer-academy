# Pitch Ready design

Two surfaces, one brand:

- **The landing page** (`landing.html`, served at `/`) is the night-match look
  from the Pitch Ready v5 design: floodlit photos, lime on near-black, Anton
  headlines, Bolt the mascot. Its tokens are in the next section.
- **The app** (`index.html`, served at `/app` and inside the Android app) is the
  daytime pitch: grass green, white chalk lines, shirt numbers. Its tokens follow.

## Landing page (v5)

| Token | Value | Role |
|---|---|---|
| `--ink` | `#101a14` | Page background, text on light sections |
| `--lime` | `#c8ff38` | The action colour: buttons, highlights, the ticker band, the Bolt section |
| `--cream` | `#f3f5ed` | Light sections (features, pricing, questions) |
| `--green` | `#12452e` | Deep green panels |
| `--muted` | `#a9b8ad` | Secondary text on dark |
| focus | `#ff9a38` | 3px keyboard focus ring |

- Headlines: **Anton** (the web twin of Impact, which phones don't have),
  uppercase, weight 400, letter-spacing -0.01em. Body: Arial.
- Buttons: lime fill with ink text, 5px radius; secondary is a white outline.
- Pictures: each served at the size it's shown. Phones get crops (`hero-m`,
  `closing-m`); cards are cropped to the part they show. About 200 KB on a phone.
- **Bolt** (`media/bolt-*.webp`, transparent): 880 and 660 px tall on the landing
  page, 300 px in the app (shown at 72 to 124 px: the start screen, a saved
  check-in, the empty session list).

## App

## Color

| Token | Value | Role |
|---|---|---|
| `--paper` | `#F1F4F0` | Page background |
| `--card` | `#FFFFFF` | Cards, phone screens, inputs |
| `--soft` | `#E8EDE8` | Empty bar tracks, quiet fills |
| `--line` | `#D9E0DA` | Borders and dividers |
| `--muted` | `#56635B` | Secondary text (5.9:1 on paper) |
| `--ink` | `#18221C` | Body text and headings on light |
| `--pitch` | `#0C5A3E` | Primary: links, secondary buttons, the app header, dark sections (white text 7.9:1) |
| `--pitch-stripe` | `#0E6646` | The lighter mown stripe on pitch backgrounds |
| `--pitch-deep` | `#083F2B` | Footer and the darkest pitch areas |
| `--chalk` | `#FFFFFF` | Text and pitch markings on green; markings at 45% opacity |
| `--bib` | `#FF7A2F` | Accent, used once per screen: the main call to action, with `--ink` text (6.2:1) |
| `--focus` | `#12A86B` on light, `#FFFFFF` on green | Keyboard focus ring |
| `--good` / `--late` / `--absent` | `#1E7A45` / `#8F5300` / `#8A2C2C` | App states only (present, late, absent) |

Academies pick a kit colour in the app; the website always uses pitch green.

## Typography

- **Big Shoulders Display** 800 for headings and shirt numbers: condensed, like a
  stadium scoreboard.
- **Lexend** 400 and 700 for everything else.

| Name | Size / line height | Use |
|---|---|---|
| hero | clamp(56px, 10vw, 116px) / 0.9 | The one h1 |
| h2 | clamp(40px, 6vw, 68px) / 0.95 | Section headings |
| number | 40px / 1 | Shirt numbers in steps |
| h3 | 22px / 1.25, Lexend 700 | Feature titles |
| lead | 19px / 1.55 | Hero and section intro |
| body | 17px / 1.6 | Paragraphs, 64ch max |
| small | 14.5px / 1.45 | Captions, notes |

Sentence case everywhere. No all-caps labels above headings.

## Spacing

4-based scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`--s1` to `--s10`).
Sections: 128px apart on desktop, 80px on phones. Content width 1180px with
24px gutters; text columns stay under 64ch.

## Shape and depth

- Radius: 10px small controls, 16px cards and buttons, 30px phone screens,
  999px chips.
- One shadow, for phones lying on the pitch: `0 34px 60px -24px rgba(4, 34, 22, .55)`.
  Cards use a 1px `--line` border, not shadows.

## Components

- **Primary button**: `--bib` fill, `--ink` text, 56px tall, 16px radius. Hover:
  darker bib `#F06A1F`. Focus: 3px ring. One per view.
- **Secondary button**: on green, 2px chalk outline with chalk text; on light,
  2px `--pitch` outline with pitch text.
- **Quiet link**: underlined `--pitch` text, 44px tap height in navigation.
- **Navigation**: shirt mark and wordmark left; Sign in and the primary button
  right. On phones only the wordmark, Sign in and the primary button.
- **Cards**: white, 1px line, 16px radius, 24px padding. Used for groups of
  facts, not for every block.
- **Footer**: `--pitch-deep`, chalk text.

## Imagery and icons

- Real screens from the app, captured at phone size and shown in a dark green
  phone frame. No stock photos, no illustrations of people.
- Pitch markings (halfway line, centre circle, penalty box) drawn as thin chalk
  lines over mown stripes, for the hero and the closing band.
- Shirt avatars with numbers, the same drawing the app uses, mark steps and the
  logo.
- Icons: the app's own line icons (whistle, team, chart, moon), 2px stroke.
