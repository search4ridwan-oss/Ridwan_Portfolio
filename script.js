const chips = Array.from(document.querySelectorAll('[data-filter]'));
const cards = Array.from(document.querySelectorAll('[data-project]'));

function setActiveChip(value){
  chips.forEach(c => c.dataset.active = (c.dataset.filter === value).toString());
}

function filterProjects(value){
  cards.forEach(card => {
    const tags = (card.dataset.tags || '').split(',').map(s=>s.trim());
    const matches = value === 'all' || tags.includes(value);
    card.style.display = matches ? '' : 'none';
  });
}

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    const value = chip.dataset.filter;
    setActiveChip(value);
    filterProjects(value);
  });
});

// Case study navigation helpers
function openCase(projectId){
  window.location.href = `case-${projectId}.html`;
}

// Global click handling for project cards
cards.forEach(card => {
  card.addEventListener('click', () => openCase(card.dataset.project));
});

