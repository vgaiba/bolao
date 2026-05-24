/* ============================================================ */
/* API CLIENT — football-data.org v4                              */
/* Fallback: dados mockados da FIFA quando API indisponível       */
/* ============================================================ */

const API = (() => {
  // Configure sua chave aqui ou via localStorage
  const STORAGE_KEY = 'bolao_api_token';
  const BASE = 'https://api.football-data.org/v4';

  let token = null;
  let initialized = false;

  function init() {
    token = localStorage.getItem(STORAGE_KEY) || null;
    initialized = true;
  }

  function setToken(newToken) {
    token = newToken;
    if (newToken) {
      localStorage.setItem(STORAGE_KEY, newToken);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function hasToken() {
    return !!token;
  }

  async function fetchAPI(path) {
    if (!token) {
      console.warn('API: sem token configurado. Usando dados mockados.');
      return null;
    }

    try {
      const res = await fetch(`${BASE}${path}`, {
        headers: {
          'X-Auth-Token': token,
        },
      });

      if (!res.ok) {
        console.warn(`API: ${res.status} ${res.statusText} em ${path}`);
        return null;
      }

      return await res.json();
    } catch (err) {
      console.warn('API: erro de rede — usando dados locais.', err.message);
      return null;
    }
  }

  /**
   * Busca jogos de uma competição por período.
   * football-data.org: GET /v4/competitions/{id}/matches?dateFrom=...&dateTo=...
   *
   * @param {string} competitionId - Ex: 'WC' ou '2000' (World Cup)
   * @param {string} dateFrom - YYYY-MM-DD
   * @param {string} dateTo - YYYY-MM-DD
   * @returns {Promise<Array|null>} Array de matches no formato da API, ou null pra fallback
   */
  async function getMatches(competitionId, dateFrom, dateTo) {
    const params = new URLSearchParams();
    if (dateFrom) params.set('dateFrom', dateFrom);
    if (dateTo) params.set('dateTo', dateTo);
    params.set('status', 'SCHEDULED,LIVE,IN_PLAY,PAUSED,FINISHED');

    const path = `/competitions/${competitionId}/matches?${params.toString()}`;
    const data = await fetchAPI(path);

    if (!data || !data.matches) return null;

    // Mapeia formato football-data.org → nosso formato interno
    return data.matches.map(m => ({
      id: `api_${m.id}`,
      data: m.utcDate.split('T')[0],
      hora_brasilia: m.utcDate.split('T')[1]?.substring(0, 5) || '--:--',
      grupo: m.group?.replace('GROUP_', '') || null,
      fase: mapStage(m.stage),
      rodada: m.matchday || null,
      casa: mapTeamCode(m.homeTeam),
      fora: mapTeamCode(m.awayTeam),
      local: m.venue || null,
      status: mapStatus(m.status),
      placar: m.score?.fullTime?.home != null
        ? { casa: m.score.fullTime.home, fora: m.score.fullTime.away }
        : null,
      minuto: m.minute || null,
    }));
  }

  // --- Mapeamentos football-data.org → formato interno ---

  function mapStage(stage) {
    const map = {
      'GROUP_STAGE': 'grupo',
      'ROUND_OF_32': 'oitavos-32',
      'ROUND_OF_16': 'oitavas',
      'QUARTER_FINALS': 'quartas',
      'SEMI_FINALS': 'semifinal',
      'THIRD_PLACE': 'terceiro',
      'FINAL': 'final',
    };
    return map[stage] || stage;
  }

  function mapStatus(status) {
    const map = {
      'SCHEDULED': 'agendado',
      'TIMED': 'agendado',
      'LIVE': 'ao_vivo',
      'IN_PLAY': 'ao_vivo',
      'PAUSED': 'ao_vivo',
      'FINISHED': 'encerrado',
      'POSTPONED': 'adiado',
      'CANCELLED': 'cancelado',
    };
    return map[status] || 'agendado';
  }

  function mapTeamCode(team) {
    if (!team) return null;
    // Tenta mapear alguns times comuns
    const nameMap = {
      'Brazil': 'BRA', 'Argentina': 'ARG', 'France': 'FRA', 'Germany': 'GER',
      'England': 'ENG', 'Spain': 'ESP', 'Portugal': 'POR', 'Netherlands': 'NED',
      'Mexico': 'MEX', 'USA': 'USA', 'Canada': 'CAN', 'Japan': 'JPN',
      'South Korea': 'KOR', 'Australia': 'AUS', 'Uruguay': 'URU', 'Colombia': 'COL',
      'Belgium': 'BEL', 'Croatia': 'CRO', 'Senegal': 'SEN', 'Morocco': 'MAR',
      'Ecuador': 'ECU', 'Saudi Arabia': 'KSA', 'Qatar': 'QAT', 'Tunisia': 'TUN',
      'Ghana': 'GHA', 'Cameroon': 'CMR', 'Egypt': 'EGY', 'Nigeria': 'NGA',
    };
    return nameMap[team.name] || team.tla || team.name;
  }

  // Inicializa ao carregar
  init();

  return {
    init,
    setToken,
    hasToken,
    getMatches,
    BASE,
  };
})();
