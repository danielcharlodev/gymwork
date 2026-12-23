// Criador de treinos do GymWork: usado pelo site e pelo app.
// Monta um plano a partir do CATALOGO (dados.js) e devolve no mesmo formato dos PLANOS prontos.
(() => {
  const ORDEM = [1, 2, 3, 4, 5, 6, 0]; // segunda primeiro
  const CURTO = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const LONGO = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  const CSS = `
  .cr { display: grid; gap: 16px; }
  .cr h2 { font: 900 2rem/1 var(--display); text-transform: uppercase; }
  .cr-campo { display: grid; gap: 6px; font-size: .9rem; color: var(--osso-2); }
  .cr-campo input { min-height: 46px; padding: 0 14px; border-radius: 12px; border: 1px solid var(--linha);
    background: var(--carvao); color: var(--osso); font: inherit; }
  .cr-dias { display: flex; flex-wrap: wrap; gap: 8px; }
  .cr-dia { min-width: 52px; min-height: 42px; padding: 0 12px; border-radius: 99px; border: 1px solid var(--linha);
    background: var(--lona); color: var(--osso-2); font: 800 1rem var(--display); letter-spacing: .04em; cursor: pointer; }
  .cr-dia[aria-pressed="true"] { background: var(--luva); border-color: var(--luva); color: #fff; }
  .cr-bloco { border: 1px solid var(--linha); border-radius: 16px; padding: 14px; background: var(--lona); display: grid; gap: 10px; }
  .cr-bloco header { display: flex; justify-content: space-between; align-items: baseline; }
  .cr-bloco h3 { font: 800 1.4rem/1 var(--display); text-transform: uppercase; }
  .cr-bloco header small { color: var(--osso-2); }
  .cr details { border-top: 1px solid var(--linha); padding-top: 8px; }
  .cr summary { cursor: pointer; font-weight: 600; padding: 6px 0; list-style-position: inside; }
  .cr summary small { color: var(--luva); font-weight: 600; margin-left: 6px; }
  .cr-ex { display: grid; grid-template-columns: auto 1fr; gap: 2px 10px; align-items: center; padding: 8px 4px; cursor: pointer; }
  .cr-ex input { width: 20px; height: 20px; accent-color: var(--luva); grid-row: span 2; }
  .cr-ex small { color: var(--osso-2); font-size: .8rem; }
  .cr-erro { color: var(--luva); font-weight: 600; min-height: 1.2em; }
  .cr-acoes { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .cr-acoes button { min-height: 48px; border-radius: 14px; font: 600 1rem var(--texto); cursor: pointer;
    border: 1px solid var(--linha); background: transparent; color: var(--osso); }
  .cr-acoes .cr-salvar { background: var(--luva); border-color: var(--luva); color: #fff; }`;

  function montarCriador(alvo, { onSalvar, onCancelar }) {
    if (!document.getElementById('cr-css')) {
      const st = document.createElement('style'); st.id = 'cr-css'; st.textContent = CSS; document.head.append(st);
    }
    const dias = new Set();
    const escolhas = {};   // dia -> Set de ids
    const nomes = {};      // dia -> nome do treino
    const abertos = new Set();
    let nomePlano = '';

    function render() {
      const blocos = ORDEM.filter(w => dias.has(w)).map(w => {
        const sel = escolhas[w];
        const grupos = GRUPOS.map(g => {
          const itens = CATALOGO.filter(e => e.grupo === g);
          const marcados = itens.filter(e => sel.has(e.id)).length;
          const chave = `${w}-${g}`;
          return `<details data-chave="${chave}"${abertos.has(chave) ? ' open' : ''}>
            <summary>${g}${marcados ? `<small>${marcados}</small>` : ''}</summary>
            ${itens.map(e => `<label class="cr-ex"><input type="checkbox" data-dia="${w}" data-ex="${e.id}"${sel.has(e.id) ? ' checked' : ''}>
              <span>${esc(e.nome)}</span><small>${e.series} × ${esc(e.reps)} · ${esc(e.descanso)}</small></label>`).join('')}
          </details>`;
        }).join('');
        return `<section class="cr-bloco">
          <header><h3>${LONGO[w]}</h3><small>${sel.size} exercício${sel.size === 1 ? '' : 's'}</small></header>
          <label class="cr-campo">Nome do treino deste dia
            <input data-nome="${w}" maxlength="30" placeholder="Ex.: Peito e tríceps" value="${esc(nomes[w] || '')}"></label>
          ${grupos}
        </section>`;
      }).join('');

      alvo.innerHTML = `<div class="cr">
        <h2>Criar novo treino</h2>
        <label class="cr-campo">Nome do plano<input id="crNome" maxlength="40" placeholder="Ex.: Meu treino de verão" value="${esc(nomePlano)}"></label>
        <div class="cr-campo">Dias de treino
          <div class="cr-dias">${ORDEM.map(w => `<button type="button" class="cr-dia" data-alterna="${w}" aria-pressed="${dias.has(w)}">${CURTO[w]}</button>`).join('')}</div>
        </div>
        ${blocos || '<p class="cr-campo">Escolha os dias para montar cada treino.</p>'}
        <p class="cr-erro" id="crErro" role="alert"></p>
        <div class="cr-acoes"><button type="button" data-acao="cancelar">Cancelar</button><button type="button" class="cr-salvar" data-acao="salvar">Salvar treino</button></div>
      </div>`;
    }

    function salvar() {
      const erro = msg => { alvo.querySelector('#crErro').textContent = msg; };
      if (!nomePlano.trim()) return erro('Dê um nome ao plano.');
      const ds = ORDEM.filter(w => dias.has(w));
      if (!ds.length) return erro('Escolha pelo menos um dia.');
      const vazio = ds.find(w => !escolhas[w].size);
      if (vazio !== undefined) return erro(`Escolha os exercícios de ${LONGO[vazio].toLowerCase()}.`);

      const treinos = {}, mapa = {};
      for (const w of ds) {
        const exs = CATALOGO.filter(e => escolhas[w].has(e.id)).map(({ grupo, ...e }) => e);
        const gs = [...new Set(CATALOGO.filter(e => escolhas[w].has(e.id)).map(e => e.grupo))];
        const nome = (nomes[w] || '').trim() || `Treino de ${LONGO[w].toLowerCase()}`;
        treinos[`d${w}`] = { nome, chip: nome.slice(0, 8), foco: gs.join(', '), exercicios: exs };
        mapa[w] = `d${w}`;
      }
      const tag = ds.map(w => CURTO[w]).join(' · ');
      onSalvar({
        nome: nomePlano.trim(), dias: mapa, mt: false, custom: true, tag,
        rodape: `${tag} — treino`, treinos,
      });
    }

    alvo.addEventListener('click', e => {
      const b = e.target.closest('[data-alterna], [data-acao]');
      if (!b) return;
      if (b.dataset.alterna) {
        const w = +b.dataset.alterna;
        if (dias.has(w)) dias.delete(w); else { dias.add(w); escolhas[w] = escolhas[w] || new Set(); }
        render();
      } else if (b.dataset.acao === 'salvar') salvar();
      else onCancelar();
    });
    alvo.addEventListener('change', e => {
      const c = e.target;
      if (c.dataset.ex) {
        const s = escolhas[c.dataset.dia];
        if (c.checked) s.add(c.dataset.ex); else s.delete(c.dataset.ex);
        render();
      }
    });
    alvo.addEventListener('input', e => {
      if (e.target.id === 'crNome') nomePlano = e.target.value;
      if (e.target.dataset.nome) nomes[e.target.dataset.nome] = e.target.value;
    });
    alvo.addEventListener('toggle', e => {
      const k = e.target.dataset?.chave;
      if (k) e.target.open ? abertos.add(k) : abertos.delete(k);
    }, true);
    render();
  }

  window.montarCriador = montarCriador;
})();
