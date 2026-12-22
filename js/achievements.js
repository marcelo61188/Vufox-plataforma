(() => {
  const { summarize, describeModule, formatLessons } = window.SoinProgress;
  const badgeList = document.getElementById('badge-list');
  const badgeTemplate = document.getElementById('badge-template');
  const moduleList = document.getElementById('module-progress-list');
  const moduleTemplate = document.getElementById('module-progress-template');

  // Tanto las insignias como el avance por módulo se derivan de los datos del panel.
  function renderBadge(milestone, completed, nextAchievement) {
    const card = badgeTemplate.content.firstElementChild.cloneNode(true);
    const progress = Math.min(completed ?? 0, milestone.target);
    const next = milestone === nextAchievement;
    card.dataset.state = milestone.earned ? 'earned' : next ? 'next' : 'pending';
    card.querySelector('use').setAttribute('href', '#i-' + milestone.icon);
    card.querySelector('h3').textContent = milestone.name;
    card.querySelector('.badge-target').textContent = 'Completa ' + formatLessons(milestone.target) + ' en total.';
    card.querySelector('.track span').style.width = (progress / milestone.target * 100) + '%';

    let status = completed === null ? 'Pendiente de progreso' : progress + ' de ' + milestone.target;
    if (milestone.earned) status = 'Insignia obtenida';
    else if (next && completed !== null) status = 'Siguiente meta · ' + progress + ' de ' + milestone.target;
    card.querySelector('.badge-status').textContent = status;
    return card;
  }

  function renderModule(module) {
    const item = moduleTemplate.content.firstElementChild.cloneNode(true);
    const link = item.querySelector('a');
    link.href = './modulos/' + module.id + '.html';
    link.dataset.moduleId = module.id;
    item.querySelector('use').setAttribute('href', '#i-' + module.icon);
    item.querySelector('strong').textContent = module.title;
    const percentage = module.percent === null ? '' : ' · ' + module.percent + ' %';
    item.querySelector('.module-progress-text').textContent = describeModule(module) + percentage;
    item.querySelector('.track span').style.width = (module.percent ?? 0) + '%';
    return item;
  }

  // La integración puede volver a llamar a render al recibir los datos del estudiante.
  function render(context) {
    const { modules, completed, achievements, earnedCount, nextAchievement } = summarize(context?.moduleProgress);
    document.getElementById('earned-total').textContent = earnedCount === null ? '—' : earnedCount + ' de ' + achievements.length;
    document.getElementById('achievements-status').textContent = completed === null
      ? 'El avance aparecerá cuando haya datos de todas tus lecciones.'
      : 'Estas insignias se desbloquean al completar lecciones de cualquier módulo.';
    badgeList.replaceChildren(...achievements.map((milestone) => renderBadge(milestone, completed, nextAchievement)));
    moduleList.replaceChildren(...modules.map(renderModule));
  }

  window.SoinAchievements = { render };
  render(window.VufoxDashboardContext);
})();
