// App mobile do GymWork. Dados dos planos vêm de dados.js (compartilhado com o site).
// Mesmo formato de estado do site: dá para levar a lógica de um para o outro.

const KEY = 'gymwork-v1';
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
const HOJE = ymd(hoje);
const SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

let state;
try { state = JSON.parse(localStorage.getItem(KEY)); } catch { state = null; }
state = Object.assign({ nome: '', plano: 'ppl', inicio: HOJE, sabadoMT: false, reg: {}, cargas: {}, videos: {}, sessao: null, planosCustom: {}, ajustes: {}, recordes: {} }, state || {});
migrarPlano(state);
const salvar = () => localStorage.setItem(KEY, JSON.stringify(state));
salvar();

let PLANO, TREINOS, MUSC_DIA;
function aplicarPlano() {
  PLANO = planosDe(state)[state.plano] || PLANOS.ppl;
  TREINOS = treinosDe(PLANO, state);
  MUSC_DIA = PLANO.dias;
}
aplicarPlano();

const tela = document.getElementById('tela');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- regras (mesmas do site) ----------
function planejado(d, mod) {
  const w = d.getDay();
  return mod === 'musc' ? w in MUSC_DIA : PLANO.mt && (w === 2 || w === 4 || (w === 6 && state.sabadoMT));
}
const presente = (key, mod) => !!state.reg[key]?.[mod];
function marcar(key, mod, on) {
  state.reg[key] = state.reg[key] || {};
  if (on) state.reg[key][mod] = true; else delete state.reg[key][mod];
  salvar();
}

function stats(mod) {
  const ano = hoje.getFullYear(), mes = hoje.getMonth();
  let plan = 0, planAteHoje = 0, pres = 0, presFreq = 0, anoTreinos = 0, anoFaltas = 0;
  for (let d = new Date(ano, 0, 1); d.getFullYear() === ano; d.setDate(d.getDate() + 1)) {
    const key = ymd(d), p = planejado(d, mod), foi = presente(key, mod), noMes = d.getMonth() === mes;
    if (noMes && p) plan++;
    if (noMes && p && key <= HOJE && key >= state.inicio) planAteHoje++;
    if (noMes && foi) pres++;
    if (noMes && foi && p && key <= HOJE && key >= state.inicio) presFreq++;
    if (foi) anoTreinos++;
    if (p && !foi && key < HOJE && key >= state.inicio) anoFaltas++;
  }
  const freq = planAteHoje ? Math.min(100, Math.round((presFreq / planAteHoje) * 100)) : 0;
  return { plan, pres, freq, anoTreinos, anoFaltas };
}

// duração aproximada: ~40 s por série + descanso
const minutos = t => Math.round(t.exercicios.reduce((s, e) => s + e.series * (40 + segundos(e.descanso)), 0) / 300) * 5;
const thumb = id => `https://i.ytimg.com/vi/${state.videos[id] || VIDEOS[id]}/mqdefault.jpg`;
const recordeHTML = id => { const r = recordeTxt(state, id); return r && `<small class="recorde">${esc(r)}</small>`; };
const carga = id => state.cargas[id] ? `${state.cargas[id]} kg` : 'sem carga';

// ---------- tela HOJE ----------
function semanaHTML() {
  const seg = new Date(hoje); seg.setDate(hoje.getDate() - ((hoje.getDay() + 6) % 7));
  let html = '';
  for (let i = 0; i < 7; i++) {
    const d = new Date(seg); d.setDate(seg.getDate() + i);
    const key = ymd(d);
    const mods = ['musc', 'mt'].filter(m => planejado(d, m) || presente(key, m));
    const est = mods.length === 0 ? 'livre'
      : mods.every(m => presente(key, m)) ? 'feito'
      : key < HOJE && key >= state.inicio ? 'falta' : 'aberto';
    html += `<li class="dia ${est}${key === HOJE ? ' hoje' : ''}">
      <small>${SEMANA[d.getDay()]}</small><b>${d.getDate()}</b>
      <i class="pontos">${mods.map(m => `<em class="${m}"></em>`).join('')}</i></li>`;
  }
  return `<ol class="semana" aria-label="Esta semana">${html}</ol>`;
}

function proximoTreino() {
  for (let i = 1; i <= 7; i++) {
    const d = new Date(hoje); d.setDate(hoje.getDate() + i);
    const k = MUSC_DIA[d.getDay()];
    if (k) return { t: TREINOS[k], quando: i === 1 ? 'amanhã' : DIAS[d.getDay()] };
  }
}

function telaHoje() {
  const k = MUSC_DIA[hoje.getDay()];
  const t = TREINOS[k];
  const feito = presente(HOJE, 'musc');
  const emAndamento = state.sessao?.data === HOJE && !feito;
  const hora = new Date().getHours();
  const saud = hora < 12 ? 'Bom dia' : hora < 18 ? 'Boa tarde' : 'Boa noite';
  const dataTxt = hoje.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  const dataCap = dataTxt[0].toUpperCase() + dataTxt.slice(1);

  let hero;
  if (t) {
    const total = t.exercicios.reduce((s, e) => s + e.series, 0);
    const pct = emAndamento ? Math.round(seriesFeitas() / total * 100) : 0;
    hero = `<article class="hero">
      <p class="rotulo">Treino de hoje</p>
      <h2>${esc(t.nome)}</h2>
      <p class="foco">${esc(t.foco)}</p>
      <ul class="hero-info"><li><b>${t.exercicios.length}</b> exercícios</li><li><b>${total}</b> séries</li><li><b>~${minutos(t)}</b> min</li></ul>
      ${feito
        ? `<a class="btn cheio ok" href="#sessao/${k}">✓ Treino concluído</a>`
        : `<a class="btn cheio" href="#sessao/${k}">${emAndamento ? `Continuar treino · ${pct}%` : 'Começar treino'}</a>`}
    </article>`;
  } else if (planejado(hoje, 'mt')) {
    const foi = presente(HOJE, 'mt');
    hero = `<article class="hero descanso-card">
      <p class="rotulo">Hoje</p>
      <h2>Dia de muay thai</h2>
      <p class="foco">Sem musculação hoje. Use caneleira e coma um pouco mais (~3.000 kcal).</p>
      <button class="btn cheio ${foi ? 'ok' : 'ouro-cheio'}" data-mt>${foi ? '✓ Fui na aula' : 'Marcar presença na aula'}</button>
    </article>`;
  } else {
    const p = proximoTreino();
    hero = `<article class="hero descanso-card">
      <p class="rotulo">Hoje</p>
      <h2>Dia de descanso</h2>
      <p class="foco">Sono, água e proteína em dia. É no descanso que o músculo cresce.</p>
      ${p ? `<p class="proximo">Próximo: <b>${esc(p.t.nome)}</b>, ${p.quando}</p>` : ''}
    </article>`;
  }

  const mtHoje = t && planejado(hoje, 'mt'); // em dia só de luta o cartão principal já cuida da aula
  const mt = mtHoje ? `<article class="cartao mt-card">
      <div><p class="rotulo">Muay thai</p><h3>Aula de hoje</h3></div>
      <button class="btn ${presente(HOJE, 'mt') ? 'cheio ouro' : 'ghost'}" data-mt>${presente(HOJE, 'mt') ? '✓ Fui na aula' : 'Marcar presença'}</button>
    </article>` : '';

  const s = stats('musc');
  const smt = PLANO.mt ? stats('mt') : null;
  const barra = (st, cls, nome) => `<div class="meta-linha">
      <span>${nome}</span><b>${st.pres}<small>/${st.plan}</small></b>
      <div class="trilho"><i class="${cls}" style="width:${st.plan ? Math.min(100, st.pres / st.plan * 100) : 0}%"></i></div></div>`;

  tela.innerHTML = `
    <header class="topo">
      <p class="data">${dataCap}</p>
      <h1>${saud}, ${esc(state.nome || 'atleta')}</h1>
    </header>
    ${semanaHTML()}
    ${hero}
    ${mt}
    <article class="cartao">
      <p class="rotulo">${hoje.toLocaleDateString('pt-BR', { month: 'long' })}</p>
      ${barra(s, 'musc', 'Musculação')}
      ${smt ? barra(smt, 'mt', 'Muay thai') : ''}
    </article>`;
}

// ---------- tela TREINOS ----------
let treinoVisto;
function telaTreinos() {
  if (!TREINOS[treinoVisto]) treinoVisto = MUSC_DIA[hoje.getDay()] || Object.keys(TREINOS)[0];
  const t = TREINOS[treinoVisto];
  tela.innerHTML = `
    <header class="topo"><h1>Treinos</h1><p class="data">${esc(PLANO.nome)}</p></header>
    <div class="chips" role="tablist">${Object.entries(TREINOS).map(([k, tr]) =>
      `<button role="tab" class="chip${k === treinoVisto ? ' on' : ''}" aria-selected="${k === treinoVisto}" data-ver="${k}">${esc(tr.nome)}</button>`).join('')}</div>
    <p class="foco-lista">${esc(t.foco)} · ~${minutos(t)} min</p>
    <ul class="lista">${t.exercicios.map((e, i) => `
      <li><button class="linha" data-ex="${e.id}" data-i="${i}">
        <img src="${thumb(e.id)}" alt="" loading="lazy">
        <span class="linha-txt"><b>${esc(e.nome)}</b><small>${e.series} × ${esc(e.reps)} · ${esc(e.descanso)}</small>${recordeHTML(e.id)}</span>
        <span class="linha-carga">${carga(e.id)}</span>
      </button></li>`).join('')}</ul>
    <a class="btn cheio flutua" href="#sessao/${treinoVisto}">Começar ${esc(t.nome)}</a>`;
}

// ---------- tela SESSÃO (treino em andamento) ----------
function sessaoDe(k) {
  if (state.sessao?.data !== HOJE || state.sessao.treino !== k) {
    state.sessao = { data: HOJE, treino: k, sets: {} };
    salvar();
  }
  return state.sessao;
}
// só conta as séries que ainda existem: a pessoa pode diminuir o número no meio do treino
const seriesDe = e => (state.sessao?.sets[e.id] || []).slice(0, e.series);
const seriesFeitas = () => (TREINOS[state.sessao?.treino]?.exercicios || []).flatMap(seriesDe).filter(Boolean).length;

function telaSessao(k) {
  const t = TREINOS[k];
  if (!t) return (location.hash = '#hoje');
  sessaoDe(k);
  const total = t.exercicios.reduce((s, e) => s + e.series, 0);
  const feitas = seriesFeitas();
  tela.innerHTML = `
    <header class="sessao-topo">
      <a href="#hoje" class="voltar" aria-label="Voltar">‹</a>
      <div><h1>${esc(t.nome)}</h1><p>${feitas} de ${total} séries</p></div>
    </header>
    <div class="trilho grosso"><i class="musc" style="width:${feitas / total * 100}%"></i></div>
    <ol class="exs">${t.exercicios.map((e, i) => {
      const sets = seriesDe(e);
      const completo = sets.filter(Boolean).length === e.series;
      return `<li class="ex${completo ? ' completo' : ''}">
        <button class="ex-video" data-ex="${e.id}" data-i="${i}" aria-label="Ver vídeo: ${esc(e.nome)}">
          <img src="${thumb(e.id)}" alt="" loading="lazy"><span>▶</span></button>
        <button class="ex-txt" data-ex="${e.id}">
          <b>${esc(e.nome)}</b>
          <small>${e.series} × ${esc(e.reps)} · descanso ${esc(e.descanso)}${e.opcional ? ' · opcional' : ''}</small>
          ${recordeHTML(e.id)}<small class="ajustar">Ajustar ›</small>
        </button>
        <label class="ex-carga"><input type="number" inputmode="decimal" min="0" step="0.5" data-carga="${e.id}"
          value="${state.cargas[e.id] ?? ''}" placeholder="—" aria-label="Carga em kg"><small>kg</small></label>
        <div class="bolhas">${Array.from({ length: e.series }, (_, s) =>
          `<button class="bolha${sets[s] ? ' on' : ''}" data-set="${e.id}" data-s="${s}" data-desc="${segundos(e.descanso)}"
            aria-pressed="${!!sets[s]}" aria-label="Série ${s + 1}">${sets[s] ? '✓' : s + 1}</button>`).join('')}</div>
      </li>`;
    }).join('')}</ol>
    <button class="btn cheio flutua" id="concluir">${presente(HOJE, 'musc') ? '✓ Concluído · voltar' : 'Concluir treino'}</button>`;
}

// ---------- tela PROGRESSO ----------
let calRef = new Date(hoje.getFullYear(), hoje.getMonth(), 1);
function anel(st, cls, nome) {
  return `<div class="anel-box">
    <svg viewBox="0 0 100 100" class="anel"><circle cx="50" cy="50" r="42"/><circle class="${cls}" cx="50" cy="50" r="42"
      style="stroke-dashoffset:${263.9 * (1 - st.freq / 100)}"/></svg>
    <b>${st.freq}%</b><span>${nome}</span>
    <ul><li><b>${st.pres}/${st.plan}</b> no mês</li><li><b>${st.anoTreinos}</b> no ano</li><li><b>${st.anoFaltas}</b> faltas</li></ul>
  </div>`;
}
let versaoApp = ''; // preenchida por atualizar.js, só no Android
function telaProgresso() {
  const m = calRef.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  let cal = SEMANA.map(d => `<span class="dow">${d[0]}</span>`).join('');
  for (let i = 0; i < calRef.getDay(); i++) cal += '<span></span>';
  const ult = new Date(calRef.getFullYear(), calRef.getMonth() + 1, 0).getDate();
  for (let n = 1; n <= ult; n++) {
    const d = new Date(calRef.getFullYear(), calRef.getMonth(), n), key = ymd(d);
    const mod = planejado(d, 'musc') ? 'musc' : planejado(d, 'mt') ? 'mt' : null;
    const extra = !mod && (presente(key, 'musc') || presente(key, 'mt'));
    const est = !mod ? (extra ? 'pres' : '') : presente(key, mod) ? 'pres' : key < state.inicio ? '' : key < HOJE ? 'falta' : 'plan';
    cal += mod
      ? `<button class="cd ${mod} ${est}${key === HOJE ? ' hoje' : ''}" data-dia="${key}" data-mod="${mod}" aria-pressed="${presente(key, mod)}">${n}</button>`
      : `<span class="cd ${est}${key === HOJE ? ' hoje' : ''}">${n}</span>`;
  }
  tela.innerHTML = `
    <header class="topo"><h1>Progresso</h1><p class="data">Frequência do mês e do ano</p></header>
    <div class="aneis">${anel(stats('musc'), 'musc', 'Musculação')}${PLANO.mt ? anel(stats('mt'), 'mt', 'Muay thai') : ''}</div>
    <article class="cartao">
      <div class="cal-topo"><button data-mes="-1" aria-label="Mês anterior">‹</button><b>${m[0].toUpperCase() + m.slice(1)}</b><button data-mes="1" aria-label="Próximo mês">›</button></div>
      <div class="cal">${cal}</div>
      <p class="dica">Toque num dia de treino para marcar ou desmarcar presença.</p>
    </article>
    <article class="cartao ajustes">
      <p class="rotulo">Ajustes</p>
      <label>Plano<select id="aPlano">${Object.entries(planosDe(state)).map(([k, p]) => `<option value="${k}"${k === state.plano ? ' selected' : ''}>${esc(p.nome)}</option>`).join('')}</select></label>
      <label>Início do acompanhamento<input type="date" id="aInicio" value="${state.inicio}" max="${HOJE}"></label>
      <a class="btn cheio" href="#criar">+ Criar novo treino</a>
      ${PLANO.custom ? '<button class="btn ghost" data-excluir>Excluir este plano</button>' : ''}
      <button class="btn ghost" data-trocar-nome>Trocar nome (${esc(state.nome)})</button>
      ${versaoApp ? `<p class="dica">Versão ${esc(versaoApp)}</p>` : ''}
    </article>`;
}

// ---------- tela CRIAR (criador de treinos compartilhado: criador.js) ----------
function telaCriar() {
  const alvo = document.createElement('div'); // container novo a cada vez (o criador prende eventos nele)
  tela.replaceChildren(alvo);
  montarCriador(alvo, {
    onSalvar: plano => {
      const id = 'c' + Date.now();
      state.planosCustom[id] = plano;
      state.plano = id; state.sessao = null;
      salvar(); aplicarPlano();
      location.hash = '#treinos';
    },
    onCancelar: () => { location.hash = '#progresso'; },
  });
}

// ---------- rotas ----------
function render() {
  const [rota, arg] = location.hash.slice(1).split('/');
  const aba = ['hoje', 'treinos', 'progresso', 'sessao', 'criar'].includes(rota) ? rota : 'hoje';
  document.body.dataset.tela = aba;
  document.querySelectorAll('.abas a').forEach(a => a.toggleAttribute('aria-current', a.dataset.aba === aba));
  ({ hoje: telaHoje, treinos: telaTreinos, progresso: telaProgresso, sessao: () => telaSessao(arg), criar: telaCriar })[aba]();
  if (aba !== 'sessao') pararDescanso();
}
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });

// ---------- cliques ----------
tela.addEventListener('click', e => {
  const el = e.target.closest('button, a');
  if (!el) return;
  if (el.dataset.ver) { treinoVisto = el.dataset.ver; telaTreinos(); return; }
  if (el.dataset.ex) { abrirFolha(el.dataset.ex); return; }
  if (el.hasAttribute('data-mt')) { marcar(HOJE, 'mt', !presente(HOJE, 'mt')); telaHoje(); vibrar(); return; }
  if (el.dataset.set) {
    const { set: id, s } = el.dataset;
    const sets = state.sessao.sets[id] = state.sessao.sets[id] || [];
    sets[s] = !sets[s];
    salvar();
    const y = scrollY;
    telaSessao(state.sessao.treino);
    scrollTo(0, y);
    if (sets[s]) { vibrar(); iniciarDescanso(+el.dataset.desc); }
    return;
  }
  if (el.id === 'concluir') {
    if (!presente(HOJE, 'musc')) { marcar(HOJE, 'musc', true); comemorar(); }
    location.hash = '#hoje';
    return;
  }
  if (el.dataset.dia) { marcar(el.dataset.dia, el.dataset.mod, !presente(el.dataset.dia, el.dataset.mod)); telaProgresso(); vibrar(); return; }
  if (el.dataset.mes) { calRef.setMonth(calRef.getMonth() + +el.dataset.mes); telaProgresso(); return; }
  if (el.hasAttribute('data-excluir')) {
    if (!confirm(`Excluir o plano "${PLANO.nome}"? Isso não pode ser desfeito.`)) return;
    delete state.planosCustom[state.plano];
    state.plano = 'ppl'; state.sessao = null; salvar(); aplicarPlano(); telaProgresso();
    return;
  }
  if (el.hasAttribute('data-trocar-nome')) { state.nome = ''; salvar(); mostrarEntrada(); }
});
tela.addEventListener('input', e => {
  const id = e.target.dataset.carga;
  if (!id) return;
  if (e.target.value === '') delete state.cargas[id]; else state.cargas[id] = e.target.value;
  salvar();
});
tela.addEventListener('change', e => {
  if (e.target.id === 'aPlano') { state.plano = e.target.value; state.sessao = null; salvar(); aplicarPlano(); telaProgresso(); }
  if (e.target.id === 'aInicio' && e.target.value) { state.inicio = e.target.value; salvar(); telaProgresso(); }
  if (e.target.id === 'aSabado') { state.sabadoMT = e.target.checked; salvar(); telaProgresso(); }
});

const vibrar = () => navigator.vibrate?.(30);
function comemorar() {
  vibrar();
  const c = document.createElement('div');
  c.className = 'festa';
  c.innerHTML = '<b>✓</b><span>Treino concluído!</span>';
  document.body.append(c);
  setTimeout(() => c.remove(), 1800);
}

// ---------- timer de descanso ----------
const desc = document.getElementById('descanso');
let fimDesc = 0, totalDesc = 0, tickDesc;
function iniciarDescanso(seg) {
  totalDesc = seg; fimDesc = Date.now() + seg * 1000;
  desc.hidden = false;
  clearInterval(tickDesc);
  tickDesc = setInterval(atualizarDescanso, 250);
  atualizarDescanso();
}
function atualizarDescanso() {
  const resta = Math.max(0, Math.ceil((fimDesc - Date.now()) / 1000));
  document.getElementById('descansoTempo').textContent = `${Math.floor(resta / 60)}:${String(resta % 60).padStart(2, '0')}`;
  document.getElementById('descansoFill').style.transform = `scaleX(${resta / totalDesc})`;
  if (resta === 0) { navigator.vibrate?.([200, 100, 200]); pararDescanso(); }
}
function pararDescanso() { clearInterval(tickDesc); desc.hidden = true; }
document.getElementById('descansoPular').onclick = pararDescanso;
document.getElementById('descansoMais').onclick = () => { fimDesc += 15000; totalDesc += 15; atualizarDescanso(); };

// ---------- folha do vídeo (sobe de baixo) ----------
const folha = document.getElementById('folha');
let folhaEx = null;
const exPorId = id => Object.values(TREINOS).flatMap(t => t.exercicios).find(e => e.id === id);
function videoSrc(id, som) {
  const v = state.videos[id] || VIDEOS[id];
  const base = `https://www.youtube-nocookie.com/embed/${v}?playsinline=1&rel=0&origin=${encodeURIComponent(location.origin)}`;
  // loop exige playlist=<mesmo id>; mudo para permitir autoplay
  return som ? `${base}&autoplay=1&controls=1` : `${base}&autoplay=1&mute=1&loop=1&playlist=${v}&controls=0`;
}
function porVideo(som) {
  document.getElementById('folhaVideo').innerHTML = `<iframe src="${videoSrc(folhaEx, som)}" title="Vídeo do exercício"
    allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
}
function abrirFolha(id) {
  const e = exPorId(id);
  if (!e) return;
  folhaEx = id;
  document.getElementById('folhaTitulo').textContent = e.nome;
  const meta = () => {
    const x = exPorId(id);
    document.getElementById('folhaMeta').textContent = `${x.series} séries × ${x.reps} · descanso ${x.descanso}`;
  };
  meta();
  const alvo = document.createElement('div'); // container novo a cada abertura (o ajuste prende eventos nele)
  document.getElementById('folhaAjuste').replaceChildren(alvo);
  const predefinido = Object.values(PLANO.treinos).flatMap(t => t.exercicios).find(x => x.id === id);
  montarAjuste(alvo, state, predefinido, () => { salvar(); TREINOS = treinosDe(PLANO, state); meta(); });
  document.getElementById('folhaCarga').value = state.cargas[id] ?? '';
  porVideo(false);
  folha.showModal();
  history.pushState({ folha: true }, ''); // botão voltar do Android fecha a folha
}
function fecharFolha() { if (history.state?.folha) history.back(); else folha.close(); }
addEventListener('popstate', () => { if (folha.open) folha.close(); });
folha.addEventListener('cancel', e => { e.preventDefault(); fecharFolha(); });
folha.addEventListener('click', e => { if (e.target === folha) fecharFolha(); }); // toque fora fecha
folha.addEventListener('close', () => {
  if (!folha.open) document.getElementById('folhaVideo').innerHTML = '';
  // atualiza a carga mostrada nas listas sem perder a rolagem
  if (document.body.dataset.tela !== 'progresso') { const y = scrollY; render(); scrollTo(0, y); }
});
document.getElementById('folhaFechar').onclick = fecharFolha;
document.getElementById('folhaSom').onclick = () => porVideo(true);
document.getElementById('folhaCarga').addEventListener('input', e => {
  if (e.target.value === '') delete state.cargas[folhaEx]; else state.cargas[folhaEx] = e.target.value;
  salvar();
});

// botão voltar do Android (plugin @capacitor/app; no navegador comum não existe e é ignorado)
const AppNativo = window.Capacitor?.Plugins?.App;
AppNativo?.addListener('backButton', () => {
  document.activeElement?.blur(); // evita que o voltar mexa num campo com foco
  if (folha.open) return fecharFolha();
  if (!entrada.hidden) return AppNativo.minimizeApp();
  if (document.body.dataset.tela === 'criar') { location.hash = '#progresso'; return; }
  if (document.body.dataset.tela !== 'hoje') { location.hash = '#hoje'; return; }
  AppNativo.minimizeApp();
});

// ---------- abertura + cadastro/login ----------
const entrada = document.getElementById('entrada');
function mostrarEntrada() {
  const temNome = !!state.nome;
  document.getElementById('entradaTitulo').textContent = temNome ? `Olá de novo, ${state.nome}` : 'Bem-vindo ao GymWork';
  document.getElementById('entradaTexto').textContent = temNome ? 'Bora treinar? Seu plano está te esperando.' : 'Para começar, como você se chama?';
  document.getElementById('entradaCampo').hidden = temNome;
  document.getElementById('entradaNome').required = !temNome;
  document.getElementById('entradaNome').value = '';
  document.getElementById('entradaBtn').textContent = temNome ? 'Entrar' : 'Começar';
  document.getElementById('entradaTrocar').hidden = !temNome;
  entrada.hidden = false;
}
document.getElementById('entradaForm').onsubmit = e => {
  e.preventDefault();
  if (!state.nome) {
    const n = document.getElementById('entradaNome').value.trim();
    if (!n) return;
    state.nome = n; salvar();
  }
  document.activeElement?.blur();
  entrada.hidden = true;
  render();
};
document.getElementById('entradaTrocar').onclick = () => { state.nome = ''; salvar(); mostrarEntrada(); };
// a abertura dura ~1,6 s; depois vem o cadastro/login (trava caso a animação não rode)
const semAnim = matchMedia('(prefers-reduced-motion: reduce)').matches;
setTimeout(() => { document.getElementById('abertura')?.remove(); mostrarEntrada(); }, semAnim ? 0 : 1700);

render();
