# 🌊 FinWave — Personal Finance Tracker

A sleek, modern personal finance dashboard built with **Next.js 14**, **TypeScript**, and **Chart.js**. Track income and expenses, visualize spending patterns, and receive smart rule-based insights — all stored locally in your browser.

---

## ✨ Features

- **Add Transactions** — amount, category (dynamic by type), income/expense, date, optional note
- **Transaction List** — filterable by type, category, and date range
- **Summary Dashboard** — total income, total expenses, net balance, top spending category
- **Two Charts** — spending by category (bar chart) + income vs expenses (donut chart)
- **Category Breakdown** — visual progress bars showing % of spend per category
- **Smart Insight** — rule-based observations (savings rate, overspending alerts, budget tips)
- **Persistent Storage** — data saved to `localStorage`, no backend required
- **Sample Data** — pre-loaded seed transactions so the dashboard looks great immediately

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm** 9+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/finwave.git
cd finwave

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Project Structure

```
finwave/
├── src/
│   ├── app/
│   │   ├── layout.tsx        # Root layout with fonts & metadata
│   │   ├── page.tsx          # Entry point
│   │   └── globals.css       # Global styles & CSS variables
│   ├── components/
│   │   ├── AppShell.tsx      # Main layout, view routing, state
│   │   ├── Header.tsx        # Top navigation bar
│   │   ├── Sidebar.tsx       # Left sidebar with nav & top categories
│   │   ├── Dashboard.tsx     # Overview with stats, charts, insights
│   │   ├── TransactionList.tsx  # Filterable transaction table
│   │   ├── AddTransaction.tsx   # Add transaction form
│   │   ├── StatCard.tsx      # Reusable summary stat card
│   │   └── Toast.tsx         # Success/error toast notification
│   ├── lib/
│   │   ├── constants.ts      # Categories, colors, seed data
│   │   ├── utils.ts          # formatINR, computeSummary, generateInsight
│   │   └── useTransactions.ts  # localStorage React hook
│   └── types/
│       └── index.ts          # TypeScript interfaces
└── public/
    └── favicon.svg
```

---

## 🧠 Smart Insight Logic

The insight engine applies these rules in priority order:

1. **High spend ratio** — If expenses exceed 80% of income, warns about overspending
2. **Dominant category** — If one category is >35% of total spending, highlights it
3. **Savings rate** — If saving money, celebrates with a savings rate percentage
4. **Food budget** — If Food & Dining exceeds 15% of income, suggests meal prepping
5. **Default** — Encourages continued tracking

---

## 🎨 Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + CSS Variables |
| Charts | Chart.js + react-chartjs-2 |
| Icons | Lucide React |
| Storage | localStorage (client-side) |
| Fonts | Space Grotesk + Inter (Google Fonts) |
| Deployment | Vercel |

---

## ☁️ Deploy to Vercel

### One-click deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/finwave)

### Manual deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or deploy to production
vercel --prod
```

No environment variables are required — the app is entirely client-side.

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🔧 Customization

**Adding categories** — Edit `src/lib/constants.ts`:
```ts
export const EXPENSE_CATEGORIES = ["Food & Dining", "Housing", ...];
```

**Changing category colors** — Edit `CATEGORY_COLORS` in the same file:
```ts
export const CATEGORY_COLORS: Record<string, string> = {
  "Food & Dining": "#FF6B6B",
  ...
};
```

**Resetting data** — Open browser DevTools → Application → Local Storage → delete `fw_transactions`

---

## 📄 License

MIT — free to use, modify, and distribute.
