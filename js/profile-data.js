(() => {
  // El perfil guarda identificadores de catálogo y un nombre visible breve.
  const storageKey = 'vufox.profile.v1';
  const maxNameLength = 32;
  const avatars = Object.freeze({
    monitor: 'Monitor',
    cpu: 'Procesador',
    ram: 'Memoria RAM',
    ssd: 'SSD'
  });

  function normalize(profile) {
    const name = typeof profile?.displayName === 'string' ? profile.displayName.trim() : '';
    const module = window.VUFOX_MODULES.find((item) => item.id === profile?.favoriteModuleId);
    return {
      displayName: name.length <= maxNameLength ? name : '',
      avatarId: Object.hasOwn(avatars, profile?.avatarId) ? profile.avatarId : 'monitor',
      favoriteModuleId: module?.id ?? ''
    };
  }

  // Este adaptador se puede reemplazar al conectar una base de datos.
  function load() {
    try {
      return normalize(JSON.parse(localStorage.getItem(storageKey)));
    } catch {
      return normalize();
    }
  }

  function save(profile) {
    const preferences = normalize(profile);
    localStorage.setItem(storageKey, JSON.stringify(preferences));
    return preferences;
  }

  window.VufoxProfile = { avatars, maxNameLength, load, save };
})();
