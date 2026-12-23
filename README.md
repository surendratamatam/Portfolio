<div align="center">

# Tamatam Surendra Babu — Voice-Enabled Portfolio

**AI/ML & Generative AI Engineer • Bengaluru, India**

A modern, responsive, **voice-enabled personal portfolio** built with pure **HTML5, CSS3, JavaScript, and Bootstrap 5.3** — featuring a cinematic hero banner, interactive AI term explainers, a 5-pose animated avatar guide, hover/tap narration, and a calm Dual Theme (**Dark Mode** default + **Cool Slate-Pearl Mist Light Mode**).

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Bootstrap 5.3](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![Mobile Friendly](https://img.shields.io/badge/Responsive-Mobile_%26_Desktop-0284c7?style=for-the-badge)](#cross-browser--mobile-support)

[LinkedIn](https://www.linkedin.com/in/surendra-babu-tamatam-042180219/) • [GitHub](https://github.com/surendratamatam) • [Email](mailto:surendratamatam02@gmail.com)

</div>

---

## What Makes This Portfolio Special?

- **Cinematic Hero Banner** — Full-viewport portrait composition (`assets/hero-portrait.jpg`) with editorial inline term highlights (`LLM applications`, `RAG pipelines`), quick CTAs, social links, and stack pills.
- **Interactive Voice Narration (Desktop + Mobile)** — Automatically reads full explanations of cards in a confident, first-person male neural voice (preferring Edge *Prabhat Online (Natural)* and natural OS voices):
  - **Desktop:** Hover over any card to listen; move your cursor off to stop immediately.
  - **Mobile & Tablet:** Tap any card to listen synchronously inside the touch gesture; tap again or tap empty space to stop.
  - Speaks phone numbers and postal codes **digit-by-digit** for clarity.
- **Voice Command Drawer** — Click **Voice** (navbar) or **Try Voice Command** (hero) for live waveform visuals, voice selection, and clickable quick commands (`Explain RAG`, `Show projects`, `NVIDIA experience`, `Explain LLMs`, `Skills`, `Contact`).
- **5-Pose Animated Avatar Guide** — Always-active bottom-right character (`avatar-animator.js`) rendered from 5 aligned transparent PNG poses with a rotating cyan-to-violet portal halo, soft breathing motion, 3D cursor parallax tilt, and pose switching synchronized while speaking.
- **Smart Auto-Expanding Cards** — Project, Experience, Education, and Certification cards expand smoothly on hover (desktop) or tap (mobile), with click-to-pin support.
- **Refined Dual Theme** — High-contrast **Dark Mode** (default) paired with a soft, muted **Cool Slate-Pearl Mist Light Mode** that stays easy on the eyes.
- **Interactive Ambient Background** — Subtle dot-grid, aurora gradients, and cursor-reactive neural canvas that pauses gracefully while scrolling.
- **Clean Navigation & Share Ready** — Left-aligned floating glass pill dock with an animated sliding indicator, vertical **three-dots mobile menu**, custom `TSB` SVG favicon (`assets/favicon.svg`), and Open Graph / Twitter Card metadata.

---

## Portfolio Sections (`01` – `08`)

| # | Section | Highlights |
| :-: | :--- | :--- |
| **01** | **Professional Summary** | Overview of AI/ML, Generative AI, LLM, and RAG expertise |
| **02** | **Professional Experience** | **NVIDIA Graphics Pvt. Ltd.** (Oct 2025 – Aug 2026) & **Salesforce Developer Intern** (May 2024 – Jun 2024) |
| **03** | **Technical Projects** | Filterable showcase (`All`, `ML`, `DL`, `Web Dev`) with detailed modal view:<br>• *Optimized Spam Detection* (2024 – 2025, 98–99% accuracy)<br>• *Face Mask Detection System* (2024, ~97% accuracy, 20–30 FPS live)<br>• *Spotify Clone* (2023, Full-Stack React + Node/Express + JWT) |
| **04** | **Technical Skills** | 8 core domain bento cards with clickable AI Explainer pills |
| **05** | **Education Journey** | B.Tech CSE (8.3/10, 2025), Diploma EEE (8.0/10, 2022), High School SSC (8.3/10, 2019) |
| **06** | **Professional Certifications** | Tata iQ GenAI Data Analytics (Forage, Oct 2026), Google Data Analytics, SSC Vocational (IT) |
| **07** | **Volunteer Experience & Hobbies** | TAIT & Mohana Mantra, NSS Volunteer, ASPL/SP Leadership + Cycling, Swimming, Content Creation, Video Editing, Learning New Tech |
| **08** | **Voice Guide & Let's Connect** | Natural voice selector, 6 clickable voice commands, one-click email copy, social links, and validated contact form |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Markup & Layout** | HTML5, Bootstrap 5.3.3 (CDN), Bootstrap Icons 1.11.3 |
| **Styling** | CSS3 (Custom Properties, Glassmorphism, Scroll-Spy, Responsive Breakpoints) |
| **Interactivity** | Vanilla JavaScript (ES6+), Web Speech API (`SpeechSynthesis` & `SpeechRecognition`), Canvas 2D |
| **Contact Delivery** | FormSubmit AJAX (default over `http://`/`https://`), optional Google Apps Script (`google-apps-script.gs`), `mailto:` fallback |
| **Hosting** | Zero build step — ready for **GitHub Pages**, **Netlify Drop**, or **Vercel** |

---

## Folder Structure

```text
portfolio/
├── index.html               # Single-page portfolio (Hero + Sections 01–08 + Modals)
├── styles.css               # Dual-theme styling (Dark default + Cool Slate-Pearl Light Mode)
├── script.js                # Narration, voice commands, hover/tap logic, canvas, filters & form
├── avatar-animator.js       # 5-pose transparent avatar controller & gesture crossfading
├── google-apps-script.gs    # Optional free Google Sheets DB + Gmail alert backend
├── README.md                # Project documentation & GitHub guide
└── assets/
    ├── favicon.svg          # Custom TSB gradient browser tab icon
    ├── hero-portrait.jpg    # Seamless wide hero portrait
    ├── pose-wave.png        # Avatar pose: greeting / waving
    ├── pose-think.png       # Avatar pose: thinking
    ├── pose-explain.png     # Avatar pose: explaining
    ├── pose-thumbsup.png    # Avatar pose: positive / achievements
    └── pose-talk.png        # Avatar pose: speaking
```

---

## Run Locally (No Installation Required)

1. Download or clone this repository.
2. Open `index.html` directly in **Microsoft Edge** or **Google Chrome** (Edge includes free, natural-sounding *Online Natural* neural voices).
   - *Tip:* Using VS Code **Live Server** (`http://localhost`) gives you the smoothest experience for testing links and form behavior.

> **No Node.js, npm, or build command needed.** Everything runs directly in the browser.

---

## Cross-Browser & Mobile Support

| Browser / Platform | Status | Notes |
| :--- | :---: | :--- |
| **Chrome / Edge (Desktop)** | Full | Best natural male neural voices (Edge *Prabhat*) & full microphone command support |
| **Chrome (Android) & Safari (iOS)** | Full | Tap any card to listen; `-webkit-backdrop-filter`, `100vh`/`100svh` fallbacks, no iOS input auto-zoom, three-dots mobile menu |
| **Firefox (Desktop & Mobile)** | Good | Full visual, theme, navigation, and read-aloud support; microphone voice commands (`SpeechRecognition`) are not natively supported in Firefox |
| **Older iOS Safari (< 16.4)** | Safe | Zero regex lookbehind syntax so scripts parse reliably |

---

## Connect the Contact Form

### Option 1: FormSubmit (Default — Zero Setup)
Once hosted over `https://` (GitHub Pages, Netlify, or Vercel):
1. Submit one test message through the **Let's Connect** form.
2. Open the one-time **FormSubmit activation email** sent to `surendratamatam02@gmail.com` and click **Activate**.
3. Every future submission delivers straight to your inbox.

### Option 2: Google Sheet Database + Instant Gmail (Optional, Free)
1. Create a blank spreadsheet in [Google Sheets](https://sheets.google.com).
2. Open **Extensions → Apps Script**, delete the sample code, and paste `google-apps-script.gs`.
3. Click **Deploy → New deployment → Web app** (*Execute as: Me*, *Who has access: Anyone*), authorize access, and copy the `/exec` URL.
4. Paste that URL into `const GOOGLE_SCRIPT_URL = "...";` at the top of `script.js`.

Every form submission will now log a row in Google Sheets **and** email `surendratamatam02@gmail.com` with `Reply-To` set to the visitor.

---

## Upload & Push to GitHub

1. Create a new empty repository on [GitHub](https://github.com/new) (for example: `portfolio` or `surendratamatam.github.io`). Do **not** check *Add a README file* since this repo already includes one.
2. Open a terminal inside the `portfolio/` folder and run:

```bash
git init
git config user.name "Tamatam Surendra Babu"
git config user.email "surendratamatam02@gmail.com"
git add .
git commit -m "Initial commit: Voice-enabled AI/ML portfolio"
git branch -M main
git remote add origin https://github.com/surendratamatam/<YOUR-REPO-NAME>.git
git push -u origin main
```

*(Replace `<YOUR-REPO-NAME>` with the exact name of your repository on GitHub.)*

### Deploy Live for Free (GitHub Pages)
1. On GitHub, open your repository → **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Select **`main`** and folder **`/ (root)`**, then click **Save**.
4. Your portfolio will go live within 1–2 minutes at `https://surendratamatam.github.io/<YOUR-REPO-NAME>/` (or `https://surendratamatam.github.io/` if named `surendratamatam.github.io`).

*Alternatively, drag and drop the `portfolio/` folder onto [Netlify Drop](https://app.netlify.com/drop) for an instant `https://` preview URL.*

---

## Customization Quick Guide

- **Hero photo:** Replace `assets/hero-portrait.jpg` with a wide portrait (subject positioned on the right).
- **Avatar poses:** Replace `assets/pose-*.png` with aligned transparent PNGs of the same canvas size (`390×710`).
- **Narrations & AI terms:** Edit `ITEM_NARRATIONS` and `AI_TERMS` in `script.js`.
- **Colors & themes:** Adjust CSS custom properties under `:root` (Light Mode) and `[data-bs-theme="dark"]` (Dark Mode) in `styles.css`.
- **Details & projects:** Update sections directly inside `index.html` and `PROJECTS` data inside `script.js`.

---

## Contact

**Tamatam Surendra Babu** — AI/ML & GenAI Engineer  
Bengaluru, Karnataka, 560037

- **Email:** [surendratamatam02@gmail.com](mailto:surendratamatam02@gmail.com)
- **Phone:** +91 9121415987
- **LinkedIn:** [linkedin.com/in/surendra-babu-tamatam-042180219](https://www.linkedin.com/in/surendra-babu-tamatam-042180219/)
- **GitHub:** [github.com/surendratamatam](https://github.com/surendratamatam)

---

<div align="center">
  <sub>Built with HTML5, CSS3, JavaScript &amp; Bootstrap 5.3 — Crafted for clarity, speed, and accessibility.</sub>
</div>
