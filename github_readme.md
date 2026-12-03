# HK Junior Market — Family Stock Simulator

**HK Junior Market** (`香港小小股市通`) is a kid-friendly, bilingual (English / 繁體中文) virtual stock market web app built for families. Kids start with virtual Hong Kong Dollars (`HKD`), invest in 10 familiar Hong Kong brands, read real financial headlines translated into kid-friendly summaries, and compete on a live family leaderboard.

## ✨ Key Features

* **10 Familiar Hong Kong Brands (in HKD):** Includes MTR, Pop Mart, Tencent, Vitasoy, Café de Coral, Cathay Pacific, Xiaomi, Haidilao, Want Want, and MINISO.
* **Real-Time / Delayed Market Data:** Fetches live and 15-minute delayed HKEX quotes via Yahoo Finance using a custom Cloudflare Worker proxy.
* **Multi-Device Family Sessions & Profile Restoration:** Play across multiple phones or tablets. Kids can drop off and rejoin anytime—just entering the same name restores their entire portfolio instantly.
* **Real HK Financial Headlines + "Explain Like I'm 10":** Pulls 3–5 real Hong Kong financial headlines per company (with automatic English translation) and synthesizes them into a plain-language summary for 10-year-olds without requiring any paid AI API keys.
* **Real-Time Wall-Clock Timer:** A built-in calendar timer automatically tracks the 30-day round duration without manual advancing. 
* **Sunday 5:00 PM EST Weekly Market Round-Up:** Built-in weekly digest highlighting the week's top gainers, biggest movers, and family discussion prompts.
* **PIN-Protected Parent Admin Console:** Parents set a custom 4–6 digit PIN (hashed locally with SHA-256) to adjust round lengths, award bonus cash with celebratory notes, manage/remove players, and crown the round champion.
* **Bilingual Support:** Instant toggle between **English** and **Traditional Chinese (`繁體中文`)**.

## 📱 How to Install as a Phone App (PWA)

No App Store download is needed—install directly from your mobile browser:

* **iPhone / iPad (Safari):** Open the GitHub Pages link → tap the **Share** icon (`□↑`) → scroll down and tap **Add to Home Screen**.
* **Android (Chrome):** Open the GitHub Pages link → tap the **3-dot menu (`⋮`)** → tap **Add to Home screen**.

## 🛠️ Tech Stack & Hosting Setup

* **Frontend:** Single-file HTML5, Tailwind CSS (CDN), and vanilla ES Modules.
* **Database & Sync:** Firebase Firestore + Anonymous Authentication (with automatic `localStorage` fallback).
* **Proxy Data Fetching:** Custom Cloudflare Worker (`fetch` proxy) handling CORS for Yahoo Finance.
* **Hosting:** Deployed via **GitHub Pages** directly from `index.html`.

### Updating Your Live Site

1. Edit or replace `index.html` in this repository and commit to the `main` branch.
2. GitHub Pages automatically deploys the updated version within ~60 seconds.

## ⚠️ Disclaimer

This application uses **100% virtual currency (`HKD`)** and simulated/delayed daily price movements for educational purposes only. It is not connected to real brokerage accounts and does not constitute financial advice.