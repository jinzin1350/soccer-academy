# Kickademy design

Two surfaces, one brand:

- **The soccer page** (`soccer.html`, served at `/soccer`; `/swim` is its pool twin) is the night-match look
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

## The club site (`home.html` at `/`, and `/blog`)

The marketing site for the club app. The app itself keeps its own look (v2/style.css);
the site shares its logo, the Anton display face and the sport accents.

### Direction: matchday clubhouse at night

A dark, floodlit clubhouse: deep navy, real photos of kids playing and swimming, and the
app shown on real devices. One sport accent per thing, never mixed in one element.

### Colour

| Token | Value | Role |
|---|---|---|
| `--night` | `#08131D` | page background |
| `--night-2` | `#0E1D2B` | cards and panels on night |
| `--night-3` | `#15283A` | raised parts inside cards, inputs |
| `--line` | `rgba(255,255,255,.11)` | borders on night |
| `--ink` | `#F2F6F9` | text on night |
| `--muted` | `#9DB0C2` | secondary text on night (5.9:1 on night) |
| `--paper` | `#F2F5F7` | light sections |
| `--paper-ink` | `#0A1824` | text on paper |
| `--paper-muted` | `#475B6C` | secondary text on paper (6.6:1) |
| `--lime` | `#C8FF38` | soccer: buttons, chips and marks for soccer only |
| `--aqua` | `#4FE0EE` | swimming: the same, for swimming only |
| `--amber` | `#FFB547` | the books (accounting) module |
| `--white-cta` | `#FFFFFF` on `--night` text | the main call to action, sport-neutral |

Status in screenshots comes from the app itself. No gradients as decoration; light comes
from photos and the 3D scenes.

### Type

- Display: **Anton**, uppercase, for h1/h2 and big numbers. h1 clamp(58px, 7vw, 112px), h2 clamp(42px, 5.4vw, 80px), line-height .95.
- Body: **Inter** 400/600/800. 17px body (16px on phones), line-height 1.6, measure 60–70ch.
- Scale: 13 / 15 / 17 / 20 / 24 / 32 / h2 / h1.

### Spacing and shape

- 8px base: 8, 12, 16, 24, 32, 48, 72, 112 (section padding 112 desktop, 72 phone).
- Content width min(1240px, 90%).
- Radius: 12 small parts, 22 cards, 999 buttons and chips. Devices have their own radius.
- Shadow: one deep shadow for floating devices only (`0 40px 80px -20px rgba(0,0,0,.6)`).

### Components

- Buttons: primary white pill on night (`--ink` bg, `--night` text); ghost pill with a 1px light border; sport buttons in lime or aqua only inside that sport's card. Hover lifts 2px; focus ring 3px `--amber`.
- Chips: pill, 1px line, a coloured dot for the sport.
- Cards: `--night-2`, 22px radius, 1px line; photo cards have the photo full-bleed with a bottom shade for words. Cards tilt slightly in 3D under the pointer (off with reduced motion).
- Devices: real screenshots of the app at their true ratio inside a phone or laptop frame, never stretched; a "sample data" note beside them.
- Navigation: sticky, blurred night; links, Sign in, primary button.

### Imagery and 3D

- Photos: real-looking photos of youth soccer and swimming (in /media). Each section has at least one.
- 3D (Three.js, /site/js): the hero (pitch meets pool, ball, ring buoy, the app), the books scene (laptop with the Books page, floating cards and coins), the sport objects (ball, buoy). All pause off-screen and slow down with reduced motion; a still image stands in when WebGL is missing.
- Graphic textures (chalk playbook lines, pool lane lines) are drawn once as images in /site/img.
- Icons: one stroke set, 2px, round caps.

### Writing

Plain words for busy head coaches. No invented testimonials, numbers or logos: real quotes only, with name and role.
