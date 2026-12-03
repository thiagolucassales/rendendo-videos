/* Calculadoras Altíssimo Capital · script único. Uso: <div class="ac-calc" data-calc="venda"></div><script src="altissimo-calc.js"></script> */
(function(){if(document.getElementById('ac-calc-css'))return;var s=document.createElement('style');s.id='ac-calc-css';s.textContent="/* Calculadoras Altíssimo Capital · tudo prefixado com .ac- para não brigar com o CSS do site */\n.ac-root{--ac-bg:#0d0d0d;--ac-card:#161514;--ac-card2:#1f1c14;--ac-line:#2a2724;--ac-gold:#d4af5a;--ac-gold2:#f1d48a;--ac-txt:#f2e9d8;--ac-mut:#a9a190;--ac-dim:#8f887c;--ac-neg:#c4bdaf;\n  font-family:var(--body,'Poppins'),system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:var(--ac-bg);color:var(--ac-txt);\n  padding:28px 20px 24px;border-radius:18px;max-width:1080px;margin:0 auto;box-sizing:border-box;line-height:1.45;-webkit-font-smoothing:antialiased}\n.ac-root *,.ac-root *::before,.ac-root *::after{box-sizing:border-box}\n.ac-eyebrow{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--ac-gold);font-weight:600;margin:0 0 6px}\n.ac-title{font-size:clamp(22px,4vw,30px);font-weight:700;margin:0 0 6px;line-height:1.2}\n.ac-title em{font-style:normal;color:var(--ac-gold)}\n.ac-sub{color:var(--ac-mut);font-size:14.5px;margin:0 0 22px;max-width:720px}\n.ac-grid{display:grid;grid-template-columns:minmax(260px,330px) 1fr;gap:18px;align-items:start}\n@media (max-width:820px){.ac-grid{grid-template-columns:1fr}}\n.ac-panel{background:var(--ac-card);border:1px solid var(--ac-line);border-radius:14px;padding:18px}\n.ac-field{margin:0 0 16px}\n.ac-field:last-child{margin-bottom:0}\n.ac-label{display:flex;justify-content:space-between;gap:8px;font-size:13px;color:var(--ac-mut);margin:0 0 7px;font-weight:500}\n.ac-label b{color:var(--ac-gold2);font-weight:600;white-space:nowrap}\n.ac-select,.ac-num{width:100%;background:#0d0d0d;color:var(--ac-txt);border:1px solid #3d3a36;border-radius:10px;padding:11px 12px;font:inherit;font-size:16px;min-height:44px;outline:none;appearance:none;-webkit-appearance:none}\n.ac-select{background-image:linear-gradient(45deg,transparent 50%,#d4af37 50%),linear-gradient(135deg,#d4af37 50%,transparent 50%);background-position:calc(100% - 18px) 50%,calc(100% - 13px) 50%;background-size:5px 5px;background-repeat:no-repeat;padding-right:34px}\n.ac-select:focus,.ac-num:focus{border-color:var(--ac-gold)}\n.ac-hint{font-size:13px;color:var(--ac-dim);margin-top:6px}\n.ac-hint b{color:var(--ac-mut);font-weight:500}\n.ac-range{width:100%;accent-color:var(--ac-gold);height:28px;margin:0;cursor:pointer}\n.ac-seg{display:grid;grid-template-columns:1fr 1fr;background:#0d0d0d;border:1px solid #3d3a36;border-radius:10px;padding:3px;gap:3px}\n.ac-seg button{font:inherit;font-size:13.5px;border:0;border-radius:8px;padding:9px 6px;background:transparent;color:var(--ac-mut);cursor:pointer}\n.ac-seg button.on{background:var(--ac-gold);color:#0d0d0d;font-weight:600}\n.ac-adv{margin-top:16px;border-top:1px solid var(--ac-line);padding-top:12px}\n.ac-adv summary{cursor:pointer;font-size:13px;color:var(--ac-gold);list-style:none;font-weight:500}\n.ac-adv summary::-webkit-details-marker{display:none}\n.ac-adv summary::before{content:'+ '}\n.ac-adv[open] summary::before{content:'− '}\n.ac-adv .ac-mini{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}\n.ac-adv .ac-mini label{font-size:11.5px;color:var(--ac-mut);display:block}\n.ac-adv .ac-mini .ac-num{padding:8px 10px;font-size:14px;margin-top:4px}\n.ac-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}\n.ac-kpi{background:var(--ac-card);border:1px solid var(--ac-line);border-radius:12px;padding:14px}\n.ac-kpi span{display:block;font-size:12px;color:var(--ac-mut);margin-bottom:4px}\n.ac-kpi strong{display:block;font-size:clamp(18px,2.6vw,22px);font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.01em}\n.ac-kpi small{display:block;font-size:12.5px;color:var(--ac-dim);margin-top:3px}\n.ac-kpi.ac-hero{grid-column:1/-1;display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;background:linear-gradient(135deg,#2a2210,#161514 70%);border-color:#4a4434}\n.ac-kpi.ac-hero span{width:100%;margin:0}.ac-kpi.ac-hero strong{color:var(--ac-gold);font-size:clamp(26px,4.4vw,36px)}.ac-kpi.ac-hero small{margin:0;font-size:13px;color:var(--ac-mut)}\n.ac-chart{background:var(--ac-card);border:1px solid var(--ac-line);border-radius:12px;padding:16px;margin-bottom:14px}\n.ac-chart h4{margin:0 0 2px;font-size:14.5px;font-weight:600}\n.ac-chart p{margin:0 0 12px;font-size:12.5px;color:var(--ac-mut)}\n.ac-chart svg{width:100%;height:auto;display:block;overflow:visible}\n.ac-chart svg text{font-family:inherit}\n.ac-leg{display:flex;flex-wrap:wrap;gap:14px;font-size:12px;color:var(--ac-mut);margin-top:10px}\n.ac-leg i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;vertical-align:-1px}\n.ac-two{display:grid;grid-template-columns:1fr 1fr;gap:14px}\n@media (max-width:620px){.ac-two{grid-template-columns:1fr}}\n.ac-table{width:100%;border-collapse:collapse;font-size:13px;font-variant-numeric:tabular-nums}\n.ac-table th{font-weight:500;color:var(--ac-mut);text-align:right;padding:7px 6px;border-bottom:1px solid var(--ac-line);font-size:12px}\n.ac-table th:first-child,.ac-table td:first-child{text-align:left}\n.ac-table td{text-align:right;padding:8px 6px;border-bottom:1px solid #1f1d1b}\n.ac-table tr.hl td{color:var(--ac-gold2);font-weight:600}\n.ac-scroll{overflow-x:auto}\n.ac-say{background:var(--ac-card2);border:1px solid #4a4434;border-radius:12px;padding:14px 16px;font-size:14px;margin-bottom:14px}\n.ac-say b{color:var(--ac-gold2)}\n.ac-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;background:var(--ac-card);border:1px solid var(--ac-gold);border-radius:14px;padding:18px;margin-top:4px}\n.ac-cta div{max-width:520px}\n.ac-cta strong{display:block;font-size:16px;margin-bottom:2px}\n.ac-cta span{font-size:13px;color:var(--ac-mut)}\n.ac-btn{display:inline-flex;align-items:center;gap:9px;background:var(--ac-gold);color:#0d0d0d!important;text-decoration:none!important;font-weight:700;font-size:15px;padding:13px 20px;border-radius:999px;white-space:nowrap;transition:transform .15s,background .15s}\n.ac-btn:hover{background:var(--ac-gold2);transform:translateY(-1px)}\n.ac-btn svg{width:19px;height:19px}\n.ac-disc{font-size:13px;color:var(--ac-dim);margin:16px 0 0;line-height:1.5}\n.ac-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 22px}\n.ac-tabs button{font:inherit;font-size:13.5px;border:1px solid #3d3a36;background:transparent;color:var(--ac-mut);border-radius:999px;padding:8px 15px;cursor:pointer}\n.ac-tabs button.on{border-color:var(--ac-gold);color:#0d0d0d;background:var(--ac-gold);font-weight:600}\n\n.ac-money{display:flex;align-items:center;background:#0d0d0d;border:1px solid #3d3a36;border-radius:10px;padding-left:12px}\n.ac-money:focus-within{border-color:var(--ac-gold)}\n.ac-money span{color:var(--ac-mut);font-size:14px}\n.ac-money .ac-num{border:0;background:transparent;padding-left:8px}\n.ac-root.ac-embed{background:transparent;padding:0;max-width:none}\n.ac-root h3,.ac-root h4{font-family:inherit;letter-spacing:normal;text-transform:none}\n.ac-root button{letter-spacing:normal;text-transform:none}\n";document.head.appendChild(s);})();
/* Calculadoras Altíssimo Capital · cartas HS
 * Mesmas contas e premissas do gerador de proposta (modelo-proposta/calculos.js e focos.js),
 * aprovadas por Thiago em 14/11/2026. Sem dependências: só HTML, CSS e JS puro.
 * Uso: <div class="ac-calc" data-calc="venda|aluguel|compra|aposentadoria|todas"></div> + este script.
 */
(function () {
  'use strict';

  // [crédito, prazo, parcela cheia, meia parcela] · tabela HS Imóvel vigente
  var PLANOS = [[100000,180,683.2,341.5],[120000,180,819.84,409.8],[150000,180,1024.8,512.25],[180000,180,1229.76,614.7],[200000,200,1230,615],[250000,200,1537.5,768.75],[300000,200,1845,922.5],[350000,200,2152.5,1076.25],[400000,200,2460,1230],[500000,220,2795,1397.5],[600000,220,3354,1677],[700000,220,3913,1956.5],[800000,220,4472,2236],[900000,220,5031,2515.5],[1000000,220,5590.9,2795],[1000000,240,5166,2583],[1100000,220,6149,3074.5],[1200000,220,6708,3354],[1200000,240,6199.2,3099.6],[1300000,220,7268,3634],[1350000,240,6974.1,3487.05],[1400000,220,7827,3913.5],[1500000,220,8386,3913.5],[1500000,240,7749,3874.5],[1750000,240,9040.5,4520.25],[2000000,240,10332,5166]];
  var WHATS = '5567992440000';
  var WHATS_TXT = '(67) 99244-0000';
  var PADRAO = {
    correcao: 0.05, rf: 0.12, agio: 0.25, c: 24,
    juros: 0.15, entrada: 0.20, prazoFin: 420, tr: 0.0015,
    aluguel: 0.006, temporada: 0.012, valorizacao: 0.06
  };

  // ---------- formatação ----------
  var nf2 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var nf0 = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 0 });
  var nf1 = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  function brl(v) { return (v < 0 ? '- ' : '') + 'R$ ' + nf2.format(Math.abs(v)); }
  function brl0(v) { return (v < 0 ? '- ' : '') + 'R$ ' + nf0.format(Math.abs(v)); }
  function curto(v) {
    var a = Math.abs(v), s = v < 0 ? '- ' : '';
    if (a >= 1e6) return s + 'R$ ' + (a >= 1e7 ? nf1 : new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 2 })).format(a / 1e6) + ' mi';
    if (a >= 1e3) return s + 'R$ ' + (a >= 1e5 ? nf0 : nf1).format(a / 1e3) + ' mil';
    return s + 'R$ ' + nf0.format(a);
  }
  function pct(v, d) { return new Intl.NumberFormat('pt-BR', { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: d == null ? 1 : d }).format(v * 100) + '%'; }
  function mesTxt(m) { return 'mês ' + m + (m >= 12 ? ' (' + anosTxt(m) + ')' : ''); }
  function anosTxt(m) { var a = m / 12; return (Number.isInteger(a) ? a : nf1.format(a)) + (a === 1 ? ' ano' : ' anos'); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function r2(v) { return Math.round((v + Number.EPSILON) * 100) / 100; }
  function iMes(aa) { return Math.pow(1 + aa, 1 / 12) - 1; }

  // ---------- contas (portadas de focos.js / calculos.js) ----------
  function plano(idx) { var p = PLANOS[idx]; return { credito: p[0], prazo: p[1], parcela: p[2], meia: p[3] }; }

  // Meia parcela até contemplar; depois (1 - % pago) x prazo x parcela cheia / meses restantes.
  // Crédito e parcela corrigidos a cada 12 meses (meses 13, 25...).
  function cronograma(pl, p, c) {
    var fator = function (m) { return Math.pow(1 + p.correcao, Math.floor((m - 1) / 12)); };
    var base = pl.meia || pl.parcela;
    var totalPlano = pl.prazo * pl.parcela;
    var posBase = (1 - (c * base) / totalPlano) * totalPlano / (pl.prazo - c);
    var parc = [0], pagoAte = 0, total = 0;
    for (var m = 1; m <= pl.prazo; m++) {
      parc[m] = (m <= c ? base : posBase) * fator(m);
      total += parc[m]; if (m <= c) pagoAte += parc[m];
    }
    return { c: c, fator: fator, parc: parc, base: base, prazo: pl.prazo, credito: pl.credito * fator(c), pagoAte: pagoAte, total: total };
  }

  function calcVenda(pl, p, c) {
    var cr = cronograma(pl, p, c), i = iMes(p.rf);
    // cada cenário é "contemplou no mês X": pagou meia parcela do 1 ao X
    function cenarioIsolado(mes) { var q = cronograma(pl, p, mes); var pago = 0, rf = 0; for (var m = 1; m <= mes; m++) { pago += q.parc[m]; rf = rf * (1 + i) + q.parc[m]; } var credito = q.credito, venda = credito * p.agio; return { mes: mes, pago: pago, credito: credito, venda: venda, lucro: venda - pago, aoMes: Math.pow(venda / pago, 1 / mes) - 1, rf: rf, rfLucro: rf - pago }; }
    var lista = [6, 12, 18, 24, 36, 48, 60, c].filter(function (m, k, a) { return m < pl.prazo && a.indexOf(m) === k; }).sort(function (a, b) { return a - b; });
    return { cr: cr, principal: cenarioIsolado(c), cenarios: lista.map(cenarioIsolado), parcelaHoje: cr.base };
  }

  function calcAluguel(pl, p, c, pctAluguel) {
    var cr = cronograma(pl, p, c), i = iMes(p.rf);
    var valor = function (m) { return cr.credito * Math.pow(1 + p.valorizacao, Math.floor((m - c - 1) / 12)); };
    var aluguel = 0, parcelas = 0, bolso = cr.pagoAte, aplicado = 0, cobre = null, serie = [];
    for (var m = c + 1; m <= cr.prazo; m++) {
      var a = valor(m) * pctAluguel, q = cr.parc[m], dif = a - q;
      aluguel += a; parcelas += q;
      if (dif < 0) bolso += -dif;
      aplicado = aplicado * (1 + i) + dif;
      if (cobre === null && a >= q) cobre = m;
      if ((m - c - 1) % 12 === 0 || m === cr.prazo) serie.push({ mes: m, parcela: q, aluguel: a });
    }
    var valorFinal = valor(cr.prazo);
    return {
      cr: cr, pct: pctAluguel, primeiroAluguel: valor(c + 1) * pctAluguel, primeiraParcela: cr.parc[c + 1], ultimaParcela: cr.parc[cr.prazo],
      aluguel: aluguel, parcelas: parcelas, bolso: bolso, cobre: cobre, aplicado: aplicado, valorFinal: valorFinal,
      patrimonio: valorFinal + Math.max(aplicado, 0), aluguelDepois: valor(cr.prazo + 1) * pctAluguel, serie: serie
    };
  }

  function calcCompra(pl, p, c) {
    var cr = cronograma(pl, p, c), bem = cr.credito, j = iMes(p.juros), n = p.prazoFin, tr = p.tr;
    var entrada = bem * p.entrada, pv = bem - entrada;
    var sP = pv, sS = pv, totP = 0, totS = 0, pmt1 = 0, pmtN = 0, sac1 = 0, sacN = 0;
    for (var k = 0; k < n; k++) {
      var rest = n - k;
      sP *= 1 + tr; var pm = sP * j / (1 - Math.pow(1 + j, -rest)); sP -= pm - sP * j; totP += pm;
      if (k === 0) pmt1 = pm; pmtN = pm;
      sS *= 1 + tr; var am = sS / rest, ps = am + sS * j; sS -= am; totS += ps;
      if (k === 0) sac1 = ps; sacN = ps;
    }
    var price = { entrada: entrada, primeira: pmt1, ultima: pmtN, total: entrada + totP, prazo: n };
    var sac = { entrada: entrada, primeira: sac1, ultima: sacN, total: entrada + totS, prazo: n };
    var cons = { entrada: 0, primeira: cr.parc[1], ultima: cr.parc[cr.prazo], total: cr.total, prazo: cr.prazo };
    // À vista x consórcio com o mesmo dinheiro
    // À vista: paga o imóvel hoje e aplica a parcela todo mês. Consórcio: valor do imóvel aplicado, pagando as parcelas.
    // (igual ao gerador) consórcio deixa o valor do imóvel aplicado e paga as parcelas com a renda do mês.
    var i = iMes(p.rf), guardado = 0, saldo = bem, anos = [];
    for (var m = 1; m <= cr.prazo; m++) {
      guardado = guardado * (1 + i) + cr.parc[m];
      saldo = saldo * (1 + i);
      if (m % 12 === 0 || m === cr.prazo) anos.push({ mes: m, avista: guardado, consorcio: saldo });
    }
    return { cr: cr, bem: bem, price: price, sac: sac, cons: cons, economiaPrice: price.total - cr.total, economiaSac: sac.total - cr.total, avista: { guardado: guardado, consorcio: saldo, diferenca: saldo - guardado, anos: anos } };
  }

  function calcAposentadoria(pl, p, c) {
    var cr = cronograma(pl, p, c), i = iMes(p.rf), meses = cr.prazo - c;
    var capital = cr.credito * Math.pow(1 + i, meses), rf = 0, pago = 0, serie = [];
    for (var m = 1; m <= cr.prazo; m++) {
      rf = rf * (1 + i) + cr.parc[m]; pago += cr.parc[m];
      if (m % 12 === 0 || m === cr.prazo) serie.push({ mes: m, rf: rf, pago: pago, carta: m >= c ? cr.credito * Math.pow(1 + i, m - c) : 0 });
    }
    return { cr: cr, meses: meses, capital: capital, renda: capital * i, rf: rf, rendaRf: rf * i, total: cr.total, vantagem: capital - rf, serie: serie };
  }

  // ---------- gráficos (SVG desenhado na largura real, texto sempre legível) ----------
  var GOLD = '#d4af5a', GOLD2 = '#f1d48a', GREY = '#7f7b72', DARK = '#3d3a36', TXT = '#f2e9d8', MUT = '#a9a190', GRID = '#2a2724';

  function barras(itens, W) {
    var max = Math.max.apply(null, itens.map(function (x) { return x.v; })) || 1, row = 52, h = itens.length * row;
    var s = '<svg viewBox="0 0 ' + W + ' ' + h + '" width="' + W + '" height="' + h + '" role="img">';
    itens.forEach(function (it, k) {
      var y = k * row, w = Math.max(4, (W) * it.v / max);
      s += '<text x="0" y="' + (y + 15) + '" fill="' + MUT + '" font-size="12.5">' + esc(it.nome) + '</text>';
      s += '<text x="' + W + '" y="' + (y + 15) + '" fill="' + (it.cor === GOLD ? GOLD2 : TXT) + '" font-size="13.5" font-weight="600" text-anchor="end">' + esc(brl0(it.v)) + '</text>';
      s += '<rect x="0" y="' + (y + 23) + '" width="' + W + '" height="16" rx="5" fill="#1f1d1b"/>';
      s += '<rect x="0" y="' + (y + 23) + '" width="' + w.toFixed(1) + '" height="16" rx="5" fill="' + (it.cor || GREY) + '"/>';
    });
    return s + '</svg>';
  }

  function colunas(itens, W, destaque) {
    var H = 210, top = 26, bot = 34, max = Math.max.apply(null, itens.map(function (x) { return x.v; })) || 1;
    var n = itens.length, gap = W / n, bw = Math.min(46, gap * 0.62), ch = H - top - bot;
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img">';
    s += '<line x1="0" x2="' + W + '" y1="' + (top + ch) + '" y2="' + (top + ch) + '" stroke="' + GRID + '"/>';
    itens.forEach(function (it, k) {
      var x = gap * k + (gap - bw) / 2, hh = Math.max(2, ch * Math.max(it.v, 0) / max), y = top + ch - hh, on = it.x === destaque;
      s += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="5" fill="' + (on ? GOLD : DARK) + '"/>';
      s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (y - 7).toFixed(1) + '" fill="' + (on ? GOLD2 : MUT) + '" font-size="' + (W < 420 ? 10.5 : 12) + '" font-weight="600" text-anchor="middle">' + esc(curto(it.v).replace('R$ ', '')) + '</text>';
      s += '<text x="' + (x + bw / 2).toFixed(1) + '" y="' + (H - 12) + '" fill="' + (on ? TXT : MUT) + '" font-size="' + (W < 420 ? 10.5 : 12) + '" text-anchor="middle">' + esc(it.rot) + '</text>';
    });
    return s + '</svg>';
  }

  // series: [{nome, cor, pts:[valores]}], xs: rótulos do eixo x (mesmo tamanho)
  function linhas(series, xs, W, opt) {
    opt = opt || {};
    var H = opt.h || 240, L = 62, R = 10, T = 12, B = 30, cw = W - L - R, ch = H - T - B;
    var todos = []; series.forEach(function (s) { todos = todos.concat(s.pts); });
    var max = Math.max.apply(null, todos), min = Math.min(0, Math.min.apply(null, todos));
    var passo = nice((max - min) / 4); max = Math.ceil(max / passo) * passo; min = Math.floor(min / passo) * passo;
    var X = function (k) { return L + (xs.length === 1 ? cw / 2 : cw * k / (xs.length - 1)); };
    var Y = function (v) { return T + ch - ch * (v - min) / (max - min || 1); };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="' + W + '" height="' + H + '" role="img">';
    for (var g = min; g <= max + passo / 2; g += passo) {
      s += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + Y(g).toFixed(1) + '" y2="' + Y(g).toFixed(1) + '" stroke="' + GRID + '"/>';
      s += '<text x="' + (L - 8) + '" y="' + (Y(g) + 4).toFixed(1) + '" fill="' + MUT + '" font-size="11" text-anchor="end">' + esc(curto(g).replace('R$ ', '')) + '</text>';
    }
    var cada = Math.max(1, Math.ceil(xs.length / Math.floor(cw / 46)));
    xs.forEach(function (x, k) { if (k % cada === 0 || k === xs.length - 1 && (k % cada) > cada / 2) s += '<text x="' + X(k).toFixed(1) + '" y="' + (H - 8) + '" fill="' + MUT + '" font-size="11" text-anchor="middle">' + esc(x) + '</text>'; });
    series.forEach(function (se) {
      var d = se.pts.map(function (v, k) { return (k ? 'L' : 'M') + X(k).toFixed(1) + ' ' + Y(v).toFixed(1); }).join(' ');
      if (se.area) s += '<path d="' + d + ' L' + X(se.pts.length - 1).toFixed(1) + ' ' + Y(min).toFixed(1) + ' L' + X(0).toFixed(1) + ' ' + Y(min).toFixed(1) + 'Z" fill="' + se.cor + '" opacity=".12"/>';
      s += '<path d="' + d + '" fill="none" stroke="' + se.cor + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"' + (se.tracejado ? ' stroke-dasharray="5 5"' : '') + '/>';
    });
    if (opt.marca != null) s += '<line x1="' + X(opt.marca).toFixed(1) + '" x2="' + X(opt.marca).toFixed(1) + '" y1="' + T + '" y2="' + (T + ch) + '" stroke="' + GOLD + '" stroke-dasharray="3 4" opacity=".7"/>' +
      '<text x="' + (X(opt.marca) + 5).toFixed(1) + '" y="' + (T + 11) + '" fill="' + GOLD2 + '" font-size="11">' + esc(opt.marcaTxt || '') + '</text>';
    return s + '</svg>';
  }
  function nice(v) { var e = Math.pow(10, Math.floor(Math.log10(v || 1))), f = v / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; }
  function legenda(itens) { return '<div class="ac-leg">' + itens.map(function (x) { return '<span><i style="background:' + x[1] + '"></i>' + esc(x[0]) + '</span>'; }).join('') + '</div>'; }

  // ---------- UI ----------
  var WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';

  var INFO = {
    venda: { eyebrow: 'Calculadora · Venda da carta', titulo: 'Quanto você <em>lucra vendendo</em> a carta contemplada', sub: 'Você paga meia parcela até contemplar. Contemplada, a carta tem valor de mercado e pode ser vendida com ágio. Mexa nos valores e veja o lucro.' },
    aluguel: { eyebrow: 'Calculadora · Imóvel para alugar', titulo: 'O imóvel que <em>paga a própria parcela</em>', sub: 'Contemple, compre o imóvel e coloque para alugar. Veja quanto sai do seu bolso, quando o aluguel passa a cobrir a parcela e o patrimônio no fim.' },
    compra: { eyebrow: 'Calculadora · Consórcio x financiamento', titulo: 'Quanto custa o <em>mesmo imóvel</em> em cada caminho', sub: 'Compare o consórcio com o financiamento bancário (Price e SAC) e com a compra à vista, usando o mesmo dinheiro.' },
    aposentadoria: { eyebrow: 'Calculadora · Aposentadoria', titulo: 'Uma carta que vira <em>renda no futuro</em>', sub: 'Contemple e deixe o crédito aplicado até o fim do plano enquanto paga as parcelas. Compare com as mesmas parcelas na renda fixa.' }
  };
  INFO.juros = { eyebrow: 'Calculadora · Juros compostos', titulo: 'Quanto o seu dinheiro <em>vira com o tempo</em>', sub: 'Coloque um valor inicial, quanto guarda por mês, a taxa e o prazo. Veja quanto você investiu, quanto os juros fizeram por você e o mês em que os juros passam a render mais do que o seu aporte.' };
  INFO.renda = { eyebrow: 'Calculadora · Viver de renda', titulo: 'Quanto você precisa para <em>viver de renda</em>', sub: 'Diga a renda que quer ter por mês e quanto já guardou. Veja o patrimônio necessário e em quanto tempo você chega lá, em dinheiro de hoje.' };
  INFO.protecao = { eyebrow: 'Calculadora · Proteção da família', titulo: 'Se a sua renda parar, <em>quanto a sua família precisa</em>', sub: 'Quando a renda para, a vida continua cobrando. Calcule o capital que manteria a sua família de pé, quitaria as dívidas e pagaria o inventário.' };
  var ORDEM = ['venda', 'aluguel', 'compra', 'aposentadoria'];
  var NOMES = { venda: 'Vender a carta', aluguel: 'Alugar o imóvel', compra: 'Consórcio x financiamento', aposentadoria: 'Aposentadoria', juros: 'Juros compostos', renda: 'Viver de renda', protecao: 'Proteção da família' };
  var DISC = {
    cons: 'Simulação ilustrativa, não é proposta, oferta nem garantia de contemplação, rentabilidade, ágio na venda, valor de aluguel ou valorização. Valores das cartas pela tabela vigente da administradora, sujeitos a alteração. Premissas: correção de crédito e parcela de 5% ao ano, aplicação de 12% ao ano, meia parcela até a contemplação. A contemplação acontece por sorteio ou lance e não tem data garantida. Fale com a Altíssimo Capital para uma simulação oficial.',
    juros: 'Simulação ilustrativa com taxa constante, aportes no fim de cada mês, sem impostos, taxas e inflação. Rentabilidade passada não garante rentabilidade futura e não é recomendação de investimento.',
    renda: 'Simulação ilustrativa em dinheiro de hoje: o rendimento informado já deve descontar a inflação. Sem impostos e taxas. Não é recomendação de investimento.',
    protecao: 'Estimativa educativa, não é cotação nem proposta de seguro. O capital ideal depende da análise da sua renda, dependentes, dívidas, patrimônio e do estado onde fica o inventário. Fale com a Altíssimo Capital para uma análise personalizada.'
  };
  var NOVOS = {
    juros: [['ini', 'Valor inicial', 'money', 10000], ['aporte', 'Aporte por mês', 'money', 1000], ['taxa', 'Rendimento ao ano', 'pct', 0.12, 0.02, 0.20, 0.005], ['anos', 'Prazo', 'anos', 20, 1, 40, 1]],
    renda: [['renda', 'Renda que quer ter por mês', 'money', 20000], ['tenho', 'Quanto já tem guardado', 'money', 100000], ['aporte', 'Quanto consegue guardar por mês', 'money', 5000], ['taxa', 'Rendimento ao ano acima da inflação', 'pct', 0.06, 0.02, 0.10, 0.005]],
    protecao: [['renda', 'Custo de vida da família por mês', 'money', 15000], ['anos', 'Por quantos anos proteger', 'anos', 10, 1, 30, 1], ['dividas', 'Dívidas e financiamentos', 'money', 300000], ['patrimonio', 'Patrimônio que iria para inventário', 'money', 1000000], ['inv', 'Custo do inventário', 'pctp', 0.15, 0.08, 0.20, 0.01], ['reserva', 'Reserva que a família poderia usar', 'money', 100000], ['seguros', 'Seguros de vida que já tem', 'money', 0]]
  };

  function idxPadrao() { for (var k = 0; k < PLANOS.length; k++) if (PLANOS[k][0] === 300000) return k; return 0; }

  function montar(el) {
    var tipo = el.getAttribute('data-calc') || 'todas';
    var ABAS = (el.getAttribute('data-tabs') || '').split(',').filter(function (x) { return NOMES[x]; });
    if (!ABAS.length) ABAS = ORDEM;
    var semCabeca = el.getAttribute('data-cabeca') === 'nao';
    if (el.hasAttribute('data-embed')) el.classList.add('ac-embed');
    var st = { tipo: tipo === 'todas' ? ABAS[0] : tipo, plano: idxPadrao(), c: PADRAO.c, modo: 'tradicional' };
    for (var k in PADRAO) st[k] = PADRAO[k];
    st.n = {}; for (var nt in NOVOS) { st.n[nt] = {}; NOVOS[nt].forEach(function (f) { st.n[nt][f[0]] = f[3]; }); }
    var cFixo = Number(el.getAttribute('data-contemplacao')); st.c = cFixo || st.c; st.cTocado = !!cFixo;
    var pf = Number(el.getAttribute('data-prazo-fin')); if (pf) st.prazoFin = pf;
    var cred = Number(el.getAttribute('data-credito'));
    if (cred) for (var q = 0; q < PLANOS.length; q++) if (PLANOS[q][0] === cred) { st.plano = q; break; }

    el.classList.add('ac-root');
    el.innerHTML = '<div class="ac-head"></div><div class="ac-grid"><div class="ac-panel ac-form"></div><div class="ac-out"></div></div>' +
      '<p class="ac-disc"></p>';
    var head = el.querySelector('.ac-head'), form = el.querySelector('.ac-form'), out = el.querySelector('.ac-out'), disc = el.querySelector('.ac-disc');

    function desenharCabeca() {
      var i = INFO[st.tipo];
      disc.textContent = DISC[NOVOS[st.tipo] ? st.tipo : 'cons'];
      head.innerHTML = (tipo === 'todas' ? '<div class="ac-tabs">' + ABAS.map(function (t) { return '<button type="button" data-t="' + t + '" class="' + (t === st.tipo ? 'on' : '') + '">' + NOMES[t] + '</button>'; }).join('') + '</div>' : '') +
        (semCabeca ? '' : '<p class="ac-eyebrow">' + i.eyebrow + '</p><h3 class="ac-title">' + i.titulo + '</h3><p class="ac-sub">' + i.sub + '</p>');
      Array.prototype.forEach.call(head.querySelectorAll('[data-t]'), function (b) { b.onclick = function () { st.tipo = b.getAttribute('data-t'); desenharTudo(); }; });
    }

    function campoNum(chave, rotulo, escala, passo) {
      var v = st[chave] * escala; v = Math.round(v * 1000) / 1000;
      return '<label>' + rotulo + '<input class="ac-num" type="number" inputmode="decimal" step="' + passo + '" data-k="' + chave + '" data-esc="' + escala + '" value="' + v + '"></label>';
    }

    function fmtCampo(f, v) { return f[2] === 'pct' ? pct(v, 1) + ' ao ano' : f[2] === 'pctp' ? pct(v, 0) + ' do patrimônio' : f[2] === 'anos' ? anosTxt(v * 12) : brl0(v); }
    function desenharNovo() {
      var d = st.n[st.tipo], h = '';
      NOVOS[st.tipo].forEach(function (f) {
        if (f[2] === 'money') h += '<div class="ac-field"><div class="ac-label">' + f[1] + '</div><div class="ac-money"><span>R$</span><input class="ac-num" type="text" inputmode="numeric" data-n="' + f[0] + '" value="' + nf0.format(d[f[0]]) + '"></div></div>';
        else h += '<div class="ac-field"><div class="ac-label">' + f[1] + ' <b data-nshow="' + f[0] + '">' + fmtCampo(f, d[f[0]]) + '</b></div><input class="ac-range" type="range" min="' + f[4] + '" max="' + f[5] + '" step="' + f[6] + '" value="' + d[f[0]] + '" data-n="' + f[0] + '"></div>';
      });
      form.innerHTML = h;
      NOVOS[st.tipo].forEach(function (f) {
        var inp = form.querySelector('[data-n="' + f[0] + '"]');
        inp.addEventListener('input', function () {
          var v;
          if (f[2] === 'money') { var dig = inp.value.replace(/\D/g, '').slice(0, 11); v = Number(dig) || 0; var fm = dig ? nf0.format(v) : ''; if (inp.value !== fm) { inp.value = fm; try { inp.setSelectionRange(fm.length, fm.length); } catch (e) {} } }
          else { v = Number(inp.value); form.querySelector('[data-nshow="' + f[0] + '"]').textContent = fmtCampo(f, v); }
          d[f[0]] = v; calcular();
        });
      });
    }

    function desenharForm() {
      if (NOVOS[st.tipo]) return desenharNovo();
      var pl = plano(st.plano);
      var maxC = pl.prazo - 12;
      if (!st.cTocado) st.c = st.tipo === 'venda' ? PADRAO.c : Math.round(pl.prazo / 2);
      if (st.c > maxC) st.c = maxC;
      var opts = PLANOS.map(function (p, k) { return '<option value="' + k + '"' + (k === st.plano ? ' selected' : '') + '>' + brl0(p[0]) + ' · ' + p[1] + ' meses</option>'; }).join('');
      var h = '<div class="ac-field"><div class="ac-label">Valor da carta de crédito</div><select class="ac-select" data-k="plano">' + opts + '</select>' +
        '<div class="ac-hint">Meia parcela <b>' + brl(pl.meia) + '</b> até contemplar · parcela cheia <b>' + brl(pl.parcela) + '</b></div></div>';
      h += '<div class="ac-field"><div class="ac-label">Contemplação <b data-show="c">' + mesTxt(st.c) + '</b></div><input class="ac-range" type="range" min="3" max="' + maxC + '" step="1" value="' + st.c + '" data-k="c"></div>';
      if (st.tipo === 'venda') {
        h += '<div class="ac-field"><div class="ac-label">Ágio na venda <b data-show="agio">' + pct(st.agio, 0) + ' do crédito</b></div><input class="ac-range" type="range" min="0.05" max="0.40" step="0.01" value="' + st.agio + '" data-k="agio">' +
          '<div class="ac-hint">Valor que o comprador paga a você pela carta contemplada.</div></div>';
      }
      if (st.tipo === 'aluguel') {
        h += '<div class="ac-field"><div class="ac-label">Tipo de aluguel</div><div class="ac-seg"><button type="button" data-modo="tradicional" class="' + (st.modo === 'tradicional' ? 'on' : '') + '">Tradicional</button><button type="button" data-modo="temporada" class="' + (st.modo === 'temporada' ? 'on' : '') + '">Temporada</button></div></div>';
        var kk = st.modo === 'tradicional' ? 'aluguel' : 'temporada';
        h += '<div class="ac-field"><div class="ac-label">Aluguel por mês <b data-show="' + kk + '">' + pct(st[kk], 2) + ' do imóvel</b></div><input class="ac-range" type="range" min="0.003" max="' + (kk === 'aluguel' ? 0.012 : 0.02) + '" step="0.0005" value="' + st[kk] + '" data-k="' + kk + '">' +
          '<div class="ac-hint">' + (kk === 'aluguel' ? 'Média de mercado 0,5% a 0,7% do valor do imóvel.' : 'Valor líquido, já descontadas taxas, limpeza e meses vazios.') + '</div></div>';
        h += '<div class="ac-field"><div class="ac-label">Valorização do imóvel <b data-show="valorizacao">' + pct(st.valorizacao, 1) + ' ao ano</b></div><input class="ac-range" type="range" min="0" max="0.12" step="0.005" value="' + st.valorizacao + '" data-k="valorizacao"></div>';
      }
      h += '<details class="ac-adv"><summary>Ajustar premissas</summary><div class="ac-mini">' + campoNum('correcao', 'Correção da carta (% a.a.)', 100, 0.5) + campoNum('rf', 'Aplicação (% a.a.)', 100, 0.5);
      if (st.tipo === 'compra') h += campoNum('juros', 'Juros do banco (% a.a.)', 100, 0.5) + campoNum('tr', 'TR (% ao mês)', 100, 0.01) + campoNum('entrada', 'Entrada do banco (%)', 100, 5) + campoNum('prazoFin', 'Prazo do banco (meses)', 1, 12);
      h += '</div></details>';
      form.innerHTML = h;
      ligar();
    }

    function ligar() {
      Array.prototype.forEach.call(form.querySelectorAll('[data-k]'), function (inp) {
        var k = inp.getAttribute('data-k');
        inp.addEventListener('input', function () {
          var v = Number(inp.value);
          if (k === 'plano') { st.plano = v; desenharForm(); calcular(); return; }
          if (inp.classList.contains('ac-num')) { if (!isFinite(v) || inp.value === '') return; v = v / Number(inp.getAttribute('data-esc')); if (k === 'prazoFin') v = Math.max(12, Math.round(v)); }
          st[k] = v; if (k === 'c') st.cTocado = true;
          var show = form.querySelector('[data-show="' + k + '"]');
          if (show) show.textContent = k === 'c' ? mesTxt(v) : k === 'agio' ? pct(v, 0) + ' do crédito' : k === 'valorizacao' ? pct(v, 1) + ' ao ano' : pct(v, 2) + ' do imóvel';
          calcular();
        });
      });
      Array.prototype.forEach.call(form.querySelectorAll('[data-modo]'), function (b) { b.onclick = function () { st.modo = b.getAttribute('data-modo'); desenharForm(); calcular(); }; });
    }

    function largura() { return Math.max(260, Math.floor(out.clientWidth - 34)); }
    function kpi(rot, val, nota, hero) { return '<div class="ac-kpi' + (hero ? ' ac-hero' : '') + '"><span>' + rot + '</span><strong>' + val + '</strong>' + (nota ? '<small>' + nota + '</small>' : '') + '</div>'; }
    function cta(titulo, texto, msg) {
      return '<div class="ac-cta"><div><strong>' + titulo + '</strong><span>' + texto + '</span></div><a class="ac-btn" target="_blank" rel="noopener" href="https://wa.me/' + WHATS + '?text=' + encodeURIComponent(msg) + '">' + WA_ICON + 'Falar no WhatsApp</a></div>';
    }

    function calcNovo(t, d, W) {
      var h = '';
      if (t === 'juros') {
        var i = iMes(d.taxa), n = Math.round(d.anos * 12), sal = d.ini, inv = d.ini, cruza = null, serie = [];
        for (var m = 1; m <= n; m++) { var j = sal * i; if (cruza === null && j >= d.aporte && d.aporte > 0) cruza = m; sal = sal + j + d.aporte; inv += d.aporte; if (m % 12 === 0 || m === n) serie.push({ m: m, sal: sal, inv: inv }); }
        var juros = sal - inv;
        h += '<div class="ac-kpis">' + kpi('Você chega a', brl0(sal), 'em ' + anosTxt(n), true) + kpi('Total que você investiu', brl0(inv), 'inicial + aportes') +
          kpi('Juros que trabalharam por você', brl0(juros), inv > 0 ? pct(juros / inv, 0) + ' sobre o investido' : '') + kpi('Rendimento no último mês', brl0(sal * i), pct(i, 2) + ' ao mês') + '</div>';
        h += '<div class="ac-say">Guardando <b>' + brl0(d.aporte) + ' por mês</b> a ' + pct(d.taxa, 1) + ' ao ano, em ' + anosTxt(n) + ' você coloca <b>' + brl0(inv) + '</b> do bolso e os juros colocam mais <b>' + brl0(juros) + '</b>. ' +
          (cruza ? 'A partir do <b>' + mesTxt(cruza) + '</b>, os juros do mês já rendem mais do que você guarda.' : 'Com mais tempo, os juros do mês passam a render mais do que o seu aporte.') + '</div>';
        h += '<div class="ac-chart"><h4>O que é seu x o que os juros fizeram</h4><p>Ano a ano.</p>' + linhas([{ cor: GOLD, pts: serie.map(function (x) { return x.sal; }), area: true }, { cor: GREY, pts: serie.map(function (x) { return x.inv; }), tracejado: true }],
          serie.map(function (x) { return 'A' + Math.ceil(x.m / 12); }), W) + legenda([['Patrimônio com juros', GOLD], ['Dinheiro que saiu do seu bolso', GREY]]) + '</div>';
        h += cta('Quer fazer esse dinheiro render com estratégia?', 'Mostro como juntar juros compostos com crédito sem juros de banco para construir patrimônio.', 'Olá Thiago! Fiz a calculadora de juros compostos no site: ' + brl0(d.aporte) + ' por mês por ' + anosTxt(n) + ' chegaria a ' + brl0(sal) + '. Quero montar uma estratégia.');
      }
      if (t === 'renda') {
        var alvo = d.taxa > 0 ? d.renda * 12 / d.taxa : 0, ir = iMes(d.taxa), s2 = d.tenho, mm = 0, pts = [s2], xs = ['Hoje'];
        while (s2 < alvo && mm < 600) { s2 = s2 * (1 + ir) + d.aporte; mm++; if (mm % 12 === 0) { pts.push(s2); xs.push('A' + mm / 12); } }
        var chega = s2 >= alvo;
        if (mm % 12 !== 0 && chega) { pts.push(s2); xs.push('A' + nf1.format(mm / 12)); }
        var rendaHoje = d.tenho * ir;
        h += '<div class="ac-kpis">' + kpi('Patrimônio para viver de renda', brl0(alvo), 'para ' + brl0(d.renda) + ' por mês sem mexer no capital', true) +
          kpi('Tempo até chegar lá', chega ? (mm === 0 ? 'Já chegou' : anosTxt(mm)) : 'mais de 50 anos', 'guardando ' + brl0(d.aporte) + ' por mês') + kpi('Quanto falta', brl0(Math.max(0, alvo - d.tenho)), pct(Math.min(1, alvo ? d.tenho / alvo : 0), 0) + ' do caminho feito') +
          kpi('Renda que o seu patrimônio já gera', brl0(rendaHoje) + '/mês', 'em dinheiro de hoje') + '</div>';
        h += '<div class="ac-say">Para tirar <b>' + brl0(d.renda) + ' por mês</b> só do rendimento, a ' + pct(d.taxa, 1) + ' ao ano acima da inflação, você precisa de <b>' + brl0(alvo) + '</b>. ' +
          (chega ? (mm === 0 ? 'Você já tem esse patrimônio.' : 'Com o que já tem e guardando ' + brl0(d.aporte) + ' por mês, você chega lá em <b>' + anosTxt(mm) + '</b>.') : 'Com esse aporte, o caminho passa de 50 anos: vale aumentar o aporte ou usar alavancagem patrimonial.') + '</div>';
        if (pts.length > 1) h += '<div class="ac-chart"><h4>O caminho até a sua renda</h4><p>Patrimônio ano a ano, em dinheiro de hoje.</p>' + linhas([{ cor: GOLD, pts: pts, area: true }, { cor: GREY, pts: pts.map(function () { return alvo; }), tracejado: true }], xs, W) + legenda([['Seu patrimônio', GOLD], ['Meta para viver de renda', GREY]]) + '</div>';
        h += cta('Quer chegar lá mais rápido?', 'Mostro como usar crédito de terceiros para acelerar a construção do patrimônio.', 'Olá Thiago! Fiz a calculadora de viver de renda no site: quero ' + brl0(d.renda) + ' por mês e preciso de ' + brl0(alvo) + '. Quero ver como chegar mais rápido.');
      }
      if (t === 'protecao') {
        var rendaT = d.renda * 12 * d.anos, invT = d.patrimonio * d.inv, prec = rendaT + d.dividas + invT, tem = d.reserva + d.seguros, cap = Math.max(0, prec - tem);
        var meses = d.renda > 0 ? Math.max(0, d.reserva - d.dividas - invT) / d.renda : 0;
        h += '<div class="ac-kpis">' + kpi('Capital de proteção recomendado', brl0(cap), 'o que falta para a família ficar de pé', true) +
          kpi('Para manter o padrão de vida', brl0(rendaT), brl0(d.renda) + ' por mês por ' + anosTxt(d.anos * 12)) + kpi('Para quitar as dívidas', brl0(d.dividas), 'financiamentos e empréstimos') +
          kpi('Para pagar o inventário', brl0(invT), pct(d.inv, 0) + ' do patrimônio') + '</div>';
        h += '<div class="ac-say">Se a sua renda parar hoje, a família precisa de <b>' + brl0(prec) + '</b> para manter o padrão por ' + anosTxt(d.anos * 12) + ', quitar as dívidas e pagar o inventário. ' +
          'Descontando a reserva e os seguros que já existem, faltam <b>' + brl0(cap) + '</b>. ' +
          (meses >= 1 ? 'Sem seguro, depois de pagar dívidas e inventário, a reserva sustenta a casa por cerca de <b>' + Math.floor(meses) + (Math.floor(meses) === 1 ? ' mês' : ' meses') + '</b>.' : 'Sem seguro, a reserva não cobre nem as dívidas e o inventário: a família teria que vender patrimônio.') + ' Isso é a morte econômica: a vida continua cobrando e a renda não chega mais.</div>';
        h += '<div class="ac-chart"><h4>Do que a sua família precisaria</h4><p>Comparado com o que já existe hoje.</p>' + barras([
          { nome: 'Padrão de vida por ' + anosTxt(d.anos * 12), v: rendaT, cor: GREY }, { nome: 'Dívidas', v: d.dividas, cor: DARK }, { nome: 'Inventário', v: invT, cor: DARK },
          { nome: 'Reserva e seguros que já tem', v: tem, cor: GREY }, { nome: 'Capital que falta', v: cap, cor: GOLD }], W) + '</div>';
        h += cta('Quer saber quanto custa proteger esse valor?', 'Monto a proteção sob medida para a sua renda, inclusive para doença grave e invalidez.', 'Olá Thiago! Fiz a calculadora de proteção da família no site: o capital recomendado deu ' + brl0(cap) + '. Quero saber quanto custa essa proteção.');
      }
      return h;
    }

    function calcular() {
      if (NOVOS[st.tipo]) { out.innerHTML = calcNovo(st.tipo, st.n[st.tipo], largura()); avisarAltura(); return; }
      var pl = plano(st.plano), W = largura(), c = st.c, h = '';
      if (st.tipo === 'venda') {
        var v = calcVenda(pl, st, c), pr = v.principal;
        h += '<div class="ac-kpis">' + kpi('Lucro na venda', brl0(pr.lucro), (pr.venda / pr.pago).toFixed(1).replace('.', ',') + 'x o que você pagou', true) +
          kpi('Você pagou até contemplar', brl0(pr.pago), c + ' meses de meia parcela') + kpi('Vende a carta por', brl0(pr.venda), pct(st.agio, 0) + ' de ' + curto(pr.credito)) +
          kpi('Rentabilidade ao mês', pct(pr.aoMes, 2), 'renda fixa: ' + pct(iMes(st.rf), 2) + ' ao mês') + '</div>';
        h += '<div class="ac-say">Pagando meia parcela de <b>' + brl(pl.meia) + '</b> (corrigida todo ano), em ' + c + ' meses você coloca <b>' + brl0(pr.pago) + '</b>. Contemplada, a carta vale <b>' + brl0(pr.credito) + '</b> de crédito e é vendida por <b>' + brl0(pr.venda) + '</b>. As mesmas parcelas na renda fixa renderiam ' + brl0(pr.rfLucro) + '. Na carta, o lucro é <b>' + brl0(pr.lucro) + '</b>.</div>';
        h += '<div class="ac-chart"><h4>O mesmo dinheiro, dois destinos</h4><p>Contemplação no ' + mesTxt(c) + '.</p>' + barras([
          { nome: 'Você pagou', v: pr.pago, cor: DARK }, { nome: 'Mesmas parcelas na renda fixa (' + pct(st.rf, 0) + ' a.a.)', v: pr.rf, cor: GREY }, { nome: 'Venda da carta contemplada', v: pr.venda, cor: GOLD }], W) + '</div>';
        h += '<div class="ac-chart"><h4>Lucro conforme o mês da contemplação</h4><p>Quanto antes contempla, menos você paga. Quanto mais tarde, maior o crédito corrigido.</p>' +
          colunas(v.cenarios.map(function (x) { return { x: x.mes, v: x.lucro, rot: 'Mês ' + x.mes }; }), W, c) + '</div>';
        h += cta('Quer saber quais grupos estão contemplando agora?', 'Mostro as cartas com melhor chance para esse objetivo.', 'Olá Thiago! Fiz a simulação de venda da carta no site: carta de ' + brl0(pl.credito) + ', contemplação no mês ' + c + ', lucro estimado de ' + brl0(pr.lucro) + '. Quero entender melhor.');
      }
      if (st.tipo === 'aluguel') {
        var pa = st.modo === 'tradicional' ? st.aluguel : st.temporada, a = calcAluguel(pl, st, c, pa);
        var cobre = a.cobre === null ? 'não cobre no prazo' : a.cobre === c + 1 ? 'desde o 1º aluguel' : 'a partir do ' + mesTxt(a.cobre);
        h += '<div class="ac-kpis">' + kpi('Patrimônio no fim do plano', brl0(a.patrimonio), 'imóvel valorizado' + (a.aplicado > 0 ? ' + sobra aplicada' : ''), true) +
          kpi('Primeiro aluguel', brl0(a.primeiroAluguel), 'parcela nesse mês: ' + brl0(a.primeiraParcela)) + kpi('Saiu do seu bolso', brl0(a.bolso), 'no plano inteiro, já com o aluguel') +
          kpi('Aluguel depois de quitar', brl0(a.aluguelDepois) + '/mês', 'renda sem parcela') + '</div>';
        h += '<div class="ac-say">Contemplando no ' + mesTxt(c) + ', você compra um imóvel de <b>' + brl0(a.cr.credito) + '</b>. Com aluguel ' + (st.modo === 'temporada' ? 'de temporada ' : '') + 'de ' + pct(pa, 2) + ' ao mês, ' + (a.cobre === null ? 'o aluguel paga boa parte da parcela e só a diferença sai do bolso' : 'o aluguel cobre a parcela inteira <b>' + cobre + '</b>') + '. Do seu bolso saem <b>' + brl0(a.bolso) + '</b> e no fim fica um imóvel de <b>' + brl0(a.valorFinal) + '</b>' + (a.aplicado > 0 ? ', mais ' + brl0(a.aplicado) + ' da sobra do aluguel aplicada' : '') + '.</div>';
        h += '<div class="ac-chart"><h4>Parcela x aluguel ao longo do plano</h4><p>O aluguel acompanha a valorização do imóvel, a parcela acompanha a correção da carta.</p>' +
          linhas([{ nome: 'Aluguel', cor: GOLD, pts: a.serie.map(function (x) { return x.aluguel; }) }, { nome: 'Parcela', cor: GREY, pts: a.serie.map(function (x) { return x.parcela; }), tracejado: true }],
            a.serie.map(function (x) { return 'A' + Math.ceil(x.mes / 12); }), W) + legenda([['Aluguel por mês', GOLD], ['Parcela do consórcio', GREY]]) + '</div>';
        h += '<div class="ac-chart"><h4>O que sai do bolso x o que fica</h4><p>No fim de ' + anosTxt(pl.prazo) + '.</p>' + barras([
          { nome: 'Saiu do seu bolso', v: a.bolso, cor: DARK }, { nome: 'Aluguel recebido no plano', v: a.aluguel, cor: GREY }, { nome: 'Imóvel no fim', v: a.valorFinal, cor: GOLD }], W) + '</div>';
        h += cta('Quer montar essa estratégia com imóveis da sua região?', 'Simulo com o valor do imóvel e o aluguel que você tem em mente.', 'Olá Thiago! Fiz a simulação de imóvel para alugar (' + st.modo + ') no site: carta de ' + brl0(pl.credito) + ', contemplação no mês ' + c + ', patrimônio estimado de ' + brl0(a.patrimonio) + '. Quero entender melhor.');
      }
      if (st.tipo === 'compra') {
        var cp = calcCompra(pl, st, c);
        h += '<div class="ac-kpis">' + kpi('Diferença estimada x financiamento Price', brl0(cp.economiaPrice), 'x SAC: ' + brl0(cp.economiaSac) + '. Estimativa: varia conforme o grupo e o mês de contemplação.', true) +
          kpi('Total no consórcio', brl0(cp.cons.total), 'sem entrada, ' + cp.cons.prazo + ' meses') + kpi('Total no financiamento', brl0(cp.price.total), 'Price, ' + cp.price.prazo + ' meses') +
          kpi('Imóvel de', brl0(cp.bem), 'crédito na contemplação') + '</div>';
        h += '<div class="ac-chart"><h4>Quanto você paga pelo mesmo imóvel</h4><p>Financiamento com ' + pct(st.juros, 1) + ' a.a. + TR, entrada de ' + pct(st.entrada, 0) + ', sem seguros.</p>' + barras([
          { nome: 'Consórcio', v: cp.cons.total, cor: GOLD }, { nome: 'Financiamento SAC', v: cp.sac.total, cor: GREY }, { nome: 'Financiamento Price', v: cp.price.total, cor: DARK }], W) + '</div>';
        h += '<div class="ac-chart"><h4>Lado a lado</h4><div class="ac-scroll"><table class="ac-table"><thead><tr><th></th><th>Consórcio</th><th>SAC</th><th>Price</th></tr></thead><tbody>' +
          '<tr><td>Entrada</td><td>' + brl0(0) + '</td><td>' + brl0(cp.sac.entrada) + '</td><td>' + brl0(cp.price.entrada) + '</td></tr>' +
          '<tr><td>1ª parcela</td><td>' + brl0(cp.cons.primeira) + '</td><td>' + brl0(cp.sac.primeira) + '</td><td>' + brl0(cp.price.primeira) + '</td></tr>' +
          '<tr><td>Última parcela</td><td>' + brl0(cp.cons.ultima) + '</td><td>' + brl0(cp.sac.ultima) + '</td><td>' + brl0(cp.price.ultima) + '</td></tr>' +
          '<tr><td>Prazo</td><td>' + cp.cons.prazo + ' meses</td><td>' + cp.sac.prazo + ' meses</td><td>' + cp.price.prazo + ' meses</td></tr>' +
          '<tr class="hl"><td>Total pago</td><td>' + brl0(cp.cons.total) + '</td><td>' + brl0(cp.sac.total) + '</td><td>' + brl0(cp.price.total) + '</td></tr>' +
          '<tr><td>Custo além do imóvel</td><td>' + brl0(cp.cons.total - cp.bem) + '</td><td>' + brl0(cp.sac.total - cp.bem) + '</td><td>' + brl0(cp.price.total - cp.bem) + '</td></tr></tbody></table></div>' +
          '<p style="margin:10px 0 0">No consórcio a parcela é corrigida ' + pct(st.correcao, 0) + ' ao ano e o imóvel chega na contemplação, no ' + mesTxt(c) + '. No financiamento o imóvel vem na hora.</p></div>';
        var av = cp.avista;
        h += '<div class="ac-say">Tem o dinheiro à vista? Compare com o mesmo dinheiro. <b>À vista</b>: paga o imóvel hoje e aplica todo mês o valor que seria a parcela. <b>Consórcio</b>: deixa o valor do imóvel aplicado a ' + pct(st.rf, 0) + ' a.a. e paga as parcelas com a renda do mês, o mesmo valor que o à vista guarda. No fim do plano sobram <b>' + brl0(av.consorcio) + '</b> no consórcio contra <b>' + brl0(av.guardado) + '</b> à vista.</div>';
        h += '<div class="ac-chart"><h4>À vista x consórcio, o dinheiro guardado</h4><p>Diferença no fim: ' + brl0(av.diferenca) + ' a favor do ' + (av.diferenca >= 0 ? 'consórcio' : 'à vista') + '.</p>' +
          linhas([{ cor: GOLD, pts: av.anos.map(function (x) { return x.consorcio; }), area: true }, { cor: GREY, pts: av.anos.map(function (x) { return x.avista; }), tracejado: true }],
            av.anos.map(function (x) { return 'A' + Math.ceil(x.mes / 12); }), W) + legenda([['Consórcio (valor do imóvel fica aplicado)', GOLD], ['À vista (parcelas aplicadas todo mês)', GREY]]) + '</div>';
        h += cta('Quer comparar com a simulação que o banco te passou?', 'Me manda a proposta do banco e eu coloco lado a lado.', 'Olá Thiago! Fiz a simulação consórcio x financiamento no site: imóvel de ' + brl0(cp.bem) + ', economia estimada de ' + brl0(cp.economiaPrice) + ' contra o Price. Quero comparar com a proposta do meu banco.');
      }
      if (st.tipo === 'aposentadoria') {
        var ap = calcAposentadoria(pl, st, c);
        h += '<div class="ac-kpis">' + kpi('Capital no fim do plano', brl0(ap.capital), 'carta aplicada por ' + anosTxt(ap.meses), true) +
          kpi('Renda por mês', brl0(ap.renda), 'só o rendimento, sem tocar no capital') + kpi('Total pago nas parcelas', brl0(ap.total), anosTxt(pl.prazo)) +
          kpi('Mesmas parcelas na renda fixa', brl0(ap.rf), 'renda de ' + brl0(ap.rendaRf) + '/mês') + '</div>';
        h += '<div class="ac-say">Contemplando no ' + mesTxt(c) + ', o crédito de <b>' + brl0(ap.cr.credito) + '</b> fica aplicado a ' + pct(st.rf, 0) + ' a.a. enquanto você paga as parcelas. No fim do plano, são <b>' + brl0(ap.capital) + '</b>, uma renda de <b>' + brl0(ap.renda) + ' por mês</b> sem mexer no capital. ' +
          (ap.vantagem >= 0 ? 'São <b>' + brl0(ap.vantagem) + '</b> a mais do que aplicar as mesmas parcelas.' : 'Nesse cenário, aplicar as parcelas renderia ' + brl0(-ap.vantagem) + ' a mais.') + '</div>';
        h += '<div class="ac-chart"><h4>Onde o dinheiro chega</h4><p>No fim de ' + anosTxt(pl.prazo) + '.</p>' + barras([
          { nome: 'Total pago nas parcelas', v: ap.total, cor: DARK }, { nome: 'Mesmas parcelas na renda fixa', v: ap.rf, cor: GREY }, { nome: 'Carta contemplada e aplicada', v: ap.capital, cor: GOLD }], W) + '</div>';
        var ic = 0; ap.serie.forEach(function (x, k) { if (x.mes >= c && !ic) ic = k; });
        h += '<div class="ac-chart"><h4>Evolução ano a ano</h4><p>A carta começa a render na contemplação.</p>' +
          linhas([{ cor: GOLD, pts: ap.serie.map(function (x) { return x.carta; }), area: true }, { cor: GREY, pts: ap.serie.map(function (x) { return x.rf; }), tracejado: true }, { cor: DARK, pts: ap.serie.map(function (x) { return x.pago; }) }],
            ap.serie.map(function (x) { return 'A' + Math.ceil(x.mes / 12); }), W) + legenda([['Carta aplicada', GOLD], ['Mesmas parcelas na renda fixa', GREY], ['Total pago', DARK]]) + '</div>';
        h += cta('Quer montar sua aposentadoria com cartas?', 'Calculo o valor de carta para a renda que você quer ter.', 'Olá Thiago! Fiz a simulação de aposentadoria no site: carta de ' + brl0(pl.credito) + ', capital estimado de ' + brl0(ap.capital) + ' no fim do plano. Quero entender melhor.');
      }
      out.innerHTML = h;
      avisarAltura();
    }

    function desenharTudo() { desenharCabeca(); desenharForm(); calcular(); }
    desenharTudo();
    var ultimaW = out.clientWidth, t;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(function () { if (Math.abs(out.clientWidth - ultimaW) > 8) { ultimaW = out.clientWidth; calcular(); } }, 120); });
  }

  // Quando a calculadora roda dentro de iframe, avisa a altura para a página mãe (ver embed.js)
  function avisarAltura() {
    if (window.parent === window) return;
    requestAnimationFrame(function () { window.parent.postMessage({ tipo: 'altissimo-calc-altura', altura: document.documentElement.scrollHeight, id: location.pathname }, '*'); });
  }

  function iniciar() { Array.prototype.forEach.call(document.querySelectorAll('.ac-calc:not(.ac-root)'), montar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
  window.AltissimoCalc = { montar: montar, contas: { cronograma: cronograma, venda: calcVenda, aluguel: calcAluguel, compra: calcCompra, aposentadoria: calcAposentadoria }, planos: PLANOS, premissas: PADRAO };
})();
