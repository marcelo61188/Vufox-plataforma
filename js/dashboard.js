(() => {
  // Referencias de la interfaz y datos disponibles para esta vista.
  const modules = window.VUFOX_MODULES;
  const grid = document.getElementById('module-grid');
  const accountToggle = document.querySelector('.account-toggle');
  const accountMenu = document.getElementById('account-menu');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileLayout = window.matchMedia('(max-width: 760px)');
  const svgNS = 'http://www.w3.org/2000/svg';
  let currentContext = {};
  let panelTrigger = null;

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
      const card = element('a', 'module-card');
      card.href = './pages/modulos/' + module.id + '.html';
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

  // La identidad local completa el saludo cuando no hay una cuenta conectada.
  function renderIdentity() {
    const profile = window.VufoxProfile.load();
    const accountName = typeof currentContext.studentName === 'string' ? currentContext.studentName.trim() : '';
    const name = accountName || profile.displayName;
    document.getElementById('account-name').textContent = name || 'Estudiante';
    document.getElementById('account-avatar').dataset.avatar = profile.avatarId;
    const heading = document.getElementById('welcome-title');
    heading.replaceChildren(document.createTextNode(name ? '¡Hola, ' + name + '! ' : '¡Hola! '));
    const spark = element('span', '', '✦');
    spark.setAttribute('aria-hidden', 'true');
    heading.append(spark);
  }

  // Punto de integración para la cuenta y el progreso cuando estén disponibles.
  function render(context = {}) {
    currentContext = context || {};
    renderIdentity();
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

  // El parámetro activa el aviso de demostración, sin iniciar una sesión.
  const preview = new URLSearchParams(window.location.search).get('vista') === 'registro';
  document.getElementById('registration-preview').hidden = !preview;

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

  // Los paneles usan diálogos nativos para mantener el foco dentro al abrirse.
  document.querySelectorAll('.side-panel').forEach((panel) => {
    panel.querySelector('[data-close-panel]').addEventListener('click', () => panel.close());
    panel.addEventListener('click', (event) => {
      if (event.target !== panel) return;
      const bounds = panel.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
          event.clientY < bounds.top || event.clientY > bounds.bottom) panel.close();
    });
    panel.addEventListener('close', () => {
      document.body.classList.remove('panel-open');
      if (panelTrigger) {
        const focusTarget = mobileLayout.matches && panelTrigger.closest('.sidebar') ? menuToggle : panelTrigger;
        focusTarget.focus();
      }
      panelTrigger = null;
    });
  });

  function openSidePanel(trigger) {
    const panel = document.getElementById(trigger.dataset.panel);
    if (!panel || typeof panel.showModal !== 'function') return false;
    panelTrigger = trigger;
    panel.showModal();
    document.body.classList.add('panel-open');
    return true;
  }

  // La navegación usa enlaces reales. Una integración futura puede cancelar
  // el evento para abrir el destino mediante su propio sistema de rutas.
  function navigate(trigger) {
    const destination = trigger.dataset.destination;
    const moduleId = trigger.dataset.moduleId;
    const request = new CustomEvent('vufox:navigate', {
      cancelable: true,
      detail: {
        destination,
        moduleId,
        href: trigger.href,
        nextLesson: destination === 'continue' ? currentContext.nextLesson ?? null : null
      }
    });
    return document.dispatchEvent(request);
  }

  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-destination]');
    if (!trigger || event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    closeAccount();
    setMobileMenu(false);
    if (!navigate(trigger)) {
      event.preventDefault();
      return;
    }
    // Si el navegador no admite diálogos, el enlace abre la página provisional.
    if (trigger.dataset.panel && openSidePanel(trigger)) event.preventDefault();
  });

  window.VufoxDashboard = { render };
  render(window.VufoxDashboardContext);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) renderIdentity();
  });
})();
