const GITHUB_ICON = `<svg class="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`;
const LINKEDIN_ICON = `<svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z"/></svg>`;

const escapeHtml = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isProvided = (value) => {
  if (value === undefined || value === null) return false;
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed !== '' && trimmed.toUpperCase() !== 'TODO';
  }
  if (Array.isArray(value)) {
    return value.length > 0;
  }
  return true;
};

const getByPath = (obj, path) =>
  path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);

const validateFields = (file, item, requiredPaths, indexLabel = '') => {
  const prefix = indexLabel ? `${file} [${indexLabel}]` : file;
  requiredPaths.forEach((path) => {
    const val = getByPath(item, path);
    if (val === undefined || val === null || (typeof val === 'string' && val.trim() === '')) {
      console.warn(`[Portfolio Data] ${prefix}: missing or empty required field "${path}".`);
    } else if (Array.isArray(val) && val.length === 0) {
      console.warn(`[Portfolio Data] ${prefix}: required array "${path}" is empty.`);
    }
  });
};

const validateDataset = (file, data) => {
  if (file === 'data/profile.json') {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      console.warn(`[Portfolio Data] ${file}: expected a JSON object.`);
      return;
    }
    validateFields(file, data, [
      'name',
      'hero.headline',
      'hero.subline',
      'email',
      'socials.github',
      'socials.linkedin',
      'about.headline',
      'about.paragraphs',
      'howIWork',
    ]);
    return;
  }

  if (!Array.isArray(data)) {
    console.warn(`[Portfolio Data] ${file}: expected a JSON array.`);
    return;
  }

  const requiredMap = {
    'data/skills.json': ['id', 'title', 'tag', 'items'],
    'data/projects.json': ['id', 'title', 'summary', 'tags', 'problem', 'users', 'whatIDid', 'outcome', 'stack'],
    'data/leadership.json': ['id', 'title', 'summary'],
    'data/certifications.json': ['id', 'title', 'issuer', 'summary'],
    'data/achievements.json': ['id', 'title', 'organizer'],
  };

  const fields = requiredMap[file] || [];
  data.forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') {
      console.warn(`[Portfolio Data] ${file} [index ${idx}]: expected an object.`);
      return;
    }
    validateFields(file, entry, fields, entry.id || `index ${idx}`);
  });
};

const fetchJson = async (path) => {
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} while loading ${path}`);
  }
  const data = await response.json();
  validateDataset(path, data);
  return data;
};

const renderFallback = (container, file, isDark = false) => {
  if (!container) return;
  const borderCls = isDark ? 'border-white/20 bg-white/5 text-white/80' : 'border-hairline bg-surface text-inkMuted';
  container.innerHTML = `<div class="rounded-xl border ${borderCls} px-4 py-3 text-xs font-mono">Unable to load content from <code>${escapeHtml(file)}</code>. Check that the site is served over HTTP and the file is valid JSON.</div>`;
};

const state = {
  profile: null,
  skills: [],
  projects: [],
  leadership: [],
  certifications: [],
  achievements: [],
  skillsFilter: 'all',
  projectsFilter: 'all',
};

const tagLabel = (tag) => (tag === 'business' ? 'Product & Business' : 'Engineering');

const updateFilterButtons = (group, activeValue) => {
  document.querySelectorAll(`[data-filter-group="${group}"]`).forEach((btn) => {
    const isActive = btn.getAttribute('data-filter') === activeValue;
    btn.setAttribute('aria-pressed', String(isActive));
    btn.classList.toggle('bg-ink', isActive);
    btn.classList.toggle('text-white', isActive);
    btn.classList.toggle('border-ink', isActive);

    const inactiveBg = group === 'skills' ? 'bg-gallery' : 'bg-surface';
    btn.classList.toggle(inactiveBg, !isActive);
    btn.classList.toggle('text-inkMuted', !isActive);
    btn.classList.toggle('border-hairline', !isActive);
  });
};

const renderHeroAndAbout = (profile) => {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el && isProvided(text)) el.textContent = text;
  };

  setText('hero-brand-mark', profile.brandMark);
  setText('hero-name', profile.name);
  setText('hero-headline', profile.hero?.headline);
  setText('hero-subline', profile.hero?.subline);
  setText('hero-availability', profile.hero?.availability);
  setText('hero-role-badge', profile.hero?.roleBadge);

  const heroPortrait = document.getElementById('hero-portrait');
  const dockAvatar = document.getElementById('dock-avatar');
  if (heroPortrait && isProvided(profile.hero?.portrait)) {
    heroPortrait.src = profile.hero.portrait;
    if (isProvided(profile.hero?.portraitAlt)) {
      heroPortrait.alt = profile.hero.portraitAlt;
    }
  }
  if (dockAvatar && isProvided(profile.hero?.portrait)) {
    dockAvatar.src = profile.hero.portrait;
    dockAvatar.alt = profile.name || 'Profile avatar';
  }

  ['hero-github-link', 'dock-github-link'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && isProvided(profile.socials?.github)) el.href = profile.socials.github;
  });
  ['hero-linkedin-link', 'dock-linkedin-link'].forEach((id) => {
    const el = document.getElementById(id);
    if (el && isProvided(profile.socials?.linkedin)) el.href = profile.socials.linkedin;
  });

  const heroCvLink = document.getElementById('hero-cv-link');
  const heroCvLabel = document.getElementById('hero-cv-label');
  const techCv = profile.cvs?.technical;
  if (heroCvLink) {
    if (isProvided(techCv?.path)) {
      heroCvLink.href = techCv.path;
      if (isProvided(techCv?.filename)) {
        heroCvLink.setAttribute('download', techCv.filename);
      }
      if (heroCvLabel && isProvided(techCv?.label)) {
        heroCvLabel.textContent = techCv.label;
      }
      heroCvLink.classList.remove('hidden');
    } else {
      heroCvLink.classList.add('hidden');
    }
  }

  // About section
  const aboutContainer = document.getElementById('about-container');
  if (aboutContainer) {
    const paragraphs = Array.isArray(profile.about?.paragraphs)
      ? profile.about.paragraphs.filter(isProvided)
      : [];
    const metaFacts = [profile.location, profile.education, profile.languages]
      .filter(isProvided)
      .map(escapeHtml)
      .join(' &middot; ');

    const cvButtons = [profile.cvs?.technical, profile.cvs?.business]
      .filter((cv) => cv && isProvided(cv.path))
      .map(
        (cv, idx) => `<a href="${escapeHtml(cv.path)}" download="${escapeHtml(isProvided(cv.filename) ? cv.filename : '')}"
          class="px-6 py-3 rounded-full ${
            idx === 0
              ? 'border border-ink text-ink hover:bg-ink hover:text-white'
              : 'border border-hairline bg-surface text-ink hover:border-ink'
          } text-sm font-medium transition-colors">${escapeHtml(cv.label || 'Download CV')}</a>`
      )
      .join('');

    aboutContainer.innerHTML = `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div class="lg:col-span-7 space-y-6">
          <h2 class="font-display text-2xl sm:text-4xl font-medium text-ink leading-snug">
            ${escapeHtml(profile.about?.headline || '')}
          </h2>
          <div class="flex flex-wrap items-center gap-3 pt-2">
            <a href="#projects" class="px-7 py-3 rounded-full bg-ink text-white text-sm font-medium hover:bg-studioDeep transition-colors">
              View Projects
            </a>
            ${cvButtons}
          </div>
        </div>
        <div class="lg:col-span-5 space-y-5 text-sm sm:text-base text-inkMuted leading-relaxed">
          ${paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
          ${metaFacts ? `<p class="font-mono text-xs text-ink pt-4 border-t border-hairline">${metaFacts}</p>` : ''}
        </div>
      </div>`;
  }

  // How I work section
  const workflowGrid = document.getElementById('workflow-grid');
  if (workflowGrid && Array.isArray(profile.howIWork)) {
    const steps = profile.howIWork.filter((s) => s && isProvided(s.title));
    workflowGrid.innerHTML = steps
      .map(
        (step) => `
        <article class="p-5 rounded-2xl bg-surface border border-hairline flex flex-col gap-2.5">
          ${isProvided(step.step) ? `<span class="font-mono text-xs text-inkMuted">${escapeHtml(step.step)}</span>` : ''}
          <h3 class="font-display text-base font-semibold text-ink">${escapeHtml(step.title)}</h3>
          ${isProvided(step.description) ? `<p class="text-xs sm:text-sm text-inkMuted leading-relaxed">${escapeHtml(step.description)}</p>` : ''}
        </article>`
      )
      .join('');
  }

  // Contact / Footer section
  const contactContainer = document.getElementById('contact-container');
  if (contactContainer) {
    const subject = isProvided(profile.emailSubject)
      ? `?subject=${encodeURIComponent(profile.emailSubject)}`
      : '';
    const cvLinks = [profile.cvs?.technical, profile.cvs?.business]
      .filter((cv) => cv && isProvided(cv.path))
      .map(
        (cv) => `<a href="${escapeHtml(cv.path)}" download="${escapeHtml(isProvided(cv.filename) ? cv.filename : '')}"
          class="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-ink text-xs sm:text-sm font-medium hover:bg-gallery transition-colors">
          <span class="material-symbols-outlined text-base" aria-hidden="true">download</span>
          <span>${escapeHtml(cv.label || 'Download CV')}</span>
        </a>`
      )
      .join('');

    contactContainer.innerHTML = `
      <div class="space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center gap-6">
          ${
            isProvided(profile.hero?.portrait)
              ? `<img src="${escapeHtml(profile.hero.portrait)}" alt="${escapeHtml(profile.name || 'Profile')}" width="1202" height="1389" loading="lazy" class="w-16 h-16 rounded-full object-cover object-top border border-white/25 flex-shrink-0">`
              : ''
          }
          <h2 class="font-display text-3xl sm:text-5xl font-medium tracking-tight">${escapeHtml(profile.contact?.heading || "Let's work together")}</h2>
        </div>
        ${isProvided(profile.contact?.tagline) ? `<p class="text-sm sm:text-base text-white/80 max-w-xl">${escapeHtml(profile.contact.tagline)}</p>` : ''}
        ${cvLinks ? `<div class="flex flex-wrap items-center gap-3 pt-2">${cvLinks}</div>` : ''}
      </div>

      <div class="pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
        <div class="flex flex-wrap gap-3">
          ${
            isProvided(profile.email)
              ? `<a href="mailto:${escapeHtml(profile.email)}${subject}" class="px-6 py-3 rounded-full border border-white/30 text-sm font-medium hover:bg-white hover:text-ink transition-colors">${escapeHtml(profile.email)}</a>`
              : ''
          }
          ${
            isProvided(profile.socials?.linkedin)
              ? `<a href="${escapeHtml(profile.socials.linkedin)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-sm font-medium hover:bg-white hover:text-ink transition-colors">${LINKEDIN_ICON}<span>LinkedIn</span></a>`
              : ''
          }
          ${
            isProvided(profile.socials?.github)
              ? `<a href="${escapeHtml(profile.socials.github)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-sm font-medium hover:bg-white hover:text-ink transition-colors">${GITHUB_ICON.replace('w-3.5 h-3.5', 'w-4 h-4')}<span>GitHub</span></a>`
              : ''
          }
        </div>
        ${isProvided(profile.copyright) ? `<span class="font-mono text-xs text-white/70">${escapeHtml(profile.copyright)}</span>` : ''}
      </div>`;
  }
};

const renderSkills = () => {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;

  const filtered = state.skills.filter(
    (group) => state.skillsFilter === 'all' || group.tag === state.skillsFilter
  );

  grid.classList.toggle('lg:grid-cols-2', state.skillsFilter === 'business');
  grid.classList.toggle('lg:grid-cols-3', state.skillsFilter !== 'business');

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="font-mono text-xs text-inkMuted">No capability groups match this filter.</p>';
    return;
  }

  grid.innerHTML = filtered
    .map((group) => {
      const items = Array.isArray(group.items) ? group.items.filter(isProvided) : [];
      const badgeCls =
        group.tag === 'business'
          ? 'bg-ink text-white'
          : 'bg-surface border border-hairline text-inkMuted';
      return `
        <article class="p-6 rounded-2xl bg-gallery border border-hairline space-y-4 flex flex-col justify-between">
          <div class="space-y-4">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-display text-lg font-semibold text-ink">${escapeHtml(group.title)}</h3>
              <span class="px-2.5 py-0.5 rounded-full font-mono text-[11px] ${badgeCls}">${escapeHtml(tagLabel(group.tag))}</span>
            </div>
            <ul class="space-y-2 text-sm text-inkMuted">
              ${items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        </article>`;
    })
    .join('');
};

const renderProjects = () => {
  const list = document.getElementById('projects-list');
  const countEl = document.getElementById('projects-count');
  if (!list) return;

  const filtered = state.projects.filter(
    (project) =>
      state.projectsFilter === 'all' ||
      (Array.isArray(project.tags) && project.tags.includes(state.projectsFilter))
  );

  if (countEl) {
    const padded = String(filtered.length).padStart(2, '0');
    countEl.textContent = `${padded} Project${filtered.length === 1 ? '' : 's'}`;
  }

  if (filtered.length === 0) {
    list.innerHTML = '<p class="py-8 font-mono text-xs text-inkMuted">No projects match this filter.</p>';
    return;
  }

  list.innerHTML = filtered
    .map((project) => {
      const statusProvided = isProvided(project.status);
      const statusBadge = statusProvided
        ? `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full ${
            project.status.toLowerCase() === 'ongoing'
              ? 'bg-accent text-ink'
              : 'bg-surface border border-hairline text-inkMuted'
          } font-mono text-xs font-medium">${escapeHtml(project.status)}</span>`
        : '';

      const tagsHtml = Array.isArray(project.tags)
        ? project.tags
            .filter(isProvided)
            .map(
              (t) =>
                `<span class="px-2 py-0.5 rounded-full font-mono text-[11px] ${
                  t === 'business'
                    ? 'bg-ink text-white'
                    : 'bg-surface border border-hairline text-inkMuted'
                }">${escapeHtml(tagLabel(t))}</span>`
            )
            .join('')
        : '';

      const hasVideo = isProvided(project.links?.video);
      const hasPoster = isProvided(project.image);
      const videoBtn = hasVideo
        ? `<button type="button" data-project-preview data-video="${escapeHtml(project.links.video)}" data-poster="${hasPoster ? escapeHtml(project.image) : ''}" data-title="${escapeHtml(project.title)}" aria-label="Preview demo video for ${escapeHtml(project.title)}" class="group inline-flex items-center gap-2 ${hasPoster ? 'pr-3.5 pl-1.5 py-1.5' : 'px-3.5 py-1.5'} rounded-full bg-surface border border-hairline hover:border-ink text-xs font-mono text-ink transition-colors">
            ${hasPoster ? `<img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)} preview thumbnail" width="1402" height="790" loading="lazy" class="w-10 h-6 rounded-full object-cover border border-hairline">` : ''}
            ${!hasPoster ? '<span class="material-symbols-outlined text-sm text-inkMuted group-hover:text-ink transition-colors" aria-hidden="true">play_arrow</span>' : ''}
            <span>Preview Demo</span>
            ${hasPoster ? '<span class="material-symbols-outlined text-sm text-inkMuted group-hover:text-ink transition-colors" aria-hidden="true">play_arrow</span>' : ''}
          </button>`
        : '';

      const githubBtn = isProvided(project.links?.github)
        ? `<a href="${escapeHtml(project.links.github)}" target="_blank" rel="noopener noreferrer" aria-label="View ${escapeHtml(project.title)} source on GitHub" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-hairline hover:border-ink text-xs font-mono text-inkMuted hover:text-ink bg-surface transition-colors">${GITHUB_ICON}<span>GitHub</span><span class="material-symbols-outlined text-sm" aria-hidden="true">arrow_outward</span></a>`
        : '';

      const demoBtn = isProvided(project.links?.demo)
        ? `<a href="${escapeHtml(project.links.demo)}" target="_blank" rel="noopener noreferrer" aria-label="Open live demo for ${escapeHtml(project.title)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-hairline hover:border-ink text-xs font-mono text-inkMuted hover:text-ink bg-surface transition-colors"><span>Live Demo</span><span class="material-symbols-outlined text-sm" aria-hidden="true">arrow_outward</span></a>`
        : '';

      const stackText = Array.isArray(project.stack)
        ? project.stack.filter(isProvided).map(escapeHtml).join(' &middot; ')
        : '';

      return `
        <article class="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-start hover:bg-surface/70 px-4 -mx-4 rounded-2xl transition-colors">
          <div class="md:col-span-5 space-y-3">
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-display text-xl font-semibold text-ink">${escapeHtml(project.title)}</h3>
              ${statusBadge}
            </div>
            <div class="flex flex-wrap items-center gap-1.5">${tagsHtml}</div>
            <div class="flex flex-wrap items-center gap-2 pt-1">
              <button type="button" data-case-study="${escapeHtml(project.id)}" aria-label="Read case study for ${escapeHtml(project.title)}" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ink text-white hover:bg-studioDeep text-xs font-mono transition-colors">
                <span>Case Study</span>
                <span class="material-symbols-outlined text-sm" aria-hidden="true">open_in_new</span>
              </button>
              ${videoBtn}
              ${githubBtn}
              ${demoBtn}
            </div>
          </div>
          <div class="md:col-span-4 text-sm text-inkMuted leading-relaxed">
            ${escapeHtml(project.summary)}
          </div>
          <div class="md:col-span-3 md:text-right font-mono text-xs text-ink leading-relaxed">
            ${stackText}
          </div>
        </article>`;
    })
    .join('');
};

const renderLeadership = (items) => {
  const section = document.getElementById('leadership');
  const grid = document.getElementById('leadership-grid');
  const dockLink = document.querySelector('.dock-link[data-nav-section="leadership"]');
  if (!section || !grid) return;

  const valid = Array.isArray(items) ? items.filter((item) => item && isProvided(item.title)) : [];
  if (valid.length === 0) {
    section.classList.add('hidden');
    if (dockLink) dockLink.classList.remove('sm:flex');
    return;
  }

  section.classList.remove('hidden');
  if (dockLink) dockLink.classList.add('sm:flex');
  grid.innerHTML = valid
    .map((item) => {
      const highlights = Array.isArray(item.highlights) ? item.highlights.filter(isProvided) : [];
      return `
        <article class="p-6 rounded-2xl bg-gallery border border-hairline flex flex-col justify-between gap-4">
          <div class="space-y-3">
            ${isProvided(item.category) ? `<span class="inline-block font-mono text-xs uppercase tracking-wider text-inkMuted">${escapeHtml(item.category)}</span>` : ''}
            <h3 class="font-display text-lg font-semibold text-ink">${escapeHtml(item.title)}</h3>
            ${isProvided(item.context) ? `<p class="font-mono text-xs text-ink">${escapeHtml(item.context)}</p>` : ''}
            <p class="text-sm text-inkMuted leading-relaxed">${escapeHtml(item.summary)}</p>
            ${
              highlights.length
                ? `<ul class="space-y-1.5 pt-2 border-t border-hairline text-xs text-inkMuted list-disc list-inside">${highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>`
                : ''
            }
          </div>
        </article>`;
    })
    .join('');
};

const renderCertifications = (certs) => {
  const list = document.getElementById('certifications-list');
  if (!list) return;

  const valid = Array.isArray(certs) ? certs.filter((c) => c && isProvided(c.title)) : [];
  if (valid.length === 0) {
    list.innerHTML = '<p class="font-mono text-xs text-inkMuted">No certifications listed yet.</p>';
    return;
  }

  list.innerHTML = valid
    .map((cert) => {
      const hasImg = isProvided(cert.image);
      const titleLine = [cert.title, cert.issuer, isProvided(cert.year) ? cert.year : '']
        .filter(isProvided)
        .map(escapeHtml)
        .join(' &middot; ');

      return `
        <article class="p-6 sm:p-8 rounded-2xl bg-gallery border border-hairline grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          ${
            hasImg
              ? `<div class="md:col-span-4">
                  <button type="button" data-lightbox-src="${escapeHtml(cert.image)}" data-lightbox-alt="${escapeHtml(cert.title)}${isProvided(cert.issuer) ? ` from ${escapeHtml(cert.issuer)}` : ''}" aria-label="View full-size ${escapeHtml(cert.title)}" class="group relative block w-full overflow-hidden rounded-xl border border-hairline bg-surface">
                    <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)}${isProvided(cert.issuer) ? ` from ${escapeHtml(cert.issuer)}` : ''}" width="982" height="753" loading="lazy" class="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]">
                    <span class="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ink/85 text-white font-mono text-xs">
                      <span class="material-symbols-outlined text-sm" aria-hidden="true">open_in_full</span>
                      <span>View</span>
                    </span>
                  </button>
                </div>`
              : ''
          }
          <div class="${hasImg ? 'md:col-span-8' : 'md:col-span-12'} space-y-2.5">
            <h3 class="font-display text-lg sm:text-xl font-semibold text-ink">${titleLine}</h3>
            ${isProvided(cert.summary) ? `<p class="text-sm sm:text-base text-inkMuted leading-relaxed">${escapeHtml(cert.summary)}</p>` : ''}
          </div>
        </article>`;
    })
    .join('');
};

const renderAchievements = (achievements) => {
  const grid = document.getElementById('achievements-grid');
  const countEl = document.getElementById('achievements-count');
  if (!grid) return;

  const valid = Array.isArray(achievements) ? achievements.filter((a) => a && isProvided(a.title)) : [];
  if (countEl) {
    countEl.textContent = `${String(valid.length).padStart(2, '0')} Honors`;
  }

  if (valid.length === 0) {
    grid.innerHTML = '<p class="font-mono text-xs text-inkMuted">No achievements listed yet.</p>';
    return;
  }

  grid.innerHTML = valid
    .map((item) => {
      const hasImage = isProvided(item.image);
      const hasYear = isProvided(item.year);
      const hasProject = isProvided(item.project);
      const isFeatured = Boolean(item.featured);

      const metaLeft = [
        hasYear ? `<span class="font-mono text-xs ${isFeatured ? 'text-accent' : 'text-inkMuted'}">${escapeHtml(item.year)}</span>` : '',
        hasProject ? `<span class="font-mono text-[11px] px-2 py-0.5 rounded-full ${isFeatured ? 'bg-white/15 text-white' : 'bg-gallery border border-hairline text-ink'}">${escapeHtml(item.project)}</span>` : '',
      ]
        .filter(Boolean)
        .join('');

      const certCue = hasImage
        ? `<span class="inline-flex items-center gap-1 font-mono text-xs ${isFeatured ? 'text-white/75 group-hover:text-white' : 'text-inkMuted group-hover:text-ink'} transition-colors ml-auto"><span>Certificate</span><span class="material-symbols-outlined text-sm" aria-hidden="true">open_in_full</span></span>`
        : '';

      const inner = `
        <div class="space-y-2">
          ${metaLeft || certCue ? `<div class="flex flex-wrap items-center justify-between gap-2">${metaLeft}${certCue}</div>` : ''}
          <h3 class="font-display ${isFeatured ? 'text-lg text-white' : 'text-base text-ink'} font-semibold">${escapeHtml(item.title)}</h3>
          ${isProvided(item.organizer) ? `<p class="text-sm ${isFeatured ? 'text-white/80' : 'text-inkMuted'}">${escapeHtml(item.organizer)}</p>` : ''}
        </div>`;

      const cardClasses = isFeatured
        ? 'p-6 rounded-2xl bg-ink text-white border border-ink sm:col-span-2 lg:col-span-1 flex flex-col justify-between gap-4'
        : 'p-6 rounded-2xl bg-surface border border-hairline flex flex-col justify-between gap-4';

      if (hasImage) {
        const alt = `${item.title} certificate${isProvided(item.organizer) ? ` - ${item.organizer}` : ''}`;
        return `<button type="button" data-lightbox-src="${escapeHtml(item.image)}" data-lightbox-alt="${escapeHtml(alt)}" aria-label="View certificate for ${escapeHtml(item.title)}" class="group text-left ${cardClasses} ${isFeatured ? 'hover:bg-studioDeep' : 'hover:border-ink'} transition-colors">${inner}</button>`;
      }

      return `<div class="${cardClasses}">${inner}</div>`;
    })
    .join('');
};

document.addEventListener('DOMContentLoaded', async () => {
  // Active dock link highlighting via IntersectionObserver
  const sections = document.querySelectorAll('section[id], footer[id]');
  const dockLinks = document.querySelectorAll('.dock-link');

  const setActiveDock = (id) => {
    dockLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-nav-section') === id;
      link.classList.toggle('bg-white/20', isMatch);
      link.classList.toggle('text-white', isMatch);
      link.classList.toggle('text-white/85', !isMatch);
    });
  };

  if ('IntersectionObserver' in window && sections.length && dockLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveDock(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Modal helpers
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const videoModal = document.getElementById('video-modal');
  const videoTitle = document.getElementById('video-modal-title');
  const videoPlayer = document.getElementById('video-modal-player');
  const videoClose = document.getElementById('video-modal-close');

  const caseStudyModal = document.getElementById('case-study-modal');
  const caseStudyTitle = document.getElementById('case-study-title');
  const caseStudyBadges = document.getElementById('case-study-badges');
  const caseStudyBody = document.getElementById('case-study-body');
  const caseStudyClose = document.getElementById('case-study-close');

  let lastFocusedElement = null;

  const openModal = (modalEl) => {
    lastFocusedElement = document.activeElement;
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modalEl) => {
    if (!modalEl || modalEl.classList.contains('hidden')) return;
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  const closeLightbox = () => {
    if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
    closeModal(lightboxModal);
    lightboxImg.removeAttribute('src');
    lightboxImg.setAttribute('alt', '');
    if (lightboxCaption) lightboxCaption.textContent = '';
  };

  const closeVideoModal = () => {
    if (!videoModal || videoModal.classList.contains('hidden')) return;
    if (videoPlayer) videoPlayer.pause();
    closeModal(videoModal);
  };

  const closeCaseStudy = () => {
    if (!caseStudyModal || caseStudyModal.classList.contains('hidden')) return;
    closeModal(caseStudyModal);
  };

  const openVideoPreview = (videoSrc, posterSrc, titleText) => {
    if (!videoModal || !videoPlayer) return;
    if (videoTitle) videoTitle.textContent = titleText || 'Project Demo';
    if (isProvided(posterSrc)) {
      videoPlayer.setAttribute('poster', posterSrc);
    } else {
      videoPlayer.removeAttribute('poster');
    }
    if (videoPlayer.getAttribute('src') !== videoSrc) {
      videoPlayer.setAttribute('src', videoSrc);
      videoPlayer.load();
    }
    openModal(videoModal);
    if (videoClose) videoClose.focus();
    const playPromise = videoPlayer.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {});
    }
  };

  const openCaseStudy = (projectId) => {
    const project = state.projects.find((p) => p.id === projectId);
    if (!project || !caseStudyModal || !caseStudyBody) return;

    if (caseStudyTitle) caseStudyTitle.textContent = project.title;
    if (caseStudyBadges) {
      const badges = [];
      if (isProvided(project.status)) {
        badges.push(
          `<span class="px-2.5 py-0.5 rounded-full font-mono text-xs ${
            project.status.toLowerCase() === 'ongoing'
              ? 'bg-accent text-ink'
              : 'bg-gallery border border-hairline text-inkMuted'
          }">${escapeHtml(project.status)}</span>`
        );
      }
      if (Array.isArray(project.tags)) {
        project.tags.filter(isProvided).forEach((t) => {
          badges.push(
            `<span class="px-2.5 py-0.5 rounded-full font-mono text-xs ${
              t === 'business' ? 'bg-ink text-white' : 'bg-gallery border border-hairline text-inkMuted'
            }">${escapeHtml(tagLabel(t))}</span>`
          );
        });
      }
      caseStudyBadges.innerHTML = badges.join('');
    }

    const blocks = [];
    if (isProvided(project.problem)) {
      blocks.push(`<div><h4 class="font-mono text-xs uppercase tracking-wider text-inkMuted mb-1.5">Problem</h4><p class="text-sm text-ink leading-relaxed">${escapeHtml(project.problem)}</p></div>`);
    }
    if (isProvided(project.users)) {
      blocks.push(`<div><h4 class="font-mono text-xs uppercase tracking-wider text-inkMuted mb-1.5">Users</h4><p class="text-sm text-ink leading-relaxed">${escapeHtml(project.users)}</p></div>`);
    }
    if (isProvided(project.myRole)) {
      blocks.push(`<div><h4 class="font-mono text-xs uppercase tracking-wider text-inkMuted mb-1.5">My role</h4><p class="text-sm text-ink leading-relaxed">${escapeHtml(project.myRole)}</p></div>`);
    }
    if (Array.isArray(project.whatIDid) && project.whatIDid.some(isProvided)) {
      blocks.push(`<div><h4 class="font-mono text-xs uppercase tracking-wider text-inkMuted mb-1.5">What I did</h4><ul class="space-y-1.5 text-sm text-ink leading-relaxed list-disc list-inside">${project.whatIDid.filter(isProvided).map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul></div>`);
    }
    if (isProvided(project.outcome)) {
      blocks.push(`<div><h4 class="font-mono text-xs uppercase tracking-wider text-inkMuted mb-1.5">Outcome</h4><p class="text-sm text-ink leading-relaxed">${escapeHtml(project.outcome)}</p></div>`);
    }

    const validMetrics = Array.isArray(project.metrics)
      ? project.metrics.filter((m) => m && isProvided(m.label) && isProvided(m.value))
      : [];
    if (validMetrics.length) {
      blocks.push(`<div><h4 class="font-mono text-xs uppercase tracking-wider text-inkMuted mb-2">Metrics</h4><div class="grid grid-cols-1 sm:grid-cols-2 gap-3">${validMetrics.map((m) => `<div class="p-3 rounded-xl bg-gallery border border-hairline"><span class="block font-display text-lg font-semibold text-ink">${escapeHtml(m.value)}</span><span class="font-mono text-xs text-inkMuted">${escapeHtml(m.label)}</span></div>`).join('')}</div></div>`);
    }

    const validStack = Array.isArray(project.stack) ? project.stack.filter(isProvided) : [];
    if (validStack.length) {
      blocks.push(`<div><h4 class="font-mono text-xs uppercase tracking-wider text-inkMuted mb-2">Stack</h4><div class="flex flex-wrap gap-2">${validStack.map((s) => `<span class="px-3 py-1 rounded-full bg-gallery border border-hairline font-mono text-xs text-ink">${escapeHtml(s)}</span>`).join('')}</div></div>`);
    }

    const actionLinks = [];
    if (isProvided(project.links?.github)) {
      actionLinks.push(`<a href="${escapeHtml(project.links.github)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-ink text-xs font-mono text-ink hover:bg-ink hover:text-white transition-colors">${GITHUB_ICON}<span>GitHub</span><span class="material-symbols-outlined text-sm" aria-hidden="true">arrow_outward</span></a>`);
    }
    if (isProvided(project.links?.demo)) {
      actionLinks.push(`<a href="${escapeHtml(project.links.demo)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-ink text-xs font-mono text-ink hover:bg-ink hover:text-white transition-colors"><span>Live Demo</span><span class="material-symbols-outlined text-sm" aria-hidden="true">arrow_outward</span></a>`);
    }
    if (isProvided(project.links?.video)) {
      const poster = isProvided(project.image) ? project.image : '';
      actionLinks.push(`<button type="button" data-case-video="${escapeHtml(project.links.video)}" data-case-poster="${escapeHtml(poster)}" data-case-title="${escapeHtml(project.title)}" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-white text-xs font-mono hover:bg-studioDeep transition-colors"><span class="material-symbols-outlined text-sm" aria-hidden="true">play_arrow</span><span>Watch Demo</span></button>`);
    }
    if (actionLinks.length) {
      blocks.push(`<div class="pt-4 border-t border-hairline flex flex-wrap gap-2.5">${actionLinks.join('')}</div>`);
    }

    caseStudyBody.innerHTML = blocks.join('');
    openModal(caseStudyModal);
    if (caseStudyClose) caseStudyClose.focus();
  };

  // Delegated click handlers for dynamic content
  document.addEventListener('click', (event) => {
    const lightboxBtn = event.target.closest('[data-lightbox-src]');
    if (lightboxBtn && lightboxModal && lightboxImg) {
      const src = lightboxBtn.getAttribute('data-lightbox-src');
      const alt = lightboxBtn.getAttribute('data-lightbox-alt') || '';
      lightboxImg.setAttribute('src', src);
      lightboxImg.setAttribute('alt', alt);
      if (lightboxCaption) lightboxCaption.textContent = alt;
      openModal(lightboxModal);
      if (lightboxClose) lightboxClose.focus();
      return;
    }

    const previewBtn = event.target.closest('[data-project-preview]');
    if (previewBtn) {
      openVideoPreview(
        previewBtn.getAttribute('data-video'),
        previewBtn.getAttribute('data-poster') || '',
        previewBtn.getAttribute('data-title') || 'Project Demo'
      );
      return;
    }

    const caseBtn = event.target.closest('[data-case-study]');
    if (caseBtn) {
      openCaseStudy(caseBtn.getAttribute('data-case-study'));
      return;
    }

    const caseVideoBtn = event.target.closest('[data-case-video]');
    if (caseVideoBtn) {
      closeCaseStudy();
      openVideoPreview(
        caseVideoBtn.getAttribute('data-case-video'),
        caseVideoBtn.getAttribute('data-case-poster') || '',
        caseVideoBtn.getAttribute('data-case-title') || 'Project Demo'
      );
      return;
    }

    const filterBtn = event.target.closest('[data-filter-group]');
    if (filterBtn) {
      const group = filterBtn.getAttribute('data-filter-group');
      const value = filterBtn.getAttribute('data-filter');
      if (group === 'skills') {
        state.skillsFilter = value;
        updateFilterButtons('skills', value);
        renderSkills();
      } else if (group === 'projects') {
        state.projectsFilter = value;
        updateFilterButtons('projects', value);
        renderProjects();
      }
      return;
    }

    const lensBtn = event.target.closest('[data-lens-trigger]');
    if (lensBtn) {
      const lens = lensBtn.getAttribute('data-lens-trigger');
      state.skillsFilter = lens;
      state.projectsFilter = lens;
      updateFilterButtons('skills', lens);
      updateFilterButtons('projects', lens);
      renderSkills();
      renderProjects();
      const target = document.getElementById('projects');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }
  if (videoClose && videoModal) {
    videoClose.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
  }
  if (caseStudyClose && caseStudyModal) {
    caseStudyClose.addEventListener('click', closeCaseStudy);
    caseStudyModal.addEventListener('click', (e) => {
      if (e.target === caseStudyModal) closeCaseStudy();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeLightbox();
    closeVideoModal();
    closeCaseStudy();
  });

  // Load all JSON datasets with graceful per-section fallbacks
  const [profileRes, skillsRes, projectsRes, leadershipRes, certsRes, achievementsRes] =
    await Promise.allSettled([
      fetchJson('data/profile.json'),
      fetchJson('data/skills.json'),
      fetchJson('data/projects.json'),
      fetchJson('data/leadership.json'),
      fetchJson('data/certifications.json'),
      fetchJson('data/achievements.json'),
    ]);

  if (profileRes.status === 'fulfilled') {
    state.profile = profileRes.value;
    renderHeroAndAbout(state.profile);
  } else {
    console.warn('[Portfolio Data] Failed to load data/profile.json:', profileRes.reason);
    const heroBanner = document.getElementById('hero-error-banner');
    if (heroBanner) {
      heroBanner.textContent = 'Notice: Could not load data/profile.json. Showing default hero content.';
      heroBanner.classList.remove('hidden');
    }
    renderFallback(document.getElementById('about-container'), 'data/profile.json');
    renderFallback(document.getElementById('workflow-grid'), 'data/profile.json');
    renderFallback(document.getElementById('contact-container'), 'data/profile.json', true);
  }

  if (skillsRes.status === 'fulfilled') {
    state.skills = skillsRes.value;
    renderSkills();
  } else {
    console.warn('[Portfolio Data] Failed to load data/skills.json:', skillsRes.reason);
    renderFallback(document.getElementById('skills-grid'), 'data/skills.json');
  }

  if (projectsRes.status === 'fulfilled') {
    state.projects = projectsRes.value;
    renderProjects();
  } else {
    console.warn('[Portfolio Data] Failed to load data/projects.json:', projectsRes.reason);
    renderFallback(document.getElementById('projects-list'), 'data/projects.json');
  }

  if (leadershipRes.status === 'fulfilled') {
    state.leadership = leadershipRes.value;
    renderLeadership(state.leadership);
  } else {
    console.warn('[Portfolio Data] Failed to load data/leadership.json:', leadershipRes.reason);
    const leadershipSection = document.getElementById('leadership');
    if (leadershipSection) leadershipSection.classList.remove('hidden');
    renderFallback(document.getElementById('leadership-grid'), 'data/leadership.json');
  }

  if (certsRes.status === 'fulfilled') {
    state.certifications = certsRes.value;
    renderCertifications(state.certifications);
  } else {
    console.warn('[Portfolio Data] Failed to load data/certifications.json:', certsRes.reason);
    renderFallback(document.getElementById('certifications-list'), 'data/certifications.json');
  }

  if (achievementsRes.status === 'fulfilled') {
    state.achievements = achievementsRes.value;
    renderAchievements(state.achievements);
  } else {
    console.warn('[Portfolio Data] Failed to load data/achievements.json:', achievementsRes.reason);
    renderFallback(document.getElementById('achievements-grid'), 'data/achievements.json');
  }
});
