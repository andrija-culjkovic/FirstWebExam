# 🎨 FirstWebExam – Atelje Čuljković

A responsive, single-page website for a fictional painting atelier, **Atelje Čuljković**. Built with HTML, CSS and vanilla JavaScript as my first web exam project.

The website content is written in **Serbian** (`lang="sr"`).

---

![Atelje Čuljković home page](screenshots/home.jpg)

[Gallery](screenshots/gallery.jpg) · [Mobile view](screenshots/mobile.jpg)

## ✨ Features

- **Sticky navigation bar** with animated underline links and an accessible mobile menu
- **Hero section** with a studio image and a call-to-action button
- **About section** – two-column layout (text + image) that stacks on small screens
- **Gallery** – responsive CSS Grid with hover zoom and a sliding title overlay
- **Services & price list** – styled table with zebra rows and hover highlight
- **Contact form** – name, email, phone, service selector and message, with built-in HTML validation and local demo confirmation (no data sent)
- **Footer** – fictional address and contact info, quick links and placeholder social links
- **Responsive layout** – a stacked layout on phones and a two-column gallery on larger screens

## 🛠️ Technologies

| Technology | Used for |
|------------|----------|
| HTML5 | Semantic page structure |
| CSS3 | Flexbox, Grid, transitions, media queries |
| JavaScript | Mobile navigation, local demo form |

A small vanilla JavaScript file controls the mobile menu and keeps the demo form local. No backend is used.

## 📁 Project Structure

```
FirstWebExam/
├── index.html
├── css/
│   └── style.css
├── fonts/                 # Local web fonts and their licenses
├── screenshots/           # Desktop and mobile previews
├── images/
│   ├── atelje.webp
│   ├── hero.jpg
│   ├── background.jpg
│   ├── artwork1.jpg
│   ├── artwork2.jpg
│   ├── artwork3.jpg
│   ├── artwork4.jpg
│   └── logo.png
├── js/
│   └── script.js
└── README.md
```

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/andrija-culjkovic/FirstWebExam.git
   ```
2. Open the project folder:
   ```bash
   cd FirstWebExam
   ```
3. Open `index.html` in your browser (or use the *Live Server* extension in VS Code).

No build tools, dependencies, or archive extraction are required. The contact form is a static demo and does not submit or store data.

## 📄 Page Sections

| Section | Anchor | Description |
|---------|--------|-------------|
| Početna | `#home` | Hero banner with welcome message |
| O Ateljeu | `#about` | Short introduction to the atelier |
| Galerija | `#gallery` | Showcase of four artworks |
| Usluge | `#services` | Courses, workshops and price list |
| Kontakt | `#contact` | Contact form |

## 🎨 Design

Headings use Bodoni Moda, with DM Sans for body text and navigation. The palette combines warm paper (`#faf8f2`), dark ink (`#231f19`) and a terracotta accent (`#b4401a`). Both fonts are served locally from [fonts](fonts/).

## 🔮 Possible Improvements

- Connect the contact form to a backend or an email service
- Add a lightbox for the gallery images
- Add a language switcher (Serbian / English)

## 👤 Author

**Andrija Čuljković**
GitHub: [@andrija-culjkovic](https://github.com/andrija-culjkovic)

## 📜 License

This project was made for educational purposes. The atelier, its address, phone number and email are fictional. The existing gallery images include embedded Freepik Company S.L. attribution. Third-party images remain subject to their original rights and licenses; no license to those images is granted by this README.
