    // La interfaz no envía ni almacena credenciales. Aquí se podrá conectar
    // la autenticación cuando exista la base de datos.
    // Pestañas: sincronizan la opción seleccionada con su formulario.
    const tabs = [...document.querySelectorAll('[role="tab"]')];
    const panels = [...document.querySelectorAll('[role="tabpanel"]')];

    // Muestra un panel y oculta el otro, manteniendo accesibilidad por teclado.
    function selectTab(selected) {
      tabs.forEach((tab) => {
        const active = tab === selected;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        panel.hidden = panel.id !== selected.getAttribute('aria-controls');
      });
    }

    // El menú de cuenta abre directamente la pestaña de registro.
    if (new URLSearchParams(window.location.search).get('tab') === 'registro') {
      selectTab(document.getElementById('register-tab'));
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(tab));
      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          const direction = event.key === 'ArrowRight' ? 1 : -1;
          const next = tabs[(index + direction + tabs.length) % tabs.length];
          selectTab(next);
          next.focus();
        }
      });
    });

    // Control para mostrar u ocultar la contraseña sin enviarla.
    document.querySelectorAll('.toggle-password').forEach((button) => {
      button.addEventListener('click', () => {
        const input = document.getElementById(button.getAttribute('aria-controls'));
        const showing = input.type === 'password';
        input.type = showing ? 'text' : 'password';
        button.textContent = showing ? 'Ocultar' : 'Mostrar';
        button.setAttribute('aria-pressed', String(showing));
      });
    });

    // Punto de integración del registro. Cuando exista el servicio de
    // autenticación, sustituir esta vista previa por el registro real y
    // continuar al panel tras confirmar una sesión válida.
    function openRegistrationPreview(form) {
      form.reset();
      window.location.assign('./dashboard.html?vista=registro');
    }

    // Validación local para los dos formularios de acceso.
    panels.forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }
        if (form.id === 'register-panel') {
          openRegistrationPreview(form);
          return;
        }
        document.getElementById('login-notice').hidden = false;
      });
      form.querySelectorAll('input[required]').forEach((input) => {
        input.addEventListener('input', () => {
          if (input.validity.typeMismatch) {
            input.setCustomValidity('Escribe un correo electrónico válido.');
          } else {
            input.setCustomValidity('');
          }
        });
      });
    });
