/* ═══════════════════════════════════════════════════════════════
   NetPark — app.js
   Gestion du Parc Informatique · Frontend
═══════════════════════════════════════════════════════════════ */

'use strict';

// ─── SVG ICONS ────────────────────────────────────────────────────────────────

const SVG_ICONS = {
  laptop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  printer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
  switch: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="6" width="20" height="12" rx="2"/><line x1="6" y1="10" x2="6" y2="14"/><line x1="10" y1="10" x2="10" y2="14"/><line x1="14" y1="10" x2="14" y2="14"/><line x1="18" y1="10" x2="18" y2="14"/><line x1="2" y1="12" x2="22" y2="12"/></svg>',
  desktop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  tablet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg>',
  server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>',
  router: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
  error: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
};

function iconSvg(name, className = 'svg-icon') {
  const svg = SVG_ICONS[name];
  if (!svg) return '';
  return `<span class="${className}" aria-hidden="true">${svg}</span>`;
}

// ─── DATA (chargée depuis l'API) ──────────────────────────────────────────────

let EQUIPEMENTS = [];
let PERSONNEL = [];
let INCIDENTS = [];
let ACTIVITY = [];
let DONUT_DATA = [];
let BAR_DATA = [];
let BAR_MONTHS = [];
let dashboardStats = { total: 0, ok: 0, warn: 0, down: 0, openIncidents: 0, okPercent: 0, warnPercent: 0 };
let currentAdmin = null;
let authMode = 'login';
let currentPage = 'dashboard';
let isDark = true;
let sidebarCollapsed = false;
let activeFilter = 'all';
let searchQuery = '';

const TYPE_ICON_MAP = {
  // Informatique
  Laptop:         'laptop',
  Desktop:        'desktop',
  Tablette:       'tablet',
  Workstation:    'desktop',
  MiniPC:         'desktop',
  AllInOne:       'desktop',
  ThinClient:     'desktop',
  // Périphériques
  Imprimante:     'printer',
  Scanner:        'printer',
  Photocopieur:   'printer',
  Ecran:          'desktop',
  Projecteur:     'desktop',
  Clavier:        'desktop',
  Souris:         'desktop',
  Webcam:         'desktop',
  Microphone:     'desktop',
  HautParleur:    'desktop',
  DisqueDur:      'server',
  CleUSB:         'desktop',
  Docking:        'desktop',
  HubUSB:         'desktop',
  Onduleur:       'server',
  // Réseau
  Switch:         'switch',
  Routeur:        'router',
  FireWall:       'router',
  BorneWifi:      'router',
  Modem:          'router',
  PatchPanel:     'switch',
  VPN:            'router',
  LoadBalancer:   'server',
  NAS:            'server',
  // Serveurs & Infrastructure
  Serveur:        'server',
  ServeurVirtuel: 'server',
  ServeurCloud:   'server',
  Baie:           'server',
  SAN:            'server',
  Autocommutateur:'server',
  // Téléphonie
  TelephoneIP:    'desktop',
  TelephoneMobile:'desktop',
  SmartPhone:     'desktop',
  Visioconference:'desktop',
  Radio:          'desktop',
  // Sécurité
  Camera:         'desktop',
  DVR:            'server',
  BadgeReader:    'desktop',
  Alarme:         'desktop',
  Biometrie:      'desktop',
  // Autre
  Autre:          'desktop',
  // Anciens alias
  'Ordinateur portable':  'laptop',
  'Ordinateur de bureau': 'desktop',
  'Switch réseau':        'switch',
};

function getIconForType(type) {
  return TYPE_ICON_MAP[type] || 'desktop';
}

// ─── AUTH & API ───────────────────────────────────────────────────────────────

function showAuthError(msg) {
  const el = document.getElementById('authError');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('visible');
}

function hideAuthError() {
  document.getElementById('authError')?.classList.remove('visible');
}

function setAuthTab(mode) {
  authMode = mode;
  document.querySelectorAll('.auth-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.authTab === mode);
  });
  document.getElementById('loginForm')?.classList.toggle('active', mode === 'login');
  document.getElementById('registerForm')?.classList.toggle('active', mode === 'register');
  hideAuthError();
}

function showAuthScreen(needsSetup = false) {
  document.getElementById('authScreen')?.classList.remove('hidden');
  document.getElementById('appRoot')?.classList.add('hidden');
  const subtitle = document.getElementById('authSubtitle');
  const registerTab = document.getElementById('registerTab');
  if (needsSetup) {
    if (subtitle) subtitle.textContent = 'Créez le compte administrateur pour initialiser NetPark.';
    setAuthTab('register');
    registerTab?.classList.remove('hidden');
  } else {
    if (subtitle) subtitle.textContent = 'Connectez-vous pour accéder à la gestion du parc informatique.';
    setAuthTab('login');
    if (registerTab) registerTab.style.display = '';
  }
}

function showApp() {
  document.getElementById('authScreen')?.classList.add('hidden');
  document.getElementById('appRoot')?.classList.remove('hidden');
}

function updateUserUI() {
  if (!currentAdmin) return;
  const avatar = document.getElementById('userAvatar');
  const name = document.getElementById('userName');
  if (avatar) avatar.textContent = currentAdmin.initials || '--';
  if (name) name.textContent = currentAdmin.fullName || `${currentAdmin.prenom} ${currentAdmin.nom}`;

  const profPrenom = document.getElementById('profilePrenom');
  const profNom = document.getElementById('profileNom');
  const profEmail = document.getElementById('profileEmail');
  if (profPrenom) profPrenom.value = currentAdmin.prenom || '';
  if (profNom) profNom.value = currentAdmin.nom || '';
  if (profEmail) profEmail.value = currentAdmin.email || '';
}

async function loadAllData() {
  const [equipements, personnel, incidents, stats, donut, activity, monthly, health] = await Promise.all([
    NetParkAPI.getEquipements(),
    NetParkAPI.getPersonnel(),
    NetParkAPI.getIncidents(),
    NetParkAPI.getDashboardStats(),
    NetParkAPI.getDonutData(),
    NetParkAPI.getActivity(),
    NetParkAPI.getMonthlyIncidents(new Date().getFullYear()),
    NetParkAPI.getHealth(),
  ]);

  EQUIPEMENTS = equipements.map(e => ({ ...e, icon: e.icon || getIconForType(e.type) }));
  PERSONNEL = personnel;
  INCIDENTS = incidents;
  ACTIVITY = activity;
  DONUT_DATA = donut.length ? donut : [{ label: 'Aucun', count: 1, color: '#4A607A' }];
  BAR_DATA = monthly.data;
  BAR_MONTHS = monthly.months;
  dashboardStats = stats;

  updateKpis();
  updateFilterCounts();
  updateNavBadges();
  updateDbStatus(health);
  populatePersonnelSelect();
  refreshAllViews();
}

function updateKpis() {
  const map = {
    total: dashboardStats.total,
    ok: dashboardStats.ok,
    warn: dashboardStats.warn,
    down: dashboardStats.down,
  };
  document.querySelectorAll('.kpi-value[data-target]').forEach(el => {
    const card = el.closest('.kpi-card');
    const key = card?.dataset.status;
    if (key && map[key] !== undefined) {
      el.dataset.target = map[key];
    }
  });
  const okTrend = document.querySelector('.kpi-card[data-status="ok"] .kpi-trend');
  const warnTrend = document.querySelector('.kpi-card[data-status="warn"] .kpi-trend');
  if (okTrend) okTrend.textContent = `${dashboardStats.okPercent}%`;
  if (warnTrend) warnTrend.textContent = `${dashboardStats.warnPercent}%`;
}

function updateFilterCounts() {
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('filterAll', dashboardStats.total);
  set('filterOk', dashboardStats.ok);
  set('filterWarn', dashboardStats.warn);
  set('filterDown', dashboardStats.down);
}

function updateNavBadges() {
  const openBadge = document.getElementById('openIncidentsBadge');
  if (openBadge) openBadge.textContent = `${dashboardStats.openIncidents} ouverts`;
  const incidentNav = document.querySelector('.nav-item[data-page="incidents"] .nav-badge');
  if (incidentNav) incidentNav.textContent = dashboardStats.openIncidents;
}

function updateDbStatus(health) {
  const pill = document.getElementById('dbStatusPill');
  const desc = document.getElementById('dbStatusDesc');
  if (!pill) return;
  if (health?.status === 'connected') {
    pill.textContent = 'En ligne';
    pill.className = 'status-pill online';
    if (desc) desc.textContent = 'MySQL connecté via NestJS + Prisma';
  } else {
    pill.textContent = 'Hors ligne';
    pill.className = 'status-pill warn';
    if (desc) desc.textContent = 'Impossible de joindre la base de données';
  }
}

function populatePersonnelSelect() {
  const select = document.getElementById('equipPersonnel');
  if (!select) return;
  select.innerHTML = '<option value="">— Non assigné —</option>' +
    PERSONNEL.map(p => `<option value="${p.id}">${p.nom}</option>`).join('');
}

function refreshAllViews() {
  renderDashTable();
  renderDashIncidents();
  renderActivity();
  animateCounters();
  renderEquipGrid(activeFilter);
  renderPersonnel();
  renderIncidents();
  if (currentPage === 'dashboard') drawDonut(true);
  if (currentPage === 'rapports') renderBarChart(true);
}

async function handleLogin(e) {
  e.preventDefault();
  hideAuthError();
  try {
    const data = await NetParkAPI.login({
      email: document.getElementById('loginEmail').value.trim(),
      password: document.getElementById('loginPassword').value,
    });
    currentAdmin = data.admin;
    showApp();
    updateUserUI();
    await loadAllData();
    showToast(`Bienvenue sur NetPark, ${currentAdmin.prenom}`, 'info');
    if (dashboardStats.openIncidents > 0) {
      setTimeout(() => showToast(`${dashboardStats.openIncidents} incident(s) ouvert(s)`, 'warn'), 1200);
    }
  } catch (err) {
    showAuthError(err.message);
  }
}

async function handleRegister(e) {
  e.preventDefault();
  hideAuthError();
  try {
    const data = await NetParkAPI.register({
      prenom: document.getElementById('registerPrenom').value.trim(),
      nom: document.getElementById('registerNom').value.trim(),
      email: document.getElementById('registerEmail').value.trim(),
      password: document.getElementById('registerPassword').value,
    });
    currentAdmin = data.admin;
    showApp();
    updateUserUI();
    await loadAllData();
    showToast('Compte administrateur créé avec succès', 'success');
  } catch (err) {
    showAuthError(err.message);
  }
}

function handleLogout() {
  NetParkAPI.logout();
  currentAdmin = null;
  EQUIPEMENTS = [];
  PERSONNEL = [];
  INCIDENTS = [];
  showAuthScreen(false);
  showToast('Déconnexion réussie', 'info');
}

async function handleProfileUpdate(e) {
  e.preventDefault();
  const prenom = document.getElementById('profilePrenom').value.trim();
  const nom = document.getElementById('profileNom').value.trim();
  const email = document.getElementById('profileEmail').value.trim();
  const password = document.getElementById('profilePassword').value;

  const payload = {};
  if (prenom) payload.prenom = prenom;
  if (nom) payload.nom = nom;
  if (email) payload.email = email;
  if (password) payload.password = password;

  try {
    const updated = await NetParkAPI.updateMe(payload);
    currentAdmin = updated;
    updateUserUI();
    document.getElementById('profilePassword').value = '';
    showToast('Profil mis à jour avec succès', 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function saveEquipement() {
  const nom = document.getElementById('equipNom')?.value.trim();
  const type = document.getElementById('equipType')?.value;
  const serie = document.getElementById('equipSerie')?.value.trim();
  const ip = document.getElementById('equipIp')?.value.trim();
  const dept = document.getElementById('equipDept')?.value.trim();
  const personnelId = document.getElementById('equipPersonnel')?.value;
  let userLabel = document.getElementById('equipUserLabel')?.value.trim();
  const statut = document.getElementById('equipStatut')?.value || 'ok';

  if (!nom || !serie || !ip || !dept) {
    showToast('Veuillez remplir tous les champs obligatoires', 'error');
    return;
  }

  if (!userLabel && personnelId) {
    const person = PERSONNEL.find(p => p.id === parseInt(personnelId, 10));
    userLabel = person?.nom || 'Non assigné';
  }
  if (!userLabel) userLabel = 'Non assigné';

  try {
    await NetParkAPI.createEquipement({
      nom, type, icon: getIconForType(type), statut, ip, serie, dept,
      userLabel,
      personnelId: personnelId ? parseInt(personnelId, 10) : undefined,
    });
    closeModal();
    await loadAllData();
    showToast('Équipement enregistré avec succès', 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function checkAuthOnLoad() {
  try {
    const setup = await NetParkAPI.checkSetup();
    if (setup.needsSetup) {
      showAuthScreen(true);
      return;
    }
    const token = NetParkAPI.getToken();
    if (!token) {
      showAuthScreen(false);
      return;
    }
    currentAdmin = await NetParkAPI.me();
    NetParkAPI.setStoredAdmin(currentAdmin);
    showApp();
    updateUserUI();
    await loadAllData();
  } catch {
    NetParkAPI.logout();
    showAuthScreen(false);
  }
}

function cssVar(name, fallback = '') {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

// ─── ROUTER ───────────────────────────────────────────────────────────────────

function navigateTo(page) {
  const prev = document.getElementById(`page-${currentPage}`);
  const next = document.getElementById(`page-${page}`);
  if (!next || page === currentPage) return;

  prev?.classList.remove('active');
  next.classList.add('active');

  // breadcrumb labels
  const labels = {
    dashboard: 'Tableau de bord', equipements: 'Équipements',
    personnel: 'Personnel', incidents: 'Incidents',
    rapports: 'Rapports', parametres: 'Paramètres'
  };
  document.getElementById('pageBreadcrumb').textContent = labels[page] || page;

  // active nav
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.page === page);
  });

  currentPage = page;

  // lazy renders
  if (page === 'dashboard') drawDonut(true);
  if (page === 'equipements') renderEquipGrid(activeFilter);
  if (page === 'personnel')   renderPersonnel();
  if (page === 'incidents')   renderIncidents();
  if (page === 'rapports')    renderBarChart(true);
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────

function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  const sidebar = document.getElementById('sidebar');
  const wrapper = document.querySelector('.main-wrapper');
  sidebar.classList.toggle('collapsed', sidebarCollapsed);
  wrapper.classList.toggle('sidebar-collapsed', sidebarCollapsed);
}

// ─── THEME ────────────────────────────────────────────────────────────────────

function toggleTheme() {
  isDark = !isDark;
  document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  const sw = document.getElementById('themeSwitch');
  if (sw) sw.classList.toggle('active', isDark);
  showToast(isDark ? 'Thème sombre activé' : 'Thème clair activé', 'info');
  if (currentPage === 'dashboard') drawDonut(false);
  if (currentPage === 'rapports') renderBarChart(false);
}

// ─── MODAL ────────────────────────────────────────────────────────────────────

function openModal() {
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

// ─── TOAST ────────────────────────────────────────────────────────────────────

function showToast(message, type = 'info') {
  const icons = { success: 'success', error: 'error', warn: 'warn', info: 'info' };
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${iconSvg(icons[type])}</span><span class="toast-text">${message}</span>`;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });
  setTimeout(() => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 350);
  }, 3200);
}

// ─── KPI COUNTER ANIMATION ────────────────────────────────────────────────────

function animateCounters() {
  document.querySelectorAll('.kpi-value[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(ease * target);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    };
    requestAnimationFrame(step);
  });
}

// ─── DASHBOARD TABLE ──────────────────────────────────────────────────────────

function renderDashTable() {
  const tbody = document.getElementById('equipTable');
  if (!tbody) return;
  const query = searchQuery.toLowerCase().trim();
  const filtered = EQUIPEMENTS.filter(e => {
    return !query || 
      e.nom.toLowerCase().includes(query) ||
      e.type.toLowerCase().includes(query) ||
      e.ip.toLowerCase().includes(query) ||
      (e.user && e.user.toLowerCase().includes(query));
  });
  const top = filtered.slice(0, 6);
  tbody.innerHTML = top.map(e => `
    <div class="etable-row">
      <div>
        <div class="equip-name">${iconSvg(e.icon, 'equip-icon')}<span>${e.nom}</span></div>
        <div class="equip-type">${e.type}</div>
      </div>
      <div style="color:var(--txt-secondary);font-size:.82rem">${e.user}</div>
      <div><span class="status-pill ${e.statut}">${statusLabel(e.statut)}</span></div>
      <div class="equip-ip">${e.ip}</div>
    </div>
  `).join('');
}

function statusLabel(s) {
  return { ok: 'Opérationnel', warn: 'Avertissement', down: 'En panne' }[s] || s;
}

// ─── INCIDENTS (DASHBOARD) ────────────────────────────────────────────────────

function renderDashIncidents() {
  const el = document.getElementById('incidentList');
  if (!el) return;
  const query = searchQuery.toLowerCase().trim();
  const openFiltered = INCIDENTS.filter(i => {
    if (i.statut !== 'open') return false;
    const equipNom = EQUIPEMENTS.find(e => e.id === i.equipId)?.nom || '';
    return !query ||
      i.titre.toLowerCase().includes(query) ||
      i.reporter.toLowerCase().includes(query) ||
      equipNom.toLowerCase().includes(query);
  });
  const open = openFiltered.slice(0, 3);
  el.innerHTML = open.map(i => `
    <div class="incident-item ${i.severity}">
      <div class="incident-title">${i.titre}</div>
      <div class="incident-meta">${EQUIPEMENTS.find(e=>e.id===i.equipId)?.nom || ''} · ${i.date}</div>
    </div>
  `).join('');
}

// ─── ACTIVITY TIMELINE ────────────────────────────────────────────────────────

function renderActivity() {
  const el = document.getElementById('activityTimeline');
  if (!el) return;
  el.innerHTML = ACTIVITY.map(a => `
    <div class="activity-item">
      <div class="activity-dot ${a.type}"></div>
      <div class="activity-text">${a.text}</div>
      <div class="activity-time">${a.time}</div>
    </div>
  `).join('');
}

// ─── CHART HELPERS ────────────────────────────────────────────────────────────

function animationsEnabled() {
  const sw = document.getElementById('animSwitch');
  return !sw || sw.classList.contains('active');
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutElastic(t) {
  if (t === 0 || t === 1) return t;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1;
}

function setupCanvas(canvas, cssW, cssH) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
  canvas.style.width = `${cssW}px`;
  canvas.style.height = `${cssH}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

// ─── DONUT CHART ──────────────────────────────────────────────────────────────

let donutRaf = null;
let donutHoverIdx = -1;
let donutBound = false;

function renderDonutLegend(activeIdx = -1, rebuild = false) {
  const legend = document.getElementById('donutLegend');
  if (!legend) return;

  if (rebuild || !legend.children.length) {
    legend.innerHTML = DONUT_DATA.map((d, i) => `
      <div class="legend-item${activeIdx === i ? ' active' : ''}" data-idx="${i}" style="animation-delay:${i * 0.07}s">
        <div class="legend-dot" style="background:${d.color}"></div>
        <span>${d.label}</span>
        <span class="legend-val">${d.count}</span>
      </div>
    `).join('');
  } else {
    legend.querySelectorAll('.legend-item').forEach(el => {
      el.classList.toggle('active', parseInt(el.dataset.idx, 10) === activeIdx);
    });
  }

  if (donutBound) return;
  donutBound = true;

  legend.addEventListener('mouseover', e => {
    const item = e.target.closest('.legend-item');
    if (!item) return;
    donutHoverIdx = parseInt(item.dataset.idx, 10);
    renderDonutLegend(donutHoverIdx, false);
    drawDonut(false);
  });
  legend.addEventListener('mouseleave', () => {
    donutHoverIdx = -1;
    renderDonutLegend(-1, false);
    drawDonut(false);
  });
}

function drawDonut(animate = true) {
  const canvas = document.getElementById('donutChart');
  if (!canvas) return;
  if (donutRaf) cancelAnimationFrame(donutRaf);

  const cssW = 160;
  const cssH = 160;
  const ctx = setupCanvas(canvas, cssW, cssH);
  const cx = cssW / 2;
  const cy = cssH / 2;
  const R = 68;
  const r = 44;
  const ring = (R + r) / 2;
  const lineW = R - r;
  const total = DONUT_DATA.reduce((s, d) => s + d.count, 0);
  const duration = animate && animationsEnabled() ? 1400 : 0;
  const start = performance.now();
  const bgCard = cssVar('--bg-card', '#1A2B42');
  const txtPrimary = cssVar('--txt-primary', '#E8F0FA');
  const txtMuted = cssVar('--txt-muted', '#4A607A');

  if (animate) renderDonutLegend(donutHoverIdx, true);
  else renderDonutLegend(donutHoverIdx, false);

  function frame(now) {
    const t = duration ? Math.min((now - start) / duration, 1) : 1;
    const progress = easeOutCubic(t);

    ctx.clearRect(0, 0, cssW, cssH);

    let angle = -Math.PI / 2;
    DONUT_DATA.forEach((seg, i) => {
      const fullSlice = (seg.count / total) * Math.PI * 2;
      const slice = fullSlice * progress;
      const gap = 0.04;
      const isHover = donutHoverIdx === i;
      const expand = isHover ? 1.08 : 1;
      const alpha = donutHoverIdx === -1 || isHover ? 1 : 0.35;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(cx, cy, ring * expand, angle + gap, angle + slice - gap);
      ctx.strokeStyle = seg.color;
      ctx.lineWidth = lineW * (isHover ? 1.12 : 1);
      ctx.lineCap = 'round';
      ctx.shadowColor = seg.color;
      ctx.shadowBlur = isHover ? 14 : 6 * progress;
      ctx.stroke();
      ctx.restore();

      angle += fullSlice;
    });

    ctx.beginPath();
    ctx.arc(cx, cy, r - 2, 0, Math.PI * 2);
    ctx.fillStyle = bgCard;
    ctx.fill();

    const displayTotal = Math.round(total * progress);
    ctx.fillStyle = txtPrimary;
    ctx.font = 'bold 22px JetBrains Mono, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(displayTotal, cx, cy - 6);
    ctx.font = '500 10px Poppins, sans-serif';
    ctx.fillStyle = txtMuted;
    ctx.fillText('équip.', cx, cy + 12);

    if (t < 1) donutRaf = requestAnimationFrame(frame);
    else donutRaf = null;
  }

  donutRaf = requestAnimationFrame(frame);
}

// ─── NETWORK CANVAS BG ────────────────────────────────────────────────────────

let networkRaf = null;
let networkMouse = { x: 0, y: 0, active: false };

function initNetworkCanvas() {
  const canvas = document.getElementById('networkCanvas');
  if (!canvas) return;
  if (networkRaf) cancelAnimationFrame(networkRaf);

  const ctx = canvas.getContext('2d');
  let nodes = [];
  const N = 42;
  const MAX_DIST = 150;
  const MOUSE_RADIUS = 140;
  const time = { start: performance.now() };

  function resize() {
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    setupCanvas(canvas, w, h);
  }

  function init() {
    resize();
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    nodes = Array.from({ length: N }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      baseR: Math.random() * 1.8 + 1.2,
      phase: Math.random() * Math.PI * 2,
      pulse: 0.5 + Math.random() * 0.5,
    }));
  }

  if (!canvas.dataset.bound) {
    canvas.dataset.bound = '1';
    const dashboard = document.getElementById('page-dashboard');
    const trackMouse = e => {
      const rect = canvas.getBoundingClientRect();
      networkMouse.x = e.clientX - rect.left;
      networkMouse.y = e.clientY - rect.top;
      networkMouse.active = true;
    };
    dashboard?.addEventListener('mousemove', trackMouse);
    dashboard?.addEventListener('mouseleave', () => { networkMouse.active = false; });
    window.addEventListener('resize', () => { init(); });
  }

  function draw() {
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    const accentRgb = isDark ? '0,194,255' : '0,102,204';
    const now = performance.now();
    const t = (now - time.start) * 0.001;

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < MAX_DIST) {
          const pulse = 0.5 + 0.5 * Math.sin(t * 2 + (i + j) * 0.3);
          const alpha = (1 - d / MAX_DIST) * 0.45 * pulse;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${accentRgb},${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.5 + pulse * 0.6;
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }
    }

    nodes.forEach(n => {
      if (networkMouse.active) {
        const dx = n.x - networkMouse.x;
        const dy = n.y - networkMouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;
        if (dist < MOUSE_RADIUS) {
          const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * 0.035;
          n.vx += (dx / dist) * force;
          n.vy += (dy / dist) * force;
        }
      }

      n.vx *= 0.992;
      n.vy *= 0.992;
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
      n.x = Math.max(0, Math.min(w, n.x));
      n.y = Math.max(0, Math.min(h, n.y));

      const pulseR = n.baseR + Math.sin(t * 3 + n.phase) * 0.55 * n.pulse;
      const glow = 0.55 + 0.45 * Math.sin(t * 2.5 + n.phase);

      ctx.beginPath();
      ctx.arc(n.x, n.y, pulseR + 3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${accentRgb},${(glow * 0.15).toFixed(3)})`;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(n.x, n.y, pulseR, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${accentRgb},${(0.5 + glow * 0.5).toFixed(3)})`;
      ctx.fill();
    });

    networkRaf = requestAnimationFrame(draw);
  }

  init();
  draw();
}

// ─── BAR CHART (RAPPORTS) ─────────────────────────────────────────────────────

let barRaf = null;
let barHoverIdx = -1;
let barLayout = null;
let barBound = false;

function bindBarChartEvents(canvas) {
  if (barBound) return;
  barBound = true;

  const wrap = document.getElementById('barChartWrap');
  const tooltip = document.getElementById('barTooltip');
  if (!wrap || !tooltip) return;

  canvas.addEventListener('mousemove', e => {
    if (!barLayout) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    let found = -1;

    barLayout.bars.forEach((bar, idx) => {
      if (x >= bar.x && x <= bar.x + bar.w) found = idx;
    });

    if (found !== barHoverIdx) {
      barHoverIdx = found;
      renderBarChart(false);
    }

    if (found >= 0) {
      const val = BAR_DATA[found];
      tooltip.innerHTML = `<strong>${val}</strong> incidents · ${BAR_MONTHS[found]} 2024`;
      tooltip.classList.add('visible');
      tooltip.style.left = `${e.clientX - wrap.getBoundingClientRect().left - tooltip.offsetWidth / 2}px`;
      tooltip.style.top = `${e.clientY - wrap.getBoundingClientRect().top - 42}px`;
    } else {
      tooltip.classList.remove('visible');
    }
  });

  canvas.addEventListener('mouseleave', () => {
    barHoverIdx = -1;
    tooltip.classList.remove('visible');
    renderBarChart(false);
  });

  window.addEventListener('resize', () => {
    if (currentPage === 'rapports') renderBarChart(false);
  });
}

function renderBarChart(animate = true) {
  const canvas = document.getElementById('barChart');
  if (!canvas) return;
  if (barRaf) cancelAnimationFrame(barRaf);

  bindBarChartEvents(canvas);

  const parent = canvas.parentElement;
  const cssW = Math.max(parent.offsetWidth - 32, 320);
  const cssH = 200;
  const ctx = setupCanvas(canvas, cssW, cssH);

  const data = BAR_DATA.length ? BAR_DATA : [0];
  const months = BAR_MONTHS.length ? BAR_MONTHS : ['—'];
  const maxVal = Math.max(...data, 1);
  const pad = { top: 24, right: 20, bottom: 36, left: 32 };
  const chartW = cssW - pad.left - pad.right;
  const chartH = cssH - pad.top - pad.bottom;
  const barW = chartW / data.length * 0.58;
  const gap = chartW / data.length;
  const accentColor = cssVar('--accent', '#00C2FF');
  const textColor = cssVar('--txt-muted', '#4A607A');
  const gridColor = cssVar('--chart-grid', 'rgba(255,255,255,.05)');

  barLayout = { bars: [] };

  const duration = animate && animationsEnabled() ? 1000 : 0;
  const stagger = 55;
  const start = performance.now();

  function frame(now) {
    const elapsed = now - start;
    ctx.clearRect(0, 0, cssW, cssH);

    const gridProgress = duration ? easeOutCubic(Math.min(elapsed / 350, 1)) : 1;
    ctx.globalAlpha = gridProgress;

    for (let i = 0; i <= 4; i++) {
      const y = pad.top + chartH - (i / 4) * chartH;
      ctx.beginPath();
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.moveTo(pad.left, y);
      ctx.lineTo(pad.left + chartW, y);
      ctx.stroke();
      ctx.fillStyle = textColor;
      ctx.font = '10px JetBrains Mono, monospace';
      ctx.textAlign = 'right';
      ctx.fillText(Math.round(maxVal * i / 4), pad.left - 4, y + 4);
    }

    ctx.globalAlpha = 1;
    barLayout.bars = [];

    data.forEach((val, idx) => {
      const localT = duration
        ? easeOutElastic(Math.min(Math.max((elapsed - idx * stagger) / duration, 0), 1))
        : 1;
      const bh = (val / maxVal) * chartH * localT;
      const x = pad.left + idx * gap + gap * 0.21;
      const y = pad.top + chartH - bh;
      const isHover = barHoverIdx === idx;

      barLayout.bars.push({ x, w: barW, y, h: bh });

      const grad = ctx.createLinearGradient(x, y, x, pad.top + chartH);
      grad.addColorStop(0, accentColor);
      grad.addColorStop(1, accentColor + '22');

      ctx.save();
      if (isHover) {
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 16;
      }
      ctx.fillStyle = grad;
      ctx.globalAlpha = isHover ? 1 : barHoverIdx === -1 ? 1 : 0.45;
      ctx.beginPath();
      ctx.roundRect(x, y, barW, Math.max(bh, 0), [6, 6, 0, 0]);
      ctx.fill();
      ctx.restore();

      if (localT > 0.85) {
        ctx.fillStyle = textColor;
        ctx.font = '500 10px Poppins, sans-serif';
        ctx.textAlign = 'center';
        ctx.globalAlpha = Math.min((localT - 0.85) / 0.15, 1);
        ctx.fillText(months[idx], x + barW / 2, pad.top + chartH + 18);
        ctx.globalAlpha = 1;

        if (bh > 8) {
          ctx.fillStyle = accentColor;
          ctx.font = 'bold 10px JetBrains Mono, monospace';
          ctx.fillText(val, x + barW / 2, y - 6);
        }
      }
    });

    const totalDuration = duration + data.length * stagger;
    if (duration && elapsed < totalDuration) {
      barRaf = requestAnimationFrame(frame);
    } else {
      barRaf = null;
    }
  }

  barRaf = requestAnimationFrame(frame);
}

// ─── EQUIPMENT GRID PAGE ──────────────────────────────────────────────────────

function renderEquipGrid(filter = 'all') {
  const grid = document.getElementById('equipGrid');
  if (!grid) return;
  const query = searchQuery.toLowerCase().trim();
  const filteredStatus = filter === 'all' ? EQUIPEMENTS : EQUIPEMENTS.filter(e => e.statut === filter);
  const data = filteredStatus.filter(e => {
    return !query || 
      e.nom.toLowerCase().includes(query) ||
      e.type.toLowerCase().includes(query) ||
      e.ip.toLowerCase().includes(query) ||
      e.serie.toLowerCase().includes(query) ||
      e.dept.toLowerCase().includes(query) ||
      (e.user && e.user.toLowerCase().includes(query));
  });
  grid.innerHTML = data.map((e, i) => `
    <div class="equip-card ${e.statut}" style="animation-delay:${i * 0.05}s">
      <div class="ec-top">
        <div class="ec-icon">${iconSvg(e.icon)}</div>
        <span class="status-pill ${e.statut}">${statusLabel(e.statut)}</span>
      </div>
      <div class="ec-name">${e.nom}</div>
      <div class="ec-type">${e.type}</div>
      <div class="ec-divider"></div>
      <div class="ec-meta">
        <div class="ec-meta-item">
          <div class="ec-meta-label">IP</div>
          <div class="ec-meta-value mono">${e.ip}</div>
        </div>
        <div class="ec-meta-item">
          <div class="ec-meta-label">Série</div>
          <div class="ec-meta-value mono">${e.serie}</div>
        </div>
        <div class="ec-meta-item">
          <div class="ec-meta-label">Dépt.</div>
          <div class="ec-meta-value">${e.dept}</div>
        </div>
      </div>
      <div class="ec-user">
        <div class="ec-avatar">${e.user ? e.user.split(' ').map(w=>w[0]).join('').slice(0,2) : '--'}</div>
        <span class="ec-username">${e.user || 'Non assigné'}</span>
      </div>
    </div>
  `).join('');
}

// ─── PERSONNEL PAGE ───────────────────────────────────────────────────────────

function renderPersonnel() {
  const grid = document.getElementById('personnelGrid');
  if (!grid) return;
  const query = searchQuery.toLowerCase().trim();
  const filtered = PERSONNEL.filter(p => {
    return !query ||
      p.nom.toLowerCase().includes(query) ||
      p.dept.toLowerCase().includes(query);
  });
  grid.innerHTML = filtered.map((p, i) => {
    const equips = p.equips.map(id => EQUIPEMENTS.find(e => e.id === id)).filter(Boolean);
    return `
      <div class="person-card" style="animation-delay:${i * 0.06}s">
        <div class="pc-top">
          <div class="pc-avatar">${p.initials}</div>
          <div>
            <div class="pc-name">${p.nom}</div>
            <div class="pc-dept">${p.dept}</div>
          </div>
        </div>
        <div class="pc-equip-label">Équipements assignés (${equips.length})</div>
        <div class="pc-equip-list">
          ${equips.map(e => `
            <div class="pc-equip-row">
              <span class="pc-equip-name">${iconSvg(e.icon, 'equip-icon')}<span>${e.nom}</span></span>
              <span class="status-pill ${e.statut}">${statusLabel(e.statut)}</span>
            </div>
          `).join('')}
          ${equips.length === 0 ? '<div style="font-size:.78rem;color:var(--txt-muted)">Aucun équipement assigné</div>' : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ─── INCIDENTS PAGE ───────────────────────────────────────────────────────────

function renderIncidents() {
  const container = document.getElementById('incidentsContainer');
  if (!container) return;
  const query = searchQuery.toLowerCase().trim();
  const filtered = INCIDENTS.filter(inc => {
    const equipNom = EQUIPEMENTS.find(e => e.id === inc.equipId)?.nom || '';
    return !query ||
      inc.titre.toLowerCase().includes(query) ||
      inc.desc.toLowerCase().includes(query) ||
      inc.reporter.toLowerCase().includes(query) ||
      equipNom.toLowerCase().includes(query);
  });
  container.innerHTML = filtered.map((inc, i) => {
    const equip = EQUIPEMENTS.find(e => e.id === inc.equipId);
    return `
      <div class="incident-full ${inc.severity === 'critical' ? 'critical' : inc.statut === 'resolved' ? 'resolved' : 'warning'}"
           style="animation-delay:${i * 0.07}s">
        <div>
          <div class="if-title">${inc.titre}</div>
          <div class="if-desc">${inc.desc}</div>
          <div class="if-meta">
            <div class="if-meta-item">${iconSvg('calendar')}<span>${inc.date}</span></div>
            <div class="if-meta-item">${iconSvg('desktop')}<span>${equip?.nom || '—'}</span></div>
            <div class="if-meta-item">${iconSvg('user')}<span>${inc.reporter}</span></div>
          </div>
        </div>
        <div class="if-actions">
          ${inc.statut !== 'resolved' ? `
            <button class="btn btn-ghost resolve-incident-btn" data-id="${inc.id}" style="padding: 4px 10px; font-size: 0.72rem; margin-right: 8px;">
              Résoudre
            </button>
          ` : ''}
          <span class="status-pill ${inc.statut === 'resolved' ? 'ok' : inc.severity === 'critical' ? 'down' : 'warn'}">
            ${inc.statut === 'resolved' ? 'Résolu' : inc.severity === 'critical' ? 'Critique' : 'En cours'}
          </span>
        </div>
      </div>
    `;
  }).join('');
}

// ─── CLOCK ────────────────────────────────────────────────────────────────────

function updateClock() {
  const el = document.getElementById('currentTime');
  if (el) el.textContent = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

// ─── EXPORT & REPORTS ──────────────────────────────────────────────────────────

function downloadCSV(filename, content) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function exportEquipements() {
  if (EQUIPEMENTS.length === 0) {
    showToast('Aucun équipement à exporter', 'warn');
    return;
  }
  let csv = '\uFEFF'; // UTF-8 BOM
  csv += 'ID,Nom,Type,Statut,Adresse IP,Numéro de Série,Département,Assigné à\r\n';
  EQUIPEMENTS.forEach(e => {
    csv += `"${e.id}","${e.nom}","${e.type}","${statusLabel(e.statut)}","${e.ip}","${e.serie}","${e.dept}","${e.user || 'Non assigné'}"\r\n`;
  });
  downloadCSV(`netpark_equipements_${new Date().toISOString().slice(0, 10)}.csv`, csv);
  showToast('Équipements exportés avec succès', 'success');
}

function generateReport(type) {
  const dateStr = new Date().toISOString().slice(0, 10);
  if (type === 'monthly') {
    let csv = '\uFEFF'; // UTF-8 BOM pour Excel

    // En-tête du rapport
    csv += `"NETPARK - RAPPORT MENSUEL"\r\n`;
    csv += `"Généré le","${dateStr}"\r\n`;
    csv += `\r\n`;

    // Section 1 : Statistiques globales
    csv += `"=== 1. STATISTIQUES GLOBALES ==="\r\n`;
    csv += `"Indicateur","Valeur","Pourcentage"\r\n`;
    csv += `"Total d'équipements","${dashboardStats.total}","100%"\r\n`;
    csv += `"Opérationnels","${dashboardStats.ok}","${dashboardStats.okPercent}%"\r\n`;
    csv += `"En avertissement","${dashboardStats.warn}","${dashboardStats.warnPercent}%"\r\n`;
    const downPct = dashboardStats.total
      ? (dashboardStats.down / dashboardStats.total * 100).toFixed(1)
      : 0;
    csv += `"En panne","${dashboardStats.down}","${downPct}%"\r\n`;
    csv += `\r\n`;

    // Section 2 : Répartition des actifs
    csv += `"=== 2. RÉPARTITION DES ACTIFS ==="\r\n`;
    csv += `"Type d'équipement","Nombre"\r\n`;
    DONUT_DATA.forEach(d => {
      csv += `"${d.label}","${d.count}"\r\n`;
    });
    csv += `\r\n`;

    // Section 3 : Incidents en cours
    const openIncidents = INCIDENTS.filter(i => i.statut === 'open');
    csv += `"=== 3. INCIDENTS EN COURS (${openIncidents.length}) ==="\r\n`;
    csv += `"Titre","Gravité","Équipement","Date","Signalé par"\r\n`;
    openIncidents.forEach(i => {
      const equipNom = EQUIPEMENTS.find(e => e.id === i.equipId)?.nom || '—';
      const severityStr = i.severity === 'critical' ? 'Critique' : 'Avertissement';
      csv += `"${i.titre}","${severityStr}","${equipNom}","${i.date}","${i.reporter}"\r\n`;
    });

    downloadCSV(`rapport_mensuel_${dateStr}.csv`, csv);
    showToast('Rapport mensuel généré avec succès (CSV)', 'success');
    
  } else if (type === 'incidents') {
    if (INCIDENTS.length === 0) {
      showToast('Aucun incident enregistré', 'warn');
      return;
    }
    let csv = '\uFEFF';
    csv += 'ID,Titre,Description,Équipement,Date,Gravité,Statut,Déclaré par\r\n';
    INCIDENTS.forEach(i => {
      const equipNom = EQUIPEMENTS.find(e => e.id === i.equipId)?.nom || '—';
      const severityStr = i.severity === 'critical' ? 'Critique' : 'Avertissement';
      const statusStr = i.statut === 'resolved' ? 'Résolu' : 'En cours';
      csv += `"${i.id}","${i.titre}","${i.desc}","${equipNom}","${i.date}","${severityStr}","${statusStr}","${i.reporter}"\r\n`;
    });
    downloadCSV(`rapport_incidents_${dateStr}.csv`, csv);
    showToast('Historique des incidents exporté avec succès', 'success');
    
  } else if (type === 'assignments') {
    if (PERSONNEL.length === 0) {
      showToast('Aucun membre du personnel enregistré', 'warn');
      return;
    }
    let csv = '\uFEFF';
    csv += 'Employé,Département,Nombre d\'équipements,Détail Équipements\r\n';
    PERSONNEL.forEach(p => {
      const equips = p.equips.map(id => EQUIPEMENTS.find(e => e.id === id)).filter(Boolean);
      const equipDetails = equips.map(e => `${e.nom} (${e.type} - IP: ${e.ip})`).join(' | ');
      csv += `"${p.nom}","${p.dept}","${equips.length}","${equipDetails || 'Aucun'}"\r\n`;
    });
    downloadCSV(`rapport_affectations_${dateStr}.csv`, csv);
    showToast('Rapport des affectations exporté avec succès', 'success');
    
  } else if (type === 'status') {
    let csv = '\uFEFF';
    csv += 'Statut,Nombre,Pourcentage\r\n';
    csv += `"Opérationnel","${dashboardStats.ok}","${dashboardStats.okPercent}%"\r\n`;
    csv += `"Avertissement","${dashboardStats.warn}","${dashboardStats.warnPercent}%"\r\n`;
    csv += `"En panne","${dashboardStats.down}","${(dashboardStats.total ? (dashboardStats.down / dashboardStats.total * 100).toFixed(1) : 0)}%"\r\n`;
    csv += `"Total","${dashboardStats.total}","100%"\r\n`;
    downloadCSV(`rapport_etat_parc_${dateStr}.csv`, csv);
    showToast('Rapport d\'état du parc exporté avec succès', 'success');
  }
}

// ─── NEW MODALS LOGIC ──────────────────────────────────────────────────────────

function openPersonnelModal() {
  document.getElementById('modalPersonnelOverlay').classList.add('open');
  document.getElementById('personnelNom').value = '';
  document.getElementById('personnelDept').value = '';
}

function closePersonnelModal() {
  document.getElementById('modalPersonnelOverlay').classList.remove('open');
}

async function savePersonnel() {
  const nom = document.getElementById('personnelNom').value.trim();
  const dept = document.getElementById('personnelDept').value.trim();
  if (!nom || !dept) {
    showToast('Veuillez remplir tous les champs', 'error');
    return;
  }
  try {
    await NetParkAPI.createPersonnel({ nom, dept });
    closePersonnelModal();
    await loadAllData();
    showToast('Employé ajouté avec succès', 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function openIncidentModal() {
  const overlay = document.getElementById('modalIncidentOverlay');
  overlay.classList.add('open');
  document.getElementById('incidentTitre').value = '';
  document.getElementById('incidentReporter').value = currentAdmin ? `${currentAdmin.prenom} ${currentAdmin.nom}` : '';
  document.getElementById('incidentDesc').value = '';
  document.getElementById('incidentSeverity').value = 'warning';
  
  const select = document.getElementById('incidentEquip');
  if (select) {
    select.innerHTML = EQUIPEMENTS.map(e => `<option value="${e.id}">${e.nom} (${e.ip})</option>`).join('');
  }
}

function closeIncidentModal() {
  document.getElementById('modalIncidentOverlay').classList.remove('open');
}

async function saveIncident() {
  const titre = document.getElementById('incidentTitre').value.trim();
  const severity = document.getElementById('incidentSeverity').value;
  const equipId = document.getElementById('incidentEquip').value;
  const reporter = document.getElementById('incidentReporter').value.trim();
  const desc = document.getElementById('incidentDesc').value.trim();
  
  if (!titre || !equipId || !reporter || !desc) {
    showToast('Veuillez remplir tous les champs', 'error');
    return;
  }
  
  try {
    await NetParkAPI.createIncident({
      titre,
      desc,
      equipId: parseInt(equipId, 10),
      severity,
      reporter,
      date: new Date().toISOString()
    });
    closeIncidentModal();
    await loadAllData();
    showToast('Incident déclaré avec succès', 'success');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ─── EVENTS ───────────────────────────────────────────────────────────────────

function bindEvents() {
  // auth
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => setAuthTab(tab.dataset.authTab));
  });
  document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
  document.getElementById('registerForm')?.addEventListener('submit', handleRegister);
  document.getElementById('profileForm')?.addEventListener('submit', handleProfileUpdate);
  document.getElementById('logoutBtn')?.addEventListener('click', handleLogout);

  // nav items
  document.querySelectorAll('.nav-item[data-page]').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); navigateTo(el.dataset.page); });
  });

  // btn-link in dashboard
  document.querySelectorAll('.btn-link[data-page-link]').forEach(el => {
    el.addEventListener('click', () => navigateTo(el.dataset.pageLink));
  });

  // sidebar collapse
  document.getElementById('sidebarToggle')?.addEventListener('click', toggleSidebar);

  // mobile menu
  document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('mobile-open');
  });

  // theme toggle (topbar)
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);

  // theme toggle (settings)
  document.getElementById('themeSwitch')?.addEventListener('click', toggleTheme);

  // anim switch
  document.getElementById('animSwitch')?.addEventListener('click', function() {
    this.classList.toggle('active');
    if (currentPage === 'dashboard') drawDonut(true);
    if (currentPage === 'rapports') renderBarChart(true);
  });

  // toggle switches generic
  document.querySelectorAll('.toggle-switch:not(#themeSwitch):not(#animSwitch)').forEach(btn => {
    btn.addEventListener('click', function() { this.classList.toggle('active'); });
  });

  // modal open buttons
  document.getElementById('addEquipBtn')?.addEventListener('click', openModal);
  document.getElementById('addEquipBtn2')?.addEventListener('click', openModal);
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  document.getElementById('modalCancel')?.addEventListener('click', closeModal);
  document.getElementById('modalOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('modalOverlay')) closeModal();
  });

  document.getElementById('saveEquipBtn')?.addEventListener('click', saveEquipement);

  // filter tabs
  document.getElementById('filterTabs')?.addEventListener('click', e => {
    const tab = e.target.closest('.filter-tab');
    if (!tab) return;
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeFilter = tab.dataset.filter;
    renderEquipGrid(activeFilter);
  });

  // notification btn
  document.getElementById('notifBtn')?.addEventListener('click', () => {
    const n = dashboardStats.openIncidents || 0;
    showToast(n > 0 ? `${n} incident(s) ouvert(s) nécessitent votre attention` : 'Aucun incident ouvert', n > 0 ? 'warn' : 'info');
  });

  // global search input
  document.getElementById('searchInput')?.addEventListener('input', e => {
    searchQuery = e.target.value;
    refreshAllViews();
  });

  // dashboard export button
  document.getElementById('exportBtn')?.addEventListener('click', exportEquipements);

  // personnel modal trigger
  document.getElementById('addPersonBtn')?.addEventListener('click', openPersonnelModal);
  document.getElementById('modalPersonnelClose')?.addEventListener('click', closePersonnelModal);
  document.getElementById('modalPersonnelCancel')?.addEventListener('click', closePersonnelModal);
  document.getElementById('modalPersonnelOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('modalPersonnelOverlay')) closePersonnelModal();
  });
  document.getElementById('savePersonnelBtn')?.addEventListener('click', savePersonnel);

  // incident modal trigger
  document.getElementById('addIncidentBtn')?.addEventListener('click', openIncidentModal);
  document.getElementById('modalIncidentClose')?.addEventListener('click', closeIncidentModal);
  document.getElementById('modalIncidentCancel')?.addEventListener('click', closeIncidentModal);
  document.getElementById('modalIncidentOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('modalIncidentOverlay')) closeIncidentModal();
  });
  document.getElementById('saveIncidentBtn')?.addEventListener('click', saveIncident);

  // resolve incident button inside incidents list
  document.getElementById('incidentsContainer')?.addEventListener('click', async e => {
    const btn = e.target.closest('.resolve-incident-btn');
    if (!btn) return;
    const id = parseInt(btn.dataset.id, 10);
    try {
      await NetParkAPI.resolveIncident(id);
      await loadAllData();
      showToast('Incident résolu avec succès', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  // reports generation buttons
  document.querySelectorAll('.generate-report-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.reportType;
      generateReport(type);
    });
  });

  // Escape key closes modals
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      closePersonnelModal();
      closeIncidentModal();
    }
  });
}

// ─── INIT ──────────────────────────────────────────────────────────────────────

function init() {
  bindEvents();
  updateClock();
  setInterval(updateClock, 30000);
  checkAuthOnLoad().then(() => {
    updateUserUI();
    requestAnimationFrame(() => {
      if (document.getElementById('appRoot') && !document.getElementById('appRoot').classList.contains('hidden')) {
        drawDonut(true);
        initNetworkCanvas();
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', init);
