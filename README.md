[github_readme.md](https://github.com/user-attachments/files/35690344/github_readme.md)
# 🇭🇰 HK Junior Market — Family Stock Simulator

**HK Junior Market** (`香港小小股市通`) is a kid-friendly, bilingual (English / 繁體中文) virtual stock market web app built for families. Kids start with virtual Hong Kong Dollars (`HKD`), invest in 10 familiar Hong Kong brands, read real financial headlines translated into kid-friendly summaries, and compete on a live family leaderboard.

---

## ✨ Key Features

* **10 Familiar Hong Kong Brands (in HKD):**
  * 🚇 **MTR Corporation** (`0066.HK`) — Trains, stations & shopping malls
  * 🧸 **Pop Mart** (`9992.HK`) — Blind-box collectibles & designer toys
  * 🎮 **Tencent** (`0700.HK`) — Video games, WeChat & digital media
  * 🧃 **Vitasoy** (`0345.HK`) — Soy milk, lemon tea & school drinks
  * 🍛 **Café de Coral** (`0341.HK`) — Fast-food restaurants & catering
  * ✈️ **Cathay Pacific** (`0293.HK`) — International airline & travel
  * 📱 **Xiaomi** (`1810.HK`) — Smartphones, tablets & electric vehicles
  * 🍲 **Haidilao** (`6862.HK`) — Hotpot restaurants
  * 🍘 **Want Want** (`0151.HK`) — Rice crackers, milk drinks & snacks
  * 🛍️ **MINISO** (`9896.HK`) — Plushies, character goods & lifestyle stores
* **Multi-Device Family Sessions:** Create a session with a 6-character invite code (e.g., `HK8821`) and share a 1-tap invite link over WhatsApp so everyone syncs live across phones and tablets.
* **Real HK Financial Headlines + "Explain Like I'm 10":** Pulls 3–5 real Hong Kong financial headlines per company (with automatic English translation for Chinese headlines) and synthesizes them into a plain-language summary for 10-year-olds.
* **Sunday 5:00 PM EST Weekly Market Round-Up:** Built-in weekly digest highlighting the week's top gainers, biggest movers, and family discussion prompts.
* **PIN-Protected Parent Admin Console:** Parents set a custom 4–6 digit PIN (hashed locally with SHA-256 and protected by a 60-second lockout) to advance market days, adjust round length (default 30 days), award bonus cash, or crown the round champion.
* **Bilingual Support:** Instant toggle between **English** and **Traditional Chinese (`繁體中文`)**.

---

## 📱 How to Install as a Phone App (PWA)

No App Store download is needed—install directly from your mobile browser:

* **iPhone / iPad (Safari):** Open the GitHub Pages link → tap the **Share** icon (`□↑`) → scroll down and tap **Add to Home Screen**.
* **Android (Chrome):** Open the GitHub Pages link → tap the **3-dot menu (`⋮`)** → tap **Add to Home screen**.

---

## 🛠️ Tech Stack & Hosting Setup

* **Frontend:** Single-file HTML5, Tailwind CSS (CDN), and vanilla ES Modules.
* **Database & Sync:** Firebase Firestore + Anonymous Authentication (with automatic `localStorage` fallback).
* **Hosting:** Deployed via **GitHub Pages** directly from `index.html`.

### Updating Your Live Site
1. Edit or replace `index.html` in this repository and commit to the `main` branch.
2. GitHub Pages automatically deploys the updated version within ~60 seconds.

---

## ⚠️ Disclaimer
This application uses **100% virtual currency (`HKD`)** and simulated daily price movements for educational purposes only. It is not connected to real brokerage accounts and does not constitute financial advice.
