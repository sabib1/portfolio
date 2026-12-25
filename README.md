# Sabib Sarkar · Portfolio

Personal portfolio website of **Sabib Sarkar**, a full-stack engineer and creative thinker based in India. Built to showcase selected work, technical capabilities, and experience with an editorial dark design and smooth interactive motion.

## Featured Projects

- **AuraMenu** — Restaurant workspace for digital menus, QR codes, tables, orders, and guest engagement analytics. Live at [auramenu.in](https://auramenu.in).
- **TrueCab** — Goa-focused taxi marketplace for map-based ride discovery, trip scheduling, and rider/vehicle preferences.

## Highlights

- Editorial dark layout with `Syne`, `Plus Jakarta Sans`, and `JetBrains Mono` typography
- Smooth scrolling with Lenis and scroll-linked reveals / subtle 3D pointer tilt with Framer Motion
- Category filtering (`All work`, `Hospitality`, `Mobility`) and accessible case-study modals
- Tabbed skills view (`Frontend`, `Backend`, `Tools & cloud`) and expandable experience timeline
- Responsive header navigation with mobile drawer menu
- Backend-free contact form that opens the visitor's email client with a prefilled subject and message to `sabibsarkar@gmail.com`

## Tech Stack

- **Framework:** React 19 (Create React App + CRACO)
- **Styling:** Tailwind CSS 3, `tailwindcss-animate`, custom CSS
- **UI & Motion:** Framer Motion, Lenis, Radix UI Dialog, Lucide React, Sonner

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view it locally.

To create a production build:

```bash
npm run build
```

## Project Structure

```text
public/
  index.html
  sabib-avatar.png
  assets/
    auramenu.png
    hero-sculpture.jpeg
    truecab.png
src/
  App.js
  App.css
  index.js
  index.css
  refinements.css
  scrollbars.css
  data/portfolio.js
  lib/utils.js
  components/
    portfolio/    # Header, Hero, Projects, About, Contact, Motion, ProjectArt, ScrollbarEffects
    ui/           # Reusable Dialog, Input, Textarea, Toaster components
```

## Contact

- **Email:** [sabibsarkar@gmail.com](mailto:sabibsarkar@gmail.com)
- **Instagram:** [@binary_brain.js](https://www.instagram.com/binary_brain.js?stkn=MXZnMjNubmJweDI0bg==)
