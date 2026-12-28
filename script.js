// Rendering engine. Edit TEXT in text.js to control the portfolio.

function toggle(el) {
  const details = el?.parentElement?.querySelector('.details');
  const arrow = el?.querySelector('.arrow');
  if (!details || !arrow) return;
  details.classList.toggle('open');
  arrow.textContent = details.classList.contains('open') ? '▾' : '▸';
}

const escapeHTML = v => String(v ?? '').replace(/[&<>"']/g, c =>
  ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));

function applySettings(s = {}) {
  if (!s || typeof s !== 'object') return;
  const vars = {
    '--font':s.font, '--page-bg':s.background, '--text':s.textColor,
    '--muted':s.mutedColor, '--card-bg':s.cardBackground, '--border':s.borderColor,
    '--chip-bg':s.chipBackground, '--chip-border':s.chipBorder, '--accent':s.accentColor,
    '--card-radius':s.cardRadius, '--card-padding':s.cardPadding,
    '--desktop-card-padding':s.desktopCardPadding, '--page-padding':s.pagePadding,
    '--desktop-page-padding':s.desktopPagePadding, '--section-gap':s.sectionGap,
    '--desktop-section-gap':s.desktopSectionGap, '--max-width':s.maxWidth,
    '--label-size':s.labelSize, '--heading-size':s.headingSize,
    '--desktop-heading-size':s.desktopHeadingSize, '--body-size':s.bodySize,
    '--desktop-body-size':s.desktopBodySize, '--chip-size':s.chipSize,
    '--desktop-chip-size':s.desktopChipSize, '--font-weight':s.fontWeight,
    '--border-width':s.borderWidth, '--tablet-columns':s.tabletColumns,
    '--desktop-columns':s.desktopColumns
  };
  for (const [k, v] of Object.entries(vars))
    if (v !== undefined && v !== null && v !== '')
      document.documentElement.style.setProperty(k, v);
}

function renderHero(hero = {}) {
  if (!hero || typeof hero !== 'object') hero = {};
  const card = document.getElementById('hero-card');
  if (card) card.hidden = hero.visible === false;

  const name = document.getElementById('site-name');
  if (name) name.textContent = hero.name || '';

  const bio = document.getElementById('site-bio');
  if (bio) bio.textContent = hero.bio || '';

  const github = document.getElementById('github-btn');
  if (github) { github.innerHTML = hero.githubBtn || ''; github.href = hero.githubLink || '#'; }

  const resume = document.getElementById('resume-btn');
  if (resume) { resume.textContent = hero.resumeBtn || ''; resume.href = hero.resumeLink || '#'; }
}

const projectLinks = {
  'JLM Portfolio':'https://github.com/jlm-world/jlm.site/blob/main/README.md',
  'SysAdmin Box':'https://github.com/jlm-world/devops1.1-sysadmin-box/blob/main/README.md',
  'Inventory API':'https://github.com/jlm-world/devops1.2-inventoryapi/blob/main/README.md',
  'CI/CD Pipeline':'https://github.com/jlm-world/devops1.3-cicd/blob/main/README.md',
  'Kubernetes & Monitoring':'https://github.com/jlm-world/devops1.4-observability/blob/main/README.md'
};

function makeItem(item = {}) {
  if (!item || typeof item !== 'object') item = {};
  const details = Array.isArray(item.details) ? item.details : [];
  return `<div class="item">
    <div class="row" onclick="toggle(this)">
      <span class="emoji">${escapeHTML(item.emoji)}</span>
      <div>
        <div class="title">${escapeHTML(item.title)}${item.role ? ` <span class="role">${escapeHTML(item.role)}</span>` : ''}
          <a style="font-size:11px;text-decoration:none;color:#5b8def;margin-left:6px"
             href="${projectLinks[item.title] || 'https://github.com/jlm-world'}"
             target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <div class="date">${escapeHTML(item.date)}</div>
      </div>
      <span class="arrow">▸</span>
    </div>
    <ul class="details">${details.map(d => `<li>${escapeHTML(d)}</li>`).join('')}</ul>
  </div>`;
}

function renderSection(section = {}) {
  if (!section || typeof section !== 'object' || section.visible === false) return '';
  const type = section.type || 'text';
  let content = '';

  if (type === 'skills') {
    const cats = Array.isArray(section.categories) ? section.categories : [];
    for (let i = 0; i < cats.length; i += 3)
      content += `<div class="skill-col">${cats.slice(i, i + 3).map(c =>
        `<div class="skill-block"><div class="cat">${escapeHTML(c?.cat)}</div>${
          (Array.isArray(c?.chips) ? c.chips : [])
            .map(chip => `<span class="chip">${escapeHTML(chip)}</span>`).join('')
        }</div>`).join('')}</div>`;
  }
  else if (type === 'items') {
    content = (Array.isArray(section.items) ? section.items : []).map(makeItem).join('');
  }
  else if (type === 'socials' || type === 'links') {
    const raw = type === 'socials' ? section.socials : section.links;
    const links = Array.isArray(raw) ? raw : [];
    content = `<div class="contact-icons">${links.map(link =>
      `<a class="contact-icon" href="${escapeHTML(link?.link || '#')}" target="_blank" rel="noopener noreferrer">
         <img src="${escapeHTML(link?.icon || 'https://cdn.simpleicons.org/link/ffffff')}" alt="${escapeHTML(link?.text)}">
       </a>`).join('')}</div>`;

    if (type === 'socials' && section.connectText) {
      content += `<p class="connect">${escapeHTML(section.connectText)}</p>`;
      if (section.connectGif)
        content += `<img class="connect-gif" src="${escapeHTML(section.connectGif)}" alt="">`;
    }
  }
  else {
    content = `<p class="section-text">${escapeHTML(section.content)}</p>`;
  }

  const id = escapeHTML(section.id || type);
  const width = Math.max(1, Math.min(12, Number(section.columns) || 12));
  return `<section class="card section-card section-${id}" data-section-id="${id}" style="--section-span:${width}">
    <div class="label">${escapeHTML(section.title)}</div>
    <div class="section-content">${content}</div>
  </section>`;
}

function renderPortfolio() {
  const data = typeof TEXT !== 'undefined' && TEXT && typeof TEXT === 'object' ? TEXT : {};
  applySettings(data.settings);
  renderHero(data.hero);
  const box = document.getElementById('sections-box');
  if (box) box.innerHTML =
    (Array.isArray(data.sections) ? data.sections : []).map(renderSection).join('');
}

// Projects pager: PC 2 per page, phone all
window.projPage = 1;
window.showProjPage = function(page = 1) {
  const section = document.querySelector('.section-experience, .section-projects');
  if (!section) return;
  const items = [...section.querySelectorAll('.item')];
  if (!items.length) return;
  let pager = section.querySelector('.proj-pager');

  if (innerWidth < 768) {
    items.forEach(i => i.style.display = '');
    if (pager) pager.style.display = 'none';
    return;
  }

  const perPage = 2;
  const total = Math.max(1, Math.ceil(items.length / perPage));
  window.projPage = Math.max(1, Math.min(Number(page) || 1, total));
  items.forEach((item, i) =>
    item.style.display =
      i >= (window.projPage - 1) * perPage && i < window.projPage * perPage ? '' : 'none');

  if (!pager) {
    pager = document.createElement('div');
    pager.className = 'proj-pager';
    section.appendChild(pager);
  }
  pager.style.display = 'flex';
  pager.innerHTML =
    `<button type="button" onclick="showProjPage(${window.projPage - 1})" ${window.projPage === 1 ? 'disabled' : ''}>←</button>
     <span>${window.projPage} / ${total}</span>
     <button type="button" onclick="showProjPage(${window.projPage + 1})" ${window.projPage === total ? 'disabled' : ''}>→</button>`;
};

function initPortfolio() {
  renderPortfolio();
  setTimeout(() => showProjPage(1), 100);

  document.querySelectorAll('.tab').forEach(tab => tab.onclick = () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.section-card').forEach(c => c.classList.remove('show'));
    tab.classList.add('active');
    if (tab.dataset.tab)
      document.querySelector('.section-' + CSS.escape(tab.dataset.tab))?.classList.add('show');
  });

  if (innerWidth < 768) document.querySelector('.github-icon-pc')?.remove();
}

let resizeTimer;
addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => showProjPage(window.projPage), 120);
});

if (document.readyState === 'loading')
  document.addEventListener('DOMContentLoaded', initPortfolio);
else
  initPortfolio();