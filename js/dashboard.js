(() => {
  // Referencias de la interfaz y datos disponibles para esta vista.
  const { count, summarize, describeModule, formatLessons } = window.SoinProgress;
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

  // Cada tarjeta puede solicitar su destino cuando exista la sección del módulo.
  function renderModules(modules) {
    grid.replaceChildren();
    modules.forEach((module) => {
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
      const progress = describeModule(module);
      const duration = module.minutes === null ? '' : ' · ' + module.minutes + ' min';
      copy.append(element('span', 'module-meta', progress + duration));
      heading.append(icon, copy);
      const track = element('span', 'track');
      const bar = element('span');
      bar.style.width = (module.percent ?? 0) + '%';
      track.append(bar);
      card.append(heading, track);
      grid.append(card);
    });
  }

  // El resumen se calcula a partir de las lecciones disponibles de todos los módulos.
  function renderProgress({ total, completed, percent, earnedCount, nextAchievement }) {
    const ring = document.getElementById('progress-ring');
    ring.style.setProperty('--progress', (percent ?? 0) + '%');
    ring.setAttribute('aria-label', percent === null ? 'Progreso sin datos' : percent + ' por ciento completado');
    document.getElementById('progress-percent').textContent = percent === null ? '—' : percent + '%';
    document.getElementById('completed-lessons').textContent = completed ?? '—';
    const totalLabel = document.getElementById('total-lessons');
    totalLabel.hidden = total === null;
    totalLabel.textContent = total === null ? '' : 'de ' + total;
    document.getElementById('achievement-count').textContent = earnedCount ?? '—';
    document.getElementById('streak-count').textContent = count(currentContext.streakDays) ?? '—';

    // La próxima meta se elige del mismo catálogo de Mis logros.
    document.getElementById('goal-title').textContent = nextAchievement ? 'Tu próximo logro' : 'Tus logros';
    document.getElementById('goal-progress').hidden = !nextAchievement;
    document.getElementById('goal-name').textContent = nextAchievement?.name ?? 'Alcanzaste todos los logros';
    document.getElementById('goal-description').textContent = nextAchievement
      ? 'Completa ' + formatLessons(nextAchievement.target) + ' en total.'
      : 'Consulta tus insignias en Mis logros.';
    if (nextAchievement) {
      document.getElementById('goal-count').textContent = (completed ?? '—') + ' de ' + nextAchievement.target;
      document.getElementById('goal-bar').style.width = ((completed ?? 0) / nextAchievement.target * 100) + '%';
    }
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
    const progress = summarize(currentContext.moduleProgress);
    renderModules(progress.modules);
    renderProgress(progress);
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
