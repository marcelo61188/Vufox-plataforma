(() => {
  // Referencias de la interfaz y datos disponibles para esta vista.
  const modules = window.VUFOX_MODULES;
  const grid = document.getElementById('module-grid');
  const dialog = document.getElementById('info-dialog');
  const accountToggle = document.querySelector('.account-toggle');
  const accountMenu = document.getElementById('account-menu');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileLayout = window.matchMedia('(max-width: 760px)');
  const svgNS = 'http://www.w3.org/2000/svg';
  let currentContext = {};

  // Los iconos se reutilizan desde la biblioteca incluida en dashboard.html.
  function createIcon(name) {
    const svg = document.createElementNS(svgNS, 'svg');
    const use = document.createElementNS(svgNS, 'use');
    svg.classList.add('icon');
    svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '#i-' + name);
    svg.append(use);
    return svg;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // Solo se muestran cantidades válidas recibidas del futuro sistema de datos.
  function count(value) {
    return Number.isInteger(value) && value >= 0 ? value : null;
  }

  function moduleProgress(id) {
    const data = currentContext.moduleProgress?.[id] || {};
    const total = count(data.lessonCount);
    const completed = count(data.completedCount);
    const minutes = count(data.durationMinutes);
    const percent = total > 0 && completed !== null
      ? Math.round(Math.min(completed, total) / total * 100)
      : null;
    return { total, completed, minutes, percent };
  }

  // Cada tarjeta puede solicitar su destino cuando exista la sección del módulo.
  function renderModules() {
    grid.replaceChildren();
    modules.forEach((module) => {
      const progress = moduleProgress(module.id);
      const card = element('button', 'module-card');
      card.type = 'button';
      card.dataset.destination = 'module';
      card.dataset.moduleId = module.id;
      const heading = element('span', 'module-heading');
      const icon = element('span', 'module-icon');
      icon.append(createIcon(module.icon));
      const copy = element('span');
      copy.append(element('span', 'module-title', module.title));
      const lessons = progress.total === null ? 'Lecciones por definir' : progress.total + ' lecciones';
      const duration = progress.minutes === null ? 'Duración por definir' : progress.minutes + ' min';
      copy.append(element('span', 'module-meta', lessons + ' · ' + duration));
      heading.append(icon, copy);
      const track = element('span', 'track');
      const bar = element('span');
      bar.style.width = (progress.percent ?? 0) + '%';
      track.append(bar);
      const progressText = progress.percent === null ? 'Progreso sin datos' : progress.percent + '% completado';
      card.setAttribute('aria-label', module.title + '. ' + lessons + '. ' + duration + '. ' + progressText);
      card.append(heading, track);
      grid.append(card);
    });
  }

  // El resumen se calcula a partir de las lecciones disponibles de todos los módulos.
  function renderProgress() {
    const progress = modules.map((module) => moduleProgress(module.id));
    const known = progress.every((item) => item.total > 0 && item.completed !== null);
    const total = known ? progress.reduce((sum, item) => sum + item.total, 0) : 0;
    const completed = known ? progress.reduce((sum, item) => sum + Math.min(item.completed, item.total), 0) : 0;
    const completedModules = known ? progress.filter((item) => item.completed >= item.total).length : null;
    const percent = known ? Math.round(completed / total * 100) : null;
    const ring = document.getElementById('progress-ring');
    ring.style.setProperty('--progress', (percent ?? 0) + '%');
    ring.setAttribute('aria-label', percent === null ? 'Progreso sin datos' : percent + ' por ciento completado');
    document.getElementById('progress-percent').textContent = percent === null ? '—' : percent + '%';
    document.getElementById('completed-modules').textContent = completedModules ?? '—';
    document.getElementById('achievement-count').textContent = count(currentContext.achievementCount) ?? '—';
    document.getElementById('streak-count').textContent = count(currentContext.streakDays) ?? '—';

    // La meta inicial es provisional hasta disponer del sistema de logros.
    const goal = currentContext.nextAchievement;
    const target = count(goal?.target) || 3;
    const value = count(goal?.current) ?? completedModules;
    document.getElementById('goal-name').textContent = goal?.name || 'Aprendiz constante';
    document.getElementById('goal-description').textContent = goal?.description || 'Completa ' + target + ' módulos para alcanzar esta meta inicial.';
    document.getElementById('goal-count').textContent = (value ?? '—') + ' / ' + target;
    document.getElementById('goal-bar').style.width = Math.min((value ?? 0) / target * 100, 100) + '%';
  }

  // La actividad se presenta como texto, sin interpretar contenido externo como HTML.
  function renderActivity() {
    const list = document.getElementById('activity-list');
    list.replaceChildren();
    const activities = Array.isArray(currentContext.activities) ? currentContext.activities : [];
    const entries = activities.length ? activities.slice(0, 5) : [{ description: 'Todavía no tienes actividad. ¡Comienza tu primera lección!' }];
    entries.forEach((activity) => {
      if (!activity || typeof activity.description !== 'string') return;
      const item = element('li');
      const icons = { lesson: 'book', result: 'trophy', available: 'spark' };
      item.append(createIcon(icons[activity.type] || 'spark'), element('span', '', activity.description));
      list.append(item);
    });
  }

  // Punto de integración para la cuenta y el progreso cuando estén disponibles.
  function render(context = {}) {
    currentContext = context || {};
    const name = typeof currentContext.studentName === 'string' ? currentContext.studentName.trim() : '';
    document.getElementById('account-name').textContent = name || 'Estudiante';
    const heading = document.getElementById('welcome-title');
    heading.replaceChildren(document.createTextNode(name ? '¡Hola, ' + name + '! ' : '¡Hola! '));
    const spark = element('span', '', '✦');
    spark.setAttribute('aria-hidden', 'true');
    heading.append(spark);
    renderModules();
    renderProgress();
    renderActivity();
  }

  // La fecha usa el calendario local del dispositivo.
  const today = new Date();
  const date = document.getElementById('today');
  date.textContent = new Intl.DateTimeFormat('es-EC', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  }).format(today);
  date.dateTime = [today.getFullYear(), String(today.getMonth() + 1).padStart(2, '0'), String(today.getDate()).padStart(2, '0')].join('-');

  // Menús de cuenta y navegación para pantallas pequeñas.
  function closeAccount() {
    accountMenu.hidden = true;
    accountToggle.setAttribute('aria-expanded', 'false');
  }

  function setMobileMenu(open) {
    document.body.classList.toggle('menu-open', open);
    document.querySelector('.sidebar-backdrop').hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    if (open) document.querySelector('.side-nav .active').focus();
  }

  accountToggle.addEventListener('click', () => {
    const open = accountMenu.hidden;
    accountMenu.hidden = !open;
    accountToggle.setAttribute('aria-expanded', String(open));
  });
  menuToggle.addEventListener('click', () => setMobileMenu(!document.body.classList.contains('menu-open')));
  document.querySelector('.sidebar-close').addEventListener('click', () => {
    setMobileMenu(false);
    menuToggle.focus();
  });
  document.querySelector('.sidebar-backdrop').addEventListener('click', () => {
    setMobileMenu(false);
    menuToggle.focus();
  });
  mobileLayout.addEventListener('change', () => setMobileMenu(false));
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.account')) closeAccount();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!accountMenu.hidden) {
      closeAccount();
      accountToggle.focus();
    }
    if (document.body.classList.contains('menu-open')) {
      setMobileMenu(false);
      menuToggle.focus();
    }
  });

  // Una futura navegación puede atender este evento y cancelar el aviso temporal.
  const notices = {
    achievements: ['Mis logros', 'Aquí podrás consultar tus logros cuando esté disponible el sistema de logros.'],
    notifications: ['Notificaciones', 'Aquí aparecerán las notificaciones de tu cuenta cuando estén disponibles.'],
    profile: ['Mi perfil', 'La información de tu perfil estará disponible cuando se conecte la cuenta.'],
    logout: ['Cerrar sesión', 'El cierre de sesión estará disponible cuando se conecte la autenticación.'],
    help: ['Ayuda', 'Elige un módulo para explorar tu recorrido. Tu progreso y actividad aparecerán cuando se conecten las lecciones.'],
    continue: ['Seguir aprendiendo', 'La siguiente lección estará disponible cuando se incorpore el sistema de lecciones.'],
    module: ['Módulo', 'Las lecciones de este módulo todavía no están disponibles.']
  };

  function navigate(destination, moduleId) {
    const selectedModule = modules.find((module) => module.id === moduleId);
    const request = new CustomEvent('vufox:navigate', {
      cancelable: true,
      detail: { destination, moduleId, nextLesson: destination === 'continue' ? currentContext.nextLesson ?? null : null }
    });
    if (!document.dispatchEvent(request)) return;
    const notice = notices[destination];
    if (!notice) return;
    document.getElementById('dialog-title').textContent = selectedModule?.title || notice[0];
    document.getElementById('dialog-message').textContent = notice[1];
    dialog.showModal();
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-destination]');
    if (!trigger) return;
    closeAccount();
    setMobileMenu(false);
    navigate(trigger.dataset.destination, trigger.dataset.moduleId);
  });

  window.VufoxDashboard = { render };
  render(window.VufoxDashboardContext);
})();
