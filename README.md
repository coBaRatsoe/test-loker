# Welcome to React Router!

A technical test project built with React Router v7, TypeScript, and Tailwind CSS v4. Features responsive UI components (Carousel, Card, Button) developed based on Figma design handovers.

[![Open in Figma](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://www.figma.com/design/LraEMCaVlPxmAobEPE2f7a/Test-Frontend--Copy-?node-id=4-16749&t=hTZOKolFAPjYVWQh-1)

## Features

### Responsive UI Implementation:

- 🚀 Developed a fully responsive layout that adapts seamlessly across mobile, tablet, and desktop viewports, ensuring a consistent user experience.

### Figma-to-Code Precision:

- ⚡️ High-fidelity translation of Figma designs into functional React components with a focus on "pixel-perfect" spacing and typography.

### Modern Full-Stack Architecture:

- 📦 Leveraged React Router v7 for optimized routing and server-side capabilities, providing faster initial load times.

### Type-Safe Development:

- 🔄 Integrated TypeScript for robust data handling and component props, minimizing runtime errors during the development lifecycle.

### Next-Gen Styling with Tailwind v4:

- 🔒 Utilized the latest Tailwind CSS v4 engine for high-performance styling, custom themes, and streamlined CSS maintenance.

### Interactive UI Components:

- 🎉 Modular Card System: Reusable card components designed for flexible data rendering.
- 📖 Dynamic Carousel: A smooth, touch-friendly image/content slider.

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server with HMR:

```bash
pnpm run dev
```

Your application will be available at `http://localhost:5173`.

## Building for Production

Create a production build:

```bash
pnpm run build
```

### Structure Folder

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `pnpm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── app/
│   ├── assets/    # Contains static resources like images, custom fonts, and global CSS files that are processed by the Vite bundler
│   └── components/    # Houses reusable UI elements (Atoms, Molecules, and Organisms) such as the Carousel and Button components to ensure a DRY (Don't Repeat Yourself) codebase.
│   └── layouts/    # Dedicated to structural components that wrap multiple routes (e.g., Navbar and Footer), maintaining layout consistency across the app.
│   └── routes/    # The core of the file-based routing system. Each file here represents a URL path and handles its own data loading (loaders) and actions.
│   └── services/    # Encapsulates business logic, API integrations, and data fetching utilities, separating the "how it works" from the "how it looks.
```

## Styling

This template comes with [Tailwind CSS](https://tailwindcss.com/) already configured for a simple default starting experience. You can use whatever CSS framework you prefer.

---

Built with ❤️ using React Router.
