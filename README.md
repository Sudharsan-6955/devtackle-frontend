# ⚡ DevTackle Frontend (DevSolve)

[![Live Site](https://img.shields.io/badge/Live-devtackle.in-f59e0b?style=for-the-badge&logo=google-chrome&logoColor=black)](https://devtackle.in)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

> **DevTackle** is a high-performance community platform where developers tackle real-world programming bugs, share verified code solutions, build daily coding streaks, and get instant step-by-step debugging assistance powered by **Google Gemini 3.6 Flash**.

---

## ✨ Key Features

- 🎯 **Real-World Problem Feed**: Browse, search, and filter technical bugs by category, status, and tags with instant text search.
- 💡 **Verified Solution Engine**: Submit syntax-highlighted solutions, upvote answers, and mark community-accepted solutions.
- 🤖 **DevTackle AI Copilot (Gemini 3.6 Flash)**:
  - **Quick Summary (Free)**: Auto-extracts target objectives, diagnosed root cause errors, and detected tech stack.
  - **Step-by-Step Debug Blueprint (Pro)**: Actionable 4-step checklist and copy-pasteable production fix unlocked via Razorpay (₹19).
- 🔥 **Daily Coding Streaks**: Real-time streak counter and 90-day activity tracking to gamify developer engagement.
- 💳 **Seamless Razorpay Checkout**: Integrated secure client modal supporting Cards, UPI, and Netbanking.
- 🌓 **Adaptive Light & Dark Mode**: Fluid responsive UI hand-crafted with Tailwind CSS and Plus Jakarta Sans.

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | React 19, Vite 6 |
| **Styling** | Tailwind CSS v4, Lucide React Icons |
| **State & Cache** | TanStack React Query v5 |
| **Routing & SEO** | React Router v7, React Helmet Async |
| **Markdown & Code** | React Markdown, PrismJS Syntax Highlighting |
| **Payments** | Razorpay Checkout Web SDK |

---

## 📂 Project Structure

```text
devsolve-frontend/
├── public/                 # Favicons, web manifest, static logos
├── src/
│   ├── api/                # Modular Axios API services (Auth, Problems, AI, Payments)
│   ├── components/         # Reusable UI widgets, Markdown renderer, Navbar, Footer
│   ├── context/            # Global Auth & Theme Providers
│   ├── hooks/              # Custom React hooks (useBookmark, useProfile)
│   ├── pages/              # Explore, ProblemDetails, Dashboard, Profile, Auth
│   ├── App.jsx             # Route definitions & protected layouts
│   └── main.jsx            # Application entrypoint & React Query client
├── vite.config.js          # Vite build & bundler configuration
└── package.json
```

---

## 🚀 Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/Sudharsan-6955/devsolve-frontend.git
cd devsolve-frontend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file in the root directory:
```env
# Backend API Base URL
VITE_API_URL=http://localhost:5000/api/v1
```

### 4. Run the development server
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser.

---

## 📦 Build for Production

```bash
npm run build
```
Creates an optimized, tree-shaken static production bundle in `dist/`.

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).