# ZeroClick.ai

A Turkish-language React + Vite single-page app that estimates a brand's
visibility in AI answer engines (Generative Engine Optimization, or GEO)
using the Google Gemini API.

## Overview

ZeroClick.ai asks a Gemini model to analyze how likely a brand is to be
mentioned and cited by AI answer engines for a given search query, and
compares it against competitors entered by the user. The model is prompted
(in Turkish) to return three numeric scores followed by a Markdown report;
the app parses the scores, computes an overall score, and shows the report
in tabs.

The interface language is Turkish, and the AI-generated report is Turkish
as well.

> **Repository description (for the GitHub "About" field):** Estimate a
> brand's visibility in AI answer engines with Gemini-powered GEO scores
> and reports.

## Features

- **AI visibility analysis form** — brand name and sector/query are
  required; competitors and website URL are optional. Analysis depth can
  be set to Low, Medium, or High, and a beta access code is required to
  submit the form.
- **Model fallback by depth level** (`src/services/analysisService.js`):
  - Low: `gemini-2.5-flash-lite`, then `gemini-3-flash`
  - Medium: `gemma-4-26b-a4b-it`, then `gemma-4-31b-it`
  - High: `gemini-3.1-pro`, then `gemini-2.5-pro`
  
  If the first model fails, the next model in the level's list is tried.
- **Score dashboard** — an animated circular score plus four metrics:
  AI Success Score, Citation Strength (`ATIF_GUCU`), Sentiment Score
  (`DUYARLILIK_SKORU`), and Competitor Dominance (`RAKIP_BASKINLIGI`).
  The success score is computed as
  `0.5 x Citation + 0.3 x Sentiment + 0.2 x (100 - Competitor Dominance)`.
  Scores missing from the model response default to 50.
- **Tabbed report** — the Markdown report is split into Market Status,
  GEO Roadmap, and Commercial Transformation sections when the expected
  headings are present (otherwise it is split into thirds), and rendered
  with a small built-in Markdown-to-HTML converter (no Markdown library
  is used).
- **Landing page sections** — glassmorphism navbar with mobile menu, a
  hero with a rotating 3D scene (Three.js via React Three Fiber/drei),
  Lenis smooth scrolling, Framer Motion animations, and static Features,
  Pricing, call-to-action, and Footer sections. The pricing buttons are
  placeholders (`href="#"`); there is no checkout or payment flow.

## Tech stack

- React 19 + Vite 8 (`@vitejs/plugin-react`)
- `@google/genai` for Gemini API calls (made directly from the browser)
- `@react-three/fiber`, `@react-three/drei`, `three` for the hero 3D scene
- `framer-motion` for animations, `lenis` for smooth scrolling,
  `lucide-react` for icons
- Vanilla CSS (one stylesheet per component), Fira Sans / Fira Code
  loaded from Google Fonts in `src/index.css`

## Prerequisites

- Node.js `^20.19.0 || >=22.12.0` (required by Vite 8)
- npm
- A Google Gemini API key

## Setup

```bash
npm install
cp .env.example .env   # then edit .env and fill in your own values
npm run dev
```

On Windows (PowerShell), copy the example file with:

```powershell
Copy-Item .env.example .env
```

## Configuration

All configuration is via environment variables. Copy `.env.example` to
`.env` and set:

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_GEMINI_API_KEY` | Yes | Google Gemini API key used by `src/services/analysisService.js`. |
| `VITE_BETA_ACCESS_CODE` | Yes, to use the form | Code the user must enter in the "Beta Erişim Kodu" field of the analysis form. If empty/unset, the form cannot be submitted. |

> **Security warning:** Variables prefixed with `VITE_` are embedded in
> the browser bundle at build time. Anyone can extract them from the
> built JavaScript, so they are **not secret** once the site is deployed.
> This is fine for local demos. For a public deployment, do not expose an
> unrestricted API key: restrict the key in Google AI Studio / Google
> Cloud Console, and preferably move the API calls behind your own
> backend. The beta access code likewise only gates the form UI; it is
> not server-side authentication (this project has no backend).

## Usage

1. Run `npm run dev` and open the URL printed by Vite.
2. Scroll to the analysis form ("AI Görünürlük Analizi").
3. Enter a brand name, a sector/query, optionally competitors
   (comma-separated) and a website URL, and pick an analysis depth
   (Low / Medium / High).
4. Enter the beta access code configured in `VITE_BETA_ACCESS_CODE` and
   submit.
5. The score dashboard and the tabbed report appear below the form.
   Results are generated on demand by the Gemini model; nothing is
   stored (there is no database).

## Available scripts

Defined in `package.json`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint over the project |

There is no test suite in this repository.

## Project structure

```
src/
  App.jsx                      Page composition and analysis state
  main.jsx                     React entry point
  services/
    analysisService.js         Gemini calls, prompt, score parsing
  components/
    Navbar.jsx                 Fixed glassmorphism navigation
    Hero.jsx                   Hero section (headline, CTAs, badges)
    Hero3D.jsx                 Three.js background scene
    AnalysisForm.jsx           Analysis input form + beta code gate
    ScoreDashboard.jsx         Animated score ring and metric cards
    ReportTabs.jsx             Tabbed Markdown report viewer
    Features.jsx               Static feature cards section
    Pricing.jsx                Static pricing section (display only)
    CTASection.jsx             Static call-to-action section
    Footer.jsx                 Footer with placeholder links
public/
  favicon.svg                  Site icon (Vite template logo — replace it)
```

## Limitations

- No backend, database, user accounts, or server-side access control;
  the Gemini API is called directly from the browser.
- Scores and reports are model-generated estimates produced from the
  prompt in `analysisService.js`; they are not measurements from
  ChatGPT, Perplexity, or other AI engines compared by this app.
- Feature/pricing copy on the landing page is static display text and
  some links are placeholders (`href="#"`).
- The built-in Markdown renderer in `ReportTabs.jsx` handles only a
  small subset (headings `###`/`####`, bold, italic, inline code, lists).

## License

MIT — see [LICENSE](LICENSE). This license applies to this repository's
code; dependencies keep their own licenses (for example,
`@google/genai` is Apache-2.0 and `lucide-react` is ISC; most others are
MIT). The Fira fonts are loaded from Google Fonts under the SIL Open
Font License. `public/favicon.svg` is the Vite template logo and should
be replaced with your own artwork before branding a deployment.
