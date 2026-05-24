/* ============================================================ */
/* MOCK DATA — Participantes e palpites do bolão                 */
/* ============================================================ */

const PARTICIPANTS = [
  { id: 'u1', nome: 'Você',         avatar: '😎', cor: 'var(--accent-amber)' },
  { id: 'u2', nome: 'Carlos',       avatar: '⚽' },
  { id: 'u3', nome: 'Ana',          avatar: '🌟' },
  { id: 'u4', nome: 'Pedro',        avatar: '🔥' },
  { id: 'u5', nome: 'Marina',       avatar: '💫' },
  { id: 'u6', nome: 'Lucas',        avatar: '🎯' },
];

// Palpites mockados por jogo (id_jogo: { user_id: [casa, fora] })
const ALL_PREDICTIONS = {
  m01: { u1: [2,1], u2: [1,0], u3: [3,1], u4: [2,2], u5: [1,1], u6: [0,1] },
  m02: { u1: [1,2], u2: [2,1], u3: [1,1], u4: [1,3], u5: [2,2], u6: [0,2] },
  m03: { u1: [3,0], u2: [2,0], u3: [2,1], u4: [1,0], u5: [3,1], u6: [1,1] },
  m04: { u1: [2,1], u2: [1,1], u3: [3,0], u4: [2,2], u5: [1,0], u6: [0,2] },
  m05: { u1: [2,0], u2: [1,0], u3: [2,0], u4: [3,0], u5: [1,2], u6: [0,1] },
  m06: { u1: [2,1], u2: [1,0], u3: [3,1], u4: [2,2], u5: [1,1], u6: [0,1] },
  // Default para jogos sem dados mockados específicos
};

function getRandomPrediction(userId, matchId) {
  const saved = ALL_PREDICTIONS[matchId]?.[userId];
  if (saved) return { casa: saved[0], fora: saved[1] };
  // Random fallback
  return { casa: Math.floor(Math.random() * 4), fora: Math.floor(Math.random() * 4) };
}

/** Simula estado ao vivo para teste */
const LIVE_SIMULATION = {
  'm05': { placar: { casa: 1, fora: 0 }, minuto: 34, status: 'ao_vivo' },
  'm06': { placar: { casa: 2, fora: 1 }, minuto: 67, status: 'ao_vivo' },
};
