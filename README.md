# Nithin Kumar | Professional Portfolio
Welcome to my portfolio! This is a modern, high-performance web application built with React.js. It features a unique Aura Glow design system, interactive UI components, and integrated AI/IoT project showcases.
 
---

## Visual Showcase
Experience the **Aura Glow** effect and smooth **Carousel** transitions in action:

[![Portfolio Preview](https://img.shields.io/badge/▶_Watch_Preview-2563eb?style=for-the-badge&logo=googlechrome&logoColor=white)](https://github.com/user-attachments/assets/3f390fa9-3e4d-412a-82d5-3dd748e54db6)  

*Click the badge above to view the screen recording of the interface.*
 
---

##  Innovative Features

###  The "Aura Glow" UI

Unlike standard portfolios, this site uses a custom-engineered **Aura Glow** effect.

* **Dynamic Interactivity:** Headers and cards react to user presence with multi-layered CSS text-shadows and radial gradients.
* **Cohesive Design:** A unified visual language across About, Skills, Projects, and Publications.
* **Theme Intelligence:** Context-aware variables that adapt glow intensity based on Light or Dark mode.

### Smart Publications Carousel

A dedicated research showcase with advanced logic:

* **Hybrid Layout:** Displays a 2-card desktop view for readability and a single-card mobile view for focus.
* **Adaptive Visibility:** Long descriptions are automatically hidden on mobile to maintain a sleek, scroll-friendly interface.
* **Interactive Metadata:** Clickable **ISBN** badges and **Citation** buttons with integrated clipboard logic.

### Educational & Professional Timeline

* **Verified Credentials:** Integrated **SweetAlert2** popups for a smooth, high-end user experience when interacting with certificates.
* **Orbiting Visuals:** A creative "Gravity" component in the Resume section where core tech icons orbit your central profile.

---

## Technical Excellence

| Category | Technologies |
| --- | --- |
| **Core** | React.js (Hooks, Context API), Vite, JavaScript (ES6+) |
| **Styling** | CSS3 (Modern Flexbox/Grid), Custom Aura Glow Design System |
| **Communication**| **EmailJS SDK** (Serverless Contact Handling) |
| **Libraries** | SweetAlert2, Lucide-React, Font-Awesome 6 |
| **Performance** | Optimized asset loading & `cubic-bezier` animations |
---

## Project Architecture

```bash
PORTFOLIO_WEBSITE/
 ┣ public/             # Static assets (PDFs, Profile Images)
 ┣ src/
 ┃ ┣ assets/           # React SVGs and media
 ┃ ┣ components/       # Core UI Components
 ┃ ┃ ┣ About.jsx       # Personal Bio & Educational Details (with Aura Headings)
 ┃ ┃ ┣ Publications.jsx # ISBN Carousel & Adaptive Mobile View
 ┃ ┃ ┣ Internships.jsx  # Industry experience timeline
 ┃ ┃ ┣ Contact.jsx      # EmailJS Integrated Form
 ┃ ┃ ┗ ThemeContext.jsx # Global Light/Dark mode logic
 ┃ ┣ App.jsx           # Main component orchestration
 ┃ ┗ index.css         # Global design tokens and root variables
 ┣ vercel.json         # Deployment configuration
 ┗ vite.config.js      # Build optimization and proxy settings

```

---

## Installation & Setup

1. **Clone the repository**
```bash
git clone [https://github.com/NKumar-B/Portfolio.git](https://github.com/NKumar-B/Portfolio.git)
cd Portfolio

```


2. **Install dependencies**
```bash
npm install

```


3. **Install UI Enhancements**
```bash
npm install sweetalert2 lucide-react react-icons @emailjs/browser

```


4. **Launch Development Server**
```bash
npm run dev

```



---

## Contact Form Configuration
To make the contact form functional for your own use:

* Create a free account at EmailJS.
* Create a Service ID (Gmail) and an Email Template.
* Replace the **Service ID**, **Template ID**, and **Public Key** inside src/components/Contact.jsx.

---

## Adaptive UI (Responsive Design)

The portfolio is meticulously optimized for all screen sizes:

* **Desktop:** Full "Aura" intensity with multi-column layouts.
* **Laptop/Tablet:** Fluid resizing of grids and carousels.
* **Mobile:** Minimalist view with hidden non-essential text (descriptions) and touch-optimized navigation buttons.

---

## Contact & Connect

* **Email:** [nithinkumarbadduluri@gmail.com](mailto:nithinkumarbadduluri@gmail.com)
* **LinkedIn:** [@Nithin Kumar Badduluri]([www.linkedin.com/in/nithin-kumar-badduluri-3942512a6](https://www.linkedin.com/in/nithin-kumar-badduluri-3942512a6))
* **GitHub:** [@NKumar-B](https://github.com/NKumar-B)"# NithinKumarPortfolio" 
