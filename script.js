/* Бронь: письмо формируется в почтовой программе гостя и уходит на EMAIL. */
var EMAIL = 'waynoway068@gmail.com';
var PHONE = '+7 991 640-43-33';

/* Фото и логотип, загруженные в корень репозитория. Когда файлы лежат в images/ под именами из index.html, этот блок можно удалить. */
var PHOTOS = {
  'images/entrance.jpg': 'XXXL%20(1).webp',
  'images/hall.jpg': 'image%20(1).jpg',
  'images/sofas.jpg': 'image%20(2).jpg',
  'images/stone-wall.jpg': 'image%20(3).jpg'
};
document.querySelectorAll('.frame img').forEach(function (img) {
  var key = img.getAttribute('src');
  if (PHOTOS[key]) img.setAttribute('src', PHOTOS[key]);
});

var hero = document.querySelector('.hero-photo img');
if (hero) {
  hero.setAttribute('src', 'XXXL.webp');
  hero.setAttribute('alt', 'Ресторан «Аура»');
  var heroCap = document.querySelector('.hero-photo figcaption');
  if (heroCap) heroCap.textContent = 'Ресторан «Аура», Коммунарка.';
}

document.querySelectorAll('.logo img').forEach(function (img) {
  img.setAttribute('src', 'S.webp');
  img.setAttribute('alt', '');
  img.hidden = false;
});

document.querySelectorAll('.frame img').forEach(function (img) {
  function miss() { img.closest('.frame').classList.add('no-photo'); }
  function ok() { img.closest('.frame').classList.remove('no-photo'); }
  if (img.complete && img.naturalWidth === 0) miss();
  img.addEventListener('error', miss);
  img.addEventListener('load', ok);
});

document.querySelectorAll('.logo img').forEach(function (img) {
  function miss() { img.hidden = true; }
  img.addEventListener('error', miss);
});

document.querySelectorAll('[data-zone]').forEach(function (a) {
  a.addEventListener('click', function () {
    var sel = document.getElementById('zone');
    if (sel) sel.value = a.getAttribute('data-zone');
  });
});

var links = document.querySelectorAll('.index a');
if ('IntersectionObserver' in window && links.length) {
  var io = new IntersectionObserver(function (items) {
    items.forEach(function (it) {
      if (it.isIntersecting) {
        links.forEach(function (l) {
          l.removeAttribute('aria-current');
          if (l.getAttribute('href') === '#' + it.target.id) l.setAttribute('aria-current', 'true');
        });
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('.zone').forEach(function (z) { io.observe(z); });
}

/* Политика в подвале */
var foot = document.querySelector('.foot');
if (foot) {
  var pl = document.createElement('a');
  pl.href = 'privacy.html';
  pl.textContent = 'Политика обработки персональных данных';
  pl.style.textDecoration = 'underline';
  foot.appendChild(pl);
}

var form = document.getElementById('book');
var note = document.getElementById('book-note');

if (form) {
  /* Согласие на обработку ПДн: чекбокс перед кнопкой */
  var consent = document.createElement('label');
  consent.className = 'full consent';
  consent.style.cssText = 'display:flex;gap:12px;align-items:flex-start;font-size:14px;color:var(--muted)';
  consent.innerHTML = '<input type="checkbox" name="consent" required style="width:22px;min-height:22px;height:22px;margin:2px 0 0;flex:none"><span>Я даю <a href="privacy.html#consent" target="_blank" rel="noopener" style="display:inline;min-height:0;text-decoration:underline;color:var(--soft)">согласие на обработку персональных данных</a> и ознакомлен(а) с <a href="privacy.html#policy" target="_blank" rel="noopener" style="display:inline;min-height:0;text-decoration:underline;color:var(--soft)">политикой обработки персональных данных</a></span>';
  var submitBtn = form.querySelector('button[type=submit]');
  form.insertBefore(consent, submitBtn);

  var dateInput = form.elements.date;
  dateInput.type = 'text';
  dateInput.placeholder = 'дд.мм.гггг';
  dateInput.setAttribute('inputmode', 'numeric');
  dateInput.setAttribute('maxlength', '10');
  dateInput.setAttribute('autocomplete', 'off');

  function checkDate() {
    var v = dateInput.value;
    var m = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(v);
    var msg = 'Введите дату в формате дд.мм.гггг';
    if (m) {
      var d = new Date(+m[3], +m[2] - 1, +m[1]);
      var real = d.getFullYear() === +m[3] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[1];
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      if (!real) msg = 'Такой даты нет в календаре';
      else if (d < today) msg = 'Дата не может быть в прошлом';
      else msg = '';
    }
    dateInput.setCustomValidity(msg);
  }
  dateInput.addEventListener('input', function () {
    var digits = dateInput.value.replace(/\D/g, '').slice(0, 8);
    var out = digits;
    if (digits.length > 4) out = digits.slice(0, 2) + '.' + digits.slice(2, 4) + '.' + digits.slice(4);
    else if (digits.length > 2) out = digits.slice(0, 2) + '.' + digits.slice(2);
    dateInput.value = out;
    checkDate();
  });
  checkDate();

  var timeInput = form.elements.time;
  var timeSel = document.createElement('select');
  timeSel.name = 'time';
  timeSel.required = true;
  var first = document.createElement('option');
  first.value = '';
  first.textContent = 'Выберите';
  timeSel.appendChild(first);
  for (var i = 0; i < 30; i++) {
    var mins = (11 * 60 + i * 30) % (24 * 60);
    var hh = ('0' + Math.floor(mins / 60)).slice(-2);
    var mm = ('0' + (mins % 60)).slice(-2);
    var o = document.createElement('option');
    o.value = o.textContent = hh + ':' + mm;
    timeSel.appendChild(o);
  }
  timeInput.parentNode.replaceChild(timeSel, timeInput);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    checkDate();
    if (!form.reportValidity()) return;
    if (!EMAIL) {
      note.textContent = 'Онлайн-заявка пока не подключена. Забронируйте по телефону ' + PHONE + '.';
      return;
    }
    var d = new FormData(form);
    var body = ['Имя: ' + d.get('name'), 'Телефон: ' + d.get('phone'), 'Дата: ' + d.get('date'), 'Время: ' + d.get('time'), 'Гостей: ' + d.get('guests'), 'Зона: ' + d.get('zone'), 'Комментарий: ' + (d.get('comment') || '-'), 'Согласие на обработку ПДн: да, ' + new Date().toLocaleString('ru-RU')].join('\n');
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Бронь стола: ' + d.get('date') + ' ' + d.get('time')) + '&body=' + encodeURIComponent(body);
    note.textContent = 'Открылась почтовая программа с готовым письмом. Заявка уйдёт, когда вы отправите письмо.';
  });
}
