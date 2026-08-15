# Bajithan Sivathasan - Portfolio Website

A clean, creative, dark/tech-themed single-page portfolio website designed for **Bajithan Sivathasan**, an IoT & Embedded Systems Undergraduate.

This website is built using **plain HTML5, CSS3, and modern vanilla JavaScript** (no frameworks, no bundlers, zero dependencies), making it lightweight, fast-loading, and ready for instant deployment on **GitHub Pages**.

---

## 📂 Project Structure

```
/ (root)
├── index.html                  # Main website layout structure
├── README.md                   # Project documentation (this file)
├── css/
│   └── style.css               # Modern custom styling rules and responsive structure
├── js/
│   └── script.js               # Mobile navigation, Lightbox modal, and scroll observers
└── assets/
    ├── images/
    │   └── profile.jpg          # Profile Photo placeholder (400x400)
    ├── projects/
    │   ├── rfid-attendance.jpg  # RFID Attendance poster image fallback
    │   ├── rfid-attendance.mp4  # RFID Attendance preview video (autoplay, loop)
    │   ├── task-management.jpg  # Task Management poster image fallback
    │   ├── task-management-system.mp4 # Task Management preview video (autoplay, loop)
    │   ├── supermarket-system.jpg # Supermarket Sales Inventory poster fallback
    │   └── supermarket-system.mp4 # Supermarket Sales Inventory preview video (autoplay, loop)
    ├── certificates/
    │   └── google-cybersecurity.jpg # Google Cybersecurity Professional certificate image
    ├── awards/
    │   ├── ideasprint-2026.jpg  # Ideasprint 2026 Award certificate image
    │   ├── sliot-finalist.jpg   # SLIOT Finalist certificate image
    │   ├── startup-spark.jpg    # Startup Spark Award certificate image
    │   └── trinova.jpg          # Trinova Award certificate image
    └── cv/
        └── Bajithan_Sivathasan_CV.pdf # Downloadable Curriculum Vitae file
```

---

## 🛠️ Customization & File Replacements

The website has been set up with beautifully labeled placeholder images (as SVGs named `.jpg` for local render support). To complete the website layout:

1. **Profile Photo**: 
   - Place your profile photo in `assets/images/` and rename it to `profile.jpg`.
2. **Project Screenshots / Videos**:
   - Save your project screenshots/videos to `assets/projects/` with their respective names:
     - `rfid-attendance.mp4` (video preview) & `rfid-attendance.jpg` (poster image fallback)
     - `task-management-system.mp4` (video preview) & `task-management.jpg` (poster image fallback)
     - `supermarket-system.mp4` (video preview) & `supermarket-system.jpg` (poster image fallback)
3. **Certificates & Awards**:
   - Save your certificate/achievement credentials in `assets/certificates/` and `assets/awards/` corresponding to the respective filenames (e.g. `google-cybersecurity.jpg`, `ideasprint-2026.jpg`, etc.).
4. **CV Document**:
   - Replace the file `assets/cv/Bajithan_Sivathasan_CV.pdf` with your actual CV PDF.

*Note: By keeping the filenames identical, the page will automatically refresh with your real assets with no code changes!*

### ➕ Adding New Certificates or Awards Later

To append new certifications or awards in the future:
1. Copy the certificate `.jpg` image into `assets/certificates/` (e.g., `aws-cloud.jpg`).
2. Open `index.html` and find the `<!-- Certifications Section -->` grid container.
3. Duplicate one of the `zoomable-card` card blocks:
   ```html
   <div class="cert-card-item zoomable-card" data-image="assets/certificates/aws-cloud.jpg">
       <div class="cert-image-wrapper">
           <img src="assets/certificates/aws-cloud.jpg" alt="AWS Cloud Certification" class="cert-img">
           <div class="zoom-icon-overlay"><i class="fa-solid fa-maximize"></i></div>
       </div>
       <div class="cert-card-details">
           <h3 class="cert-card-title">AWS Certified Cloud Practitioner</h3>
           <span class="cert-issuer">Amazon Web Services</span>
           <p class="cert-note">Brief description of the skills or topics certified.</p>
       </div>
   </div>
   ```
4. Save the file and the lightbox modal zoom features will automatically apply to the new item!

---

## 🚀 Local Execution & Development

To preview the website locally:
* Simply double-click the `index.html` file in your directory to open it in any web browser, or open it using an editor extension like "Live Server".

---

## 🌐 Deploying to GitHub Pages

To make the website public:
1. Push this entire folder to a new repository on GitHub (e.g., `username.github.io` or `portfolio`).
2. Go to **Settings** → **Pages** on your GitHub repository.
3. Set the Source to **Deploy from branch**.
4. Choose the `main` or `master` branch and path `/ (root)`.
5. Click **Save**. Within a few minutes, your site will be live!
