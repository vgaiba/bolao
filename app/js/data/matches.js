/* ============================================================ */
/* MATCHES DATA — Tabela completa Copa do Mundo 2026             */
/* Fonte: FIFA.com — 104 jogos, 11/jun a 19/jul 2026             */
/* ============================================================ */

const MATCHES = [
  // ==========================================
  // FASE DE GRUPOS — 1ª RODADA
  // ==========================================

  // Qui, 11 jun 2026
  { id:'m01', data:'2026-06-11', hora_brasilia:'16:00', hora_local:'13:00', grupo:'A', fase:'grupo', rodada:1,
    casa:'MEX', fora:'RSA', local:'Cidade do México', estadio:'Estádio Azteca', status:'agendado' },
  { id:'m02', data:'2026-06-11', hora_brasilia:'23:00', hora_local:'20:00', grupo:'A', fase:'grupo', rodada:1,
    casa:'KOR', fora:'CZE', local:'Guadalajara', estadio:'Estádio Akron', status:'agendado' },

  // Sex, 12 jun 2026
  { id:'m03', data:'2026-06-12', hora_brasilia:'16:00', hora_local:'15:00', grupo:'B', fase:'grupo', rodada:1,
    casa:'CAN', fora:'BIH', local:'Toronto', estadio:'BMO Field', status:'agendado' },
  { id:'m04', data:'2026-06-12', hora_brasilia:'22:00', hora_local:'18:00', grupo:'D', fase:'grupo', rodada:1,
    casa:'USA', fora:'PAR', local:'Los Angeles', estadio:'SoFi Stadium', status:'agendado' },

  // Sáb, 13 jun 2026
  { id:'m05', data:'2026-06-13', hora_brasilia:'16:00', hora_local:'12:00', grupo:'B', fase:'grupo', rodada:1,
    casa:'QAT', fora:'SUI', local:'Santa Clara (Baía de SF)', estadio:"Levi's Stadium", status:'agendado' },
  { id:'m06', data:'2026-06-13', hora_brasilia:'19:00', hora_local:'18:00', grupo:'C', fase:'grupo', rodada:1,
    casa:'BRA', fora:'MAR', local:'Nova York/Nova Jersey', estadio:'MetLife Stadium', status:'agendado' },
  { id:'m07', data:'2026-06-13', hora_brasilia:'22:00', hora_local:'21:00', grupo:'C', fase:'grupo', rodada:1,
    casa:'HAI', fora:'SCO', local:'Boston', estadio:'Gillette Stadium', status:'agendado' },
  { id:'m08', data:'2026-06-13', hora_brasilia:'01:00', hora_local:'21:00', grupo:'D', fase:'grupo', rodada:1,
    casa:'AUS', fora:'TUR', local:'Vancouver', estadio:'BC Place', status:'agendado' },

  // Dom, 14 jun 2026
  { id:'m09', data:'2026-06-14', hora_brasilia:'14:00', hora_local:'12:00', grupo:'E', fase:'grupo', rodada:1,
    casa:'GER', fora:'CUW', local:'Houston', estadio:'NRG Stadium', status:'agendado' },
  { id:'m10', data:'2026-06-14', hora_brasilia:'20:00', hora_local:'19:00', grupo:'E', fase:'grupo', rodada:1,
    casa:'CIV', fora:'ECU', local:'Filadélfia', estadio:'Lincoln Financial Field', status:'agendado' },
  { id:'m11', data:'2026-06-14', hora_brasilia:'17:00', hora_local:'15:00', grupo:'F', fase:'grupo', rodada:1,
    casa:'NED', fora:'JPN', local:'Dallas', estadio:'AT&T Stadium', status:'agendado' },
  { id:'m12', data:'2026-06-14', hora_brasilia:'23:00', hora_local:'20:00', grupo:'F', fase:'grupo', rodada:1,
    casa:'SWE', fora:'TUN', local:'Monterrey', estadio:'Estádio BBVA', status:'agendado' },

  // Seg, 15 jun 2026
  { id:'m13', data:'2026-06-15', hora_brasilia:'13:00', hora_local:'12:00', grupo:'H', fase:'grupo', rodada:1,
    casa:'ESP', fora:'CPV', local:'Atlanta', estadio:'Mercedes-Benz Stadium', status:'agendado' },
  { id:'m14', data:'2026-06-15', hora_brasilia:'19:00', hora_local:'18:00', grupo:'H', fase:'grupo', rodada:1,
    casa:'KSA', fora:'URU', local:'Miami', estadio:'Hard Rock Stadium', status:'agendado' },
  { id:'m15', data:'2026-06-15', hora_brasilia:'16:00', hora_local:'12:00', grupo:'G', fase:'grupo', rodada:1,
    casa:'BEL', fora:'EGY', local:'Seattle', estadio:'Lumen Field', status:'agendado' },
  { id:'m16', data:'2026-06-15', hora_brasilia:'22:00', hora_local:'18:00', grupo:'G', fase:'grupo', rodada:1,
    casa:'IRN', fora:'NZL', local:'Los Angeles', estadio:'SoFi Stadium', status:'agendado' },

  // Ter, 16 jun 2026
  { id:'m17', data:'2026-06-16', hora_brasilia:'01:00', hora_local:'21:00', grupo:'J', fase:'grupo', rodada:1,
    casa:'AUT', fora:'JOR', local:'Santa Clara (Baía de SF)', estadio:"Levi's Stadium", status:'agendado' },
  { id:'m18', data:'2026-06-16', hora_brasilia:'16:00', hora_local:'15:00', grupo:'I', fase:'grupo', rodada:1,
    casa:'FRA', fora:'SEN', local:'Nova York/Nova Jersey', estadio:'MetLife Stadium', status:'agendado' },
  { id:'m19', data:'2026-06-16', hora_brasilia:'19:00', hora_local:'18:00', grupo:'I', fase:'grupo', rodada:1,
    casa:'IRQ', fora:'NOR', local:'Boston', estadio:'Gillette Stadium', status:'agendado' },
  { id:'m20', data:'2026-06-16', hora_brasilia:'22:00', hora_local:'20:00', grupo:'J', fase:'grupo', rodada:1,
    casa:'ARG', fora:'ALG', local:'Kansas City', estadio:'Arrowhead Stadium', status:'agendado' },

  // Qua, 17 jun 2026
  { id:'m21', data:'2026-06-17', hora_brasilia:'14:00', hora_local:'12:00', grupo:'K', fase:'grupo', rodada:1,
    casa:'POR', fora:'COD', local:'Houston', estadio:'NRG Stadium', status:'agendado' },
  { id:'m22', data:'2026-06-17', hora_brasilia:'17:00', hora_local:'15:00', grupo:'L', fase:'grupo', rodada:1,
    casa:'ENG', fora:'CRO', local:'Dallas', estadio:'AT&T Stadium', status:'agendado' },
  { id:'m23', data:'2026-06-17', hora_brasilia:'20:00', hora_local:'19:00', grupo:'L', fase:'grupo', rodada:1,
    casa:'GHA', fora:'PAN', local:'Toronto', estadio:'BMO Field', status:'agendado' },
  { id:'m24', data:'2026-06-17', hora_brasilia:'21:00', hora_local:'20:00', grupo:'K', fase:'grupo', rodada:1,
    casa:'UZB', fora:'COL', local:'Cidade do México', estadio:'Estádio Azteca', status:'agendado' },

  // ==========================================
  // FASE DE GRUPOS — 2ª RODADA
  // ==========================================

  // Qui, 18 jun 2026
  { id:'m25', data:'2026-06-18', hora_brasilia:'13:00', hora_local:'12:00', grupo:'A', fase:'grupo', rodada:2,
    casa:'CZE', fora:'RSA', local:'Atlanta', estadio:'Mercedes-Benz Stadium', status:'agendado' },
  { id:'m26', data:'2026-06-18', hora_brasilia:'16:00', hora_local:'12:00', grupo:'B', fase:'grupo', rodada:2,
    casa:'SUI', fora:'BIH', local:'Los Angeles', estadio:'SoFi Stadium', status:'agendado' },
  { id:'m27', data:'2026-06-18', hora_brasilia:'19:00', hora_local:'15:00', grupo:'B', fase:'grupo', rodada:2,
    casa:'CAN', fora:'QAT', local:'Vancouver', estadio:'BC Place', status:'agendado' },
  { id:'m28', data:'2026-06-18', hora_brasilia:'22:00', hora_local:'19:00', grupo:'A', fase:'grupo', rodada:2,
    casa:'MEX', fora:'KOR', local:'Guadalajara', estadio:'Estádio Akron', status:'agendado' },

  // Sex, 19 jun 2026
  { id:'m29', data:'2026-06-19', hora_brasilia:'00:00', hora_local:'20:00', grupo:'D', fase:'grupo', rodada:2,
    casa:'TUR', fora:'PAR', local:'Santa Clara (Baía de SF)', estadio:"Levi's Stadium", status:'agendado' },
  { id:'m30', data:'2026-06-19', hora_brasilia:'16:00', hora_local:'12:00', grupo:'D', fase:'grupo', rodada:2,
    casa:'USA', fora:'AUS', local:'Seattle', estadio:'Lumen Field', status:'agendado' },
  { id:'m31', data:'2026-06-19', hora_brasilia:'19:00', hora_local:'18:00', grupo:'C', fase:'grupo', rodada:2,
    casa:'SCO', fora:'MAR', local:'Boston', estadio:'Gillette Stadium', status:'agendado' },
  { id:'m32', data:'2026-06-19', hora_brasilia:'21:30', hora_local:'20:30', grupo:'C', fase:'grupo', rodada:2,
    casa:'BRA', fora:'HAI', local:'Filadélfia', estadio:'Lincoln Financial Field', status:'agendado' },

  // Sáb, 20 jun 2026
  { id:'m33', data:'2026-06-20', hora_brasilia:'23:00', hora_local:'20:00', grupo:'F', fase:'grupo', rodada:2,
    casa:'TUN', fora:'JPN', local:'Monterrey', estadio:'Estádio BBVA', status:'agendado' },
  { id:'m34', data:'2026-06-20', hora_brasilia:'14:00', hora_local:'12:00', grupo:'F', fase:'grupo', rodada:2,
    casa:'NED', fora:'SWE', local:'Houston', estadio:'NRG Stadium', status:'agendado' },
  { id:'m35', data:'2026-06-20', hora_brasilia:'17:00', hora_local:'16:00', grupo:'E', fase:'grupo', rodada:2,
    casa:'GER', fora:'CIV', local:'Toronto', estadio:'BMO Field', status:'agendado' },
  { id:'m36', data:'2026-06-20', hora_brasilia:'21:00', hora_local:'19:00', grupo:'E', fase:'grupo', rodada:2,
    casa:'ECU', fora:'CUW', local:'Kansas City', estadio:'Arrowhead Stadium', status:'agendado' },

  // Dom, 21 jun 2026
  { id:'m37', data:'2026-06-21', hora_brasilia:'13:00', hora_local:'12:00', grupo:'H', fase:'grupo', rodada:2,
    casa:'ESP', fora:'KSA', local:'Atlanta', estadio:'Mercedes-Benz Stadium', status:'agendado' },
  { id:'m38', data:'2026-06-21', hora_brasilia:'16:00', hora_local:'12:00', grupo:'G', fase:'grupo', rodada:2,
    casa:'BEL', fora:'IRN', local:'Los Angeles', estadio:'SoFi Stadium', status:'agendado' },
  { id:'m39', data:'2026-06-21', hora_brasilia:'19:00', hora_local:'18:00', grupo:'H', fase:'grupo', rodada:2,
    casa:'URU', fora:'CPV', local:'Miami', estadio:'Hard Rock Stadium', status:'agendado' },
  { id:'m40', data:'2026-06-21', hora_brasilia:'22:00', hora_local:'18:00', grupo:'G', fase:'grupo', rodada:2,
    casa:'NZL', fora:'EGY', local:'Vancouver', estadio:'BC Place', status:'agendado' },

  // Seg, 22 jun 2026
  { id:'m41', data:'2026-06-22', hora_brasilia:'14:00', hora_local:'12:00', grupo:'J', fase:'grupo', rodada:2,
    casa:'ARG', fora:'AUT', local:'Dallas', estadio:'AT&T Stadium', status:'agendado' },
  { id:'m42', data:'2026-06-22', hora_brasilia:'18:00', hora_local:'17:00', grupo:'I', fase:'grupo', rodada:2,
    casa:'FRA', fora:'IRQ', local:'Filadélfia', estadio:'Lincoln Financial Field', status:'agendado' },
  { id:'m43', data:'2026-06-22', hora_brasilia:'21:00', hora_local:'20:00', grupo:'I', fase:'grupo', rodada:2,
    casa:'NOR', fora:'SEN', local:'Nova York/Nova Jersey', estadio:'MetLife Stadium', status:'agendado' },
  { id:'m44', data:'2026-06-22', hora_brasilia:'00:00', hora_local:'20:00', grupo:'J', fase:'grupo', rodada:2,
    casa:'JOR', fora:'ALG', local:'Santa Clara (Baía de SF)', estadio:"Levi's Stadium", status:'agendado' },

  // Ter, 23 jun 2026
  { id:'m45', data:'2026-06-23', hora_brasilia:'14:00', hora_local:'12:00', grupo:'K', fase:'grupo', rodada:2,
    casa:'POR', fora:'UZB', local:'Houston', estadio:'NRG Stadium', status:'agendado' },
  { id:'m46', data:'2026-06-23', hora_brasilia:'17:00', hora_local:'16:00', grupo:'L', fase:'grupo', rodada:2,
    casa:'ENG', fora:'GHA', local:'Boston', estadio:'Gillette Stadium', status:'agendado' },
  { id:'m47', data:'2026-06-23', hora_brasilia:'20:00', hora_local:'19:00', grupo:'L', fase:'grupo', rodada:2,
    casa:'PAN', fora:'CRO', local:'Toronto', estadio:'BMO Field', status:'agendado' },
  { id:'m48', data:'2026-06-23', hora_brasilia:'23:00', hora_local:'20:00', grupo:'K', fase:'grupo', rodada:2,
    casa:'COL', fora:'COD', local:'Guadalajara', estadio:'Estádio Akron', status:'agendado' },

  // ==========================================
  // FASE DE GRUPOS — 3ª RODADA
  // ==========================================

  // Qua, 24 jun 2026
  { id:'m49', data:'2026-06-24', hora_brasilia:'16:00', hora_local:'12:00', grupo:'B', fase:'grupo', rodada:3,
    casa:'SUI', fora:'CAN', local:'Vancouver', estadio:'BC Place', status:'agendado' },
  { id:'m50', data:'2026-06-24', hora_brasilia:'16:00', hora_local:'12:00', grupo:'B', fase:'grupo', rodada:3,
    casa:'BIH', fora:'QAT', local:'Seattle', estadio:'Lumen Field', status:'agendado' },
  { id:'m51', data:'2026-06-24', hora_brasilia:'19:00', hora_local:'18:00', grupo:'C', fase:'grupo', rodada:3,
    casa:'SCO', fora:'BRA', local:'Miami', estadio:'Hard Rock Stadium', status:'agendado' },
  { id:'m52', data:'2026-06-24', hora_brasilia:'19:00', hora_local:'18:00', grupo:'C', fase:'grupo', rodada:3,
    casa:'MAR', fora:'HAI', local:'Atlanta', estadio:'Mercedes-Benz Stadium', status:'agendado' },
  { id:'m53', data:'2026-06-24', hora_brasilia:'22:00', hora_local:'19:00', grupo:'A', fase:'grupo', rodada:3,
    casa:'CZE', fora:'MEX', local:'Cidade do México', estadio:'Estádio Azteca', status:'agendado' },
  { id:'m54', data:'2026-06-24', hora_brasilia:'22:00', hora_local:'19:00', grupo:'A', fase:'grupo', rodada:3,
    casa:'RSA', fora:'KOR', local:'Monterrey', estadio:'Estádio BBVA', status:'agendado' },

  // Qui, 25 jun 2026
  { id:'m55', data:'2026-06-25', hora_brasilia:'17:00', hora_local:'16:00', grupo:'E', fase:'grupo', rodada:3,
    casa:'ECU', fora:'GER', local:'Nova York/Nova Jersey', estadio:'MetLife Stadium', status:'agendado' },
  { id:'m56', data:'2026-06-25', hora_brasilia:'17:00', hora_local:'16:00', grupo:'E', fase:'grupo', rodada:3,
    casa:'CUW', fora:'CIV', local:'Filadélfia', estadio:'Lincoln Financial Field', status:'agendado' },
  { id:'m57', data:'2026-06-25', hora_brasilia:'20:00', hora_local:'18:00', grupo:'F', fase:'grupo', rodada:3,
    casa:'JPN', fora:'SWE', local:'Dallas', estadio:'AT&T Stadium', status:'agendado' },
  { id:'m58', data:'2026-06-25', hora_brasilia:'20:00', hora_local:'18:00', grupo:'F', fase:'grupo', rodada:3,
    casa:'TUN', fora:'NED', local:'Kansas City', estadio:'Arrowhead Stadium', status:'agendado' },
  { id:'m59', data:'2026-06-25', hora_brasilia:'23:00', hora_local:'19:00', grupo:'D', fase:'grupo', rodada:3,
    casa:'TUR', fora:'USA', local:'Los Angeles', estadio:'SoFi Stadium', status:'agendado' },
  { id:'m60', data:'2026-06-25', hora_brasilia:'23:00', hora_local:'19:00', grupo:'D', fase:'grupo', rodada:3,
    casa:'PAR', fora:'AUS', local:'Santa Clara (Baía de SF)', estadio:"Levi's Stadium", status:'agendado' },

  // Sex, 26 jun 2026
  { id:'m61', data:'2026-06-26', hora_brasilia:'16:00', hora_local:'15:00', grupo:'I', fase:'grupo', rodada:3,
    casa:'NOR', fora:'FRA', local:'Boston', estadio:'Gillette Stadium', status:'agendado' },
  { id:'m62', data:'2026-06-26', hora_brasilia:'16:00', hora_local:'15:00', grupo:'I', fase:'grupo', rodada:3,
    casa:'SEN', fora:'IRQ', local:'Toronto', estadio:'BMO Field', status:'agendado' },
  { id:'m63', data:'2026-06-26', hora_brasilia:'21:00', hora_local:'19:00', grupo:'H', fase:'grupo', rodada:3,
    casa:'CPV', fora:'KSA', local:'Houston', estadio:'NRG Stadium', status:'agendado' },
  { id:'m64', data:'2026-06-26', hora_brasilia:'21:00', hora_local:'18:00', grupo:'H', fase:'grupo', rodada:3,
    casa:'URU', fora:'ESP', local:'Guadalajara', estadio:'Estádio Akron', status:'agendado' },
  { id:'m65', data:'2026-06-26', hora_brasilia:'00:00', hora_local:'20:00', grupo:'G', fase:'grupo', rodada:3,
    casa:'EGY', fora:'IRN', local:'Seattle', estadio:'Lumen Field', status:'agendado' },
  { id:'m66', data:'2026-06-26', hora_brasilia:'00:00', hora_local:'20:00', grupo:'G', fase:'grupo', rodada:3,
    casa:'NZL', fora:'BEL', local:'Vancouver', estadio:'BC Place', status:'agendado' },

  // Sáb, 27 jun 2026
  { id:'m67', data:'2026-06-27', hora_brasilia:'18:00', hora_local:'17:00', grupo:'L', fase:'grupo', rodada:3,
    casa:'PAN', fora:'ENG', local:'Nova York/Nova Jersey', estadio:'MetLife Stadium', status:'agendado' },
  { id:'m68', data:'2026-06-27', hora_brasilia:'18:00', hora_local:'17:00', grupo:'L', fase:'grupo', rodada:3,
    casa:'CRO', fora:'GHA', local:'Filadélfia', estadio:'Lincoln Financial Field', status:'agendado' },
  { id:'m69', data:'2026-06-27', hora_brasilia:'20:30', hora_local:'19:30', grupo:'K', fase:'grupo', rodada:3,
    casa:'COL', fora:'POR', local:'Miami', estadio:'Hard Rock Stadium', status:'agendado' },
  { id:'m70', data:'2026-06-27', hora_brasilia:'20:30', hora_local:'19:30', grupo:'K', fase:'grupo', rodada:3,
    casa:'COD', fora:'UZB', local:'Atlanta', estadio:'Mercedes-Benz Stadium', status:'agendado' },
  { id:'m71', data:'2026-06-27', hora_brasilia:'23:00', hora_local:'21:00', grupo:'J', fase:'grupo', rodada:3,
    casa:'ALG', fora:'AUT', local:'Kansas City', estadio:'Arrowhead Stadium', status:'agendado' },
  { id:'m72', data:'2026-06-27', hora_brasilia:'23:00', hora_local:'21:00', grupo:'J', fase:'grupo', rodada:3,
    casa:'JOR', fora:'ARG', local:'Dallas', estadio:'AT&T Stadium', status:'agendado' },

  // ==========================================
  // ROUND OF 32 (16 avos) — 28 jun a 3 jul
  // ==========================================
  { id:'m73', data:'2026-06-28', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Los Angeles', estadio:'SoFi Stadium', status:'agendado',
    desc:'2º Grupo A × 2º Grupo B' },
  { id:'m74', data:'2026-06-29', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Boston', estadio:'Gillette Stadium', status:'agendado',
    desc:'1º Grupo E × 3º Grupos A/B/C/D/F' },
  { id:'m75', data:'2026-06-29', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Monterrey', estadio:'Estádio BBVA', status:'agendado',
    desc:'1º Grupo F × 2º Grupo C' },
  { id:'m76', data:'2026-06-29', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Houston', estadio:'NRG Stadium', status:'agendado',
    desc:'1º Grupo C × 2º Grupo F' },
  { id:'m77', data:'2026-06-30', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Nova York/Nova Jersey', estadio:'MetLife Stadium', status:'agendado',
    desc:'1º Grupo I × 3º Grupos C/D/F/G/H' },
  { id:'m78', data:'2026-06-30', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Dallas', estadio:'AT&T Stadium', status:'agendado',
    desc:'2º Grupo E × 2º Grupo I' },
  { id:'m79', data:'2026-06-30', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Cidade do México', estadio:'Estádio Azteca', status:'agendado',
    desc:'1º Grupo A × 3º Grupos C/E/F/H/I' },
  { id:'m80', data:'2026-07-01', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Atlanta', estadio:'Mercedes-Benz Stadium', status:'agendado',
    desc:'1º Grupo L × 3º Grupos E/H/I/J/K' },
  { id:'m81', data:'2026-07-01', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Santa Clara (Baía de SF)', estadio:"Levi's Stadium", status:'agendado',
    desc:'1º Grupo D × 3º Grupos B/E/F/I/J' },
  { id:'m82', data:'2026-07-01', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Seattle', estadio:'Lumen Field', status:'agendado',
    desc:'1º Grupo G × 3º Grupos A/E/H/I/J' },
  { id:'m83', data:'2026-07-02', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Toronto', estadio:'BMO Field', status:'agendado',
    desc:'2º Grupo K × 2º Grupo L' },
  { id:'m84', data:'2026-07-02', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Los Angeles', estadio:'SoFi Stadium', status:'agendado',
    desc:'1º Grupo H × 2º Grupo J' },
  { id:'m85', data:'2026-07-02', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Vancouver', estadio:'BC Place', status:'agendado',
    desc:'1º Grupo B × 3º Grupos E/F/G/I/J' },
  { id:'m86', data:'2026-07-03', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Miami', estadio:'Hard Rock Stadium', status:'agendado',
    desc:'1º Grupo J × 2º Grupo H' },
  { id:'m87', data:'2026-07-03', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Kansas City', estadio:'Arrowhead Stadium', status:'agendado',
    desc:'1º Grupo K × 3º Grupos D/E/I/J/L' },
  { id:'m88', data:'2026-07-03', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavos-32', rodada:null,
    casa:null, fora:null, local:'Dallas', estadio:'AT&T Stadium', status:'agendado',
    desc:'2º Grupo D × 2º Grupo G' },

  // ==========================================
  // OITAVAS DE FINAL — 4 a 7 jul
  // ==========================================
  { id:'m89', data:'2026-07-04', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavas', rodada:null,
    casa:null, fora:null, local:'Filadélfia', estadio:'Lincoln Financial Field', status:'agendado',
    desc:'Vencedor J74 × Vencedor J77' },
  { id:'m90', data:'2026-07-04', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavas', rodada:null,
    casa:null, fora:null, local:'Houston', estadio:'NRG Stadium', status:'agendado',
    desc:'Vencedor J73 × Vencedor J75' },
  { id:'m91', data:'2026-07-05', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavas', rodada:null,
    casa:null, fora:null, local:'Nova York/Nova Jersey', estadio:'MetLife Stadium', status:'agendado',
    desc:'Vencedor J76 × Vencedor J78' },
  { id:'m92', data:'2026-07-05', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavas', rodada:null,
    casa:null, fora:null, local:'Cidade do México', estadio:'Estádio Azteca', status:'agendado',
    desc:'Vencedor J79 × Vencedor J80' },
  { id:'m93', data:'2026-07-06', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavas', rodada:null,
    casa:null, fora:null, local:'Dallas', estadio:'AT&T Stadium', status:'agendado',
    desc:'Vencedor J83 × Vencedor J84' },
  { id:'m94', data:'2026-07-06', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavas', rodada:null,
    casa:null, fora:null, local:'Seattle', estadio:'Lumen Field', status:'agendado',
    desc:'Vencedor J81 × Vencedor J82' },
  { id:'m95', data:'2026-07-07', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavas', rodada:null,
    casa:null, fora:null, local:'Atlanta', estadio:'Mercedes-Benz Stadium', status:'agendado',
    desc:'Vencedor J86 × Vencedor J88' },
  { id:'m96', data:'2026-07-07', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'oitavas', rodada:null,
    casa:null, fora:null, local:'Vancouver', estadio:'BC Place', status:'agendado',
    desc:'Vencedor J85 × Vencedor J87' },

  // ==========================================
  // QUARTAS DE FINAL — 9 a 12 jul
  // ==========================================
  { id:'m97', data:'2026-07-09', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'quartas', rodada:null,
    casa:null, fora:null, local:'Boston', estadio:'Gillette Stadium', status:'agendado',
    desc:'Vencedor J89 × Vencedor J90' },
  { id:'m98', data:'2026-07-10', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'quartas', rodada:null,
    casa:null, fora:null, local:'Los Angeles', estadio:'SoFi Stadium', status:'agendado',
    desc:'Vencedor J93 × Vencedor J94' },
  { id:'m99', data:'2026-07-11', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'quartas', rodada:null,
    casa:null, fora:null, local:'Miami', estadio:'Hard Rock Stadium', status:'agendado',
    desc:'Vencedor J91 × Vencedor J92' },
  { id:'m100', data:'2026-07-12', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'quartas', rodada:null,
    casa:null, fora:null, local:'Kansas City', estadio:'Arrowhead Stadium', status:'agendado',
    desc:'Vencedor J95 × Vencedor J96' },

  // ==========================================
  // SEMIFINAIS — 14 e 15 jul
  // ==========================================
  { id:'m101', data:'2026-07-14', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'semifinal', rodada:null,
    casa:null, fora:null, local:'Dallas', estadio:'AT&T Stadium', status:'agendado',
    desc:'Vencedor J97 × Vencedor J98' },
  { id:'m102', data:'2026-07-15', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'semifinal', rodada:null,
    casa:null, fora:null, local:'Atlanta', estadio:'Mercedes-Benz Stadium', status:'agendado',
    desc:'Vencedor J99 × Vencedor J100' },

  // ==========================================
  // 3º LUGAR — 18 jul
  // ==========================================
  { id:'m103', data:'2026-07-18', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'terceiro', rodada:null,
    casa:null, fora:null, local:'Miami', estadio:'Hard Rock Stadium', status:'agendado',
    desc:'Perdedor J101 × Perdedor J102' },

  // ==========================================
  // FINAL — 19 jul
  // ==========================================
  { id:'m104', data:'2026-07-19', hora_brasilia:'--:--', hora_local:'--:--', grupo:null, fase:'final', rodada:null,
    casa:null, fora:null, local:'Nova York/Nova Jersey', estadio:'MetLife Stadium', status:'agendado',
    desc:'Vencedor J101 × Vencedor J102' },
];

// ==========================================
// Helper functions
// ==========================================

/** Get matches for a specific date (YYYY-MM-DD) */
function getMatchesByDate(dateStr) {
  return MATCHES.filter(m => m.data === dateStr);
}

/** Get all matches grouped by date */
function getMatchesByDay() {
  const map = {};
  MATCHES.forEach(m => {
    if (!map[m.data]) map[m.data] = [];
    map[m.data].push(m);
  });
  return map;
}

/** Get matches between two dates (inclusive) */
function getMatchesBetween(from, to) {
  return MATCHES.filter(m => m.data >= from && m.data <= to);
}

/** Get unique dates that have matches */
function getMatchDates() {
  return [...new Set(MATCHES.map(m => m.data))].sort();
}

/** Get group matches only */
function getGroupMatches() {
  return MATCHES.filter(m => m.fase === 'grupo');
}

/** Get knockout matches only */
function getKnockoutMatches() {
  return MATCHES.filter(m => m.fase !== 'grupo');
}

/** Format phase name for display */
function formatFase(fase) {
  const map = {
    'grupo': 'Fase de Grupos',
    'oitavos-32': '32 avos de Final',
    'oitavas': 'Oitavas de Final',
    'quartas': 'Quartas de Final',
    'semifinal': 'Semifinal',
    'terceiro': 'Disputa de 3º Lugar',
    'final': 'Final',
  };
  return map[fase] || fase;
}

/** Format round label */
function formatRodada(match) {
  if (match.fase === 'grupo') {
    return `${match.rodada}ª Rodada · Grupo ${match.grupo}`;
  }
  return formatFase(match.fase);
}
