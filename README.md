# 🌍 Fortinova Global Impact Foundation

> **Inspire Minds. Advance Human Well-being. Transform the Future.**

Welcome to the official frontend repository for the **Fortinova Global Impact Foundation** website. This platform is designed to showcase our mission, highlight our community programmes, share impact stories, and provide accessible mental health and empowerment resources.

---

## 📖 Table of Contents
- [About the Project](#-about-the-project)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🎯 About the Project
Fortinova is committed to breaking the silence around mental health, advancing human well-being, and empowering underserved communities through education, technology, and economic initiatives. This web application serves as our digital headquarters, providing a seamless, highly animated, and fully responsive experience for donors, partners, and community members.

## ✨ Key Features
- **Fully Responsive Design:** Optimized for seamless viewing on Desktop, Tablet, Android, and iOS devices.
- **Dynamic Journey Timeline:** An interactive, animated timeline showcasing our historical milestones and future roadmap.
- **Leadership & Trustees Directory:** Clean, accessible profile cards with modals detailing the background and credentials of our board members and executives.
- **Impact Programs Showcase:** Detailed breakdowns of initiatives like *Amplify*, *Modify*, and *Specify*.
- **Built-in Donation Flow:** Integrated modals for seamless, secure giving (via Paystack) and direct bank transfers.
- **Engaging Blog/Insights:** Dynamic article previews with a full reading modal experience.
- **Smooth Animations:** Powered by Framer Motion for elegant page transitions and micro-interactions.

---

## 🚀 Tech Stack

This project is built using a modern, industry-standard technology stack to ensure high performance, maintainability, and a premium user experience:

| Technology | Purpose |
| :--- | :--- |
| **React (v19)** | Component-based UI Library |
| **TypeScript** | Static typing for robust, error-free code |
| **Vite** | Ultra-fast build tool and local development server |
| **Tailwind CSS** | Utility-first styling and responsive design system |
| **Framer Motion** | Advanced animations, layout transitions, and scroll effects |
| **Lucide React** | Clean, customizable SVG iconography |

---

## 📁 Project Structure

```text
fortinova-frontend/
├── public/                 # Static files (favicon, global icons)
├── src/
│   ├── assets/             # Images, videos, logos, and fonts
│   │   ├── executives/     # Board & Executive portraits
│   │   ├── hero/           # Hero slider background images
│   │   ├── journey/        # Timeline milestone images
│   │   ├── people/         # Trustee images
│   │   ├── values/         # Core values background images
│   │   └── video/          # Impact and anniversary videos
│   ├── App.tsx             # Main application, routing, and layout logic
│   ├── main.tsx            # React DOM entry point
│   └── index.css           # Tailwind CSS directives & global styles
├── .gitignore              # Git ignore rules (node_modules, env, heavy assets)
├── package.json            # Project dependencies and scripts
├── tailwind.config.js      # Tailwind CSS custom configuration
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite bundler configuration

## 🛠️ Local Development

To run this project locally:

1. Install dependencies:
   ```bash
   npm install