# Hi, I'm Samuel Nadela 👋

I'm a Year 2 student pursuing a **B.Sc. in Computer Security and Forensics** at **Jaramogi Oginga Odinga University of Science and Technology (JOOUST)** in Kenya. I build responsive web applications, work with Linux and databases, and practice digital security and forensics fundamentals.

**Live site:** https://samuel-nadela.github.io/samuel-nadela/

* 🎓 **Education:** B.Sc. Computer Security & Forensics — JOOUST (in progress)
* 💼 **Experience:** Freelance Web Developer — building websites for clients from home
* 🧠 **Training:** Fullstack Web Development — Modcom (completed)
* 📜 **Certifications:**
  * *Fundamentals of Designing and Deploying Computer Networks* — Internet Society (ISOC), June 2026
  * *Cybersecurity and Emerging Technologies Awareness Training* — ICT Authority, Kenya & Salaam Technologies, June 2026
* 🛠️ **Core Stack:** HTML5, CSS3, JavaScript, Python, PHP, SQL, Linux
* 🔗 **Links:** [GitHub](https://github.com/Samuel-Nadela) · [Portfolio Repo](https://github.com/Samuel-Nadela/samuel-nadela)

![Portfolio preview — light mode](./assets/preview-light.png)

---

## About This Repository

Source code for my **personal portfolio website**, built from scratch with semantic HTML5, modern CSS3, and vanilla JavaScript — no frameworks or build tools.

### Key Features

* **Responsive layout:** Works cleanly across mobile, tablet, and desktop, with an inline-SVG mobile navigation toggle.
* **Light & dark themes:** Custom dark mode with system preference detection (`prefers-color-scheme`) and `localStorage` persistence.
* **Scroll-spy navigation:** Highlights the active section in the navbar using `IntersectionObserver`.
* **Projects & credentials:** Showcases client and coursework projects, including the [Student Course Registration Portal](https://github.com/Samuel-Nadela/ICB3215-group1-course-regtration-portal).
* **Accessible form validation:** Client-side contact form validation with live ARIA status messages.

---

## Clone & Run Locally

```bash
git clone https://github.com/Samuel-Nadela/samuel-nadela.git
cd samuel-nadela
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

Personal portfolio source — code available for reference and learning.
Content, biography, and CV © Samuel Nadela. Please do not reuse them as your own.