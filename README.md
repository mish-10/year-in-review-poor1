# Year-in-Review Analyst – Basic Edition

A static frontend prototype demonstrating the appearance and layout of a Year-in-Review analytics application using hardcoded sample data.

> **Prototype Scope:** This application uses static sample data only. No AI API (such as Gemini), real-time analysis, or document parsing is implemented. Any file selected in the Document Upload demonstration screen is displayed strictly for UI preview purposes.

## Included Views

- **Yearly Overview:** Predefined static yearly summary, productivity statistics, monthly activity chart, expense summary, achievement cards, and challenges/recommendations previews.
- **Activity & Achievements:** Interactive monthly activity chart with metric switching, quarter filters, month details, and categorized achievement cards.
- **Expense Summary:** Hardcoded annual and monthly workspace expense breakdown and ledger.
- **Challenges & Plans:** Predefined 2025 challenges alongside interactive 2026 recommendation checkboxes.
- **Document Upload Demo:** Visual-only file selection interface confirming that uploaded documents are not parsed or analyzed.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build for Production

```bash
npm run build
```

The static production bundle is generated in `dist/`.

## Deploy via GitHub & Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Vercel automatically detects Vite (`vercel.json` is included):
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**—no environment variables or API keys are required.

## Deploy on Render

### Option A: Static Site (Recommended — `render.yaml` included)

1. Push this repository to GitHub and create a **Static Site** (or Blueprint) in [Render](https://dashboard.render.com/).
2. Render uses the configuration in `render.yaml`:
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
   - **Rewrite Rule:** `/*` → `/index.html`

### Option B: Web Service Fallback (`npm start`)

If deploying as a Render Web Service:
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start` (runs `vite preview --host 0.0.0.0 --port ${PORT:-3000}`)

