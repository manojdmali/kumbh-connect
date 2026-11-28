<div align="center">

# 🕉️ Kumbh Connect — Pilgrim & Event Companion Web Platform

A responsive, mobile-first web application designed to streamline event schedules, important dates, pilgrim guidance, and real-time updates for Kumbh Mela visitors and organizers.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TanStack Start](https://img.shields.io/badge/TanStack_Start-FF4154?style=for-the-badge&logo=reactquery&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Bun](https://img.shields.io/badge/Bun-000000?style=for-the-badge&logo=bun&logoColor=white)

</div>

---

## ✨ Key Features

- **Mobile-First Event & Date Cards:** Responsive card layouts optimized for smartphones so pilgrims and visitors can quickly check key bathing dates, schedules, and announcements on the go.
- **Full-Stack Type-Safe Routing:** Powered by **TanStack Start** and **TypeScript** for fast server-side rendering, type-safe navigation, and smooth client transitions.
- **Accessible & Modular UI:** Built with **Tailwind CSS** and reusable UI primitives (`components.json`) for consistent styling across mobile and desktop viewports.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | TanStack Start + React + TypeScript |
| **Runtime & Package Manager** | Bun / Node.js |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS + Prettier (`prettier-plugin-tailwindcss`) |
| **Code Quality** | ESLint + TypeScript strict configuration |

---

## 📁 Project Structure

```text
kumbh-connect/
├── public/              # Static assets, icons, and media
├── src/                 # Routes, components, date cards, and application logic
├── components.json      # UI component configuration
├── bunfig.toml          # Bun runtime configuration
├── tsconfig.json        # TypeScript compiler configuration
├── vite.config.ts       # Vite bundler configuration
└── package.json         # Project dependencies and scripts
```

---

## 🚀 Quick Start (Local Setup)

1. **Clone the repository**
   ```bash
   git clone [https://github.com/manojdmali/kumbh-connect.git](https://github.com/manojdmali/kumbh-connect.git)
   cd kumbh-connect
   ```

2. **Install dependencies** *(using Bun or npm)*
   ```bash
   bun install
   # or: npm install
   ```

3. **Start the development server**
   ```bash
   bun run dev
   # or: npm run dev
   ```
   Open the local URL displayed in your terminal (typically `http://localhost:3000` or `http://localhost:5173`) to preview the app.

4. **Build for production**
   ```bash
   bun run build
   # or: npm run build
   ```

---

## 👨‍💻 Author & Maintainer

**Manoj Devram Mali** — Technical Team Lead & Solutions Architect  
- GitHub: [@manojdmali](https://github.com/manojdmali)
- LinkedIn: [Connect on LinkedIn](https://www.linkedin.com/in/manoj-mali-87bb3532/)
