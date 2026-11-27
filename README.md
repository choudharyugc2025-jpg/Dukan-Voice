# 🎙️ DukaanVoice (दुकान वॉइस)

> **Voice-first Digital Bahi-Khata & Ledger for Bharat's Kirana & MSME Shopkeepers.**  
> *Record sales, manage udhaar (credit), log expenses, and query customer balances simply by speaking in Hindi, Hinglish, or English.*

---

## 📌 Problem Statement & Theme
- **Theme**: Small Business (Kirana / MSME / Local Retail)
- **Problem**: Indian shopkeepers lose hours every day manually writing physical bahi-khatas or struggling with complex accounting apps requiring tedious typing and tapping with busy hands on the counter.
- **Solution**: **DukaanVoice** makes voice the primary input. Shopkeepers speak naturally (e.g. *"Ramesh ko 200 rupaye udhaar diya"* or *"Chai ka 30 rupaye kharcha"*), review an instant confirmation card, and the ledger updates automatically with voice confirmation playback.

---

## 🌟 Key Highlights
- 🎙️ **Voice-First Input**: Uses standard HTML5 Web Speech API (no external STT API key required).
- ⚡ **Dual Engine Parsing**: Fast Gemini LLM parser with automatic, seamless fallback to a built-in deterministic Hindi/Hinglish rule parser.
- 📒 **Strict Khata Ledger**: Zero negative balance policy; customer repayment cannot exceed outstanding *baaki*.
- 🔊 **Voice Feedback**: Spoken feedback via `speechSynthesis` with a *"Phir se suno"* replay button.
- 📱 **Mobile-First Heritage Theme**: Traditional Indian accounting look (Maroon `#6b1527`, Gold `#b8893a`, Paper `#faf5ec`), 44px+ touch targets, fully responsive.
- 🚀 **Zero-Config Startup**: Starts out-of-the-box with pre-seeded demo data and no required `.env` or API keys.

---

## 🏗️ Architecture Flow

```text
Shopkeeper Speaks (Hindi / Hinglish / English)
                  │
                  ▼
   Web Speech API (SpeechRecognition)
                  │
                  ▼ Transcript
        POST /api/voice/parse
                  │
     ┌────────────┴────────────┐
     ▼                         ▼
Gemini LLM (Optional)     Built-in Rule Parser (Deterministic Fallback)
     └────────────┬────────────┘
                  │ Structured Draft (type, amount, customer, item)
                  ▼
         Confirm Card UI (Shopkeeper reviews: "Sahi hai" / "Badlo")
                  │
                  ▼ Confirmed
         POST /api/transactions
                  │
         SQLite Database (better-sqlite3)
                  │
                  ▼ Balance Updated
         Spoken Audio Feedback (speechSynthesis)
```

---

## 🚀 Quick Start & Run Instructions

### Option 1: Run with Docker Compose (Recommended)
No dependencies needed except Docker.
```bash
# Clone the repository
git clone https://github.com/choudharyugc2025-jpg/Dukan-Voice.git
cd Dukan-Voice

# Start the application
docker compose up --build
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

### Option 2: Run Locally with Node.js
Prerequisites: **Node.js 20+**

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
# Or for production:
npm start

# 3. Run unit tests
npm test
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## ⚙️ Environment Variables

The app runs with safe defaults if no `.env` file exists. To customize or enable the Gemini LLM parser:

```bash
cp .env.example .env
```

| Variable | Default | Required? | Description |
| :--- | :--- | :--- | :--- |
| `PORT` | `3000` | No | Port on which the Express server listens. |
| `NODE_ENV` | `development` | No | App environment (`development` / `production`). |
| `DB_PATH` | `./data/dukaanvoice.db` | No | Path to SQLite database file. |
| `GEMINI_API_KEY` | *(None)* | No | Optional. If omitted, falls back to built-in rule parser automatically. |

---

## 🗣️ Sample Voice Phrases to Try

| Goal | Hindi / Hinglish Voice Input | Parsed Action |
| :--- | :--- | :--- |
| **Cash Sale** | *"Do sau rupaye ki biki hui"* | Type: `sale`, Amount: `₹200` |
| **Give Udhaar** | *"Ramesh ko paanch sau rupaye udhaar diya"* | Type: `udhaar`, Customer: `Ramesh`, Amount: `₹500` |
| **Receive Payment** | *"Suresh ne teen sau rupaye jama kiye"* | Type: `payment`, Customer: `Suresh`, Amount: `₹300` |
| **Expense** | *"Chai aur samose ka assi rupaye kharcha"* | Type: `expense`, Item: `Chai`, Amount: `₹80` |
| **Balance Query** | *"Ramesh ka kitna udhaar baaki hai?"* | Voice answer: *"Ramesh ka 500 rupaye baaki hai"* |

---

## 📁 Repository Structure
```
dukaanvoice/
├── docker-compose.yml           # Multi-platform docker orchestrator
├── Dockerfile                   # Node 20 Bookworm slim container
├── .dockerignore                # Docker ignore list
├── .gitignore                   # Git exclusions
├── .env.example                 # Environment template with safe defaults
├── package.json                 # Project manifest & test scripts
├── README.md                    # Project documentation
├── docs/
│   └── architecture.md          # In-depth system design & data flows
├── reference/
│   └── dukaanvoice-prototype.html # Design & theme source of truth
├── server/                      # Express Backend & SQLite Services
│   ├── index.js                 # Server entry point (0.0.0.0:3000)
│   ├── config.js                # App configuration loader
│   ├── db.js                    # SQLite migrations & seed data
│   ├── routes/                  # REST APIs (health, voice, txn, customers, summary)
│   ├── services/                # Parsers (LLM + Rule), Ledger, & Aggregator
│   └── tests/                   # node:test suites (RuleParser & Ledger)
└── public/                      # Static Frontend SPA (Vanilla JS + CSS)
    ├── index.html               # Semantic HTML5 app shell
    ├── css/                     # Heritage theme & page styles
    └── js/                      # Modular client logic (router, voice, UI, pages)
```

---

## 🧪 Testing
Run the built-in test suite:
```bash
npm test
```
Tests cover:
- Hindi, Hinglish, & English rule parsing and number word conversions (`ruleParser.test.js`).
- Ledger calculations, validations, and negative balance restrictions (`ledger.test.js`).

---

## 📄 License
MIT License. Created for the Hackathon.
