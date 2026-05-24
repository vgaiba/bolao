/* ============================================================ */
/* FORMAT UTILS                                                   */
/* ============================================================ */

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
               'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

const MESES_ABREV = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun',
                     'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

const DOW = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

const DOW_LONG = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira',
                  'Quinta-feira', 'Sexta-feira', 'Sábado'];

/** Format date as "Seg · 15 jun" in pt-BR */
function formatDateShort(date) {
  const d = new Date(date);
  return `${DOW[d.getDay()]} · ${d.getDate()} ${MESES_ABREV[d.getMonth()].toLowerCase()}`;
}

/** Format date as "Segunda-feira · 15 de junho" */
function formatDateLong(date) {
  const d = new Date(date);
  return `${DOW_LONG[d.getDay()]} · ${d.getDate()} de ${MESES[d.getMonth()].toLowerCase()}`;
}

/** Format countdown from now to a target date+time */
function formatCountdown(targetDate, targetTime) {
  const target = new Date(`${targetDate}T${targetTime}:00-03:00`); // BRT
  const now = new Date();
  const diff = target - now;

  if (diff <= 0) return 'Agora';

  const totalMin = Math.floor(diff / 60000);
  const days = Math.floor(totalMin / 1440);
  const hours = Math.floor((totalMin % 1440) / 60);
  const mins = totalMin % 60;

  if (days > 1) return `${days}d ${hours}h`;
  if (days === 1) return `1d ${hours}h`;
  if (hours > 1) return `${hours}h ${mins}min`;
  if (hours === 1) return `1h ${mins}min`;
  if (mins > 1) return `${mins}min`;
  return '< 1min';
}

/** Pluralize pt-BR (simplified) */
function plural(n, singular, plural_) {
  return n === 1 ? singular : (plural_ || singular + 's');
}

/** Format match description for display */
function formatMatchDesc(match) {
  if (match.casa && match.fora) {
    const t1 = getTeam(match.casa);
    const t2 = getTeam(match.fora);
    return `${t1.nome} × ${t2.nome}`;
  }
  return match.desc || 'A definir';
}
