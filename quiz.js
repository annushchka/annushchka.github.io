// Мини-игра «Узнаёшь меня?» — секция собирается динамически перед контактами
(function () {
  var sec = document.createElement('section');
  sec.id = 'quiz';
  sec.style.background = 'var(--panel)';
  sec.innerHTML = '<div class="wrap"><div class="sec-label">Мини-игра</div><h2>Узнаёшь меня <em>в лицо</em>?</h2><div class="quiz" id="quiz-root"></div></div>';
  var cta = document.getElementById('contacts');
  if (cta && cta.parentNode) cta.parentNode.insertBefore(sec, cta);
  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'quiz.css';
  document.head.appendChild(link);

  var Q = [
    { q: 'Сколько раз Анна получала стипендию Правительства РФ?', a: ['Один раз', 'Два раза', 'Три раза'], c: 1 },
    { q: 'Какой конкурс принёс 1 место в номинации «Стихи»?', a: ['«Хрустальные крылья»', '«Лифт в будущее»', '«Родное слово»'], c: 2 },
    { q: 'Сколько полуфиналов «Я — профессионал» за один сезон?', a: ['Один', 'Два', 'Три'], c: 2 },
    { q: 'Какой лагерь стал её школой руководства?', a: ['ЗДОЛ «Берёзка»', 'ЗДОЛ «Орлёнок»', 'ЗДОЛ «Дружба»'], c: 0 },
    { q: 'На чём она играет и что поёт?', a: ['Фортепиано и классика', 'Гитара и народные песни', 'Скрипка и джаз'], c: 1 },
    { q: 'Какой язык она учит ради работы на стыке культур?', a: ['Английский', 'Китайский', 'Немецкий'], c: 1 }
  ];
  var FIN = [
    [0, 'Загляни ещё раз', 'Тут много интересного: прокрути страницу вверх и вернись — со второго круга счёт пойдёт проще.'],
    [3, 'Уже что-то запомнилось', 'Полпути пройдены. Ключи — в разделе «За кадром» и в ленте наград.'],
    [5, 'Почти в точку', 'Пара деталей ускользнула, но главные вещи ты уже держишь в голове.'],
    [6, 'Ты меня знаешь', 'Все шесть — точно! Значит, пора перейти от вопросов к делу: ниже — контакты.']
  ];

  var root = document.getElementById('quiz-root');
  if (!root) return;
  var i = 0, score = 0, asked = false;

  function fin() {
    var r = FIN[0];
    for (var k = 0; k < FIN.length; k++) if (score >= FIN[k][0]) r = FIN[k];
    root.innerHTML = '<div class="quiz-card"><div class="q-score">' + score + ' / 6</div><h3>' + r[1] + '</h3><p>' + r[2] + '</p><div class="q-actions"><a class="btn solid" href="https://vk.ru/ll_annette_ll" target="_blank" rel="noopener">Написать в ВК</a><button class="btn line" id="q-retry">Пройти ещё раз</button></div></div>';
    document.getElementById('q-retry').onclick = function () { i = 0; score = 0; ask(); };
  }

  function ask() {
    if (i >= Q.length) { fin(); return; }
    var q = Q[i];
    root.innerHTML = '<div class="quiz-card"><div class="q-top"><span class="q-num">Вопрос ' + (i + 1) + ' из ' + Q.length + '</span><span class="q-bar"><i style="width:' + (i / Q.length * 100) + '%"></i></span></div><h3>' + q.q + '</h3><div class="q-opts">' + q.a.map(function (t, k) {
      return '<button class="q-opt" data-k="' + k + '">' + t + '</button>';
    }).join('') + '</div></div>';
    root.querySelectorAll('.q-opt').forEach(function (b) {
      b.onclick = function () {
        if (asked) return;
        asked = true;
        var k = +b.getAttribute('data-k'), ok = k === q.c;
        if (ok) score++;
        b.classList.add(ok ? 'ok' : 'bad');
        root.querySelectorAll('.q-opt').forEach(function (x, j) {
          x.disabled = true;
          if (j === q.c) x.classList.add('ok');
        });
        setTimeout(function () { i++; asked = false; ask(); }, 850);
      };
    });
  }

  ask();
})();
