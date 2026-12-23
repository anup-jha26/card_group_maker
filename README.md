# 🃏 Group Maker

An interactive, offline-ready web application built for fast and engaging group formation during workshops, classrooms, and events. Designed with a native app-like full-screen layout, **Group Maker** works seamlessly across tablets, smartphones, desktops, and interactive flat panels (such as Teachmint).

🌐 **Live Demo:** [cardgroupmaker.netlify.app](https://cardgroupmaker.netlify.app/)

---

## ✨ Features

* **Interactive Card Deck:** Participants tap vibrant, gradient-styled cards to reveal their assigned groups.
* **Live Progress Counter:** Tracks remaining unflipped cards against the total participant count (`localStorage`-backed persistence).
* **Shuffling Animation:** Smooth animated deck-shuffling sequence when starting or reshuffling a session.
* **App-Like Fixed Layout:** Locked to `100dvh` with a pinned header, touch-safe floating controls, and an independently scrollable, responsive card grid.
* **Quick Session Controls:** Floating glassmorphic buttons to **Reshuffle Board** or **Reset Session** at any time without blocking card scrolling.
* **Offline-Ready (PWA):** Installable as a Progressive Web App on Android, iOS/iPadOS, and interactive smartboards for full-screen offline use.

---

## 🛠️ Tech Stack

* **Frontend:** React, Vite
* **Styling:** Custom CSS (Flexbox, Fluid CSS Grid, Glassmorphism)
* **Offline & App Support:** Progressive Web App (Web App Manifest & Service Worker)
* **Hosting:** Netlify

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18 or higher recommended) installed on your system.

### Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/anup-jha26/group_maker.git
   cd group_maker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

---

## 📱 Installing for Offline Use

### Android & iOS / iPadOS (PWA)
1. Open [cardgroupmaker.netlify.app](https://cardgroupmaker.netlify.app/) in **Google Chrome** (Android) or **Safari** (iOS/iPadOS).
2. Wait a few seconds for the page assets to cache locally.
3. Open the browser menu (three dots on Android, **Share** icon on iOS) and select **Install App** or **Add to Home Screen**.
4. Launch **Group Maker** from your home screen—it will run full-screen and work completely offline.

### Interactive Flat Panels (e.g., Teachmint)
* **Via Browser:** Open the live URL in **Google Chrome** on the panel and choose **Install App** from the menu.
* **Via Standalone APK:** Package the live URL into a signed `.apk` file and install it directly onto the panel via USB.

---

## 📂 Project Structure

```text
group_maker/
├── public/
│   └── images/
│       └── app-icon.png
├── src/
│   ├── components/
│   │   ├── ActiveSession.jsx
│   │   └── Card.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── vite.config.js
└── package.json
```

---

## 👨‍💻 Author

**Anup Kumar Jha**
* GitHub: [@anup-jha26](https://github.com/anup-jha26)
