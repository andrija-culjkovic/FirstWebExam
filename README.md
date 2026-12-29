# 🎨 FirstWebExam – Atelje Čuljković

A responsive, single-page website for a fictional painting atelier, **Atelje Čuljković**. Built with HTML, CSS and vanilla JavaScript as my first web exam project.

The website content is written in **Serbian** (`lang="sr"`).

---

<p align="center"><img src="images/artwork1.jpg" alt="Atelje Čuljković gallery work 1" width="31%"> <img src="images/artwork2.jpg" alt="Atelje Čuljković gallery work 2" width="31%"> <img src="images/artwork3.jpg" alt="Atelje Čuljković gallery work 3" width="31%"></p>

## ✨ Features

- **Fixed navigation bar** with animated underline links and an accessible mobile menu
- **Hero section** with a full-screen background image and a call-to-action button
- **About section** – two-column layout (text + image) that stacks on small screens
- **Gallery** – responsive CSS Grid with hover zoom and a sliding title overlay
- **Services & price list** – styled table with zebra rows and hover highlight
- **Contact form** – name, email, phone, service selector and message, with built-in HTML validation and local demo confirmation (no data sent)
- **Footer** – fictional address and contact info, quick links and placeholder social links
- **Responsive layout** – breakpoints at 768px and 480px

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
├── images/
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

- **Primary color:** brown `#8B4513`
- **Secondary color:** dark blue-gray `#2c3e50`
- **Fonts:** Georgia (headings), Arial (body text)

## 🔮 Possible Improvements

- Connect the contact form to a backend or an email service
- Add a lightbox for the gallery images
- Add a language switcher (Serbian / English)

## 👤 Author

**Andrija Čuljković**
GitHub: [@andrija-culjkovic](https://github.com/andrija-culjkovic)

## 📜 License

This project was made for educational purposes. The atelier, its address, phone number and email are fictional. The existing gallery images include embedded Freepik Company S.L. attribution. Third-party images remain subject to their original rights and licenses; no license to those images is granted by this README.
