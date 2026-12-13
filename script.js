/* Бронь: письмо формируется в почтовой программе гостя. Укажите email ресторана в EMAIL. */
var EMAIL = '';
var PHONE = '+7 991 640-43-33';

document.querySelectorAll('.frame img').forEach(function (img) {
  function miss() { img.closest('.frame').classList.add('no-photo'); }
  if (img.complete && img.naturalWidth === 0) miss();
  img.addEventListener('error', miss);
});

document.querySelectorAll('.logo img').forEach(function (img) {
  function miss() { img.hidden = true; }
  if (img.complete && img.naturalWidth === 0) miss();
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
