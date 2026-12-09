# Updating Your Portfolio (JSON-Only Guide)

All content on this site is rendered from JSON files in `data/`. You never need to edit `index.html` to update projects, achievements, skills, CVs, or profile copy.

> **Rule for incomplete fields:** Set any unconfirmed field to `"TODO"` (or `""`). The site automatically hides `"TODO"` fields from visitors and logs a console warning naming the file and field if required data is missing or malformed.

---

## 1. Add a Project (`data/projects.json`)
Append a new object to the array in `data/projects.json` (put featured projects near the top):

```json
{
  "id": "my-new-project",
  "title": "Smart Sensor Gateway",
  "status": "Completed",
  "featured": true,
  "tags": ["engineering", "business"],
  "summary": "One-line summary shown in the Selected Work list.",
  "problem": "What problem existed and who experienced it.",
  "users": "Target users or customers.",
  "myRole": "Embedded firmware & customer discovery lead",
  "whatIDid": [
    "Built ESP32-S3 firmware and BLE provisioning.",
    "Ran user trials and documented operational SOPs."
  ],
  "outcome": "Deployed with pilot users.",
  "metrics": [
    { "label": "Pilot sites", "value": "3" }
  ],
  "stack": ["ESP32-S3", "BLE", "FastAPI"],
  "links": {
    "github": "https://github.com/Bajithan/smart-sensor-gateway",
    "demo": "TODO",
    "video": "assets/projects/my-new-project.mp4"
  },
  "image": "assets/projects/my-new-project.jpg"
}
```

- `tags` controls the **All / Engineering / Product & Business** filter bar (`"engineering"`, `"business"`, or both).
- `status` supports `"Completed"`, `"Ongoing"` (green badge), or `"TODO"` (no badge shown).

---

## 2. Add an Achievement (`data/achievements.json`)
Add an entry to `data/achievements.json`:

```json
{
  "id": "hackathon-2027",
  "title": "Winner, National IoT Challenge 2027",
  "project": "EldReach",
  "organizer": "University / Organization Name",
  "year": "2027",
  "featured": false,
  "image": "assets/awards/hackathon-2027.jpg"
}
```

- Set `"featured": true` for high-contrast Champion styling.
- Set `"image": "TODO"` if you do not have the certificate image yet (the card stays non-clickable).
- Set `"year": "TODO"` if the year is unconfirmed (no year is displayed).

---

## 3. Change the Tagline or Availability Text (`data/profile.json`)
Open `data/profile.json` and edit `hero.headline`, `hero.subline`, or `hero.availability`:

```json
"hero": {
  "headline": "I build AIoT products and take them to market.",
  "subline": "Your updated positioning line here.",
  "availability": "Available for Summer 2027 Internships",
  "roleBadge": "Engineering · Product & Business",
  "portrait": "assets/images/profile.jpg",
  "portraitAlt": "Portrait of Bajithan Sivathasan"
}
```

---

## 4. Swap or Add a CV (`data/profile.json` + `assets/cv/`)
1. Place the PDF file(s) inside `assets/cv/` (for example, `assets/cv/Bajithan_Sivathasan_CV.pdf` and `assets/cv/Bajithan_Sivathasan_Business_CV.pdf`).
2. Update `cvs` in `data/profile.json`:

```json
"cvs": {
  "technical": {
    "label": "Download Technical CV",
    "path": "assets/cv/Bajithan_Sivathasan_CV.pdf",
    "filename": "Bajithan_Sivathasan_CV.pdf"
  },
  "business": {
    "label": "Download Business CV",
    "path": "assets/cv/Bajithan_Sivathasan_Business_CV.pdf",
    "filename": "Bajithan_Sivathasan_Business_CV.pdf"
  }
}
```

- Setting `business.path` to `"TODO"` hides the second CV button automatically.

---

## 5. Add a Project Screenshot or Video (`assets/projects/` + `data/projects.json`)
1. Save your screenshot (`1402x790` or `16:9` `.jpg`/`.webp`) and/or demo video (`.mp4`) under `assets/projects/`.
2. Update the matching project in `data/projects.json`:

```json
"links": {
  "github": "https://github.com/Bajithan/...",
  "demo": "TODO",
  "video": "assets/projects/your-demo.mp4"
},
"image": "assets/projects/your-screenshot.jpg"
```

- When `links.video` is provided, a **Preview Demo** button appears on the project row and inside its Case Study modal (`preload="none"`, `muted`, `playsinline` — loads only when clicked).
- When `image` is also provided, it serves as both the thumbnail and video poster.

---

## 6. Add a Metric to a Project (`data/projects.json`)
Replace `"metrics": "TODO"` with an array of `{ "label", "value" }` objects:

```json
"metrics": [
  { "label": "Competitions pitched", "value": "5+" },
  { "label": "App screens designed", "value": "13" }
]
```

Metrics appear inside the project's **Case Study** modal whenever at least one valid `{ label, value }` pair is present.

---

## 7. Quick JSON Check Before Pushing
Run Python locally to verify every JSON file parses cleanly and preview the site over HTTP (`fetch()` requires HTTP, not `file://`):

```bash
python -c "import glob, json; [json.load(open(f, encoding='utf-8')) for f in glob.glob('data/*.json')]; print('All JSON valid')"
python -m http.server 8000
```
