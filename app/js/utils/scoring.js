/* ============================================================ */
/* SCORING LOGIC — Sistema de pontuação do bolão                  */
/* ============================================================ */

/**
 * Avalia um palpite contra o resultado real.
 *
 * @param {Object} palpite - { casa: number, fora: number }
 * @param {Object} resultado - { casa: number, fora: number }
 * @returns {Object} { categoria: 'cravou'|'vencedor'|'empate'|'saldo'|'zerou', pontos: number }
 */
function avaliarPalpite(palpite, resultado) {
  if (!palpite || !resultado) return { categoria: 'zerou', pontos: 0 };

  const p1 = palpite.casa;
  const p2 = palpite.fora;
  const r1 = resultado.casa;
  const r2 = resultado.fora;

  // Placard exato
  if (p1 === r1 && p2 === r2) {
    return { categoria: 'cravou', pontos: 10 };
  }

  // Acertou o resultado (vitória/empate) mas não o placar
  const resultadoReal = Math.sign(r1 - r2);
  const resultadoPalpite = Math.sign(p1 - p2);
  if (resultadoReal === resultadoPalpite) {
    return resultadoReal === 0
      ? { categoria: 'empate', pontos: 5 }
      : { categoria: 'vencedor', pontos: 5 };
  }

  // Acertou o saldo de gols mas não o vencedor
  if ((p1 - p2) === (r1 - r2)) {
    return { categoria: 'saldo', pontos: 3 };
  }

  // Errou tudo
  return { categoria: 'zerou', pontos: 0 };
}

/** Label for score category */
function labelCategoria(cat) {
  const map = {
    cravou: 'Cravou',
    vencedor: 'Vencedor',
    empate: 'Empate',
    saldo: 'Saldo',
    zerou: 'Zerou',
  };
  return map[cat] || cat;
}
