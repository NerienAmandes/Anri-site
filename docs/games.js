const GAMES = [
  {title: 'Заглушка 1', genre: 'Жанр', status: 'playing'},
  {title: 'Заглушка 2', genre: 'Жанр', status: 'playing'},
  {title: 'Заглушка 3', genre: 'Жанр', status: 'played'},
  {title: 'Заглушка 4', genre: 'Жанр', status: 'planned'},
];
const CATS = [
  {status: 'playing', label: 'Сейчас играю', icon: '▶'},
  {status: 'played', label: 'Уже играла', icon: '✓'},
  {status: 'planned', label: 'Планирую', icon: '◎'},
];
const container = document.getElementById('games-sections');
CATS.forEach(cat => {
  const games = GAMES.filter(g => g.status === cat.status);
  if (!games.length) return;
  const section = document.createElement('div');
  section.className = 'games-section';
  const head = document.createElement('div');
  head.className = 'section-head';
  head.innerHTML = `<span class="section-icon">${cat.icon}</span><span class="section-name">${cat.label}</span><span class="section-line"></span><span class="section-count">${games.length}</span>`;
  const grid = document.createElement('div');
  grid.className = 'games-grid';
  games.forEach(g => {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.innerHTML = `<div class="game-title">${g.title}</div>${g.genre ? `<div class="game-genre">${g.genre}</div>` : ''}<div class="game-badge">${cat.label}</div>`;
    grid.appendChild(card);
  });
  section.appendChild(head);
  section.appendChild(grid);
  container.appendChild(section);
});
