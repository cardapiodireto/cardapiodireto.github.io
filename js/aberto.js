/* "Aberto agora" ou "Fechado · abre amanhã às 18:00" no site da loja, pelo horário que a loja cadastrou.
   Fonte: template/aberto.js. O gerar.py copia para site/js/aberto.js e os sites das lojas carregam este arquivo
   (o mesmo para todas: o navegador guarda e não baixa de novo). Não manda nada pra lugar nenhum. */
(() => {
  const el = document.querySelector('[data-horarios]'); if (!el) return;
  let H; try { H = JSON.parse(el.dataset.horarios); } catch (e) { return; }
  const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'], NOMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const dia = k => { const h = H && H[k]; return Array.isArray(h) && h.length === 2 && h.every(x => /^\d\d:\d\d$/.test(x)) ? h : null; };
  const min = h => +h.slice(0, 2) * 60 + +h.slice(3);
  function status() {
    const n = new Date(), d = n.getDay(), m = n.getHours() * 60 + n.getMinutes(), ontem = dia(DIAS[(d + 6) % 7]), hoje = dia(DIAS[d]);
    if (ontem && min(ontem[1]) < min(ontem[0]) && m < min(ontem[1])) return [1, 'Aberto agora · até ' + ontem[1]];
    if (hoje) {
      const a = min(hoje[0]), f = min(hoje[1]);
      if (m >= a && (f < a || m < f)) return [1, 'Aberto agora · até ' + hoje[1]];
      if (m < a) return [0, 'Fechado · abre hoje às ' + hoje[0]];
    }
    for (let i = 1; i <= 7; i++) { const h = dia(DIAS[(d + i) % 7]); if (h) return [0, 'Fechado · abre ' + (i === 1 ? 'amanhã' : NOMES[(d + i) % 7]) + ' às ' + h[0]]; }
    return null;
  }
  const pinta = () => { const s = status(); if (!s) return; el.textContent = s[1]; el.className = 'agora ' + (s[0] ? 'on' : 'off'); el.hidden = false; };
  pinta(); setInterval(pinta, 60000);
})();
