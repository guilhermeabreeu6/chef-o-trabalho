(function () {
  // Telas: só a tela atual aparece (#inicio, #sei, #legado)
  var views = document.querySelectorAll('.view');
  function show(id, focus) {
    var found = false;
    views.forEach(function (v) {
      var on = v.id === 'v-' + id;
      v.classList.toggle('is-active', on);
      if (on) found = true;
    });
    if (!found) return show('inicio', focus);
    if (focus) {
      var h = document.querySelector('#v-' + id + ' h1');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () {
    show(location.hash.replace('#', '') || 'inicio', true);
  });
  show(location.hash.replace('#', '') || 'inicio', false);

  // Seletor "Escolha o seu caso"
  var answers = {
    novo: 'Seu pedido é feito no <strong>SEI</strong>. Use o botão <a href="#sei">Começar meu pedido no SEI</a>, no topo desta página.',
    antigo: 'Pedidos abertos <strong>antes de 14/09/2026</strong> continuam no sistema anterior. Use o link <a href="#legado">Acompanhar pedido aberto antes de 14/09/2026</a>, no fim da página.',
    presencial: 'Vá ao <strong>Resolve Palmas</strong>. Lá uma pessoa ajuda você a abrir o pedido no SEI. (Endereço e horário omitidos neste protótipo.)'
  };
  var out = document.getElementById('caso-resposta');
  document.querySelectorAll('input[name="caso"]').forEach(function (r) {
    r.addEventListener('change', function () {
      if (out) out.innerHTML = answers[r.value];
    });
  });

  // Modo critérios (só existe no protótipo)
  var t = document.getElementById('toggle-crit');
  if (t) {
    t.addEventListener('change', function () {
      document.body.classList.toggle('show-crit', t.checked);
    });
    if (/[?&]crit=1/.test(location.search)) {
      t.checked = true;
      document.body.classList.add('show-crit');
    }
  }
})();
