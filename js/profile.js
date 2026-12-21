(() => {
  const { avatars, maxNameLength, load, save } = window.VufoxProfile;
  const modules = window.VUFOX_MODULES;
  const form = document.getElementById('profile-form');
  const nameInput = document.getElementById('display-name');
  const moduleInput = document.getElementById('favorite-module');
  const avatarOptions = document.getElementById('avatar-options');
  const status = document.getElementById('profile-status');

  // Los controles y sus etiquetas se generan desde los catálogos compartidos.
  function addAvatarOption(id, title) {
    const label = document.createElement('label');
    label.className = 'avatar-choice';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'avatar';
    input.value = id;
    const art = document.createElement('span');
    art.className = 'avatar-art';
    art.dataset.avatar = id;
    art.setAttribute('aria-hidden', 'true');
    const caption = document.createElement('span');
    caption.textContent = title;
    label.append(input, art, caption);
    avatarOptions.append(label);
  }

  function readForm() {
    return {
      displayName: nameInput.value.trim(),
      avatarId: form.elements.avatar.value,
      favoriteModuleId: moduleInput.value
    };
  }

  function renderPreview(profile) {
    document.getElementById('preview-avatar').dataset.avatar = profile.avatarId;
    document.getElementById('preview-name').textContent = profile.displayName || 'Estudiante';
    const module = modules.find((item) => item.id === profile.favoriteModuleId);
    document.getElementById('preview-interest').hidden = !module;
    document.getElementById('preview-module').textContent = module?.title ?? '';
  }

  // Primero se cargan las preferencias y luego se habilita el formulario.
  Object.entries(avatars).forEach(([id, title]) => addAvatarOption(id, title));
  modules.forEach(({ id, title }) => moduleInput.add(new Option(title, id)));
  const profile = load();
  nameInput.maxLength = maxNameLength;
  nameInput.value = profile.displayName;
  moduleInput.value = profile.favoriteModuleId;
  form.elements.avatar.value = profile.avatarId;
  renderPreview(profile);

  form.addEventListener('input', () => {
    status.textContent = '';
    renderPreview(readForm());
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    try {
      const saved = save(readForm());
      nameInput.value = saved.displayName;
      renderPreview(saved);
      window.SoinStudentLayout.renderAccount();
      status.dataset.state = 'saved';
      status.textContent = 'Cambios guardados en este navegador.';
    } catch {
      status.dataset.state = 'error';
      status.textContent = 'El navegador bloqueó el guardado de tus cambios.';
    }
  });

  document.getElementById('profile-editor').hidden = false;
})();
