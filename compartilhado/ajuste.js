// Ajuste de um exercício: valores predefinidos ou os da pessoa, e o recorde dela. Usado pelo site e pelo app.
// Grava em st.ajustes[id] = { on, series, reps, descanso (s) } e st.recordes[id] = { kg, reps }.
(() => {
  const CSS = `
  .aj { display: grid; gap: 12px; }
  .aj-escolha { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; border-radius: 14px;
    border: 1px solid var(--linha); background: var(--carvao); }
  .aj-escolha button { min-height: 40px; border: 0; border-radius: 10px; background: none; color: var(--osso-2);
    font: 600 .9rem var(--texto); cursor: pointer; }
  .aj-escolha button[aria-pressed="true"] { background: var(--osso); color: var(--carvao); }
  .aj-campos { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 8px; }
  .aj-campos[hidden] { display: none; }
  .aj-campos label { display: grid; gap: 5px; align-content: end; font-size: .8rem; color: var(--osso-2); }
  .aj-campos input { width: 100%; min-width: 0; min-height: 46px; padding: 0 10px; border-radius: 12px; text-align: center;
    border: 1px solid var(--linha); background: var(--carvao); color: var(--osso); font: 800 1.2rem var(--display); }
  .aj-campos input::placeholder { color: var(--osso-2); opacity: .7; }
  .aj-campos input:focus { border-color: var(--ouro); outline: none; }
  .aj-recorde input { color: var(--ouro); }
  .aj-rot { font-size: .8rem; font-weight: 600; color: var(--ouro); margin: 0 0 -6px; }`;

  // ex: exercício com os valores predefinidos; alvo: elemento novo a cada chamada
  window.montarAjuste = (alvo, st, ex, aoMudar) => {
    if (!document.getElementById('aj-css')) {
      const s = document.createElement('style'); s.id = 'aj-css'; s.textContent = CSS; document.head.append(s);
    }
    alvo.innerHTML = `<div class="aj">
      <div class="aj-escolha" role="group" aria-label="Séries, repetições e descanso">
        <button type="button" data-meus="">Predefinido</button><button type="button" data-meus="1">Meus valores</button>
      </div>
      <div class="aj-campos">
        <label>Séries<input data-aj="series" type="number" inputmode="numeric" min="1" max="10" step="1"></label>
        <label>Reps<input data-aj="reps" type="text" maxlength="10" autocomplete="off"></label>
        <label>Descanso (s)<input data-aj="descanso" type="number" inputmode="numeric" min="5" max="600" step="5"></label>
      </div>
      <p class="aj-rot">Meu recorde</p>
      <div class="aj-campos aj-recorde">
        <label>Peso máximo (kg)<input data-rec="kg" type="number" inputmode="decimal" min="0" step="0.5" placeholder="—"></label>
        <label>Reps com esse peso<input data-rec="reps" type="number" inputmode="numeric" min="1" step="1" placeholder="—"></label>
      </div>
    </div>`;
    const padrao = { series: ex.series, reps: ex.reps, descanso: segundos(ex.descanso) };
    for (const i of alvo.querySelectorAll('[data-aj]')) {
      i.placeholder = padrao[i.dataset.aj]; // campo vazio usa o predefinido
      i.value = st.ajustes[ex.id]?.[i.dataset.aj] ?? '';
    }
    for (const i of alvo.querySelectorAll('[data-rec]')) i.value = st.recordes[ex.id]?.[i.dataset.rec] ?? '';

    const pintar = () => {
      const on = !!st.ajustes[ex.id]?.on;
      alvo.querySelector('.aj-campos').hidden = !on;
      for (const b of alvo.querySelectorAll('[data-meus]')) b.setAttribute('aria-pressed', !!b.dataset.meus === on);
    };
    alvo.addEventListener('click', e => {
      const b = e.target.closest('[data-meus]');
      if (!b) return;
      st.ajustes[ex.id] = { ...st.ajustes[ex.id], on: !!b.dataset.meus }; // voltar ao predefinido não apaga o que foi digitado
      pintar(); aoMudar();
    });
    alvo.addEventListener('input', e => {
      const { aj, rec } = e.target.dataset;
      const [onde, campo] = aj ? [st.ajustes, aj] : [st.recordes, rec];
      onde[ex.id] = { ...onde[ex.id], [campo]: e.target.value.trim() };
      aoMudar();
    });
    pintar();
  };
})();
