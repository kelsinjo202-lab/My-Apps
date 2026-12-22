document.getElementById('siteName').textContent = websiteSettings.name;
document.getElementById('footerName').textContent = websiteSettings.name;
document.getElementById('githubLink').href = websiteSettings.githubUrl;
document.getElementById('appCount').textContent = `${apps.length} PROJECT${apps.length === 1 ? '' : 'S'}`;

let activeFilter = 'All';
const grid = document.getElementById('appGrid');
const search = document.getElementById('searchInput');
const empty = document.getElementById('emptyState');

function renderApps() {
  const term = search.value.trim().toLowerCase();
  const filtered = apps.filter(app =>
    (activeFilter === 'All' || app.platform === activeFilter) &&
    `${app.name} ${app.description} ${app.platform} ${app.status}`.toLowerCase().includes(term)
  );
  grid.innerHTML = filtered.map(app => {
    const safeLink = app.link || '#';
    const external = safeLink !== '#' ? 'target="_blank" rel="noreferrer"' : '';
    return `<article class="app-card">
      <div class="app-top"><div class="app-icon">${escapeHtml(app.icon || app.name.slice(0,1))}</div><span class="status">${escapeHtml(app.status || 'Project')}</span></div>
      <h3>${escapeHtml(app.name)}</h3>
      <p>${escapeHtml(app.description)}</p>
      <div class="app-meta"><span class="platform">${escapeHtml(app.platform)}</span><a class="app-action" href="${escapeAttribute(safeLink)}" ${external}>${safeLink === '#' ? 'LINK COMING SOON' : 'OPEN PROJECT ↗'}</a></div>
    </article>`;
  }).join('');
  empty.hidden = filtered.length !== 0;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function escapeAttribute(value) { return escapeHtml(value); }
search.addEventListener('input', renderApps);
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  activeFilter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(b => b.classList.toggle('active', b === button));
  renderApps();
}));
renderApps();
