// Rendering engine. Edit TEXT in text.js to control the portfolio.

function toggle(el) {
  const details = el.parentElement.querySelector('.details');
  const arrow = el.querySelector('.arrow');
  if (!details || !arrow) return;
  details.classList.toggle('open');
  arrow.textContent = details.classList.contains('open') ? '▾' : '▸';
}

const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function applySettings(settings = {}) {
  const root = document.documentElement;
  const vars = {
    '--font': settings.font,
    '--page-bg': settings.background,
    '--text': settings.textColor,
    '--muted': settings.mutedColor,
    '--card-bg': settings.cardBackground,
    '--border': settings.borderColor,
    '--chip-bg': settings.chipBackground,
    '--chip-border': settings.chipBorder,
    '--accent': settings.accentColor,
    '--card-radius': settings.cardRadius,
    '--card-padding': settings.cardPadding,
    '--desktop-card-padding': settings.desktopCardPadding,
    '--page-padding': settings.pagePadding,
    '--desktop-page-padding': settings.desktopPagePadding,
    '--section-gap': settings.sectionGap,
    '--desktop-section-gap': settings.desktopSectionGap,
    '--max-width': settings.maxWidth,
    '--label-size': settings.labelSize,
    '--heading-size': settings.headingSize,
    '--desktop-heading-size': settings.desktopHeadingSize,
    '--body-size': settings.bodySize,
    '--desktop-body-size': settings.desktopBodySize,
    '--chip-size': settings.chipSize,
    '--desktop-chip-size': settings.desktopChipSize,
    '--font-weight': settings.fontWeight,
    '--border-width': settings.borderWidth,
    '--tablet-columns': settings.tabletColumns,
    '--desktop-columns': settings.desktopColumns
  };
  Object.entries(vars).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') root.style.setProperty(key, value);
  });
}

function renderHero(hero = {}) {
  const card = document.getElementById('hero-card');
  if (!card) return;
  card.hidden = hero.visible === false;
  document.getElementById('site-name').textContent = hero.name || '';
  document.getElementById('site-bio').textContent = hero.bio || '';
  const github = document.getElementById('github-btn');
  if (github) { github.textContent = hero.githubBtn || ''; github.href = hero.githubLink || '#'; }
  const resume = document.getElementById('resume-btn');
  if (resume) { resume.textContent = hero.resumeBtn || ''; resume.href = hero.resumeLink || '#'; }
}

function makeItem(item) {
  return `
    <div class="item">
      <div class="row" onclick="toggle(this)">
        <span class="emoji">${escapeHTML(item.emoji || '')}</span>
        <div>
          <div class="title">${escapeHTML(item.title || '')}${item.role ? ` <span class="role">${escapeHTML(item.role)}</span>` : ''}</div>
          <div class="date">${escapeHTML(item.date || '')}</div>
        </div>
        <span class="arrow">▸</span>
      </div>
      <ul class="details">${(item.details || []).map(detail => `<li>${escapeHTML(detail)}</li>`).join('')}</ul>
    </div>`;
}

function renderSection(section) {
  if (section.visible === false) return '';
  const id = escapeHTML(section.id);
  const title = escapeHTML(section.title || '');
  const type = section.type || 'text';
  let content = '';

  if (type === 'skills') {
    content = (section.categories || []).map(category => `
      <div class="cat">${escapeHTML(category.cat || '')}</div>
      ${(category.chips || []).map(chip => `<span class="chip">${escapeHTML(chip)}</span>`).join('')}
    `).join('');
  } else if (type === 'items') {
    content = (section.items || []).map(makeItem).join('');
  } else if (type === 'socials' || type === 'links') {
    const links = type === 'socials' ? (section.socials || []) : (section.links || []);
    content = `<div class="contact-icons">` + links.map(link => `
    <a class="contact-icon" href="${escapeHTML(link.link || '#')}" target="_blank" rel="noopener noreferrer">
      <img src="${escapeHTML(link.icon || 'https://cdn.simpleicons.org/link/ffffff')}" alt="${escapeHTML(link.text || '')}">
    </a>
  `).join('') + `</div>`;
    if (type === 'socials' && section.connectText) {
      content += `<p class="connect">${escapeHTML(section.connectText)}</p>`;
      if (section.connectGif) {
        content += `<img class="connect-gif" src="${escapeHTML(section.connectGif)}" alt="">`;
      }
    }
  } else if (type === 'text') {
    content = `<p class="section-text">${escapeHTML(section.content || '')}</p>`;
  }

  const width = Math.max(1, Math.min(12, Number(section.columns) || 12));
  return `
    <section class="card section-card section-${id}" data-section-id="${id}" style="--section-span:${width}">
      <div class="label">${title}</div>
      <div class="section-content">${content}</div>
    </section>`;
}

function renderPortfolio() {
  applySettings(TEXT.settings || {});
  renderHero(TEXT.hero || {});
  const sections = Array.isArray(TEXT.sections) ? TEXT.sections : [];
  document.getElementById('sections-box').innerHTML = sections.map(renderSection).join('');
}

renderPortfolio();

// PC TABS - kept, but safe if tabs deleted
const tabs = document.querySelectorAll('.tab');
const cards = document.querySelectorAll('.section-card');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    cards.forEach(c => c.classList.remove('show'));
    document.querySelector('.section-' + tab.dataset.tab)?.classList.add('show');
  });
});

if (window.innerWidth < 768) {
  document.querySelectorAll('.role').forEach(el => {
    if (!el.previousElementSibling || el.previousElementSibling.tagName !== 'BR') {
      el.insertAdjacentHTML('beforebegin', '<br>');
    }
  });
}

// SHOW SKILLS ON REFRESH - safe
document.querySelector('.section-skills')?.classList.add('show');

if (window.innerWidth < 768) document.querySelector('.github-icon-pc')?.remove();