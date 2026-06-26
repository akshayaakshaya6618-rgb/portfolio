# M. Akshaya — Personal Engineering Portfolio

A premium, modern, and responsive personal portfolio website showcasing the interdisciplinary work of **M. Akshaya** (ECE Undergraduate, VLSI Physical Design Engineer, and Full Stack Developer). Designed to impress technical recruiters and hiring managers, this layout highlights specialized credentials at the intersection of structural hardware engineering and full-stack software development.

## 🚀 Key Architectural Features

1. **Silicon Die Layout Hero**: Centered on an ambient, high-contrast, modern responsive layout. Includes a simulated real-time 8T SRAM and FPGA controller silicon layout rendered in pure SVG/CSS, reflecting hardware-level expertise immediately.
2. **Interactive Capabilities Matrix**: Groups technologies into distinct category grids (Languages, EDA Tools, Platforms, Databases, and Spoken Languages) with hover highlight triggers to emphasize competencies.
3. **Internship Timeline**: Beautifully structures her tenure at *Nexwave Technologies* and *ACE Electronics* with applied tech indicators and chronological bullet points.
4. **Interactive Technical Blueprints**: Integrates expander modules in the projects section. Recruiters can click any project to reveal custom, text-based schematic architectures (e.g., SRAM cell logic flow, smart blind stick signal flow) and implementation tables.
5. **Taggable Certifications Search**: Provides a live search bar that instantly filters through her extensive credentials list (TCS, Cisco, Scalar, Udemy, workshops).
6. **Academic Honors & Achievements**: Displays symposium honors, research paper presentations, and hackathons inside neat, responsive cards.
7. **Secure Contact Console**: Incorporates form validation, stateful transmission simulation, and professional status information.

---

## 🛠️ Technology Stack

* **Frontend Library**: React 19 (functional components, hooks)
* **Build System**: Vite
* **Language**: TypeScript (strict typing)
* **Styling**: Tailwind CSS v4 (fully customized typography and layout metrics)
* **Animations**: Framer Motion (`motion/react` package)
* **Icons**: Lucide React

---

## 💻 Local Setup & Development

### 1. Prerequisite
Ensure you have **Node.js** (v18+) and **npm** installed on your workstation.

### 2. Installation
Clone the project, navigate into the directory, and install the base dependencies:
```bash
npm install
```

### 3. Run Development Server
Boot the Vite server locally on port `3000`:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser to view the live preview.

### 4. Code Quality & Type-Checking
Validate code structure and execute TypeScript checks:
```bash
npm run lint
```

---

## 📦 Production Build & Deployment

To generate a fully optimized, production-ready static bundle:

```bash
npm run build
```

This compiles all TypeScript assets, optimizes Tailwind CSS utility paths, and outputs static HTML/CSS/JS files into the `/dist` directory. This static bundle can be directly deployed to any cloud hosting provider, including:
* **Google Cloud Run** / **App Engine**
* **Vercel** / **Netlify**
* **GitHub Pages**
* **Firebase Hosting**
