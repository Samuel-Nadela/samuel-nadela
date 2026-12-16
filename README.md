# Hi, I'm Samuel Nadela 👋

I'm a Year 2 student pursuing a **B.Sc. in Computer Security and Forensics** at **Jaramogi Oginga Odinga University of Science and Technology (JOOUST)** in Kenya. I build responsive web applications, explore Linux and computer networking, and practice digital security fundamentals.

* 🎓 **Education:** B.Sc. Computer Security & Forensics — JOOUST
* 📜 **Certifications & Training:**
  * *Fundamentals of Designing and Deploying Computer Networks* — Internet Society (ISOC)
  * *Cybersecurity and Emerging Technologies Awareness Training* — ICT Authority, Kenya & Salaam Technologies
* 🛠️ **Core Stack:** HTML5, CSS3, JavaScript, Python, PHP, SQL, Linux
* 🔗 **Links:** [GitHub](https://github.com/Samuel-Nadela) · [Portfolio Repository](https://github.com/Samuel-Nadela/samuel-nadela)

---

## About This Repository

This repository hosts the source code for my **personal portfolio website**, built from scratch with semantic HTML5, modern CSS3, and vanilla JavaScript—with zero external frameworks or dependencies.

### Key Features

* **Responsive Design & Mobile Drawer:** Clean layout across mobile, tablet, and desktop screens with an inline-SVG mobile navigation drawer (`Menu` / `Close`).
* **Light & Dark Themes:** Custom charcoal-and-forest dark mode and clean light mode with system preference detection (`prefers-color-scheme`) and `localStorage` persistence.
* **Scroll-Spy Navigation:** Automatically highlights the active section in the navbar using `IntersectionObserver`.
* **Projects & Credentials:** Showcases coursework and group projects (including the [Student Course Registration Portal](https://github.com/Samuel-Nadela/ICB3215-group1-course-regtration-portal)), technical skills, and verified training.
* **Accessible Form Validation:** Client-side contact form validation with live ARIA status messages.

---

## Clone & Run Locally

Follow these steps to clone the project and run it on your machine:

### 1. Clone the repository

```bash
git clone https://github.com/Samuel-Nadela/samuel-nadela.git
```

### 2. Navigate into the project directory

```bash
cd samuel-nadela
```

### 3. Open in your browser

Since this project uses plain HTML, CSS, and JavaScript, no build tools or package installations are required:

* **Option A:** Double-click `index.html` to open it directly in your browser.
* **Option B:** Serve it locally using Python:

  ```bash
  python3 -m http.server 8000
  ```

  Then visit `http://localhost:8000` in your browser.
* **Option C:** Open the folder in **VS Code** and launch it with the **Live Server** extension.

---

## Project Structure

```text
samuel-nadela/
├── index.html                  # Main portfolio webpage
├── README.md                   # Profile & repository documentation
└── assets/
    ├── style.css               # Theme variables, responsive grid, and styles
    ├── script.js               # Theme switcher, mobile menu, scroll-spy, and form validation
    └── Samuel_Nadela_CV.pdf    # Downloadable CV
```

---

## License

This project is open source and available for learning and personal reference.