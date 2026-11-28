# DukaanVoice Architecture & Flow

## Overview
DukaanVoice is a voice-first digital khata and ledger management web application tailored for Bharat's Kirana & MSME shopkeepers. It replaces tedious typing and pen-paper entries with high-accuracy speech processing in Hindi, Hinglish, and English.

---

## 🔁 End-to-End Core Flow

```text
  [1. Shopkeeper Speaks]
  "Ramesh ko 500 rupaye udhaar diya" / "रमेश को 500 रुपये उधार दिया"
           │
           ▼
  [2. HTML5 Web Speech API]
  Browser captures mic input via SpeechRecognition (Zero external STT keys needed)
           │
           ▼ Transcript text
  [3. POST /api/voice/parse]
  Server routes input to dual parsing engine:
     ├── Try Gemini LLM (strict JSON, 5s timeout) [if GEMINI_API_KEY present]
     └── Fallback: Deterministic Rule Engine (MAP transliteration + NUM word parser)
           │
           ▼ Structured Draft Response
  { kind: "txn", type: "credit", name: "Ramesh", amount: 500, source: "rules" }
           │
           ▼
  [4. Confirmation Card UI]
  Shopkeeper visually inspects draft:
  "Save karne se pehle dekhein: Ramesh ke naam ₹500 ka udhaar add kar doon?"
  Options: [Haan, save karo]  [Badlo]  [Raddh]
           │
           ▼ User Clicks "Haan, save karo"
  [5. POST /api/transactions]
  Server performs strict ledger validation:
     ├── Validate amount > 0
     ├── If payment: Validate payment <= customer's outstanding baaki
     └── Insert transaction & update customer balance in SQLite (better-sqlite3)
           │
           ▼ Balance Updated
  [6. Ledger & Summary Service]
  Recalculates updated customer balance, today's totals, 7-day series & breakdowns
           │
           ▼ Audio Response
  [7. Spoken Reply via speechSynthesis]
  "Ho gaya! Ramesh ka ab ₹500 baaki hai."
  UI displays success card with [Phir se suno] replay button.
```

---

## 🏛️ System Components

### 1. Client Layer (`public/`)
- **Speech Capture**: Browser-native `SpeechRecognition` with language toggle (`hi-IN` / `en-IN`).
- **Voice Feedback**: `speechSynthesis` speaks transaction outcome in natural Hindi/Hinglish.
- **Routing**: Vanilla JS hash routing (`#home`, `#sales`, `#udhaar`, `#expenses`, `#inventory`).
- **Visuals**: Heritage Kirana Theme (Maroon `#6b1527`, Gold `#b8893a`, Paper `#faf5ec`), 44px+ touch targets, mobile-first (<560px centered).

### 2. Backend API Layer (`server/`)
- **Framework**: Express on Node 20 (`node:20-bookworm-slim`).
- **REST APIs**:
  - `GET /api/health`: Healthcheck (`{ ok: true }`).
  - `GET /api/config`: Features (`llmEnabled`, `languages`).
  - `POST /api/voice/parse`: Voice text parsing.
  - `GET /api/transactions`: Transaction records with filtering.
  - `POST /api/transactions`: Validated transaction insertion.
  - `PATCH /api/transactions/:id`: Safe editing (prevents negative balances).
  - `DELETE /api/transactions/:id`: Safe deletion (prevents negative balances).
  - `GET /api/customers`: Balances & customer history.
  - `GET /api/summary`: Today/week/30d analytics & 7-day chart series.
  - `POST /api/demo/reset`: Reseed demo transactions.

### 3. Parsing Layer (`server/services/`)
- `ruleParser.js`: Pure functional parser with Devanagari numerals, word mapping (`MAP`), compound number parser (`NUM`), customer matching, type detection, and question resolution.
- `llmParser.js`: Optional Gemini 1.5 Flash parser with 5s timeout and strict JSON schema.
- `parser.js`: Orchestrator ensuring zero-failure fallback to rules.

### 4. Persistence Layer (`server/db.js`)
- **SQLite Engine**: `better-sqlite3` running in WAL mode.
- **Tables**: `transactions` (with indexed type, customer name, timestamp) and `customers`.
- **Pre-seeded**: Automatically populates 12 demo transactions on first launch.
- **Docker Mount**: Persisted across container restarts via named volume `dukaan_data`.
