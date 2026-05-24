/* ============================================================ */
/* TEAMS DATA — 48 seleções da Copa 2026                         */
/* FIFA code, nome, ISO bandeira                                 */
/* ============================================================ */

const TEAMS = {
  // Group A
  MEX: { nome: 'México',             iso: 'mx',     grupo: 'A', cod_br: 'MEX' },
  RSA: { nome: 'África do Sul',      iso: 'za',     grupo: 'A', cod_br: 'AFS' },
  KOR: { nome: 'Coreia do Sul',      iso: 'kr',     grupo: 'A', cod_br: 'COR' },
  CZE: { nome: 'República Tcheca',   iso: 'cz',     grupo: 'A', cod_br: 'RTC' },

  // Group B
  CAN: { nome: 'Canadá',             iso: 'ca',     grupo: 'B', cod_br: 'CAN' },
  BIH: { nome: 'Bósnia e Herzegovina', iso: 'ba',   grupo: 'B', cod_br: 'BOS' },
  QAT: { nome: 'Catar',              iso: 'qa',     grupo: 'B', cod_br: 'CAT' },
  SUI: { nome: 'Suíça',              iso: 'ch',     grupo: 'B', cod_br: 'SUI' },

  // Group C
  BRA: { nome: 'Brasil',             iso: 'br',     grupo: 'C', cod_br: 'BRA' },
  MAR: { nome: 'Marrocos',           iso: 'ma',     grupo: 'C', cod_br: 'MAR' },
  HAI: { nome: 'Haiti',              iso: 'ht',     grupo: 'C', cod_br: 'HAI' },
  SCO: { nome: 'Escócia',            iso: 'gb-sct', grupo: 'C', cod_br: 'ESC' },

  // Group D
  USA: { nome: 'Estados Unidos',     iso: 'us',     grupo: 'D', cod_br: 'EUA' },
  PAR: { nome: 'Paraguai',           iso: 'py',     grupo: 'D', cod_br: 'PAR' },
  AUS: { nome: 'Austrália',          iso: 'au',     grupo: 'D', cod_br: 'AUS' },
  TUR: { nome: 'Turquia',            iso: 'tr',     grupo: 'D', cod_br: 'TUR' },

  // Group E
  GER: { nome: 'Alemanha',           iso: 'de',     grupo: 'E', cod_br: 'ALE' },
  CUW: { nome: 'Curaçau',            iso: 'cw',     grupo: 'E', cod_br: 'CUR' },
  CIV: { nome: 'Costa do Marfim',    iso: 'ci',     grupo: 'E', cod_br: 'CIV' },
  ECU: { nome: 'Equador',            iso: 'ec',     grupo: 'E', cod_br: 'EQU' },

  // Group F
  NED: { nome: 'Holanda',            iso: 'nl',     grupo: 'F', cod_br: 'HOL' },
  JPN: { nome: 'Japão',              iso: 'jp',     grupo: 'F', cod_br: 'JAP' },
  SWE: { nome: 'Suécia',             iso: 'se',     grupo: 'F', cod_br: 'SUE' },
  TUN: { nome: 'Tunísia',            iso: 'tn',     grupo: 'F', cod_br: 'TUN' },

  // Group G
  BEL: { nome: 'Bélgica',            iso: 'be',     grupo: 'G', cod_br: 'BEL' },
  EGY: { nome: 'Egito',              iso: 'eg',     grupo: 'G', cod_br: 'EGI' },
  IRN: { nome: 'Irã',                iso: 'ir',     grupo: 'G', cod_br: 'IRA' },
  NZL: { nome: 'Nova Zelândia',      iso: 'nz',     grupo: 'G', cod_br: 'NZL' },

  // Group H
  ESP: { nome: 'Espanha',            iso: 'es',     grupo: 'H', cod_br: 'ESP' },
  CPV: { nome: 'Cabo Verde',         iso: 'cv',     grupo: 'H', cod_br: 'CPV' },
  KSA: { nome: 'Arábia Saudita',     iso: 'sa',     grupo: 'H', cod_br: 'ARA' },
  URU: { nome: 'Uruguai',            iso: 'uy',     grupo: 'H', cod_br: 'URU' },

  // Group I
  FRA: { nome: 'França',             iso: 'fr',     grupo: 'I', cod_br: 'FRA' },
  SEN: { nome: 'Senegal',            iso: 'sn',     grupo: 'I', cod_br: 'SEN' },
  IRQ: { nome: 'Iraque',             iso: 'iq',     grupo: 'I', cod_br: 'IRQ' },
  NOR: { nome: 'Noruega',            iso: 'no',     grupo: 'I', cod_br: 'NOR' },

  // Group J
  ARG: { nome: 'Argentina',          iso: 'ar',     grupo: 'J', cod_br: 'ARG' },
  ALG: { nome: 'Argélia',            iso: 'dz',     grupo: 'J', cod_br: 'ALG' },
  AUT: { nome: 'Áustria',            iso: 'at',     grupo: 'J', cod_br: 'AUT' },
  JOR: { nome: 'Jordânia',           iso: 'jo',     grupo: 'J', cod_br: 'JOR' },

  // Group K
  POR: { nome: 'Portugal',           iso: 'pt',     grupo: 'K', cod_br: 'POR' },
  COD: { nome: 'RD Congo',           iso: 'cd',     grupo: 'K', cod_br: 'COD' },
  UZB: { nome: 'Uzbequistão',        iso: 'uz',     grupo: 'K', cod_br: 'UZB' },
  COL: { nome: 'Colômbia',           iso: 'co',     grupo: 'K', cod_br: 'COL' },

  // Group L
  ENG: { nome: 'Inglaterra',         iso: 'gb-eng', grupo: 'L', cod_br: 'ING' },
  CRO: { nome: 'Croácia',            iso: 'hr',     grupo: 'L', cod_br: 'CRO' },
  GHA: { nome: 'Gana',               iso: 'gh',     grupo: 'L', cod_br: 'GAN' },
  PAN: { nome: 'Panamá',             iso: 'pa',     grupo: 'L', cod_br: 'PAN' },
};

// Helper: get team by FIFA code
function getTeam(code) {
  return TEAMS[code] || { nome: code, iso: null };
}

// All teams array
const ALL_TEAMS = Object.entries(TEAMS).map(([code, data]) => ({
  code,
  ...data,
}));
