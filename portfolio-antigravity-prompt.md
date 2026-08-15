# Portfolio Website Build Prompt (for Antigravity)

Build a **personal portfolio website** for **Bajithan Sivathasan**, an IoT & Embedded Systems undergraduate. The site must be a clean, creative, dark/techy single-page site, built with **plain HTML, CSS, and JavaScript only** (no frameworks, no build step), so it can be deployed directly on **GitHub Pages** with zero configuration.

---

## 1. Tech Stack & Constraints
- Plain HTML5 + CSS3 + vanilla JavaScript only (no React/Vue/build tools).
- Must work as a static site with an `index.html` at the root (GitHub Pages requirement).
- Fully responsive (mobile, tablet, desktop).
- Fast-loading, minimal dependencies. If any icon library is needed, use a CDN-linked one (e.g. Lucide or Font Awesome via CDN).
- Smooth scroll navigation between sections (single-page site).
- Include a simple lightbox/modal (vanilla JS, no library needed) for viewing certificate/award images at full size.

---

## 2. Design Direction
- **Theme**: Dark background, techy/circuit-board inspired, with accent colors (e.g. electric blue / teal / neon green) to suggest IoT & embedded systems.
- Subtle circuit-line or particle animation in the hero background (lightweight, CSS/SVG based — must not hurt performance).
- Clean modern typography (e.g. a monospace or technical-feeling font for headings, a readable sans-serif for body text).
- Sticky top navigation bar with smooth-scroll links to each section.
- Consistent card-based design for Projects, Certificates, and Awards.
- Generous white space, no clutter — creative but not busy.

---

## 3. Folder Structure

Set up the project with this structure, and leave clearly-named placeholder folders/files for images so they can be swapped later:

```
/ (root)
├── index.html
├── /css
│   └── style.css
├── /js
│   └── script.js
├── /assets
│   ├── /images
│   │   └── profile.jpg              ← MY PROFILE PHOTO GOES HERE
│   ├── /projects
│   │   ├── rfid-attendance.jpg      ← PHOTO OF THE RFID PROJECT
│   │   ├── task-management.jpg      ← SCREENSHOT OF TASK MANAGEMENT APP
│   │   └── supermarket-system.jpg   ← SCREENSHOT OF SUPERMARKET SYSTEM
│   ├── /certificates
│   │   └── google-cybersecurity.jpg ← CERTIFICATE IMAGE GOES HERE (add more files as I earn more certs)
│   ├── /awards
│   │   ├── ideasprint-2026.jpg      ← AWARD CERTIFICATE IMAGE
│   │   ├── sliot-finalist.jpg       ← AWARD CERTIFICATE IMAGE
│   │   ├── startup-spark.jpg        ← AWARD CERTIFICATE IMAGE
│   │   └── trinova.jpg              ← AWARD CERTIFICATE IMAGE
│   └── /cv
│       └── Bajithan_Sivathasan_CV.pdf  ← DOWNLOADABLE CV FILE GOES HERE
```

Build the HTML so that all `<img>` tags and the CV download link point to these exact paths, using clean `alt` text. This makes it obvious where to drop in real files later — just replace the placeholder files, keep the filenames, and everything updates automatically. If I add more certificates or awards later, the certificate/award section should be built so a new card can be added by copying one block of HTML and pointing it at a new image path.

---

## 4. Site Sections (in order)

### A. Hero / Home
- Full-height section.
- My name: **Bajithan Sivathasan**
- Title: **Aspiring IoT & Embedded Systems Engineer**
- Short tagline (1 sentence) about building real-world embedded/IoT solutions.
- Profile photo (`/assets/images/profile.jpg`).
- Two CTA buttons: "View Projects" (scrolls to Projects) and "Contact Me" (scrolls to Contact).

### B. About Me
Tone: a mix of personal and professional — not a copy-paste of the CV.
- A short personal paragraph: what drew me into IoT/embedded systems, what excites me about building hardware+software solutions.
- A short professional paragraph with key facts: Information Technology undergraduate at University of Kelaniya (expected graduation 2029), based in Jaffna, Sri Lanka, working across C, C++, Python, and Java.
- Quick-facts strip: Location (Jaffna, Sri Lanka), Education, Languages (English – Professional, Tamil – Native).
- A "Download CV" button linking to `/assets/cv/Bajithan_Sivathasan_CV.pdf`.

### C. Skills
No progress bars, percentages, or ratings — just clean grouped tags/badges. Group skills by category, and include a short note under each project (in the Projects section) about which of these it used:
- **Programming Languages**: C, C++, Python, Java
- **Web Development**: HTML, CSS
- **IoT & Embedded**: IoT Systems, Embedded Systems, RFID Systems, Firmware Development
- **Cybersecurity**: Network Security Fundamentals, Threat Detection, Security Tooling
- **Other**: Hardware & Engineering Fundamentals, Analytical Thinking, Team Collaboration, Rapid Learning

### D. Projects
Only 3 projects — do **not** include a Snake Game/C++ console game project.

1. **RFID-Based Attendance Marking System for Prefect Board**
   Frame this as a **real-world deployed system**, not a hobby/practice project. Description should emphasize: designed and built for actual use by a school's prefect board to automate and secure daily attendance tracking, replacing a manual process with a functioning IoT-based hardware solution used by real people. Mention it was a group project.
   Image: `/assets/projects/rfid-attendance.jpg`
   Related skills tags: IoT, Embedded Systems, RFID Systems, C/C++, Firmware Development

2. **Task Management System**
   Short paragraph: a web-based application built to help create, organize, and track tasks, aimed at improving personal and team productivity.
   Image: `/assets/projects/task-management.jpg`
   Related skills tags: HTML, CSS, Web Development

3. **Supermarket System**
   Short paragraph: a desktop application (Java Swing, group project) built to manage inventory and sales for a supermarket-style business.
   Image: `/assets/projects/supermarket-system.jpg`
   Related skills tags: Java, Software Design

Each project card: image, title, short paragraph, and skill tags. Add an optional GitHub link icon on each card (leave `href="#"` as placeholder if not available yet).

### E. Certificates
- Section intro: "Certifications"
- Grid layout of certificate cards, click-to-zoom lightbox on click.
- Starting certificate:
  - **Google Cybersecurity Professional Certificate** (Coursera) — short note: built foundational knowledge in network security, threat detection, and hands-on experience with security tools.
  - Image: `/assets/certificates/google-cybersecurity.jpg`
- Build the grid so it's easy to add more certificate cards later just by duplicating one card block and adding a new image to `/assets/certificates/`.

### F. Awards & Achievements
Each award should be shown as a card **with its certificate image** (not just text) — use the same grid + lightbox pattern as the Certificates section.
- **Champion — Ideasprint 2026**, organized by IMSSA Science Student Association, University of Kelaniya. Image: `/assets/awards/ideasprint-2026.jpg`
- **Finalist — SLIOT (Sri Lanka IoT) Competition**. Image: `/assets/awards/sliot-finalist.jpg`
- **Top 20 Finalist — Startup Spark 2.0**, organized by IESL Student Chapter, University of Moratuwa. Image: `/assets/awards/startup-spark.jpg`
- **Top 10 Finalist — TRINOVA Startup Competition**, organized by CINEC Campus and PRYM Technologies. Image: `/assets/awards/trinova.jpg`

### G. Contact
- Email: s.bajithan@gmail.com
- LinkedIn: linkedin.com/in/bajithan-sivathasan/
- GitHub: github.com/Bajithan
- Location note: Jaffna, Sri Lanka
- Simple contact option using a `mailto:` link or a static form (no backend available on GitHub Pages, so do not attempt a working form submission unless using a third-party service like Formspree — a simple mailto link is safer and simpler).

### Footer
- Small copyright line + social icons (Email, LinkedIn, GitHub).

---

## 5. Deployment Notes
- Structure the repo so `index.html` sits at the root, ready for GitHub Pages (Settings → Pages → Deploy from branch → root).
- Do not hardcode any localhost paths — use relative paths only (e.g. `./assets/...`).
- Add a short `README.md` explaining the folder structure and where to replace placeholder images/CV.

---

## 6. Deliverable
Generate the full project (`index.html`, `style.css`, `script.js`, and the folder structure above with placeholder image files or comments marking where real images should go). The site should render correctly and look complete even before real photos are added, using neutral placeholder graphics or colored boxes with labels (e.g. "Profile Photo", "RFID Project Photo") so I know exactly what to replace.
