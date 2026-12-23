(() => {
  const input = document.querySelector('#projectSearch');
  if (!input) return;
  const cards = [...document.querySelectorAll('.catalog-item')];
  const buttons = [...document.querySelectorAll('.filter')];
  const result = document.querySelector('#resultsCount');
  const empty = document.querySelector('#empty');
  let category = 'Todos';
  const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function update() {
    const term = normalize(input.value.trim());
    let count = 0;
    cards.forEach(card => {
      const visible = (category === 'Todos' || card.dataset.category === category) && normalize(card.textContent).includes(term);
      card.hidden = !visible;
      if (visible) count++;
    });
    result.textContent = `${count} ${count === 1 ? 'trabajo' : 'trabajos'}`;
    empty.hidden = count !== 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.category;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    update();
  }));
  input.addEventListener('input', update);
  update();
})();
