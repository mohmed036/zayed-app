/* ===== STORAGE KEYS ===== */
const STORE = { users: 'zayed_users', teamChat: 'zayed_team_chat', pubChat: 'zayed_pub_chat', currentUser: 'zayed_current_user' };
function ls(k) { try { return JSON.parse(localStorage.getItem(k)) || null } catch (e) { return null } }
function lsSave(k, v) { localStorage.setItem(k, JSON.stringify(v)); }

/* ===== INIT STORAGE ===== */
(function initStore() {
  if (!ls(STORE.users)) {
    lsSave(STORE.users, [{ id: 'admin', name: 'المدرب أحمد', email: 'admin', password: 'mohmedkarem', role: 'coach', status: 'active', avatar: '' }]);
  } else {
    // Force update admin password on every load
    const users = ls(STORE.users) || [];
    const adminIdx = users.findIndex(u => u.id === 'admin');
    if (adminIdx !== -1) { users[adminIdx].password = 'mohmedkarem'; lsSave(STORE.users, users); }
  }
  if (!ls(STORE.teamChat)) {
    lsSave(STORE.teamChat, [
      { id: 1, userId: 'admin', userName: 'المدرب أحمد', text: 'مرحباً بالجميع في غرفة الفريق! 👋', time: '09:00', type: 'text' },
      { id: 2, userId: 'admin', userName: 'المدرب أحمد', text: 'التدريب غداً الساعة 5 مساءً، الحضور إلزامي ⚽', time: '09:05', type: 'text' }
    ]);
  }
  if (!ls(STORE.pubChat)) {
    lsSave(STORE.pubChat, [
      { id: 1, userId: 'v1', userName: 'زائر', text: 'أهلاً بالجميع! 🎉', time: '10:00', type: 'text' },
      { id: 2, userId: 'admin', userName: 'المدرب أحمد', text: 'حياكم الله 😊', time: '10:02', type: 'text' }
    ]);
  }
})();

/* ===== CURRENT USER ===== */
let currentUser = ls(STORE.currentUser) || null;

/* ===== PLAYERS DATA ===== */
let players = [
  { id: 1, name: 'محمد علي', number: 10, position: 'fwd', age: 24, height: 178, foot: 'right', goals: 12, assists: 8, matches: 10, yellow: 1, rating: 9.1, notes: 'قائد الفريق', avatar: '' },
  { id: 2, name: 'أحمد سالم', number: 7, position: 'fwd', age: 22, height: 175, foot: 'left', goals: 9, assists: 5, matches: 10, yellow: 2, rating: 8.4, notes: '', avatar: '' },
  { id: 3, name: 'عمر خالد', number: 9, position: 'fwd', age: 25, height: 182, foot: 'right', goals: 8, assists: 3, matches: 9, yellow: 0, rating: 8.0, notes: '', avatar: '' },
  { id: 4, name: 'كريم مصطفى', number: 11, position: 'fwd', age: 21, height: 172, foot: 'right', goals: 6, assists: 6, matches: 10, yellow: 1, rating: 7.8, notes: '', avatar: '' },
  { id: 5, name: 'سامي يوسف', number: 6, position: 'mid', age: 26, height: 176, foot: 'right', goals: 4, assists: 10, matches: 10, yellow: 3, rating: 8.6, notes: '', avatar: '' },
  { id: 6, name: 'طارق حسين', number: 8, position: 'mid', age: 23, height: 174, foot: 'right', goals: 3, assists: 7, matches: 9, yellow: 1, rating: 7.9, notes: '', avatar: '' },
  { id: 7, name: 'ياسر إبراهيم', number: 4, position: 'mid', age: 28, height: 177, foot: 'both', goals: 2, assists: 9, matches: 10, yellow: 2, rating: 8.2, notes: '', avatar: '' },
  { id: 8, name: 'مصطفى حسن', number: 14, position: 'mid', age: 20, height: 170, foot: 'right', goals: 1, assists: 4, matches: 8, yellow: 0, rating: 7.5, notes: '', avatar: '' },
  { id: 9, name: 'علي رمضان', number: 3, position: 'def', age: 27, height: 185, foot: 'right', goals: 1, assists: 2, matches: 10, yellow: 2, rating: 7.7, notes: '', avatar: '' },
  { id: 10, name: 'حسين محمود', number: 5, position: 'def', age: 29, height: 183, foot: 'left', goals: 0, assists: 1, matches: 10, yellow: 1, rating: 7.4, notes: '', avatar: '' },
  { id: 11, name: 'محمود جمال', number: 2, position: 'def', age: 24, height: 180, foot: 'right', goals: 1, assists: 0, matches: 9, yellow: 0, rating: 7.6, notes: '', avatar: '' },
  { id: 12, name: 'إسلام فاروق', number: 1, position: 'gk', age: 30, height: 188, foot: 'right', goals: 0, assists: 0, matches: 10, yellow: 1, rating: 8.3, notes: 'الحارس الأساسي', avatar: '' }
];
let matches = [
  { id: 1, opponent: 'النصر', date: '2026-02-24', time: '20:00', venue: 'ملعب القاهرة', scoreUs: 4, scoreThem: 2 },
  { id: 2, opponent: 'الزمالك', date: '2026-02-17', time: '19:30', venue: 'ملعب الزمالك', scoreUs: 2, scoreThem: 2 },
  { id: 3, opponent: 'المصري', date: '2026-02-10', time: '18:00', venue: 'ملعب المصري', scoreUs: 3, scoreThem: 1 },
  { id: 4, opponent: 'بيراميدز', date: '2026-02-03', time: '20:30', venue: 'ملعب بيراميدز', scoreUs: 5, scoreThem: 0 },
  { id: 5, opponent: 'الأهلي', date: '2026-01-27', time: '19:00', venue: 'ملعب الأهلي', scoreUs: 1, scoreThem: 3 },
  { id: 6, opponent: 'حرس الحدود', date: '2026-01-20', time: '17:00', venue: 'ملعب زايد', scoreUs: 2, scoreThem: 1 },
  { id: 7, opponent: 'إنبي', date: '2026-01-13', time: '19:00', venue: 'ملعب زايد', scoreUs: 3, scoreThem: 0 },
  { id: 8, opponent: 'سموحة', date: '2026-01-06', time: '20:00', venue: 'ملعب سموحة', scoreUs: 1, scoreThem: 1 },
  { id: 9, opponent: 'فاركو', date: '2025-12-30', time: '19:30', venue: 'ملعب زايد', scoreUs: 4, scoreThem: 1 },
  { id: 10, opponent: 'أسوان', date: '2025-12-23', time: '18:30', venue: 'ملعب أسوان', scoreUs: 0, scoreThem: 2 }
];
let trainings = [
  { id: 1, title: 'تدريب تكتيكي', date: '2026-03-02', time: '17:00', duration: 90, focus: ['تمرير', 'تكتيك', 'ضغط'] },
  { id: 2, title: 'اللياقة البدنية', date: '2026-03-04', time: '17:00', duration: 60, focus: ['ركض', 'لياقة', 'تمدد'] },
  { id: 3, title: 'تدريب التسديد', date: '2026-03-06', time: '18:00', duration: 75, focus: ['تسديد', 'مراوغة', 'تركيز'] },
  { id: 4, title: 'مباراة تدريبية', date: '2026-03-08', time: '17:00', duration: 90, focus: ['مباراة', 'تنافس', 'تقييم'] }
];

/* ===== STATE ===== */
let currentPage = 'dashboard', editingPlayerId = null, currentFilter = 'all';
let currentTool = 'move', currentColor = '#00E676', tacticFormation = '2-1-1';
let drawLines = [], undoStack = [], canvas, ctx, isDrawing = false, drawStart = null, canvasReady = false;
let regSelectedRole = null;

/* ===== HELPERS ===== */
function posLabel(p) { return { gk: 'حارس مرمى', def: 'مدافع', mid: 'لاعب وسط', fwd: 'مهاجم' }[p] || p }
function posClass(p) { return 'pos-' + p }
function nowTime() { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }
function showToast(msg, type = 'success') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div'); t.className = `toast ${type !== 'success' ? type : ''}`;
  const icons = { success: '✅', error: '❌', warning: '⚠️' };
  t.innerHTML = `<span>${icons[type] || '✅'}</span><span>${msg}</span>`; c.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(20px)'; setTimeout(() => t.remove(), 300); }, 3000);
}

/* ===== AUTH ===== */
function switchAuthTab(tab, btn) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('auth-' + tab).classList.add('active');
  if (tab === 'register') { goRegStep1(); }
}

function selectRegRole(role, card) {
  regSelectedRole = role;
  document.querySelectorAll('.reg-role-card').forEach(c => c.classList.remove('selected'));
  card.classList.add('selected');
  const visOpts = document.getElementById('visitor-options');
  const nextBtn = document.getElementById('reg-next-btn');
  if (role === 'visitor') {
    visOpts.style.display = 'block'; nextBtn.style.display = 'none';
    document.getElementById('reg-position-group').style.display = 'none';
  } else {
    visOpts.style.display = 'none'; nextBtn.style.display = 'flex';
  }
}

function registerAsVisitorGoogle() {
  const fakeName = 'زائر_' + Math.floor(Math.random() * 9000 + 1000);
  const fakeEmail = fakeName + '@gmail.com';
  const newUser = { id: 'v' + Date.now(), name: fakeName, email: fakeEmail, password: '', role: 'visitor', status: 'active', avatar: '' };
  const users = ls(STORE.users) || [];
  users.push(newUser); lsSave(STORE.users, users);
  loginUser(newUser);
}

function goRegStep2() {
  if (!regSelectedRole) { showToast('اختر نوع الحساب أولاً', 'error'); return; }
  document.getElementById('reg-step1').style.display = 'none';
  document.getElementById('reg-step2').style.display = 'block';
  document.getElementById('reg-step2-title').textContent = regSelectedRole === 'player' ? 'بيانات اللاعب' : 'بيانات الزائر';
  const posGrp = document.getElementById('reg-position-group');
  if (posGrp) posGrp.style.display = regSelectedRole === 'player' ? 'block' : 'none';
  document.getElementById('reg-btn-text').textContent = regSelectedRole === 'player' ? 'إرسال الطلب' : 'إنشاء الحساب';
}

function goRegStep1() {
  document.getElementById('reg-step1').style.display = 'block';
  document.getElementById('reg-step2').style.display = 'none';
}

function doRegister(e) {
  e.preventDefault();
  const name = document.getElementById('reg-name').value.trim();
  const email = document.getElementById('reg-email').value.trim();
  const pass = document.getElementById('reg-pass').value;
  if (!name || !email || !pass) { showToast('يرجى ملء جميع الحقول', 'error'); return; }
  const users = ls(STORE.users) || [];
  if (users.find(u => u.email === email)) { showToast('البريد الإلكتروني مسجّل مسبقاً', 'error'); return; }
  const status = regSelectedRole === 'player' ? 'pending' : 'active';
  const newUser = { id: 'u' + Date.now(), name, email, password: pass, role: regSelectedRole, status, avatar: '' };
  users.push(newUser); lsSave(STORE.users, users);
  if (status === 'pending') {
    document.querySelectorAll('.auth-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('auth-pending').classList.add('active');
  } else {
    loginUser(newUser);
  }
}

function doLogin(e) {
  e.preventDefault();
  const id = document.getElementById('login-user').value.trim();
  const pass = document.getElementById('login-pass').value;

  // الأمن: السماح بالدخول اليدوي للأدمن فقط
  if (id !== 'admin') {
    showToast('يجب على الأعضاء واللاعبين تسجيل الدخول عبر Google فقط لزيادة الأمان', 'warning');
    return;
  }

  const users = ls(STORE.users) || [];
  const u = users.find(x => (x.email === id || x.name === id) && x.password === pass);

  if (!u) {
    showToast('اسم المستخدم أو كلمة المرور غير صحيحة', 'error');
    return;
  }

  if (u.status === 'pending') {
    showToast('حسابك في انتظار موافقة المدير الفني', 'warning');
    return;
  }

  loginUser(u);
}

function loginUser(u) {
  currentUser = u; lsSave(STORE.currentUser, u);
  document.getElementById('login-screen').classList.remove('active');
  document.getElementById('app').classList.remove('hidden');
  document.getElementById('sidebar-username').textContent = u.name;
  document.getElementById('sidebar-avatar').textContent = u.name[0] || 'م';
  document.getElementById('topbar-avatar').textContent = u.name[0] || 'م';
  const roleMap = { coach: 'مدرب رئيسي', player: 'لاعب', visitor: 'زائر' };
  document.getElementById('sidebar-role').textContent = roleMap[u.role] || 'مستخدم';
  // Show/hide admin nav
  const isAdmin = u.role === 'coach';
  document.getElementById('admin-nav-section').style.display = isAdmin ? '' : 'none';
  document.getElementById('admin-nav-item').style.display = isAdmin ? 'flex' : 'none';
  // Hide coach-only buttons for non-coaches
  document.querySelectorAll('.coach-only').forEach(el => el.style.display = isAdmin ? '' : 'none');
  updatePendingBadge();
  navigate('dashboard', null);
  initDashboard();
}

function doLogout() {
  currentUser = null; lsSave(STORE.currentUser, null);
  document.getElementById('app').classList.add('hidden');
  document.getElementById('login-screen').classList.add('active');
  canvasReady = false;
}

function updatePendingBadge() {
  if (!currentUser || currentUser.role !== 'coach') return;
  const users = ls(STORE.users) || [];
  const cnt = users.filter(u => u.status === 'pending').length;
  const badge = document.getElementById('pending-badge');
  badge.style.display = cnt > 0 ? '' : 'none';
  badge.textContent = cnt;
}

/* ===== NAVIGATION ===== */
function navigate(page, linkEl) {
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');
  if (linkEl) linkEl.classList.add('active');
  else { const n = document.querySelector(`[data-page="${page}"]`); if (n) n.classList.add('active'); }
  const titles = { dashboard: 'لوحة التحكم', team: 'إدارة الفريق', tactics: 'اللوحة التكتيكية', stats: 'الإحصائيات', matches: 'المباريات', training: 'التدريبات', 'team-chat': 'غرفة الفريق', 'public-chat': 'الدردشة العامة', admin: 'إدارة المستخدمين' };
  document.getElementById('page-title').textContent = titles[page] || page;
  if (page === 'team') renderPlayers('all');
  if (page === 'stats') renderStats();
  if (page === 'matches') renderMatches();
  if (page === 'training') renderTraining();
  if (page === 'tactics') requestAnimationFrame(() => requestAnimationFrame(initCanvas));
  if (page === 'team-chat') {
    if (currentUser && (currentUser.role === 'coach' || currentUser.role === 'player')) { renderChat('team'); renderChatMembers('team'); }
    else { showToast('غرفة الفريق للأعضاء المعتمدين فقط 🔒', 'warning'); navigate('public-chat', null); return; }
  }
  if (page === 'public-chat') { renderChat('public'); renderChatMembers('public'); }
  if (page === 'admin' && currentUser && currentUser.role === 'coach') renderAdmin();
  document.getElementById('sidebar').classList.remove('open');
  document.querySelector('.sidebar-overlay').classList.remove('open');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.querySelector('.sidebar-overlay').classList.toggle('open');
}
function toggleNotif() { document.getElementById('notif-panel').classList.toggle('open'); }
document.addEventListener('click', e => {
  const np = document.getElementById('notif-panel');
  if (np && !np.contains(e.target) && !e.target.closest('.notif-btn')) np.classList.remove('open');
  // close emoji pickers on outside click
  ['team', 'public'].forEach(room => {
    const ep = document.getElementById(room + '-emoji-picker');
    if (ep && ep.classList.contains('open') && !ep.contains(e.target) && !e.target.closest('.chat-attach-btn')) { ep.classList.remove('open'); }
  });
});

/* ===== DASHBOARD ===== */
function initDashboard() { animateCounters(); renderScorers(); startCountdown(); }
function animateCounters() {
  document.querySelectorAll('.stat-value[data-target]').forEach(el => {
    const target = +el.dataset.target; let cur = 0; const step = Math.ceil(target / 40);
    const t = setInterval(() => { cur = Math.min(cur + step, target); el.textContent = cur; if (cur >= target) clearInterval(t); }, 30);
  });
}
function renderScorers() {
  const top = [...players].sort((a, b) => b.goals - a.goals).slice(0, 5);
  const rankCls = ['gold', 'silver', 'bronze', 'normal', 'normal'];
  document.getElementById('scorers-list').innerHTML = top.map((p, i) => `
    <div class="scorer-item">
      <div class="scorer-rank ${rankCls[i]}">${i + 1}</div>
      <div class="scorer-avatar" style="overflow:hidden">${p.avatar ? `<img src="${p.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/>` : p.name[0]}</div>
      <div class="scorer-info"><span class="scorer-name">${p.name}</span><span class="scorer-pos">${posLabel(p.position)}</span></div>
      <div class="scorer-goals"><span class="scorer-goals-num">${p.goals}</span><span class="scorer-goals-lbl">هدف</span></div>
    </div>`).join('');
}
function startCountdown() {
  const target = new Date(); target.setHours(19, 30, 0, 0); target.setDate(target.getDate() + 1);
  function tick() {
    const now = new Date(), diff = target - now; if (diff <= 0) return;
    const h = Math.floor(diff / 3600000), m = Math.floor((diff % 3600000) / 60000), s = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2, '0');
    const hE = document.getElementById('cd-h'), mE = document.getElementById('cd-m'), sE = document.getElementById('cd-s');
    if (hE) hE.textContent = pad(h); if (mE) mE.textContent = pad(m); if (sE) sE.textContent = pad(s);
  }
  tick(); setInterval(tick, 1000);
}

/* ===== TEAM PAGE ===== */
function playerCardHTML(p) {
  const av = p.avatar ? `<img src="${p.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/>` : p.name[0];
  const canEdit = currentUser && currentUser.role === 'coach';
  return `<div class="player-card" data-id="${p.id}" onclick="openPlayerDetail(${p.id},event)" style="cursor:pointer">
    <div class="player-number-badge">${p.number}</div>
    <div class="player-avatar-big" style="overflow:hidden">${av}</div>
    <div class="player-name-card">${p.name}</div>
    <span class="player-pos-badge ${posClass(p.position)}">${posLabel(p.position)}</span>
    <div class="player-mini-stats">
      <div class="mini-stat"><span class="mini-stat-val">${p.goals}</span><span class="mini-stat-lbl">أهداف</span></div>
      <div class="mini-stat"><span class="mini-stat-val">${p.assists}</span><span class="mini-stat-lbl">تمريرات</span></div>
      <div class="mini-stat"><span class="mini-stat-val">${p.rating}</span><span class="mini-stat-lbl">تقييم</span></div>
    </div>
    ${canEdit ? `<div class="player-card-actions">
      <button class="player-action-btn edit" onclick="editPlayer(${p.id},event)">✏️ تعديل</button>
      <button class="player-action-btn del" onclick="deletePlayer(${p.id},event)">🗑</button>
    </div>`: ''}
  </div>`;
}
function renderPlayers(filter) {
  currentFilter = filter;
  const grid = document.getElementById('players-grid');
  let list = filter === 'all' ? players : players.filter(p => p.position === filter);
  grid.innerHTML = list.length ? list.map(playerCardHTML).join('') : '<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px">لا يوجد لاعبون</p>';
}
function filterPlayers(f, btn) { document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active')); btn.classList.add('active'); renderPlayers(f); }
function searchPlayers(q) {
  const list = q ? players.filter(p => p.name.includes(q) || String(p.number).includes(q)) : players;
  document.getElementById('players-grid').innerHTML = list.map(playerCardHTML).join('');
}
function openPlayerModal() {
  if (!currentUser || currentUser.role !== 'coach') { showToast('فقط المدرب يمكنه إضافة لاعبين', 'error'); return; }
  editingPlayerId = null;
  document.getElementById('modal-title').textContent = 'إضافة لاعب جديد';
  ['player-name', 'player-number', 'player-age', 'player-height', 'player-notes'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('player-position').value = '';
  const prev = document.getElementById('avatar-preview');
  prev.innerHTML = '<span class="avatar-upload-icon">📷</span><span class="avatar-upload-text">اختر صورة</span>';
  prev.dataset.avatarUrl = '';
  openModal('player-modal');
}
function editPlayer(id, e) {
  e && e.stopPropagation();
  const p = players.find(x => x.id === id); if (!p) return;
  editingPlayerId = id;
  document.getElementById('modal-title').textContent = 'تعديل اللاعب';
  document.getElementById('player-name').value = p.name;
  document.getElementById('player-number').value = p.number;
  document.getElementById('player-position').value = p.position;
  document.getElementById('player-age').value = p.age;
  document.getElementById('player-height').value = p.height;
  document.getElementById('player-notes').value = p.notes || '';
  const prev = document.getElementById('avatar-preview');
  if (p.avatar) { prev.innerHTML = `<img src="${p.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/>`; prev.dataset.avatarUrl = p.avatar; }
  else { prev.innerHTML = '<span class="avatar-upload-icon">📷</span><span class="avatar-upload-text">اختر صورة</span>'; prev.dataset.avatarUrl = ''; }
  openModal('player-modal');
}
function savePlayer() {
  const name = document.getElementById('player-name').value.trim();
  const number = +document.getElementById('player-number').value;
  const position = document.getElementById('player-position').value;
  if (!name || !number || !position) { showToast('يرجى ملء الحقول المطلوبة', 'error'); return; }
  const avatarUrl = document.getElementById('avatar-preview').dataset.avatarUrl || '';
  if (editingPlayerId) {
    const p = players.find(x => x.id === editingPlayerId);
    if (p) { p.name = name; p.number = number; p.position = position; p.age = +document.getElementById('player-age').value || p.age; p.height = +document.getElementById('player-height').value || p.height; p.notes = document.getElementById('player-notes').value; if (avatarUrl) p.avatar = avatarUrl; }
    showToast('تم تحديث اللاعب ✅');
  } else {
    players.push({ id: Date.now(), name, number, position, age: +document.getElementById('player-age').value || 22, height: +document.getElementById('player-height').value || 175, foot: 'right', goals: 0, assists: 0, matches: 0, yellow: 0, rating: 7.0, notes: document.getElementById('player-notes').value, avatar: avatarUrl });
    showToast('تم إضافة اللاعب ✅');
  }
  closeModal('player-modal'); renderPlayers(currentFilter);
}
function deletePlayer(id, e) {
  e && e.stopPropagation();
  if (!confirm('هل تريد حذف هذا اللاعب؟')) return;
  players = players.filter(p => p.id !== id); renderPlayers(currentFilter); showToast('تم حذف اللاعب', 'warning');
}
function showFormation() { if (!isCoach()) { showToast('فقط المدرب يمكنه عرض التشكيلة', 'error'); return; } document.getElementById('formation-overlay').classList.add('open'); renderFormation('2-1-1'); }
function closeFormation() { document.getElementById('formation-overlay').classList.remove('open'); }
function renderFormation(f) {
  const pos = getFormationPositions(f);
  document.getElementById('formation-display').innerHTML = players.slice(0, 5).map((p, i) => {
    const q = pos[i] || { x: 50, y: 50 };
    const bg = p.avatar ? `background:url('${p.avatar}') center/cover;border:2px solid #00E676` : `background:linear-gradient(135deg,#00E676,#00C853)`;
    return `<div class="fpitch-player home-team" style="left:${q.x}%;top:${q.y}%;${bg}" title="${p.name}">${p.avatar ? '' : p.number}</div>`;
  }).join('');
}
function setFormation(f, btn) { if (!isCoach()) { showToast('فقط المدرب يمكنه تغيير التشكيلة', 'error'); return; } document.querySelectorAll('.form-sel').forEach(b => b.classList.remove('active')); btn.classList.add('active'); renderFormation(f); }
function getFormationPositions(f) {
  return ({ '2-1-1': [{ x: 50, y: 88 }, { x: 28, y: 68 }, { x: 72, y: 68 }, { x: 50, y: 45 }, { x: 50, y: 18 }], '1-2-1': [{ x: 50, y: 88 }, { x: 50, y: 65 }, { x: 28, y: 42 }, { x: 72, y: 42 }, { x: 50, y: 18 }], '1-1-2': [{ x: 50, y: 88 }, { x: 50, y: 65 }, { x: 50, y: 40 }, { x: 28, y: 18 }, { x: 72, y: 18 }], '2-2': [{ x: 50, y: 88 }, { x: 28, y: 65 }, { x: 72, y: 65 }, { x: 28, y: 30 }, { x: 72, y: 30 }] })[f] || [{ x: 50, y: 50 }];
}
function triggerAvatarUpload() { document.getElementById('avatar-input').click(); }
function previewAvatar(input) {
  if (!input.files || !input.files[0]) return;
  const reader = new FileReader();
  reader.onload = ev => { const url = ev.target.result; const prev = document.getElementById('avatar-preview'); prev.innerHTML = `<img src="${url}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/>`; prev.dataset.avatarUrl = url; };
  reader.readAsDataURL(input.files[0]);
}

/* ===== STATS PAGE ===== */
function renderStats() { renderStatsTable('goals'); renderDigitalCards(); }
function renderStatsTable(sortBy) {
  const sorted = [...players].sort((a, b) => b[sortBy] - a[sortBy]);
  document.getElementById('stats-tbody').innerHTML = sorted.map((p, i) => {
    const rc = p.rating >= 8.5 ? 'rating-high' : p.rating >= 7.5 ? 'rating-mid' : 'rating-low';
    const av = p.avatar ? `<div class="p-avatar-sm" style="overflow:hidden"><img src="${p.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/></div>` : `<div class="p-avatar-sm">${p.name[0]}</div>`;
    return `<tr><td>${i + 1}</td><td><div class="player-cell">${av}${p.name}</div></td><td><span class="player-pos-badge ${posClass(p.position)}">${posLabel(p.position)}</span></td><td>${p.matches}</td><td><strong>${p.goals}</strong></td><td>${p.assists}</td><td>${p.yellow}</td><td><span class="rating-badge ${rc}">${p.rating.toFixed(1)}</span></td></tr>`;
  }).join('');
}
function sortStats(v) { renderStatsTable(v); }
function renderDigitalCards() {
  const top = [...players].sort((a, b) => b.rating - a.rating).slice(0, 5);
  const types = ['gold', 'silver', 'bronze', 'green', 'green'];
  document.getElementById('digital-cards').innerHTML = top.map((p, i) => {
    const av = p.avatar ? `<div class="dc-avatar" style="overflow:hidden"><img src="${p.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/></div>` : `<div class="dc-avatar">${p.name[0]}</div>`;
    return `<div class="digital-card ${types[i]}"><div class="dc-rating">${Math.round(p.rating * 10)}</div><div class="dc-pos">${posLabel(p.position)}</div>${av}<div class="dc-name">${p.name}</div><div class="dc-stats"><div class="dc-stat"><span class="dc-stat-val">${p.goals}</span><span class="dc-stat-lbl">أهداف</span></div><div class="dc-stat"><span class="dc-stat-val">${p.assists}</span><span class="dc-stat-lbl">تمر.</span></div><div class="dc-stat"><span class="dc-stat-val">${p.matches}</span><span class="dc-stat-lbl">مبار.</span></div></div></div>`;
  }).join('');
}

/* ===== MATCHES ===== */
function renderMatches(filter) {
  let list = [...matches].sort((a, b) => new Date(b.date) - new Date(a.date));
  if (filter && filter !== 'all') list = list.filter(m => getMatchResult(m) === filter);
  const resL = { win: 'فوز', draw: 'تعادل', loss: 'خسارة' };
  document.getElementById('matches-list').innerHTML = list.map(m => { const res = getMatchResult(m); return `<div class="match-item"><div class="match-result-badge ${res}"></div><div class="match-info"><span class="match-opponent-name">زايد vs ${m.opponent}</span><span class="match-details-info">📅 ${m.date} | ⏰ ${m.time} | 📍 ${m.venue}</span></div><div><div class="match-score ${res}">${m.scoreUs} - ${m.scoreThem}</div><div style="text-align:center;font-size:.72rem;color:var(--text-muted)">${resL[res]}</div></div></div>`; }).join('');
  renderStandings();
}
function getMatchResult(m) { return m.scoreUs > m.scoreThem ? 'win' : m.scoreUs < m.scoreThem ? 'loss' : 'draw'; }
function filterMatches(f, btn) { document.querySelectorAll('.mf-tab').forEach(t => t.classList.remove('active')); btn.classList.add('active'); renderMatches(f); }
function renderStandings() {
  const teams = [{ name: 'زايد', p: 10, w: 8, d: 1, l: 1, pts: 25, us: true }, { name: 'النصر', p: 10, w: 7, d: 2, l: 1, pts: 23 }, { name: 'الزمالك', p: 10, w: 6, d: 2, l: 2, pts: 20 }, { name: 'المصري', p: 10, w: 5, d: 1, l: 4, pts: 16 }, { name: 'الأهلي', p: 10, w: 4, d: 2, l: 4, pts: 14 }];
  document.getElementById('standings-tbody').innerHTML = teams.map((t, i) => `<tr class="${t.us ? 'highlight-row' : ''}"><td>${i + 1}</td><td>${t.us ? '⭐ ' : ''} ${t.name}</td><td>${t.p}</td><td>${t.w}</td><td>${t.d}</td><td>${t.l}</td><td><strong>${t.pts}</strong></td></tr>`).join('');
}
function openMatchModal() { openModal('match-modal'); }
function saveMatch() {
  const opp = document.getElementById('match-opponent').value.trim();
  const date = document.getElementById('match-date').value;
  if (!opp || !date) { showToast('يرجى ملء الحقول المطلوبة', 'error'); return; }
  matches.push({ id: Date.now(), opponent: opp, date, time: document.getElementById('match-time').value || '19:00', venue: document.getElementById('match-venue').value || 'ملعب زايد', scoreUs: +document.getElementById('match-score-us').value || 0, scoreThem: +document.getElementById('match-score-them').value || 0 });
  closeModal('match-modal'); renderMatches(); showToast('تم إضافة المباراة ✅');
}

/* ===== TRAINING ===== */
function renderTraining() { renderCalendar(); renderSessions(); renderAttendance(); }
function renderCalendar() {
  const cal = document.getElementById('mini-calendar');
  const days = ['أح', 'اث', 'ثل', 'أر', 'خم', 'جم', 'سب'];
  const today = new Date();
  const firstDay = new Date(today.getFullYear(), today.getMonth(), 1);
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const tDates = trainings.map(t => t.date);
  let html = days.map(d => `<div class="cal-day header">${d}</div>`).join('');
  const startDay = (firstDay.getDay() + 1) % 7;
  for (let i = 0; i < startDay; i++) html += '<div class="cal-day"></div>';
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const isTd = d === today.getDate(), hasSess = tDates.includes(ds);
    html += `<div class="cal-day ${isTd ? 'today' : ''} ${hasSess && !isTd ? 'has-session' : ''}">${d}</div>`;
  }
  cal.innerHTML = html;
}
function renderSessions() {
  document.getElementById('sessions-list').innerHTML = trainings.map(t => `<div class="session-item"><div class="session-title">${t.title}</div><div class="session-meta">📅 ${t.date} | ⏰ ${t.time} | ⏱ ${t.duration} دقيقة</div><div class="session-items-tag">${t.focus.map(f => `<span class="session-tag">${f}</span>`).join('')}</div></div>`).join('');
}
function renderAttendance() {
  document.getElementById('attendance-list').innerHTML = players.slice(0, 8).map(p => {
    const pct = p.attendancePct || (p.attendancePct = Math.floor(70 + (p.id % 30)));
    const color = pct >= 90 ? 'var(--green)' : pct >= 75 ? 'var(--yellow)' : 'var(--pink)';
    return `<div class="attendance-item"><div class="att-name">${p.name}</div><div class="att-bar-wrap"><div class="att-bar-bg"><div class="att-bar-fill" style="width:${pct}%;background:${color}"></div></div></div><div class="att-pct" style="color:${color}">${pct}%</div></div>`;
  }).join('');
}
function openTrainingModal() { openModal('training-modal'); }
function saveTraining() {
  const title = document.getElementById('training-title').value.trim();
  const date = document.getElementById('training-date').value;
  if (!title || !date) { showToast('يرجى ملء الحقول المطلوبة', 'error'); return; }
  const focusInput = document.getElementById('training-focus').value.trim();
  const focus = focusInput ? focusInput.split(',').map(f => f.trim()).filter(Boolean) : [];
  trainings.push({
    id: Date.now(), title, date,
    time: document.getElementById('training-time').value || '17:00',
    duration: +document.getElementById('training-duration').value || 90,
    focus
  });
  closeModal('training-modal');
  renderTraining();
  showToast('تم إضافة جلسة التدريب ✅');
  document.getElementById('training-title').value = '';
  document.getElementById('training-date').value = '';
  document.getElementById('training-focus').value = '';
}

/* ===== MODAL HELPERS ===== */
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }
function closeModalOutside(e, id) { if (e.target === e.currentTarget) closeModal(id); }
document.addEventListener('click', e => { if (e.target.classList.contains('chart-tab')) { e.target.closest('.chart-tabs').querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active')); e.target.classList.add('active'); } });

/* ===== TACTICS CANVAS ===== */
function initCanvas() {
  canvas = document.getElementById('tactics-canvas'); if (!canvas) return;
  const container = canvas.parentElement;
  const w = container.offsetWidth, h = container.offsetHeight;
  if (w < 10 || h < 10) { setTimeout(initCanvas, 150); return; }
  canvas.width = w; canvas.height = h;
  ctx = canvas.getContext('2d');
  if (!canvasReady) {
    canvas.addEventListener('mousedown', onCanvasDown);
    canvas.addEventListener('mousemove', onCanvasMove);
    canvas.addEventListener('mouseup', onCanvasUp);
    canvas.addEventListener('touchstart', e => onCanvasDown({ preventDefault: () => e.preventDefault(), clientX: e.touches[0].clientX, clientY: e.touches[0].clientY }), { passive: false });
    canvas.addEventListener('touchmove', e => onCanvasMove({ preventDefault: () => e.preventDefault(), clientX: e.touches[0].clientX, clientY: e.touches[0].clientY }), { passive: false });
    canvas.addEventListener('touchend', e => onCanvasUp({ preventDefault: () => e.preventDefault(), clientX: e.changedTouches[0].clientX, clientY: e.changedTouches[0].clientY }), { passive: false });
    canvasReady = true;
  }
  drawPitch(); renderTacticPlayers();
}
function getCanvasPos(e) {
  const rect = canvas.getBoundingClientRect();
  return { x: (e.clientX - rect.left) * (canvas.width / rect.width), y: (e.clientY - rect.top) * (canvas.height / rect.height) };
}
function drawPitch() {
  if (!ctx || !canvas) return;
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  const grd = ctx.createLinearGradient(0, 0, w, h);
  grd.addColorStop(0, '#1a4a1a'); grd.addColorStop(0.5, '#1f5a1f'); grd.addColorStop(1, '#1a4a1a');
  ctx.fillStyle = grd; ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = 0.06;
  for (let i = 0; i < 10; i++) { if (i % 2 === 0) { ctx.fillStyle = '#fff'; ctx.fillRect(0, i * (h / 10), w, h / 10); } }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.5;
  ctx.strokeRect(20, 20, w - 40, h - 40);
  ctx.beginPath(); ctx.moveTo(20, h / 2); ctx.lineTo(w - 20, h / 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(w / 2, h / 2, Math.min(60, w * 0.08), 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(w / 2, h / 2, 3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.fill();
  const gw = Math.min(110, w * 0.35), gh = 45;
  ctx.strokeRect((w - gw) / 2, 20, gw, gh); ctx.strokeRect((w - gw) / 2, h - 20 - gh, gw, gh);
  const gbw = Math.min(60, w * 0.18), gbh = 20;
  ctx.strokeRect((w - gbw) / 2, 20, gbw, gbh); ctx.strokeRect((w - gbw) / 2, h - 20 - gbh, gbw, gbh);
  ctx.beginPath(); ctx.arc(w / 2, 20 + gh + 15, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(w / 2, h - 20 - gh - 15, 3, 0, Math.PI * 2); ctx.fill();
  const cr = 12;
  [20, w - 20].forEach(cx => [20, h - 20].forEach(cy => { ctx.beginPath(); const sa = cx === 20 ? (cy === 20 ? 0 : Math.PI * 1.5) : (cy === 20 ? Math.PI * 0.5 : Math.PI); ctx.arc(cx, cy, cr, sa, sa + Math.PI * 0.5); ctx.stroke(); }));
  drawLines.forEach(l => drawStroke(l));
}
function onCanvasDown(e) { if (currentTool === 'move') return; e.preventDefault && e.preventDefault(); drawStart = getCanvasPos(e); isDrawing = true; }
function onCanvasMove(e) { if (!isDrawing || currentTool === 'move') return; e.preventDefault && e.preventDefault(); const end = getCanvasPos(e); drawPitch(); drawStroke({ type: currentTool, start: drawStart, end, color: currentColor }); }
function onCanvasUp(e) {
  if (!isDrawing || currentTool === 'move') return; e.preventDefault && e.preventDefault();
  const end = getCanvasPos(e);
  if (currentTool === 'erase') { const thr = 20; drawLines = drawLines.filter(l => { const dx = l.end.x - end.x, dy = l.end.y - end.y; return Math.sqrt(dx * dx + dy * dy) > thr; }); }
  else { const line = { type: currentTool, start: { ...drawStart }, end, color: currentColor }; drawLines.push(line); undoStack.push([...drawLines]); }
  drawPitch(); isDrawing = false;
}
function drawStroke(line) {
  if (!ctx) return;
  ctx.strokeStyle = line.color || '#00E676'; ctx.lineWidth = 2.5; ctx.setLineDash([]);
  if (line.type === 'dribble') { ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(line.start.x, line.start.y); ctx.quadraticCurveTo((line.start.x + line.end.x) / 2, line.start.y - 50, line.end.x, line.end.y); ctx.stroke(); }
  else if (line.type === 'pass') { ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(line.start.x, line.start.y); ctx.lineTo(line.end.x, line.end.y); ctx.stroke(); drawArrowHead(line.start, line.end); }
  else if (line.type === 'arrow') { ctx.beginPath(); ctx.moveTo(line.start.x, line.start.y); ctx.lineTo(line.end.x, line.end.y); ctx.stroke(); drawArrowHead(line.start, line.end); }
  else { ctx.beginPath(); ctx.moveTo(line.start.x, line.start.y); ctx.lineTo(line.end.x, line.end.y); ctx.stroke(); }
  ctx.setLineDash([]);
}
function drawArrowHead(s, e) {
  const dx = e.x - s.x, dy = e.y - s.y; if (Math.sqrt(dx * dx + dy * dy) < 5) return;
  const a = Math.atan2(dy, dx), al = 14;
  ctx.fillStyle = ctx.strokeStyle; ctx.beginPath(); ctx.moveTo(e.x, e.y); ctx.lineTo(e.x - al * Math.cos(a - 0.45), e.y - al * Math.sin(a - 0.45)); ctx.lineTo(e.x - al * Math.cos(a + 0.45), e.y - al * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill();
}
function isCoach() { return currentUser && currentUser.role === 'coach'; }
function clearBoard() { if (!isCoach()) { showToast('فقط المدرب يمكنه مسح اللوحة', 'error'); return; } drawLines = []; undoStack = []; drawPitch(); showToast('تم مسح اللوحة'); }
function undoAction() { if (!isCoach()) { showToast('فقط المدرب يمكنه التراجع', 'error'); return; } if (undoStack.length > 0) { undoStack.pop(); drawLines = undoStack.length > 0 ? [...undoStack[undoStack.length - 1]] : []; } else drawLines = []; drawPitch(); }
function saveTactic() { if (!isCoach()) { showToast('فقط المدرب يمكنه حفظ الخطط', 'error'); return; } const name = prompt('اسم الخطة التكتيكية:'); if (!name) return; const saved = document.getElementById('saved-tactics-list'); const item = document.createElement('div'); item.className = 'saved-tactic-item'; item.innerHTML = `<span>⚽</span> ${name}`; item.onclick = () => showToast(`تم تحميل خطة: ${name}`); saved.appendChild(item); showToast(`تم حفظ الخطة: ${name} ✅`); }
function setTool(tool, btn) { if (!isCoach()) { showToast('فقط المدرب يمكنه استخدام الأدوات', 'error'); return; } currentTool = tool; document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); if (canvas) canvas.style.cursor = tool === 'move' ? 'default' : tool === 'erase' ? 'cell' : 'crosshair'; }
function setColor(color, btn) { if (!isCoach()) { showToast('فقط المدرب يمكنه تغيير الألوان', 'error'); return; } currentColor = color; document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); }
function toggleOpponent(cb) { document.querySelectorAll('.tactic-player.opponent').forEach(el => el.style.display = cb.checked ? 'flex' : 'none'); }
function setTacticFormation(f, btn) { if (!isCoach()) { showToast('فقط المدرب يمكنه تغيير التشكيلة', 'error'); cb && (cb.checked = false); return; } tacticFormation = f; document.querySelectorAll('.form-sel-small').forEach(b => b.classList.remove('active')); btn.classList.add('active'); renderTacticPlayers(); }
function renderTacticPlayers() {
  const container = document.getElementById('tactic-players');
  if (!container || !canvas || !canvas.width) return;
  const w = canvas.width, h = canvas.height;
  const positions = getFormationPositions(tacticFormation);
  let html = players.slice(0, 5).map((p, i) => {
    const pos = positions[i] || { x: 50, y: 50 };
    const left = (pos.x / 100) * w - 22, top = (pos.y / 100) * h - 22;
    const bg = p.avatar ? `background:url('${p.avatar}') center/cover;` : `background:linear-gradient(135deg,#00E676,#00C853);`;
    const label = p.avatar ? `<span style="position:absolute;bottom:-16px;left:50%;transform:translateX(-50%);font-size:.65rem;white-space:nowrap;color:#fff;text-shadow:0 1px 3px #000;background:rgba(0,0,0,0.6);border-radius:4px;padding:1px 5px">${p.number}</span>` : p.number;
    return `<div class="tactic-player home" draggable="true" style="position:absolute;left:${left}px;top:${top}px;width:44px;height:44px;border-radius:50%;${bg}display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:.8rem;font-weight:800;color:#000;cursor:grab;border:2px solid rgba(255,255,255,.5);box-shadow:0 2px 12px rgba(0,230,118,.5);user-select:none;z-index:5" title="${p.name}" ondragstart="dragStart(event,${i})">${label}</div>`;
  }).join('');
  const oppPos = [{ x: 50, y: 12 }, { x: 28, y: 32 }, { x: 72, y: 32 }, { x: 50, y: 55 }, { x: 50, y: 82 }];
  html += oppPos.map((pos, i) => { const left = (pos.x / 100) * w - 22, top = (pos.y / 100) * h - 22; return `<div class="tactic-player opponent" style="position:absolute;left:${left}px;top:${top}px;width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#FF6B6B,#FF3D71);display:none;align-items:center;justify-content:center;font-size:.8rem;font-weight:800;color:#fff;cursor:grab;border:2px solid rgba(255,255,255,.4);box-shadow:0 2px 12px rgba(255,107,107,.5);user-select:none;z-index:5">${i + 1}</div>`; }).join('');
  container.innerHTML = html;
  container.ondragover = e => e.preventDefault();
  container.ondrop = e => { e.preventDefault(); const idx = e.dataTransfer.getData('playerIdx'); if (idx === '' || idx === undefined) return; const rect = container.getBoundingClientRect(); const el = container.querySelectorAll('.tactic-player.home')[+idx]; if (el) { el.style.left = (e.clientX - rect.left - 22) + 'px'; el.style.top = (e.clientY - rect.top - 22) + 'px'; } };
}
function dragStart(e, idx) { e.dataTransfer.setData('playerIdx', String(idx)); e.dataTransfer.effectAllowed = 'move'; }
function loadTactic(name) { showToast(`تم تحميل خطة: ${name}`); }
window.addEventListener('resize', () => { if (currentPage === 'tactics' && canvas) { const c = canvas.parentElement; if (c && c.offsetWidth > 10) { canvas.width = c.offsetWidth; canvas.height = c.offsetHeight; drawPitch(); renderTacticPlayers(); } } });

/* ===== CHAT SYSTEM ===== */
const EMOJIS = ['😊', '😂', '🔥', '⚽', '🏆', '👏', '💪', '❤️', '😍', '🎉', '👍', '😭', '🤣', '😎', '🙌', '✨', '💯', '🙏', '😆', '🎯', '🛡', '⚡', '🥅', '🏅', '🤩', '😤', '💥', '🤝', '👋', '🎊'];

function openEmojiPicker(room) {
  const picker = document.getElementById(room + '-emoji-picker');
  const grid = document.getElementById(room + '-emoji-grid');
  if (!grid.innerHTML) {
    grid.innerHTML = EMOJIS.map(em => `<div class="emoji-btn" onclick="insertEmoji('${room}','${em}')">${em}</div>`).join('');
  }
  picker.classList.toggle('open');
}
function insertEmoji(room, emoji) {
  const input = document.getElementById(room === 'team' ? 'team-chat-input' : 'public-chat-input');
  input.value += emoji; input.focus();
  document.getElementById(room + '-emoji-picker').classList.remove('open');
}
function triggerFileUpload(inputId) { document.getElementById(inputId).click(); }
function handleFileAttach(room, input, mediaType) {
  if (!input.files || !input.files[0]) return;
  const file = input.files[0];
  if (file.size > 10 * 1024 * 1024) { showToast('حجم الملف كبير جداً (أكثر من 10MB)', 'error'); return; }
  const reader = new FileReader();
  reader.onload = ev => {
    const url = ev.target.result;
    const key = room === 'team' ? STORE.teamChat : STORE.pubChat;
    const msgs = ls(key) || [];
    msgs.push({ id: Date.now(), userId: currentUser.id, userName: currentUser.name, type: mediaType, url, time: nowTime() });
    lsSave(key, msgs); renderChat(room);
  };
  reader.readAsDataURL(file);
  input.value = '';
}
function chatKeyDown(room, e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(room); } }
function sendMessage(room) {
  const inputId = room === 'team' ? 'team-chat-input' : 'public-chat-input';
  const input = document.getElementById(inputId);
  const text = input.value.trim(); if (!text) return;
  if (!currentUser) { showToast('يجب تسجيل الدخول أولاً', 'error'); return; }
  const key = room === 'team' ? STORE.teamChat : STORE.pubChat;
  const msgs = ls(key) || [];
  msgs.push({ id: Date.now(), userId: currentUser.id, userName: currentUser.name, text, time: nowTime(), type: 'text' });
  lsSave(key, msgs);
  input.value = ''; renderChat(room);
}
function renderChat(room) {
  const key = room === 'team' ? STORE.teamChat : STORE.pubChat;
  const containerId = room === 'team' ? 'team-chat-messages' : 'public-chat-messages';
  const msgs = ls(key) || [];
  const container = document.getElementById(containerId); if (!container) return;
  container.innerHTML = msgs.map(msg => {
    const isMe = currentUser && msg.userId === currentUser.id;
    const cls = isMe ? 'mine' : 'other';
    const av = `<div class="msg-avatar">${(msg.userName || '؟')[0]}</div>`;
    let content = '';
    if (msg.type === 'image') content = `<img class="msg-image" src="${msg.url}" onclick="window.open(this.src,'_blank')" alt="صورة"/>`;
    else if (msg.type === 'video') content = `<video class="msg-video" controls src="${msg.url}"></video>`;
    else content = `<span class="msg-text">${msg.text}</span>`;
    return `<div class="chat-msg ${cls}">${av}<div class="msg-bubble">${!isMe ? `<span class="msg-name">${msg.userName}</span>` : ''}${content}<span class="msg-time">${msg.time}</span></div></div>`;
  }).join('');
  container.scrollTop = container.scrollHeight;
}
function renderChatMembers(room) {
  const containerId = room === 'team' ? 'team-members-list' : 'public-members-list';
  const container = document.getElementById(containerId); if (!container) return;
  const users = ls(STORE.users) || [];
  const list = room === 'team' ? users.filter(u => u.role !== 'visitor' && u.status === 'active') : users.filter(u => u.status === 'active');
  container.innerHTML = list.map(u => `
    <div class="chat-member-item">
      <div class="chat-member-av">${u.name[0]}</div>
      <div><div class="chat-member-name">${u.name}</div><div class="chat-member-role">${u.role === 'coach' ? 'المدرب' : u.role === 'player' ? 'لاعب' : 'زائر'}</div></div>
    </div>`).join('');
}

/* ===== ADMIN PANEL ===== */
function renderAdmin() {
  if (!currentUser || currentUser.role !== 'coach') { showToast('صلاحيات المدير فقط', 'error'); return; }
  const users = ls(STORE.users) || [];
  const pending = users.filter(u => u.status === 'pending');
  const approved = users.filter(u => u.status === 'active' && u.role !== 'coach');
  document.getElementById('pending-list').innerHTML = pending.length
    ? pending.map(u => `<div class="user-request-item"><div class="req-avatar">${u.name[0]}</div><div class="req-info"><span class="req-name">${u.name}</span><span class="req-detail">${u.email} | ${u.role === 'player' ? 'لاعب' : 'زائر'}</span></div><div class="req-actions"><button class="req-approve-btn" onclick="approveUser('${u.id}')">✅ قبول</button><button class="req-reject-btn" onclick="rejectUser('${u.id}')">✕</button></div></div>`).join('')
    : '<p style="color:var(--text-muted);padding:16px;text-align:center">لا توجد طلبات انتظار</p>';
  document.getElementById('approved-list').innerHTML = approved.length
    ? approved.map(u => `<div class="user-request-item"><div class="req-avatar">${u.name[0]}</div><div class="req-info"><span class="req-name">${u.name}</span><span class="req-detail">${u.email}</span></div><span class="approved-badge">${u.role === 'player' ? 'لاعب' : 'زائر'}</span></div>`).join('')
    : '<p style="color:var(--text-muted);padding:16px;text-align:center">لا توجد مستخدمون مقبولون</p>';
}
function approveUser(id) {
  const users = ls(STORE.users) || [];
  const u = users.find(x => x.id === id); if (!u) return;
  u.status = 'active'; lsSave(STORE.users, users);
  showToast(`تم قبول ${u.name} ✅`); updatePendingBadge(); renderAdmin();
}
function rejectUser(id) {
  if (!confirm('هل تريد رفض هذا الطلب؟')) return;
  const users = (ls(STORE.users) || []).filter(u => u.id !== id);
  lsSave(STORE.users, users); showToast('تم رفض الطلب', 'warning'); updatePendingBadge(); renderAdmin();
}

/* ===== PROFILE MODAL ===== */
function openProfileModal() {
  if (!currentUser) return;
  document.getElementById('profile-name').value = currentUser.name || '';
  document.getElementById('profile-email').value = currentUser.email || '';
  document.getElementById('profile-pass').value = '';
  const prev = document.getElementById('profile-avatar-preview');
  if (currentUser.avatar) {
    prev.innerHTML = `<img src="${currentUser.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/>`;
  } else {
    prev.innerHTML = `<span class="avatar-upload-icon">📷</span><span class="avatar-upload-text">تغيير الصورة</span>`;
  }
  prev.dataset.avatarUrl = currentUser.avatar || '';
  openModal('profile-modal');
}
function triggerProfileAvatar() { document.getElementById('profile-avatar-input').click(); }
function previewProfileAvatar(input) {
  if (!input.files || !input.files[0]) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const url = ev.target.result;
    const prev = document.getElementById('profile-avatar-preview');
    prev.innerHTML = `<img src="${url}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/>`;
    prev.dataset.avatarUrl = url;
  };
  reader.readAsDataURL(input.files[0]);
}
function saveProfile() {
  const name = document.getElementById('profile-name').value.trim();
  const email = document.getElementById('profile-email').value.trim();
  const pass = document.getElementById('profile-pass').value;
  const newAvatar = document.getElementById('profile-avatar-preview').dataset.avatarUrl || '';
  if (!name) { showToast('الاسم مطلوب', 'error'); return; }
  const users = ls(STORE.users) || [];
  const idx = users.findIndex(u => u.id === currentUser.id);
  if (idx !== -1) {
    users[idx].name = name;
    if (email) users[idx].email = email;
    if (pass && pass.length >= 4) users[idx].password = pass;
    if (newAvatar) users[idx].avatar = newAvatar;
    lsSave(STORE.users, users);
    currentUser = users[idx];
    lsSave(STORE.currentUser, currentUser);
    document.getElementById('sidebar-username').textContent = name;
    const firstChar = name[0] || 'م';
    document.getElementById('topbar-avatar').textContent = firstChar;
    const avatarEl = document.getElementById('sidebar-avatar');
    if (newAvatar) {
      avatarEl.innerHTML = `<img src="${newAvatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/>`;
    } else {
      avatarEl.textContent = firstChar;
    }
    showToast('تم حفظ الملف الشخصي ✅');
    closeModal('profile-modal');
  }
}

/* ===== PLAYER DETAIL MODAL ===== */
function openPlayerDetail(id, e) {
  if (e && e.target.closest('.player-card-actions')) return;
  const p = players.find(x => x.id === id); if (!p) return;
  const av = p.avatar ? `<img src="${p.avatar}" style="width:100%;height:100%;border-radius:50%;object-fit:cover"/>` : p.name[0];
  const footMap = { right: 'يمنى', left: 'يسرى', both: 'كلاهما' };
  const ratingColor = p.rating >= 8.5 ? 'var(--green)' : p.rating >= 7.5 ? 'var(--yellow)' : 'var(--pink)';
  document.getElementById('player-detail-content').innerHTML = `
    <div style="text-align:center;padding-bottom:20px;border-bottom:1px solid var(--border)">
      <div style="width:90px;height:90px;border-radius:50%;background:linear-gradient(135deg,var(--green),var(--blue));margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-size:2rem;font-weight:800;color:#000;overflow:hidden">${av}</div>
      <div style="font-size:1.4rem;font-weight:900">${p.name}</div>
      <span class="player-pos-badge ${posClass(p.position)}" style="margin-top:6px;display:inline-block">${posLabel(p.position)}</span>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:16px 0">
      <div class="detail-info-item"><span class="detail-info-label">رقم القميص</span><span class="detail-info-val">#${p.number}</span></div>
      <div class="detail-info-item"><span class="detail-info-label">العمر</span><span class="detail-info-val">${p.age} سنة</span></div>
      <div class="detail-info-item"><span class="detail-info-label">الطول</span><span class="detail-info-val">${p.height} سم</span></div>
      <div class="detail-info-item"><span class="detail-info-label">القدم</span><span class="detail-info-val">${footMap[p.foot] || '-'}</span></div>
    </div>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;background:var(--bg-primary);border-radius:var(--radius-sm);padding:16px;margin-bottom:16px">
      <div style="text-align:center"><div style="font-size:1.6rem;font-weight:900;color:var(--green)">${p.goals}</div><div style="font-size:.72rem;color:var(--text-muted)">أهداف</div></div>
      <div style="text-align:center"><div style="font-size:1.6rem;font-weight:900;color:var(--blue)">${p.assists}</div><div style="font-size:.72rem;color:var(--text-muted)">تمريرات</div></div>
      <div style="text-align:center"><div style="font-size:1.6rem;font-weight:900;color:var(--yellow)">${p.matches}</div><div style="font-size:.72rem;color:var(--text-muted)">مباريات</div></div>
      <div style="text-align:center"><div style="font-size:1.6rem;font-weight:900;color:${ratingColor}">${p.rating.toFixed(1)}</div><div style="font-size:.72rem;color:var(--text-muted)">تقييم</div></div>
    </div>
    ${p.notes ? `<div style="background:var(--bg-primary);border-radius:var(--radius-sm);padding:12px;color:var(--text-secondary);font-size:.88rem">📝 ${p.notes}</div>` : ''}
  `;
  openModal('player-detail-modal');
}
