# Karthavya S — Portfolio

Personal portfolio website built with Next.js, React, TypeScript, and Tailwind CSS.

## Live Demo

- **Deployed Portfolio:** [Add your deployed portfolio URL here](https://your-deployed-url.com)

---

## Prerequisites

- **Node.js** (v20+ recommended)
- **pnpm** (`10.33.2` as configured in `package.json` — install globally via `npm install -g pnpm` or enable via `corepack enable`)

---

## Running Locally

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables (optional)

The contact form API (`/api/contact`) supports optional email delivery providers defined in `.env.example`. To enable them locally, copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Variables in `.env.example`:

- `RESEND_API_KEY` — Resend API key
- `WEB3FORMS_ACCESS_KEY` — Web3Forms access key
- `FORMSPREE_FORM_ID` — Formspree form ID
- `RECIPIENT_EMAIL` — Destination email address

> Note: The site runs locally even without setting these keys; they are only needed to dispatch contact form submissions externally.

### 3. Start the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the portfolio.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts the Next.js development server (`next dev`) |
| `pnpm build` | Creates a production build (`next build --webpack`) |
| `pnpm start` | Serves the production build (`next start`) |
| `pnpm lint` | Runs ESLint across the project (`eslint`) |
