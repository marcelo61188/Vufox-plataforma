(() => {
  // Las rutas se resuelven desde este archivo, incluso al abrir páginas anidadas o locales.
  const root = new URL('../', document.currentScript.src);
  const workspace = document.querySelector('.workspace');
  const { studentSection } = document.body.dataset;

  // Las páginas aportan su propio contenido principal. Aquí se comparten los iconos, el menú y los diálogos.
  function layoutFragment(markup) {
    const template = document.createElement('template');
    template.innerHTML = markup;
    template.content.querySelectorAll('a[href], img[src]').forEach((element) => {
      const attribute = element.localName === 'a' ? 'href' : 'src';
      element.setAttribute(attribute, new URL(element.getAttribute(attribute), root).href);
    });
    return template.content;
  }

  document.body.prepend(layoutFragment(`
  <svg class="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="i-home" viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/></symbol>
    <symbol id="i-trophy" viewBox="0 0 24 24"><path d="M8 3h8v6a4 4 0 0 1-8 0zM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 2v5m-4 3h8m-7-3h6"/></symbol>
    <symbol id="i-bell" viewBox="0 0 24 24"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9m-9 12a3 3 0 0 0 6 0"/></symbol>
    <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></symbol>
    <symbol id="i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3h.01"/></symbol>
    <symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
    <symbol id="i-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h16m-6-6 6 6-6 6"/></symbol>
    <symbol id="i-book" viewBox="0 0 24 24"><path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v13"/></symbol>
    <symbol id="i-brain" viewBox="0 0 24 24"><path d="M12 5a4 4 0 0 0-7 2 4 4 0 0 0-2 7 4 4 0 0 0 5 5 4 4 0 0 0 4 2zm0 0a4 4 0 0 1 7 2 4 4 0 0 1 2 7 4 4 0 0 1-5 5 4 4 0 0 1-4 2M7 10l2 2m8-2-2 2"/></symbol>
    <symbol id="i-scale" viewBox="0 0 24 24"><path d="M12 3v17m-5 1h10M4 7h16M6 7l-4 8h8zm12 0-4 8h8z"/></symbol>
    <symbol id="i-monitor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-5 0h10"/></symbol>
    <symbol id="i-tool" viewBox="0 0 24 24"><path d="M14 6a5 5 0 0 0-6 7l-5 5 3 3 6-6a5 5 0 0 0 7-6l-3 3-4-4z"/></symbol>
    <symbol id="i-network" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="2" y="16" width="6" height="5" rx="1"/><rect x="16" y="16" width="6" height="5" rx="1"/><path d="M12 8v4m-7 4v-4h14v4"/></symbol>
    <symbol id="i-headset" viewBox="0 0 24 24"><path d="M4 13v-2a8 8 0 0 1 16 0v2m-16 0h3v6H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 1-2zm16 0h-3v6h2a2 2 0 0 0 2-2v-2a2 2 0 0 0-1-2zm0 6c0 2-3 3-7 3"/></symbol>
    <symbol id="i-chat" viewBox="0 0 24 24"><path d="M21 11a8 8 0 0 1-8 8H8l-5 3v-6a8 8 0 1 1 18-5zM8 11h.01m4 0h.01m4 0h.01"/></symbol>
    <symbol id="i-flame" viewBox="0 0 24 24"><path d="M12 22c-5 0-8-3-8-8 0-4 3-7 6-10 0 4 2 5 3 6 2-2 3-5 3-8 3 4 5 8 5 12 0 5-4 8-9 8z"/></symbol>
    <symbol id="i-spark" viewBox="0 0 24 24"><path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/></symbol>
    <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
  </svg>
  `));
  workspace.before(layoutFragment(`
    <aside class="sidebar" id="sidebar" aria-label="Menú principal">
      <button class="sidebar-close icon-button" type="button" aria-label="Cerrar menú"><svg class="icon"><use href="#i-close"/></svg></button>
      <a class="sidebar-brand" href="./dashboard.html" data-destination="home" aria-label="Soin, inicio">
        <span class="sidebar-mark"><img src="./assets/images/logo.jpg" alt=""></span>
        <span><strong>Soin</strong><small>Soporte informático</small></span>
      </a>
      <p class="nav-caption">Menú principal</p>
      <nav class="side-nav" aria-label="Secciones">
        <a class="nav-item" href="./dashboard.html" data-destination="home" data-section="home"><svg class="icon"><use href="#i-home"/></svg>Inicio</a>
        <a class="nav-item" href="./dashboard.html#modules-title" data-destination="modules" data-section="modules"><svg class="icon"><use href="#i-book"/></svg>Módulos</a>
        <a class="nav-item" href="./pages/mis-logros.html" data-destination="achievements" data-section="achievements"><svg class="icon"><use href="#i-trophy"/></svg>Mis logros</a>
        <a class="nav-item" href="./pages/chatbot.html" data-destination="chatbot" data-section="chatbot" data-panel="chatbot-panel" aria-haspopup="dialog" aria-controls="chatbot-panel"><svg class="icon"><use href="#i-chat"/></svg>Chatbot</a>
        <a class="nav-item" href="./pages/notificaciones.html" data-destination="notifications" data-section="notifications" data-panel="notifications-panel" aria-haspopup="dialog" aria-controls="notifications-panel"><svg class="icon"><use href="#i-bell"/></svg>Notificaciones</a>
        <a class="nav-item" href="./pages/mi-perfil.html" data-destination="profile" data-section="profile"><svg class="icon"><use href="#i-user"/></svg>Mi perfil</a>
        <a class="nav-item" href="./pages/ayuda.html" data-destination="help" data-section="help"><svg class="icon"><use href="#i-help"/></svg>Ayuda</a>
      </nav>
      <div class="motivation">
        <span class="motivation-icon"><svg class="icon"><use href="#i-spark"/></svg></span>
        <div><strong>Más que aprender, entender</strong></div>
      </div>
    </aside>
    <button class="sidebar-backdrop" type="button" aria-label="Cerrar menú" hidden></button>
  `));
  workspace.prepend(layoutFragment(`
      <header class="dashboard-header">
        <div class="header-start">
          <button class="menu-toggle icon-button" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="sidebar"><svg class="icon"><use href="#i-menu"/></svg></button>
          <nav class="breadcrumb" aria-label="Ubicación actual"><a href="./dashboard.html">Inicio</a><span aria-hidden="true">/</span><strong aria-current="page"></strong></nav>
        </div>
        <div class="header-actions">
          <a class="icon-button notification-button" href="./pages/notificaciones.html" data-destination="notifications" data-panel="notifications-panel" aria-label="Notificaciones" aria-haspopup="dialog" aria-controls="notifications-panel"><svg class="icon"><use href="#i-bell"/></svg></a>
          <div class="account">
            <button class="account-toggle" type="button" aria-expanded="false" aria-controls="account-menu">
              <span class="avatar avatar-art" id="account-avatar" data-avatar="fox" aria-hidden="true"></span>
              <span class="account-text"><strong id="account-name">Estudiante</strong></span>
              <svg class="icon chevron"><use href="#i-chevron"/></svg>
            </button>
            <div class="account-menu" id="account-menu" hidden>
              <a href="./pages/mi-perfil.html" data-destination="profile">Mi perfil</a>
              <a href="./index.html?tab=registro" data-destination="logout">Cerrar sesión</a>
            </div>
          </div>
        </div>
      </header>
  `));
  document.body.append(layoutFragment(`
  <dialog class="side-panel" id="notifications-panel" aria-labelledby="notifications-title">
    <div class="panel-layout">
      <header class="panel-header">
        <h2 id="notifications-title"><svg class="icon" aria-hidden="true"><use href="#i-bell"/></svg>Notificaciones</h2>
        <button class="panel-close" type="button" data-close-panel aria-label="Cerrar notificaciones" autofocus><svg class="icon" aria-hidden="true"><use href="#i-close"/></svg></button>
      </header>
      <div class="panel-empty">
        <span class="panel-empty-icon"><svg class="icon" aria-hidden="true"><use href="#i-bell"/></svg></span>
        <p>Todavía no hay notificaciones.</p>
      </div>
    </div>
  </dialog>

  <dialog class="side-panel" id="chatbot-panel" aria-labelledby="chatbot-title">
    <div class="panel-layout">
      <header class="panel-header">
        <h2 id="chatbot-title"><svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg>Chatbot</h2>
        <button class="panel-close" type="button" data-close-panel aria-label="Cerrar chatbot" autofocus><svg class="icon" aria-hidden="true"><use href="#i-close"/></svg></button>
      </header>
      <div class="panel-empty">
        <span class="panel-empty-icon"><svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg></span>
        <p>El chatbot aún no está disponible.</p>
      </div>
    </div>
  </dialog>
  `));

  // Resalta la sección de la página y usa su título en la ruta de navegación.
  const breadcrumb = document.querySelector('.breadcrumb');
  breadcrumb.querySelector('strong').textContent = document.title.split(' | ')[0];
  const sectionLinks = document.querySelectorAll('.side-nav [data-section]');
  function highlightSection() {
    const section = studentSection === 'home' && window.location.hash === '#modules-title' ? 'modules' : studentSection;
    sectionLinks.forEach((link) => {
      const active = link.dataset.section === section;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', section === 'modules' ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    });
  }
  highlightSection();
  window.addEventListener('hashchange', highlightSection);

  const accountToggle = document.querySelector('.account-toggle');
  const accountMenu = document.getElementById('account-menu');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileLayout = window.matchMedia('(max-width: 760px)');
  let accountContext = {};
  let panelTrigger = null;

  // Usa las preferencias locales mientras la cuenta no esté conectada.
  function renderAccount(context = accountContext) {
    accountContext = context;
    const profile = window.VufoxProfile.load();
    const accountName = typeof context.studentName === 'string' ? context.studentName.trim() : '';
    const name = accountName || profile.displayName;
    document.getElementById('account-name').textContent = name || 'Estudiante';
    document.getElementById('account-avatar').dataset.avatar = profile.avatarId;
    return name;
  }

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
    if (open) (document.querySelector('.side-nav .active') ?? document.querySelector('.side-nav a')).focus();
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
        nextLesson: destination === 'continue' ? accountContext.nextLesson ?? null : null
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

  window.SoinStudentLayout = { renderAccount };
  renderAccount();
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) renderAccount();
  });
})();
