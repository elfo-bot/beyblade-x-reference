# Beyblade X Reference

A static reference site for Beyblade X competitive play. Look up any Beyblade, check tier rankings, compare stats, explore parts, and find popular winning combos — all from your phone while shopping.

## Features

- **Full Beyblade X Database** — 25+ beyblades with tier rankings (S/A/B/C/D), stats (1-5), and descriptions
- **Parts Catalog** — Every Blade, Ratchet, and Bit part with stats and which sets contain them
- **Popular Combos** — 1-3 competitive combos per beyblade with explanations
- **Search & Filter** — Real-time search, filter by tier/type/category, sort by any stat
- **Clickable Parts** — Click any part name to see its details and which sets include it
- **AI Update** — Use your DeepSeek API key to fetch the latest tier rankings, new releases, and combos
- **Dark/Light Mode** — Toggle with the moon/sun button
- **Mobile Friendly** — Responsive design for phone use in stores
- **Export/Import** — Export updated data as JSON, reset to defaults anytime

## Quick Start

1. Open `index.html` in any browser — that's it!
2. No build step, no dependencies, no server needed.

## Deploy on GitHub Pages

1. Create a new GitHub repository (e.g., `beyblade-x-reference`)
2. Push this folder to the repo:
   ```bash
   cd beyblade-x-reference
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/beyblade-x-reference.git
   git push -u origin main
   ```
3. Go to **Settings → Pages** in your GitHub repo
4. Set source to **Deploy from a branch**, select **main** branch, root folder `/`
5. Click Save — your site will be live at `https://YOUR_USERNAME.github.io/beyblade-x-reference/`

## AI Update

1. Click the **🤖 AI Update** button
2. Enter your DeepSeek API key (starts with `sk-`). The key is used for the current session only and is never saved.
3. Choose what to update:
   - **Tier rankings** — Refreshes S/A/B/C/D tiers based on current competitive meta
   - **Popular combos** — Updates winning combo builds from recent tournaments
   - **New releases** — Adds any new Beyblade X sets not in the database
4. Click **Run Update** — the AI fetches and processes the latest data
5. Updated data is saved to your browser's localStorage and persists across page reloads
6. Click **Export Data** to download a JSON file you can commit back to the repo
7. Click **Reset to Defaults** to revert to the original seed data

## File Structure

```
beyblade-x-reference/
├── index.html          # Main page
├── css/
│   └── style.css       # All styles
├── js/
│   ├── data.js         # Seed data + DataManager
│   ├── app.js          # Router & initialization
│   ├── render.js       # DOM rendering
│   ├── search.js       # Search, filter, sort
│   └── ai-update.js    # DeepSeek AI integration
└── README.md           # This file
```

## Data Accuracy

The seed data is best-effort based on known Beyblade X releases and community tier lists. Use the AI Update feature with your DeepSeek key to get the latest competitive information. Tier rankings and combo effectiveness change over time as new products are released and the meta evolves.

## License

MIT
