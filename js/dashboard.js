(() => {
  // Referencias de la interfaz y datos disponibles para esta vista.
  const modules = window.VUFOX_MODULES;
  const grid = document.getElementById('module-grid');
  const svgNS = 'http://www.w3.org/2000/svg';
  let currentContext = {};

  // Los iconos se reutilizan desde la biblioteca del diseño compartido.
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
      copy.append(element('span', 'module-description', module.description));
      const lessons = progress.total === null ? 'Lecciones por definir' : progress.total + ' lecciones';
      const duration = progress.minutes === null ? 'Duración por definir' : progress.minutes + ' min';
      copy.append(element('span', 'module-meta', lessons + ' · ' + duration));
      heading.append(icon, copy);
      const track = element('span', 'track');
      const bar = element('span');
      bar.style.width = (progress.percent ?? 0) + '%';
      track.append(bar);
      const progressText = progress.percent === null ? 'Progreso sin datos' : progress.percent + '% completado';
      card.setAttribute('aria-label', module.title + '. ' + module.description + ' ' + lessons + '. ' + duration + '. ' + progressText);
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
    const name = window.SoinStudentLayout.renderAccount(currentContext);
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

  window.VufoxDashboard = { render };
  render(window.VufoxDashboardContext);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) renderIdentity();
  });
})();
