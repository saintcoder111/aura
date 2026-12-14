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

var form = document.getElementById('book');
var note = document.getElementById('book-note');
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (!EMAIL) {
      note.textContent = 'Онлайн-заявка пока не подключена. Забронируйте по телефону ' + PHONE + '.';
      return;
    }
    var d = new FormData(form);
    var body = ['Имя: ' + d.get('name'), 'Телефон: ' + d.get('phone'), 'Дата: ' + d.get('date'), 'Время: ' + d.get('time'), 'Гостей: ' + d.get('guests'), 'Зона: ' + d.get('zone'), 'Комментарий: ' + (d.get('comment') || '-')].join('\n');
    location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Бронь стола: ' + d.get('date') + ' ' + d.get('time')) + '&body=' + encodeURIComponent(body);
    note.textContent = 'Открылась почтовая программа с готовым письмом. Заявка уйдёт, когда вы отправите письмо.';
  });
}
