// Dados dos planos de treino: usados pelo site (main.js) e pelo app (app.js).
// ---------- dados do plano ----------
// treinos avançados: não viram plano, mas os exercícios entram no catálogo do criador
const TREINOS_AVANCADO = {
  A: {
    nome: 'Treino A', chip: 'Musc A',
    foco: 'Força de empurrar + quadríceps',
    exercicios: [
      { id: 'agachamento-smith', nome: 'Agachamento no Smith', series: 4, reps: '5-6', descanso: '2-3 min' },
      { id: 'supino-reto', nome: 'Supino reto com barra', series: 4, reps: '5-6', descanso: '2-3 min' },
      { id: 'remada-curvada', nome: 'Remada curvada com barra', series: 3, reps: '8-10', descanso: '2 min' },
      { id: 'elevacao-lateral', nome: 'Elevação lateral com halter', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'face-pull', nome: 'Face pull no cabo', series: 3, reps: '15', descanso: '60 s' },
      { id: 'panturrilha-pe', nome: 'Panturrilha em pé', series: 3, reps: '10-12', descanso: '60 s' },
      { id: 'prancha', nome: 'Prancha', series: 3, reps: '40 s', descanso: '45 s', opcional: true },
    ],
  },
  B: {
    nome: 'Treino B', chip: 'Musc B',
    foco: 'Força de puxar + posterior',
    exercicios: [
      { id: 'terra', nome: 'Levantamento terra', series: 3, reps: '5', descanso: '3 min' },
      { id: 'puxada-alta', nome: 'Puxada alta na frente', series: 4, reps: '8-10', descanso: '2 min' },
      { id: 'desenvolvimento', nome: 'Desenvolvimento militar em pé', series: 4, reps: '6-8', descanso: '2 min' },
      { id: 'afundo', nome: 'Afundo com halteres', series: 3, reps: '10/perna', descanso: '90 s' },
      { id: 'rosca-martelo', nome: 'Rosca martelo', series: 3, reps: '10-12', descanso: '60 s' },
      { id: 'panturrilha-sentado', nome: 'Panturrilha sentado com halter', series: 3, reps: '15', descanso: '60 s' },
      { id: 'abdominal-supra', nome: 'Abdominal supra', series: 3, reps: '10-15', descanso: '60 s' },
    ],
  },
  C: {
    nome: 'Treino C', chip: 'Musc C',
    foco: 'Volume e acabamento estético',
    exercicios: [
      { id: 'stiff', nome: 'Stiff com barra', series: 3, reps: '8-10', descanso: '2 min' },
      { id: 'supino-inclinado', nome: 'Supino inclinado com halteres', series: 4, reps: '8-10', descanso: '90 s' },
      { id: 'remada-unilateral', nome: 'Remada unilateral com halter', series: 3, reps: '10/lado', descanso: '90 s' },
      { id: 'triceps-corda', nome: 'Tríceps na polia com corda', series: 3, reps: '10-12', descanso: '60 s' },
      { id: 'rosca-direta', nome: 'Rosca direta com barra', series: 3, reps: '8-12', descanso: '60 s' },
      { id: 'elevacao-lateral', nome: 'Elevação lateral com halter', series: 3, reps: '15', descanso: '45 s' },
      { id: 'encolhimento', nome: 'Encolhimento com halteres', series: 3, reps: '12', descanso: '60 s' },
      { id: 'fazendeiro', nome: 'Caminhada do fazendeiro', series: 3, reps: '30-40 m', descanso: '90 s' },
      { id: 'russian-twist', nome: 'Russian twist', series: 2, reps: '20', descanso: '45 s', opcional: true },
    ],
  },
};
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
};

// iniciante 5x: perna separada de superiores, cada músculo ~2x/semana e ~10 séries (ACSM 2026)
const TREINOS_INICIANTE = {
  SA: {
    nome: 'Superior A', chip: 'Sup A', foco: 'Peito, costas e ombros',
    exercicios: [
      { id: 'supino-maquina', nome: 'Supino reto na máquina', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'puxada-alta', nome: 'Puxada alta na frente', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'desenvolvimento-sentado', nome: 'Desenvolvimento com halteres sentado', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'remada-baixa', nome: 'Remada baixa no cabo', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'triceps-corda', nome: 'Tríceps na polia com corda', series: 2, reps: '12-15', descanso: '60 s' },
    ],
  },
  IA: {
    nome: 'Inferior A', chip: 'Inf A', foco: 'Quadríceps, posterior de coxa e panturrilha',
    exercicios: [
      { id: 'leg-press', nome: 'Leg press 45°', series: 3, reps: '10-12', descanso: '2 min' },
      { id: 'cadeira-extensora', nome: 'Cadeira extensora', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'mesa-flexora', nome: 'Mesa flexora', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'panturrilha-pe', nome: 'Panturrilha em pé', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'abdominal-supra', nome: 'Abdominal supra', series: 3, reps: '12-15', descanso: '60 s' },
    ],
  },
  SB: {
    nome: 'Superior B', chip: 'Sup B', foco: 'Peito superior, costas e braços',
    exercicios: [
      { id: 'supino-inclinado', nome: 'Supino inclinado com halteres', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'remada-unilateral', nome: 'Remada unilateral com halter', series: 3, reps: '10/lado', descanso: '90 s' },
      { id: 'peck-deck', nome: 'Crucifixo na máquina (peck deck)', series: 2, reps: '12-15', descanso: '60 s' },
      { id: 'elevacao-lateral', nome: 'Elevação lateral com halter', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'rosca-halteres', nome: 'Rosca direta com halteres', series: 2, reps: '10-12', descanso: '60 s' },
    ],
  },
  IB: {
    nome: 'Inferior B', chip: 'Inf B', foco: 'Glúteos, posterior de coxa e core',
    exercicios: [
      { id: 'agachamento-goblet', nome: 'Agachamento goblet', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'stiff-halteres', nome: 'Stiff com halteres', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'cadeira-abdutora', nome: 'Cadeira abdutora', series: 2, reps: '15', descanso: '60 s' },
      { id: 'panturrilha-sentado-maquina', nome: 'Panturrilha sentado na máquina', series: 3, reps: '15', descanso: '60 s' },
      { id: 'prancha', nome: 'Prancha', series: 3, reps: '30 s', descanso: '45 s' },
    ],
  },
  OB: {
    nome: 'Ombros e braços', chip: 'Omb/Br', foco: 'Ombros, braços e core (dia mais leve)',
    exercicios: [
      { id: 'elevacao-lateral', nome: 'Elevação lateral com halter', series: 3, reps: '15', descanso: '60 s' },
      { id: 'crucifixo-inverso', nome: 'Crucifixo inverso na máquina', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'rosca-martelo', nome: 'Rosca martelo', series: 3, reps: '10-12', descanso: '60 s' },
      { id: 'triceps-corda', nome: 'Tríceps na polia com corda', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'abdominal-supra', nome: 'Abdominal supra', series: 2, reps: '15', descanso: '60 s' },
    ],
  },
};

// iniciante 3x: perna separada de superiores; inferior completo num dia só
const TREINOS_INICIANTE_3X = {
  SA: TREINOS_INICIANTE.SA,
  IN: {
    nome: 'Inferior', chip: 'Inf', foco: 'Pernas completas e core',
    exercicios: [
      { id: 'leg-press', nome: 'Leg press 45°', series: 3, reps: '10-12', descanso: '2 min' },
      { id: 'cadeira-extensora', nome: 'Cadeira extensora', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'mesa-flexora', nome: 'Mesa flexora', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'stiff-halteres', nome: 'Stiff com halteres', series: 3, reps: '10-12', descanso: '90 s' },
      { id: 'panturrilha-pe', nome: 'Panturrilha em pé', series: 3, reps: '12-15', descanso: '60 s' },
      { id: 'abdominal-supra', nome: 'Abdominal supra', series: 3, reps: '12-15', descanso: '60 s' },
    ],
  },
  SB: TREINOS_INICIANTE.SB,
};

// getDay(): 1 = segunda
const PLANOS = {
  ini5: { nome: 'Iniciante: 5x por semana', dias: { 1: 'SA', 2: 'IA', 3: 'SB', 4: 'IB', 5: 'OB' }, mt: false,
    tag: 'Seg a Sex', rodape: 'Seg a Sex — treino<br>Sáb e Dom — descanso', treinos: TREINOS_INICIANTE },
  ini3: { nome: 'Iniciante: 3x por semana', dias: { 1: 'SA', 3: 'IN', 5: 'SB' }, mt: false,
    tag: 'Seg · Qua · Sex', rodape: 'Seg · Qua · Sex — treino<br>Ter · Qui — descanso ativo', treinos: TREINOS_INICIANTE_3X },
};

// planos prontos + os criados pela pessoa (guardados no estado)
const planosDe = st => ({ ...PLANOS, ...(st.planosCustom || {}) });
// planos antigos (antes do GymWork) caem no 5x
const migrarPlano = st => { if (!planosDe(st)[st.plano]) st.plano = 'ini5'; };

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
};
const GRUPOS = ['Peito', 'Costas', 'Ombros', 'Braços', 'Pernas', 'Abdômen e core'];
const CATALOGO = (() => {
  const vistos = {};
  for (const t of [TREINOS_INICIANTE, TREINOS_INICIANTE_3X, TREINOS_AVANCADO])
    for (const tr of Object.values(t))
      for (const e of tr.exercicios) if (!vistos[e.id]) vistos[e.id] = { ...e, opcional: false, grupo: GRUPO[e.id] || 'Outros' };
  return Object.values(vistos);
})();
