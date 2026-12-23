// Dados dos planos de treino: usados pelo site (main.js) e pelo app (app.js).
// Pull / Legs / Push, da planilha Treino_simplificado.xlsx; ela só traz dias e exercícios,
// então séries, repetições e descanso são valores padrão de hipertrofia
const TREINOS_PPL = {
  PULL: {
    nome: 'Pull', chip: 'Pull', foco: 'Costas, bíceps e antebraços',
    exercicios: [
      { id: 'remada-pronada', nome: 'Remada pronada', series: 3, reps: '8-12', descanso: '2 min' },
      { id: 'puxada-alta', nome: 'Puxada alta', series: 3, reps: '8-12', descanso: '90 s' },
      { id: 'remada-baixa', nome: 'Remada baixa no triângulo', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'posterior-polia', nome: 'Posterior de ombro na polia', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'rosca-inclinada', nome: 'Rosca bíceps inclinada', series: 3, reps: '10-12', descanso: '60 s' },
      { id: 'rosca-martelo', nome: 'Rosca martelo', series: 3, reps: '10-12', descanso: '60 s' },
    ],
  },
  LEGS: {
    nome: 'Legs', chip: 'Legs', foco: 'Inferiores',
    exercicios: [
      { id: 'agachamento-smith', nome: 'Agachamento no Smith', series: 3, reps: '8-12', descanso: '2 min' },
      { id: 'stiff', nome: 'Stiff', series: 3, reps: '8-12', descanso: '2 min' },
      { id: 'extensora-unilateral', nome: 'Cadeira extensora unilateral', series: 3, reps: '12/perna', descanso: '60 s' },
      { id: 'cadeira-flexora', nome: 'Cadeira flexora', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'cadeira-adutora', nome: 'Cadeira adutora', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'panturrilha-maquina', nome: 'Panturrilha na máquina', series: 3, reps: '12-15', descanso: '60 s' },
    ],
  },
  PUSH: {
    nome: 'Push', chip: 'Push', foco: 'Peito, ombros e tríceps',
    exercicios: [
      { id: 'supino-inclinado', nome: 'Supino inclinado', series: 3, reps: '8-12', descanso: '2 min' },
      { id: 'peck-deck', nome: 'Crucifixo na máquina', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'crossover-alta', nome: 'Crossover na polia alta', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'elevacao-lateral', nome: 'Elevação lateral', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'triceps-frances', nome: 'Tríceps francês', series: 3, reps: '10-12', descanso: '60 s' },
      { id: 'triceps-corda', nome: 'Tríceps na polia', series: 3, reps: '10-12', descanso: '60 s' },
    ],
  },
};

// só para o criador de treinos: não fazem parte de nenhum plano pronto
const EXERCICIOS_EXTRAS = [
  { id: 'supino-maquina', nome: 'Supino reto na máquina', series: 3, reps: '10-12', descanso: '90 s' },
  { id: 'desenvolvimento-sentado', nome: 'Desenvolvimento com halteres sentado', series: 3, reps: '10-12', descanso: '90 s' },
  { id: 'leg-press', nome: 'Leg press 45°', series: 3, reps: '10-12', descanso: '2 min' },
  { id: 'cadeira-extensora', nome: 'Cadeira extensora', series: 3, reps: '12-15', descanso: '60 s' },
  { id: 'mesa-flexora', nome: 'Mesa flexora', series: 3, reps: '12-15', descanso: '60 s' },
  { id: 'panturrilha-pe', nome: 'Panturrilha em pé', series: 3, reps: '12-15', descanso: '60 s' },
  { id: 'abdominal-supra', nome: 'Abdominal supra', series: 3, reps: '12-15', descanso: '60 s' },
  { id: 'remada-unilateral', nome: 'Remada unilateral com halter', series: 3, reps: '10/lado', descanso: '90 s' },
  { id: 'rosca-halteres', nome: 'Rosca direta com halteres', series: 2, reps: '10-12', descanso: '60 s' },
  { id: 'agachamento-goblet', nome: 'Agachamento goblet', series: 3, reps: '10-12', descanso: '90 s' },
  { id: 'stiff-halteres', nome: 'Stiff com halteres', series: 3, reps: '10-12', descanso: '90 s' },
  { id: 'cadeira-abdutora', nome: 'Cadeira abdutora', series: 2, reps: '15', descanso: '60 s' },
  { id: 'panturrilha-sentado-maquina', nome: 'Panturrilha sentado na máquina', series: 3, reps: '15', descanso: '60 s' },
  { id: 'prancha', nome: 'Prancha', series: 3, reps: '30 s', descanso: '45 s' },
  { id: 'crucifixo-inverso', nome: 'Crucifixo inverso na máquina', series: 3, reps: '12-15', descanso: '60 s' },
  { id: 'supino-reto', nome: 'Supino reto com barra', series: 4, reps: '5-6', descanso: '2-3 min' },
  { id: 'remada-curvada', nome: 'Remada curvada com barra', series: 3, reps: '8-10', descanso: '2 min' },
  { id: 'face-pull', nome: 'Face pull no cabo', series: 3, reps: '15', descanso: '60 s' },
  { id: 'terra', nome: 'Levantamento terra', series: 3, reps: '5', descanso: '3 min' },
  { id: 'desenvolvimento', nome: 'Desenvolvimento militar em pé', series: 4, reps: '6-8', descanso: '2 min' },
  { id: 'afundo', nome: 'Afundo com halteres', series: 3, reps: '10/perna', descanso: '90 s' },
  { id: 'panturrilha-sentado', nome: 'Panturrilha sentado com halter', series: 3, reps: '15', descanso: '60 s' },
  { id: 'rosca-direta', nome: 'Rosca direta com barra', series: 3, reps: '8-12', descanso: '60 s' },
  { id: 'encolhimento', nome: 'Encolhimento com halteres', series: 3, reps: '12', descanso: '60 s' },
  { id: 'fazendeiro', nome: 'Caminhada do fazendeiro', series: 3, reps: '30-40 m', descanso: '90 s' },
  { id: 'russian-twist', nome: 'Russian twist', series: 2, reps: '20', descanso: '45 s' },
];

// vídeo padrão de cada exercício (ID do YouTube); o link colado no site tem prioridade
const VIDEOS = {
  'agachamento-smith': 'EiZnx6a0zyw', 'supino-reto': 'EZMYCLKuGow', 'remada-curvada': 'JcaEfoMFlW8',
  'elevacao-lateral': 'IwWvZ0rlNXs', 'face-pull': 'z4cDN2oTVxQ', 'panturrilha-pe': 'JPPcsPEgGRM',
  'prancha': 'qNRqGqESAWU', 'terra': '50AkPBZwACQ', 'puxada-alta': 'mPmfwbc_svw',
  'desenvolvimento': 'qbx391vUCt0', 'afundo': '6Zz_RG0EHFE', 'rosca-martelo': 'OnNmaG_tZM4',
  'panturrilha-sentado': 'qP9GavDpYmw', 'abdominal-supra': '7YxVRiATugo', 'stiff': 'u1E3_u2gJYE',
  'supino-inclinado': 'rCPwrZkrVVQ', 'remada-unilateral': 'm4h4jT9patY', 'triceps-corda': 'KhK5HWJfsrQ',
  'rosca-direta': 's4B8UW3BMqk', 'encolhimento': 'AdkMdSoRVPE', 'fazendeiro': 'CeUKHZFNYHs',
  'russian-twist': '17Jl1ROBBF8',
  'supino-maquina': 'bKSvckCwvh4', 'desenvolvimento-sentado': 'eufDL9MmF8A', 'remada-baixa': 'f8AVh4VBbos',
  'leg-press': 'waAxlYvtCcI', 'cadeira-extensora': 'pJZXbaF-MCM', 'mesa-flexora': '2-ULaRrQa7c',
  'peck-deck': 'FzCnfD0gOXo', 'rosca-halteres': 'c__3LAiXYOk', 'agachamento-goblet': 'ge1vdJRP0UA',
  'stiff-halteres': 'cETLf4xXYCQ', 'cadeira-abdutora': '50qHGus1TZk', 'crucifixo-inverso': 'EWwR2Z-yHjQ',
  'panturrilha-sentado-maquina': 'qP9GavDpYmw',
  'remada-pronada': '_vO2dAnz__c', 'posterior-polia': 'Bl6YTyF48Sk', 'rosca-inclinada': 'mUEDnCGrNP4',
  'extensora-unilateral': 'pL0DNBb_HlE', 'cadeira-flexora': 'Zss6E3VU6X0', 'cadeira-adutora': 'FvWoJW4qZQ0',
  'panturrilha-maquina': 'opT3f__p12U', 'crossover-alta': '2U6agrK6NQ4', 'triceps-frances': 'ZFCydwcePfU',
};

// getDay(): 1 = segunda
const PLANOS = {
  ppl: { nome: 'Pull, Legs e Push: 3x por semana', dias: { 1: 'PULL', 3: 'LEGS', 5: 'PUSH' }, mt: false,
    tag: 'Seg · Qua · Sex', rodape: 'Seg · Qua · Sex — treino<br>Ter · Qui · Sáb · Dom — descanso', treinos: TREINOS_PPL },
};

// planos prontos + os criados pela pessoa (guardados no estado)
const planosDe = st => ({ ...PLANOS, ...(st.planosCustom || {}) });
// planos que não existem mais caem no atual; a sessão aberta era do treino antigo
const migrarPlano = st => { if (!planosDe(st)[st.plano]) { st.plano = 'ppl'; st.sessao = null; } };

// "2-3 min" -> 120 s, "90 s" -> 90 s
function segundos(txt) {
  const m = txt.match(/(\d+)(?:-\d+)?\s*(min|s)/);
  return m ? (m[2] === 'min' ? +m[1] * 60 : +m[1]) : 60;
}

// treinos do plano com os valores da pessoa por cima; campo vazio ou inválido fica com o predefinido
const treinosDe = (plano, st) => Object.fromEntries(Object.entries(plano.treinos).map(([k, t]) => [k, {
  ...t, exercicios: t.exercicios.map(e => {
    const a = st.ajustes[e.id];
    if (!a?.on) return e;
    const series = Math.min(10, Math.trunc(a.series)), seg = Math.min(600, Math.trunc(a.descanso));
    return { ...e, series: series > 0 ? series : e.series, reps: a.reps || e.reps,
      descanso: seg > 0 ? (seg % 60 ? `${seg} s` : `${seg / 60} min`) : e.descanso };
  }),
}]));
const recordeTxt = (st, id) => {
  const r = st.recordes[id];
  return r?.kg ? `Recorde: ${r.kg.replace('.', ',')} kg${r.reps ? ` × ${r.reps}` : ''}` : '';
};

// catálogo para o criador de treinos: todos os exercícios, sem repetir, com grupo muscular
const GRUPO = {
  'supino-reto': 'Peito', 'supino-inclinado': 'Peito', 'supino-maquina': 'Peito', 'peck-deck': 'Peito',
  'remada-curvada': 'Costas', 'puxada-alta': 'Costas', 'remada-unilateral': 'Costas', 'remada-baixa': 'Costas', 'terra': 'Costas',
  'elevacao-lateral': 'Ombros', 'face-pull': 'Ombros', 'desenvolvimento': 'Ombros', 'desenvolvimento-sentado': 'Ombros',
  'encolhimento': 'Ombros', 'crucifixo-inverso': 'Ombros',
  'rosca-martelo': 'Braços', 'triceps-corda': 'Braços', 'rosca-direta': 'Braços', 'rosca-halteres': 'Braços',
  'agachamento-smith': 'Pernas', 'panturrilha-pe': 'Pernas', 'afundo': 'Pernas', 'panturrilha-sentado': 'Pernas', 'stiff': 'Pernas',
  'leg-press': 'Pernas', 'cadeira-extensora': 'Pernas', 'mesa-flexora': 'Pernas', 'agachamento-goblet': 'Pernas',
  'stiff-halteres': 'Pernas', 'cadeira-abdutora': 'Pernas', 'panturrilha-sentado-maquina': 'Pernas',
  'prancha': 'Abdômen e core', 'abdominal-supra': 'Abdômen e core', 'russian-twist': 'Abdômen e core', 'fazendeiro': 'Abdômen e core',
  'crossover-alta': 'Peito', 'remada-pronada': 'Costas', 'posterior-polia': 'Ombros',
  'rosca-inclinada': 'Braços', 'triceps-frances': 'Braços',
  'extensora-unilateral': 'Pernas', 'cadeira-flexora': 'Pernas', 'cadeira-adutora': 'Pernas', 'panturrilha-maquina': 'Pernas',
};
const GRUPOS = ['Peito', 'Costas', 'Ombros', 'Braços', 'Pernas', 'Abdômen e core'];
const CATALOGO = [...Object.values(TREINOS_PPL).flatMap(t => t.exercicios), ...EXERCICIOS_EXTRAS]
  .map(e => ({ ...e, grupo: GRUPO[e.id] || 'Outros' }));
