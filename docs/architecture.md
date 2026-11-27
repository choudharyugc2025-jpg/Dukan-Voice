# DukaanVoice Architecture

## Overview
DukaanVoice is a smart, voice-first digital khata and ledger management web application tailored for local Indian shopkeepers (dukaandars). It supports voice commands in Hindi, Hinglish, and English to record sales, credit (udhaar), customer repayments, expenses, and inventory adjustments.

```
+-------------------------------------------------------------------+
|                        Client (Browser)                           |
|  - HTML5 Web Speech API (SpeechRecognition & SpeechSynthesis)     |
|  - Vanilla JS SPA (Router, UI components, Visual Charts)          |
|  - Responsive Mobile-first CSS Theme                              |
+---------------------------------+---------------------------------+
                                  | HTTP / JSON REST
+---------------------------------v---------------------------------+
|                       Server (Node.js/Express)                    |
|  - Static File Serving (public/)                                  |
|  - API Routes:                                                    |
|      /api/health, /api/config, /api/voice/parse,                  |
|      /api/transactions, /api/customers, /api/summary              |
|  - Hybrid Parsing Engine:                                         |
|      LLM Parser (Gemini API) + Local Rule Engine Fallback         |
|  - Ledger & Accounting Logic                                      |
+---------------------------------+---------------------------------+
                                  | SQL Queries
+---------------------------------v---------------------------------+
|                        SQLite Database                            |
|  - transactions (sales, udhaar, payments, expenses)               |
|  - customers (names, contact, balance)                            |
|  - items / inventory                                              |
+-------------------------------------------------------------------+
```

## Directory Structure
- `server/`: Backend service (API, DB, Parsing engines, ledger logic)
- `public/`: Frontend static web app (UI, styles, voice capture, pages)
- `docs/`: System documentation
- `reference/`: Design tokens, prototypes, and UI specifications
