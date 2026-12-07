# Free Senior Benefits Kit

Printable, fillable tools to help seniors claim **Social Security**, **Medicare**, **SNAP** food assistance, and **property-tax relief**. No account needed. No internet required after you download or print.

**Credit: Asdale Dynamics, LLC**

---

## What's in this kit

| Tool | File | Purpose |
|------|------|---------|
| Benefit checklist | `checklist.html` | See which benefits you may qualify for, track documents, and mark what you've applied for. |
| Application tracker | `tracker.html` | Record every application you send: date, method, confirmation number, and status. |
| Appointment log | `log.html` | Write down phone calls and office visits: who you spoke with, what was discussed, and what comes next. |

All three tools are **fillable HTML** — type directly on your phone, tablet, or computer, or print them blank and write by hand. The print view hides buttons and shows only your filled form.

---

## Usage

### Quick start (open in browser)

1. Download or clone this folder.
2. Open `index.html` in any web browser.
3. Click **Benefit checklist**, **Application tracker**, or **Appointment log**.
4. Fill in the forms.
5. Press **Print** (or `Ctrl+P` / `Cmd+P`) to make a paper copy.

No server, no build step, no account — just open the HTML files.

### Run automated tests

```bash
npm test
```

This runs a Node.js test suite (`node --test`) that validates:
- All HTML, CSS, JS, README, and LICENSE files exist
- Each tool links correctly and has the expected form fields
- README has a Usage section with copy-paste commands
- LICENSE contains the exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`
- `idea.md` contains `VERDICT: BUILD`
- No placeholder content (TODO, FIXME, Lorem ipsum, etc.) in source files

### Print from the command line (headless)

If you want to generate PDFs without a GUI:

```bash
# Requires a headless Chromium (e.g., via puppeteer or playwright)
# Example with puppeteer (install first: npm i puppeteer):
npx puppeteer-core --no-sandbox --print-to-pdf=checklist.pdf checklist.html
npx puppeteer-core --no-sandbox --print-to-pdf=tracker.pdf tracker.html
npx puppeteer-core --no-sandbox --print-to-pdf=log.pdf log.html
```

---

## Benefits covered

- **Social Security retirement** (age 62+)
- **Social Security disability (SSDI)**
- **Supplemental Security Income (SSI)**
- **Medicare** (health insurance at 65+ or with certain disabilities)
- **Medicare Savings Program** (state help with premiums and costs)
- **Extra Help / Medicare Part D** (low-cost prescription drug coverage)
- **SNAP** (monthly grocery money on an EBT card)
- **Property-tax relief** (homestead exemption, senior freeze, circuit-breaker credit — varies by county)

Official application links are included in the kit (ssa.gov, medicare.gov, fns.usda.gov/snap, benefits.gov).

---

## Requirements

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js 18+ only if you want to run `npm test`
- No internet required after the files are on your device

---

## License

MIT License — see [LICENSE](LICENSE).

**Copyright (c) 2026 Asdale Dynamics, LLC**

---

## About Asdale Dynamics, LLC

Asdale Dynamics, LLC (Indiana, formed October 2026) creates beginner-friendly AI education, books, guides, and practical tools. Founder Dylan Asdale (registered nurse turned AI author) writes and builds resources that explain technology in plain English — step by step, never condescending.

Hub site: https://dylanasdale.github.io