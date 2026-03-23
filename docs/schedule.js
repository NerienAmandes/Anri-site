const STREAM_DAYS = [
  {day: 'Пятница', time: '19:00', maybe: false},
  {day: 'Суббота', time: '18:00', maybe: false},
  {day: 'Воскресенье', time: '~18:00', maybe: true},
];
const OFF_DAYS = ['Понедельник', 'Вторник', 'Среда', 'Четверг'];
const NOTE = 'Расписание плавающее — огонь не ждёт расписания. Следи за анонсами. ⟡';

const container = document.getElementById('schedule-table');
const noteEl = document.getElementById('schedule-note-text');
if (noteEl) noteEl.textContent = NOTE;
if (container) {
  const wrap = document.createElement('div');
  wrap.className = 'v3-wrap';
  const left = document.createElement('div');
  left.className = 'v3-col';
  left.innerHTML = '<div class="v3-col-title">🔥 Стримлю</div>';
  STREAM_DAYS.forEach(d => {
    const item = document.createElement('div');
    item.className = 'v3-item';
    item.innerHTML = `<div class="v3-line"><div class="v3-circle${d.maybe ? ' maybe' : ''}"></div></div><div><div class="v3-day">${d.day}</div><div class="v3-time${d.maybe ? ' muted' : ''}">${d.time}${d.maybe ? ' · иногда' : ''}</div></div>`;
    left.appendChild(item);
  });
  const right = document.createElement('div');
  right.className = 'v3-col';
  right.innerHTML = '<div class="v3-col-title">🌑 Отдыхаю</div>';
  OFF_DAYS.forEach(d => {
    const item = document.createElement('div');
    item.className = 'v3-item off';
    item.innerHTML = `<div class="v3-line"><div class="v3-circle off"></div></div><div><div class="v3-day">${d}</div></div>`;
    right.appendChild(item);
  });
  wrap.appendChild(left);
  wrap.appendChild(right);
  container.appendChild(wrap);
}
