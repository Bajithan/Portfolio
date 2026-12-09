# Portfolio Data Schema Reference

All portfolio content lives in JSON files under `data/`. Any field set to `"TODO"` (or empty `""`) is automatically hidden in the rendered UI and flagged with a warning in the browser console during validation.

---

## `profile.json`
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `name` | `string` | Yes | Full name shown in hero title and JSON-LD schema. |
| `brandMark` | `string` | Yes | Top-left pill text in the hero header. |
| `copyright` | `string` | Yes | Footer copyright text. |
| `hero.headline` | `string` | Yes | Primary hero `<h1>` headline. |
| `hero.subline` | `string` | Yes | Supporting sentence under the hero headline. |
| `hero.availability` | `string` | Yes | Status pill text (e.g., `"Open to 2027 Internships"`). |
| `hero.roleBadge` | `string` | Yes | Top-right/role card label. |
| `hero.portrait` | `string` | Yes | Relative path to portrait image (`assets/images/profile.jpg`). |
| `hero.portraitAlt` | `string` | Yes | Accessible `alt` text for the portrait. |
| `location` | `string` | Yes | City / country string. |
| `education` | `string` | Yes | Degree and institution. |
| `languages` | `string` | Yes | Spoken/working languages. |
| `email` | `string` | Yes | Contact email address. |
| `emailSubject` | `string` | No | Default `mailto:` subject query string. |
| `socials.github` | `string` | Yes | Full GitHub profile URL. |
| `socials.linkedin` | `string` | Yes | Full LinkedIn profile URL. |
| `about.headline` | `string` | Yes | Large intro statement in the About section. |
| `about.paragraphs` | `string[]` | Yes | Narrative paragraphs in the About section. |
| `cvs.technical` | `object` | Yes | `{ label, path, filename }` for technical CV download. |
| `cvs.business` | `object` | No | `{ label, path, filename }` for business/product CV download (`"TODO"` hides button). |
| `howIWork` | `object[]` | Yes | Array of `{ step, title, description }` rendered in **How I work**. |
| `contact.heading` | `string` | Yes | Footer CTA heading. |
| `contact.tagline` | `string` | Yes | Footer CTA subtext. |

---

## `skills.json`
Array of capability group objects:
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Unique slug identifier. |
| `title` | `string` | Yes | Card heading. |
| `tag` | `"engineering" \| "business"` | Yes | Controls the **Capabilities** filter (`All`, `Engineering`, `Product & Business`). |
| `items` | `string[]` | Yes | Bullet items inside the capability card. |

---

## `projects.json`
Array of project objects (rendered in order; featured projects carry a subtle badge):
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Unique project slug. |
| `title` | `string` | Yes | Project name. |
| `status` | `string` | Yes | `"Completed"`, `"Ongoing"`, or `"TODO"` (hidden when `"TODO"`). |
| `featured` | `boolean` | Yes | Marks featured work. |
| `tags` | `string[]` | Yes | Contains `"engineering"` and/or `"business"` for dual-lens filtering. |
| `summary` | `string` | Yes | Concise one-line summary shown in the project row. |
| `problem` | `string` | Yes | Problem statement shown in the case-study modal. |
| `users` | `string` | Yes | Target users shown in the case-study modal. |
| `myRole` | `string` | Yes | Your specific role (use `"TODO"` if unconfirmed). |
| `whatIDid` | `string[]` | Yes | Bullet points of actions taken. |
| `outcome` | `string` | Yes | Result or current state. |
| `metrics` | `Array<{label, value}> \| "TODO"` | Yes | Quantitative outcomes (hidden when `"TODO"` or empty). |
| `stack` | `string[]` | Yes | Technologies used. |
| `links.github` | `string` | No | GitHub repo URL or `"TODO"`. |
| `links.demo` | `string` | No | Live demo URL or `"TODO"`. |
| `links.video` | `string` | No | Relative `.mp4` path or `"TODO"`. |
| `image` | `string` | No | Relative image/poster path or `"TODO"`. |

---

## `leadership.json`
Array of **Leadership & Pitching** highlight cards (if the array is empty `[]`, the section stays hidden):
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Unique slug. |
| `category` | `string` | Yes | Mono badge label (e.g., `"Competitions & Pitching"`). |
| `title` | `string` | Yes | Card headline. |
| `context` | `string` | Yes | Project/team/location sub-label. |
| `summary` | `string` | Yes | Short narrative description. |
| `highlights` | `string[]` | No | Optional supporting bullets. |

---

## `achievements.json`
Array of competition/award cards:
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Unique slug. |
| `title` | `string` | Yes | Placement and event name. |
| `project` | `string` | No | Associated project name (e.g., `"EldReach"`), or `""`. |
| `organizer` | `string` | Yes | Organizing body / institution. |
| `year` | `string` | Yes | Year string or `"TODO"` (hidden when `"TODO"`). |
| `featured` | `boolean` | Yes | `true` emphasizes the card in high-contrast `#1C1D20` ink styling. |
| `image` | `string` | No | Relative certificate path or `"TODO"` (card is non-clickable when `"TODO"`). |

---

## `certifications.json`
Array of certification items:
| Field | Type | Required | Description |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | Unique slug. |
| `title` | `string` | Yes | Certification title. |
| `issuer` | `string` | Yes | Issuing organization (e.g., `"Coursera"`). |
| `year` | `string` | No | Year string or `"TODO"` (hidden when `"TODO"`). |
| `summary` | `string` | Yes | Short description of skills covered. |
| `image` | `string` | No | Relative certificate image path or `"TODO"`. |
