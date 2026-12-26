# 💰 Liquid Wealth Tracker

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)

**Professional personal wealth dashboard to monitor liquid assets, net worth, and financial growth across multiple accounts in real-time.**

---

**Dashboard kekayaan pribadi profesional untuk memantau aset likuid, nilai kekayaan bersih, dan pertumbuhan finansial di berbagai akun secara real-time.**

---

## ✨ Features / Fitur Utama

### English
- **💎 Net Worth Dashboard** — Real-time total net worth calculation with change tracking
- **📊 Multi-Account Management** — Track checking, savings, investment, crypto, cash accounts
- **📈 Asset Allocation Chart** — Visual pie chart breakdown by account type
- **📉 Wealth Trend Chart** — Line chart showing historical net worth progression
- **📸 Snapshot System** — Save net worth snapshots to track growth over time
- **💱 Multi-Currency Support** — USD, EUR, GBP, JPY, IDR with proper symbols
- **📥 Import/Export** — CSV export for Excel/Sheets, JSON backup/restore
- **🖨️ Print-Ready Reports** — Clean PDF output via `@media print` styles
- **🌓 Dark/Light Mode** — Corporate professional themes with WCAG AA contrast
- **🔊 Audio Feedback** — Subtle Web Audio API sound effects (mutable)
- **💾 Auto-Save** — LocalStorage persistence with try/catch safety
- **📱 Fully Responsive** — Dashboard adapts from mobile (360px+) to widescreen
- **♿ Accessible** — Keyboard shortcuts (Ctrl+N), WCAG AA compliant

### Bahasa Indonesia
- **💎 Dashboard Nilai Kekayaan** — Kalkulasi nilai kekayaan bersih real-time dengan pelacakan perubahan
- **📊 Manajemen Multi-Akun** — Lacak rekening giro, tabungan, investasi, crypto, uang tunai
- **📈 Grafik Alokasi Aset** — Pie chart visual breakdown berdasarkan tipe akun
- **📉 Grafik Tren Kekayaan** — Line chart menunjukkan progres nilai kekayaan historis
- **📸 Sistem Snapshot** — Simpan snapshot nilai kekayaan untuk melacak pertumbuhan
- **💱 Dukungan Multi-Mata Uang** — USD, EUR, GBP, JPY, IDR dengan simbol yang tepat
- **📥 Import/Export** — Export CSV untuk Excel/Sheets, backup/restore JSON
- **🖨️ Laporan Siap Cetak** — Output PDF bersih via style `@media print`
- **🌓 Mode Gelap/Terang** — Tema profesional korporat dengan kontras WCAG AA
- **🔊 Umpan Balik Audio** — Efek suara halus Web Audio API (bisa di-mute)
- **💾 Simpan Otomatis** — Persistensi LocalStorage dengan keamanan try/catch
- **📱 Responsif Penuh** — Dashboard beradaptasi dari mobile (360px+) hingga layar lebar
- **♿ Aksesibel** — Shortcut keyboard (Ctrl+N), memenuhi WCAG AA

---

## 🚀 Preview

![Liquid Wealth Tracker Screenshot](preview.png)

**Live Demo**: [Open on GitHub Pages](#) *(Instructions below / Instruksi di bawah)*

### Key UI Highlights:
- 💎 **Professional dashboard layout** with net worth prominence
- 📊 **Real-time asset allocation** pie chart visualization
- 📈 **Wealth trend tracking** with historical snapshots
- 🎯 **Account-level management** with balance tracking
- 🌓 **Corporate color scheme** (blue/teal primary, green accents)
- 📱 **Responsive grid** adapting to all screen sizes

---

## 📦 How to Use / Cara Pakai

### Method 1: Direct File Opening (Recommended)
**English**: Double-click `index.html` to open directly in your browser. No build process required!

**Bahasa Indonesia**: Klik dua kali `index.html` untuk membuka langsung di browser. Tidak perlu proses build!

### Method 2: Local Development Server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Then open: http://localhost:8000
```

### Quick Start Guide
1. Click **"Add Account"** to create your first account
2. Select account type (checking, savings, investment, crypto, cash)
3. Enter current balance and currency
4. View real-time net worth calculation in header
5. Monitor asset allocation in pie chart
6. Click **"Save Snapshot"** to track wealth over time
7. Export data as CSV/JSON anytime

### Keyboard Shortcuts
- **Ctrl/Cmd + N**: Add new account
- **Escape**: Close modal

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure with ARIA accessibility |
| **CSS3** | Dashboard layout (CSS Grid), semantic tokens (Light/Dark) |
| **Vanilla JavaScript** | ES6+ with LocalStorage persistence (no frameworks) |
| **Chart.js** | Asset allocation (doughnut) & wealth trend (line) charts |
| **Google Fonts** | Inter (UI) + Roboto Mono (financial numbers) |
| **Lucide Icons** | Clean SVG icons via UMD CDN |
| **Web Audio API** | Subtle interaction sound effects |

**Zero dependencies** – Works offline after first load!

---

## 📂 Project Structure

```
liquid-wealth-tracker/
├── index.html          # Main entry point (semantic HTML5)
├── styles.css          # Dashboard layout, CSS tokens, themes (Light/Dark)
├── app.js              # Account CRUD, Chart.js, snapshot system, export
├── README.md           # This file
└── .gitignore          # Git exclusions
```

---

## 🎨 Design Philosophy

This app follows **Dashboard/Command-Center** archetype with **Corporate Professional** aesthetics:

- **Financial precision**: Tabular numerals (`font-variant-numeric: tabular-nums`) for currency alignment
- **Inter + Roboto Mono**: Professional sans-serif + monospace pairing for financial data
- **Blue/Teal color system**: Trust-building financial palette (not purple gradients)
- **Clean panels**: Subtle shadows and borders, NOT glassmorphism
- **Data-first layout**: Three-column dashboard grid with accounts, charts, actions
- **Chart.js integration**: Responsive doughnut (allocation) + line (trend) charts
- **Snapshot system**: Historical net worth tracking with automatic change calculation

Inspired by: Mint, Personal Capital, Wealthfront dashboards

---

## 💰 Account Management

### Supported Account Types
- **💵 Checking Account** — Daily spending accounts
- **🏦 Savings Account** — Emergency funds, savings goals
- **📈 Investment Account** — Stocks, bonds, mutual funds, 401k, IRA
- **₿ Cryptocurrency Wallet** — Bitcoin, Ethereum, crypto holdings
- **💰 Cash** — Physical cash reserves
- **📦 Other** — Custom account types

### Net Worth Calculation
```
Total Net Worth = Sum of all account balances (converted to base currency)
```

### Wealth Change Tracking
```
Change = Current Net Worth - Previous Snapshot
Percent Change = (Change / Previous Snapshot) × 100%
```

---

## 📊 Data Visualization

### Asset Allocation Chart (Doughnut)
- Pie chart breakdown by account type
- Color-coded categories (checking=blue, savings=green, investment=purple, crypto=orange)
- Tooltip shows amount and percentage
- Updates in real-time as accounts change

### Wealth Trend Chart (Line)
- Line chart showing last 10 snapshots + current value
- X-axis: Date (month/day format)
- Y-axis: Net worth (currency formatted)
- Filled area chart with smooth curves
- Theme-aware colors (adapts to Dark/Light mode)

---

## 📥 Import & Export

### Export Formats
- **CSV**: Excel/Sheets-compatible with UTF-8 BOM encoding
  - Headers: Account Name, Type, Balance, Currency, Notes, Created, Updated
- **JSON**: Full state backup (accounts + snapshots + settings)

### Import Format
- **JSON**: Restore from previous backup (must contain `accounts` array)

### Print Report
Clean PDF via `@media print` with:
- Net worth summary
- Account list (sorted by balance)
- Hidden UI controls and charts (print-optimized)

---

## ♿ Accessibility Features

- ✅ WCAG AA contrast ratios (≥ 4.5:1) in both themes
- ✅ Keyboard shortcuts (Ctrl+N for new account, Escape to close)
- ✅ Focus-visible outlines for keyboard navigation
- ✅ ARIA labels on icon-only buttons
- ✅ Touch targets ≥ 44×44px on mobile
- ✅ Respects `prefers-reduced-motion` for animations
- ✅ Respects `prefers-color-scheme` for initial theme
- ✅ Screen reader friendly semantic HTML

---

## 🌐 Browser Compatibility

Tested on:
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Android)

Requires modern browser with:
- ES6+ JavaScript support
- Chart.js compatibility
- Web Audio API (for sound effects)
- LocalStorage (for data persistence)

---

## 🔧 Customization Ideas

Want to personalize? Try these tweaks:
1. **Add account categories** — Extend account types with custom categories
2. **Budget tracking** — Add income/expense tracking alongside wealth
3. **Goal setting** — Set net worth goals and track progress
4. **Multiple currencies** — Add currency conversion API for mixed portfolios
5. **More chart types** — Add bar chart for account comparison
6. **Custom reporting** — Generate monthly/quarterly wealth reports

---

## 📄 License

**MIT License** – Free to use, modify, and distribute.

See [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions welcome! Ideas:
- [ ] Currency conversion API integration
- [ ] Goal tracking with milestones
- [ ] Budget vs actual comparison
- [ ] Account grouping/categories
- [ ] Monthly summary reports
- [ ] Data visualization enhancements
- [ ] Mobile app (PWA)

Feel free to open issues or submit pull requests!

---

## 🙏 Acknowledgments

- Fonts: [Inter](https://fonts.google.com/specimen/Inter) & [Roboto Mono](https://fonts.google.com/specimen/Roboto+Mono)
- Icons: [Lucide Icons](https://lucide.dev/)
- Charts: [Chart.js](https://www.chartjs.org/)
- Inspiration: Mint, Personal Capital, Wealthfront

---

## 📮 Contact & Support

- **GitHub**: [@xqlvr](https://github.com/xqlvr)
- **Issues**: [Report bugs here](https://github.com/xqlvr/liquid-wealth-tracker/issues)
- **Stars**: ⭐ If you find this useful, give it a star!

---

**💰 Happy Wealth Tracking! / Selamat Memantau Kekayaan! 💰**

---

Made with ❤️ and financial discipline by developers who believe wealth management should be simple and transparent.
