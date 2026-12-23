// Atualização automática: cada push no GitHub publica um pacote novo (.github/workflows/publicar.yml)
// e o app troca os próprios arquivos, sem reinstalar o APK. No navegador comum nada disto roda.
(() => {
  const { CapacitorUpdater: Atualizador, CapacitorHttp: Http, App } = window.Capacitor?.Plugins || {};
  if (!Atualizador || !Http) return;
  const MANIFESTO = 'https://github.com/danielcharlodev/gymwork/releases/latest/download/versao.json';
  const PRONTA = 'gymwork-atualizacao'; // pacote baixado, esperando a hora de entrar
  const TENTADA = 'gymwork-tentada';    // última versão aplicada; se ela falhou, não baixa de novo

  // sem esta confirmação em 10 s o plugin volta para a versão anterior; só confirma se a tela foi montada
  if (document.getElementById('tela').children.length) Atualizador.notifyAppReady().then(r => { versaoApp = r.bundle.version; });

  const abrindo = () => !!document.getElementById('abertura');
  // trocar de versão recarrega a tela: nunca no meio de um treino, da criação de plano ou de um vídeo
  const livre = () => abrindo() || (!['sessao', 'criar'].includes(document.body.dataset.tela)
    && !document.getElementById('folha').open && document.getElementById('descanso').hidden);

  async function aplicar() {
    const p = JSON.parse(localStorage.getItem(PRONTA));
    if (!p || !livre()) return false;
    localStorage.removeItem(PRONTA);
    localStorage.setItem(TENTADA, p.version);
    try { await Atualizador.set({ id: p.id }); }
    catch (e) { localStorage.removeItem(TENTADA); throw e; } // pacote sumiu (APK reinstalado): pode baixar de novo
    return true;
  }

  async function procurar() {
    const r = await Http.get({ url: MANIFESTO, connectTimeout: 8000, readTimeout: 8000 });
    if (r.status !== 200) return;
    const nova = typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
    const { bundle } = await Atualizador.current();
    if ([bundle.version, localStorage.getItem(TENTADA)].includes(nova.version)) return;
    const { id } = await Atualizador.download(nova);
    localStorage.setItem(PRONTA, JSON.stringify({ id, version: nova.version }));
    if (abrindo()) await aplicar(); // baixou durante a abertura: já entra na versão nova
  }

  let rodando = false;
  async function atualizar() {
    if (rodando) return;
    rodando = true;
    try { if (!await aplicar() && !localStorage.getItem(PRONTA)) await procurar(); }
    catch (e) { console.warn('atualização:', e.message); } // sem internet: tenta na próxima abertura
    finally { rodando = false; }
  }
  App?.addListener('resume', atualizar);
  atualizar();
})();
