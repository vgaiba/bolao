/* ============================================================ */
/* CALENDAR SCREEN — Tela principal de agenda                    */
/* ============================================================ */

const CalendarScreen = (() => {
  // Estado
  let state = {
    today: new Date(),
    selectedDate: new Date(),
    weekStart: null,
  };

  let matchesCache = MATCHES;
  const predictions = {};

  /** Inicializa a tela */
  async function init() {
    const firstMatch = new Date('2026-06-11T12:00:00');
    if (state.today < firstMatch) {
      state.weekStart = startOfWeek(firstMatch);
      state.selectedDate = new Date(firstMatch);
    } else {
      state.weekStart = startOfWeek(state.today);
    }
    await loadMatches();
    bindEvents();
    bindDetailBack();
    render();
  }

  async function loadMatches() {
    if (API.hasToken()) {
      const apiMatches = await API.getMatches('WC', '2026-06-01', '2026-07-31');
      if (apiMatches && apiMatches.length > 0) {
        console.log('API: ' + apiMatches.length + ' jogos recebidos.');
      }
    }
    matchesCache = MATCHES;
  }

  function jogosDoDia(dateStr) {
    return matchesCache.filter(m => m.data === dateStr).map(j => {
      const live = LIVE_SIMULATION[j.id];
      if (live) return { ...j, placar: live.placar, minuto: live.minuto, status: live.status };
      return j;
    });
  }

  function jogoIndicator(match) {
    if (match.status === 'encerrado') return 'played';
    if (match.status === 'ao_vivo') return 'live';
    return 'future';
  }

  function pontosDoDia(dateStr) { return 0; }

  // ============ SWIPE ============

  let touchStartX = 0, touchStartY = 0, touchMoved = false;

  function bindEvents() {
    document.getElementById('week-prev')?.addEventListener('click', prevWeek);
    document.getElementById('week-next')?.addEventListener('click', nextWeek);
    document.getElementById('month-label')?.addEventListener('click', goToday);

    function addSwipe(el) {
      if (!el) return;
      el.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchMoved = false;
      }, { passive: true });
      el.addEventListener('touchmove', () => { touchMoved = true; }, { passive: true });
      el.addEventListener('touchend', e => handleSwipeEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY), { passive: true });

      let md = false;
      el.addEventListener('mousedown', e => { md = true; touchStartX = e.clientX; touchStartY = e.clientY; touchMoved = false; });
      el.addEventListener('mousemove', () => { if (md) touchMoved = true; });
      el.addEventListener('mouseup', e => { if (!md) return; md = false; handleSwipeEnd(e.clientX, e.clientY); });
      el.addEventListener('mouseleave', () => { md = false; });
    }

    function handleSwipeEnd(ex, ey) {
      if (!touchMoved) return;
      const dx = ex - touchStartX, dy = ey - touchStartY;
      if (Math.abs(dx) < Math.abs(dy) || Math.abs(dx) < 60) return;
      if (dx > 0) prevWeek(); else nextWeek();
    }

    addSwipe(document.getElementById('week-strip'));
    addSwipe(document.getElementById('scroll-content'));

    document.addEventListener('keydown', e => {
      if (document.getElementById('game-detail').classList.contains('active')) return;
      if (e.key === 'ArrowLeft') { state.selectedDate = addDays(state.selectedDate, -1); if (state.selectedDate < state.weekStart) state.weekStart = addDays(state.weekStart, -7); render(); }
      else if (e.key === 'ArrowRight') { state.selectedDate = addDays(state.selectedDate, 1); if (state.selectedDate > addDays(state.weekStart, 6)) state.weekStart = addDays(state.weekStart, 7); render(); }
    });
  }

  function prevWeek() { state.weekStart = addDays(state.weekStart, -7); state.selectedDate = new Date(state.weekStart); render(); }
  function nextWeek() { state.weekStart = addDays(state.weekStart, 7); state.selectedDate = new Date(state.weekStart); render(); }
  function goToday() { state.selectedDate = new Date(state.today); state.weekStart = startOfWeek(state.today); render(); }

  // ============ RENDER ============

  function render() {
    const el = document.getElementById('month-label'); if (el) el.textContent = 'Hoje';
    renderWeekLabel();
    renderWeekStrip();
    renderDayHeader();
    renderDayGames();
  }

  function renderWeekLabel() {
    const el = document.getElementById('week-label'); if (!el) return;
    const s = state.weekStart, e = addDays(s, 6);
    el.textContent = s.getMonth() === e.getMonth()
      ? MESES_ABREV[s.getMonth()] + ' ' + s.getDate() + '–' + e.getDate()
      : MESES_ABREV[s.getMonth()] + ' ' + s.getDate() + ' – ' + MESES_ABREV[e.getMonth()] + ' ' + e.getDate();
  }

  function renderWeekStrip() {
    const strip = document.getElementById('week-strip'); if (!strip) return;
    strip.innerHTML = '';
    for (let i = 0; i < 7; i++) {
      const date = addDays(state.weekStart, i), dateStr = isoDate(date);
      const jogos = jogosDoDia(dateStr);
      const cell = document.createElement('div');
      cell.className = 'day-cell';
      if (sameDay(date, state.selectedDate)) cell.classList.add('selected');
      if (sameDay(date, state.today) && !sameDay(date, state.selectedDate)) cell.classList.add('is-today');

      const dow = document.createElement('span'); dow.className = 'dow'; dow.textContent = DOW[date.getDay()]; cell.appendChild(dow);
      const num = document.createElement('span'); num.className = 'num'; num.textContent = date.getDate(); cell.appendChild(num);

      const dots = document.createElement('div'); dots.className = 'dots';
      jogos.slice(0, 5).forEach(j => {
        const dot = document.createElement('span');
        if (cell.classList.contains('selected')) dot.className = (j.status === 'encerrado' || j.status === 'ao_vivo') ? '' : 'future';
        else dot.className = 'dot-' + jogoIndicator(j);
        dots.appendChild(dot);
      });
      cell.appendChild(dots);
      cell.addEventListener('click', () => { state.selectedDate = new Date(date); render(); });
      strip.appendChild(cell);
    }
  }

  function renderDayHeader() {
    const h = document.getElementById('day-header'); if (!h) return;
    const ds = isoDate(state.selectedDate), jogos = jogosDoDia(ds);
    const isTodayFlag = sameDay(state.selectedDate, state.today);
    const tot = jogos.length;
    let sub = tot === 0 ? 'Sem jogos' : tot + ' ' + plural(tot, 'jogo');
    if (tot > 0) { const enc = jogos.filter(j => j.status === 'encerrado').length; if (enc > 0) sub += ' · ' + enc + ' finalizados'; }

    let pill = '';
    if (tot > 0 && dayDiffFromToday(state.selectedDate) <= 0) {
      pill = '<div class="pts-pill"><div class="label">' + (isTodayFlag ? 'Hoje' : 'Pontos') + '</div><div class="value">+' + pontosDoDia(ds) + ' pts</div></div>';
    } else if (tot > 0) {
      pill = '<div class="pts-pill"><div class="label">Próximos</div><div class="value neutral">' + tot + ' ' + (tot === 1 ? 'jogo' : 'jogos') + '</div></div>';
    }

    h.innerHTML = '<div class="day-header"><div><div class="title">' + (isTodayFlag ? 'Hoje · ' : '') + state.selectedDate.getDate() + ' de ' + MESES[state.selectedDate.getMonth()].toLowerCase() + '</div><div class="subtitle">' + sub + '</div></div>' + pill + '</div>';
  }

  function renderDayGames() {
    const c = document.getElementById('day-games'); if (!c) return;
    const jogos = jogosDoDia(isoDate(state.selectedDate));
    if (jogos.length === 0) {
      let nd = ''; for (let i = 1; i <= 30; i++) { const cd = addDays(state.selectedDate, i); if (jogosDoDia(isoDate(cd)).length > 0) { nd = '<div class="next-game-info">Próximo jogo: ' + formatDateShort(cd) + '</div>'; break; } }
      c.innerHTML = '<div class="empty-state"><i class="ti ti-calendar-off"></i><span>Sem jogos nesse dia</span>' + nd + '</div>';
      return;
    }
    let html = '<div class="day-games">'; jogos.forEach(j => { html += renderGameRow(j); }); html += '</div>';
    c.innerHTML = html;
    c.querySelectorAll('[data-jogo-id]').forEach(el => {
      el.addEventListener('click', () => {
        const jogo = jogos.find(j => j.id === el.dataset.jogoId);
        if (jogo) navigateToGame(jogo);
      });
    });
  }

  function renderGameRow(jogo) {
    const hasTeams = jogo.casa && jogo.fora, hasScore = jogo.placar != null, isLive = jogo.status === 'ao_vivo';
    let bc = 'futuro'; if (jogo.status === 'encerrado') bc = 'encerrado'; else if (isLive) bc = 'ao-vivo';

    let sp = ''; if (isLive) sp = '<span class="status-pill ao-vivo-pill"><span class="dot"></span>Ao vivo</span>';
    else if (jogo.status === 'encerrado') sp = '<span class="status-pill encerrado">Encerrado</span>';
    else if (jogo.status === 'agendado') sp = '<span class="status-pill agendado">Agendado</span>';
    else if (jogo.status === 'adiado') sp = '<span class="status-pill adiado">Adiado</span>';

    const rl = jogo.fase === 'grupo' ? 'Grupo ' + jogo.grupo + ' · ' + jogo.rodada + 'ª Rodada' : formatFase(jogo.fase);
    let cd = ''; if (jogo.status === 'agendado' && jogo.hora_brasilia !== '--:--') cd = '<span class="countdown-mini"><i class="ti ti-clock"></i>' + formatCountdown(jogo.data, jogo.hora_brasilia) + '</span>';
    const hora = (jogo.status !== 'ao_vivo' && jogo.hora_brasilia !== '--:--') ? jogo.hora_brasilia : '';
    let tbl = sp; if (hora) tbl += '<span class="topbar-sep">·</span><span class="card-time">' + hora + '</span>';
    tbl += '<span class="topbar-sep">·</span><span class="card-group">' + rl + '</span>';

    let confronto = '';
    if (hasTeams) {
      const tc = getTeam(jogo.casa), tf = getTeam(jogo.fora);
      let sa = '';
      if (hasScore) {
        const lb = isLive ? '<div class="live-badge"><span class="dot"></span><span class="label">' + (jogo.minuto || '?') + "' AO VIVO</span></div>" : '';
        sa = '<div class="card-score-area"><div class="card-score-row"><span class="card-score-num' + (isLive ? ' live' : '') + '">' + jogo.placar.casa + '</span><span class="card-score-x">×</span><span class="card-score-num' + (isLive ? ' live' : '') + '">' + jogo.placar.fora + '</span></div>' + lb + '</div>';
      } else {
        const pk = predictions[jogo.id];
        if (pk) sa = '<div class="card-score-row card-prediction-score"><span class="card-score-num prediction">' + pk.casa + '</span><span class="card-score-x prediction">×</span><span class="card-score-num prediction">' + pk.fora + '</span></div>';
        else sa = '<div class="card-score-area"><span class="card-score-vs">×</span></div>';
      }
      confronto = '<div class="card-confronto"><div class="card-team">' + Flag(tc.iso, 'lg', tc.nome) + '<span class="team-code">' + (tc.cod_br || jogo.casa) + '</span></div>' + sa + '<div class="card-team">' + Flag(tf.iso, 'lg', tf.nome) + '<span class="team-code">' + (tf.cod_br || jogo.fora) + '</span></div></div>';
    } else {
      confronto = '<div class="card-confronto card-confronto-tbd"><span class="tbd-label">' + (jogo.desc || formatFase(jogo.fase)) + '</span></div>';
    }

    let footer = '';
    if (isLive && hasScore) {
      const pk = predictions[jogo.id] || (ALL_PREDICTIONS[jogo.id]?.u1 ? { casa: ALL_PREDICTIONS[jogo.id].u1[0], fora: ALL_PREDICTIONS[jogo.id].u1[1] } : null);
      if (pk) {
        const pr = avaliarPalpite(pk, jogo.placar);
        const pct = pr.categoria === 'cravou' ? 100 : pr.categoria === 'vencedor' || pr.categoria === 'empate' ? 50 : pr.categoria === 'saldo' ? 30 : 0;
        const bc2 = pr.categoria === 'cravou' ? 'green' : pr.categoria === 'vencedor' || pr.categoria === 'empate' ? 'blue' : pr.categoria === 'saldo' ? 'amber' : '';
        const desc = pr.categoria === 'cravou' ? 'Placar exato' : pr.categoria === 'vencedor' ? 'Acertou vencedor' : pr.categoria === 'empate' ? 'Acertou empate' : pr.categoria === 'saldo' ? 'Acertou saldo' : 'Errou tudo';
        footer = '<div class="live-footer"><div class="live-footer-row"><div style="display:flex;align-items:center;gap:10px;"><span class="label-muted">Seu palpite:</span><span class="value">' + pk.casa + ' × ' + pk.fora + '</span></div><div style="display:flex;align-items:center;gap:6px;"><span style="color:var(--text-secondary);font-size:10px;">Se acabasse agora:</span><span class="provisional-pill">+' + pr.pontos + ' pts</span></div></div>' + (pct > 0 ? '<div class="progress-bar"><div class="' + bc2 + '" style="width:' + pct + '%;"></div></div><div class="progress-desc">' + desc + '</div>' : '<div class="progress-bar"><div style="width:0%;"></div></div><div class="progress-desc">Errou tudo</div>') + '</div>';
      } else {
        footer = '<div class="live-footer"><div class="live-footer-row" style="justify-content:center;"><span style="color:var(--accent-amber);font-size:11px;"><i class="ti ti-alert-circle"></i> Você não palpitou nesse jogo</span></div></div></div>';
      }
    } else if (jogo.local) {
      footer = '<div class="card-footer"><span><i class="ti ti-map-pin"></i> ' + jogo.local + '</span><span><i class="ti ti-stadium"></i> ' + (jogo.estadio || '') + '</span></div>';
    }

    return '<div class="game-row-card ' + bc + '" data-jogo-id="' + jogo.id + '" role="button" tabindex="0"><div class="card-topbar"><div class="card-topbar-left">' + tbl + '</div><div class="card-topbar-right">' + cd + '</div></div>' + confronto + footer + '</div>';
  }

  // ============ GAME DETAIL PAGE (PUSH NAVIGATION) ============

  function bindDetailBack() {
    document.getElementById('gd-back')?.addEventListener('click', goBack);
  }

  function navigateToGame(jogo) {
    if (!jogo.casa || !jogo.fora) return;
    const detail = document.getElementById('game-detail');
    const scroll = document.getElementById('gd-scroll');
    if (!detail || !scroll) return;
    renderGameDetail(jogo, scroll);
    detail.classList.add('active');
  }

  function goBack() {
    document.getElementById('game-detail')?.classList.remove('active');
    render();
  }

  function renderGameDetail(jogo, c) {
    const tc = getTeam(jogo.casa), tf = getTeam(jogo.fora);
    const isLive = jogo.status === 'ao_vivo', hasScore = jogo.placar != null;
    const pk = predictions[jogo.id];
    const rl = jogo.fase === 'grupo' ? 'Grupo ' + jogo.grupo + ' · ' + jogo.rodada + 'ª Rodada' : formatFase(jogo.fase);
    const cd = (jogo.status === 'agendado' && jogo.hora_brasilia !== '--:--') ? '<div class="gd-countdown"><i class="ti ti-clock"></i> Janela fecha em ' + formatCountdown(jogo.data, jogo.hora_brasilia) + '</div>' : '';

    let scoreH = '';
    if (hasScore) {
      scoreH = '<div class="gd-score-area"><div class="gd-score-row"><span class="gd-score-num">' + jogo.placar.casa + '</span><span class="gd-score-x">×</span><span class="gd-score-num">' + jogo.placar.fora + '</span></div>' + (isLive ? '<div class="live-badge" style="margin-top:10px;"><span class="dot"></span><span class="label">' + (jogo.minuto || '?') + "' AO VIVO</span></div>" : '') + '</div>';
    } else {
      scoreH = '<div class="gd-score-area"><div class="gd-score-row"><span class="gd-score-x" style="font-size:22px;">×</span></div><div style="color:var(--accent-amber);font-size:13px;margin-top:6px;">' + jogo.hora_brasilia + '</div></div>';
    }

    let predH = '';
    if (!hasScore) {
      const sc = pk ? pk.casa : 0, sf = pk ? pk.fora : 0;
      predH = '<div class="gd-section-title">Seu palpite</div><div class="gd-palpite-row"><div class="gd-palpite-input"><label>' + tc.nome + '</label><div class="gd-input-group"><button class="gd-btn-casa-down">−</button><span class="gd-input-num" id="gd-score-casa">' + sc + '</span><button class="gd-btn-casa-up">+</button></div></div><span class="gd-x">×</span><div class="gd-palpite-input"><label>' + tf.nome + '</label><div class="gd-input-group"><button class="gd-btn-fora-down">−</button><span class="gd-input-num" id="gd-score-fora">' + sf + '</span><button class="gd-btn-fora-up">+</button></div></div></div><div class="gd-actions"><button class="gd-btn-save" id="gd-btn-save">' + (pk ? 'Atualizar palpite' : 'Salvar palpite') + '</button>' + (pk ? '<button class="gd-btn-remove" id="gd-btn-remove"><i class="ti ti-trash"></i></button>' : '') + '</div>';
    }

    let liveF = '';
    if (isLive && hasScore) {
      const upk = pk || (ALL_PREDICTIONS[jogo.id]?.u1 ? { casa: ALL_PREDICTIONS[jogo.id].u1[0], fora: ALL_PREDICTIONS[jogo.id].u1[1] } : null);
      if (upk) {
        const pr = avaliarPalpite(upk, jogo.placar);
        const pct = pr.categoria === 'cravou' ? 100 : pr.categoria === 'vencedor' || pr.categoria === 'empate' ? 50 : pr.categoria === 'saldo' ? 30 : 0;
        const bc = pr.categoria === 'cravou' ? 'green' : pr.categoria === 'vencedor' || pr.categoria === 'empate' ? 'blue' : pr.categoria === 'saldo' ? 'amber' : '';
        const desc = pr.categoria === 'cravou' ? 'Placar exato' : pr.categoria === 'vencedor' ? 'Acertou vencedor' : pr.categoria === 'empate' ? 'Acertou empate' : pr.categoria === 'saldo' ? 'Acertou saldo' : 'Errou tudo';
        liveF = '<div class="live-footer"><div class="live-footer-row"><div style="display:flex;align-items:center;gap:10px;"><span class="label-muted">Seu palpite:</span><span class="value">' + upk.casa + ' × ' + upk.fora + '</span></div><div style="display:flex;align-items:center;gap:6px;"><span style="color:var(--text-secondary);font-size:10px;">Se acabasse agora:</span><span class="provisional-pill">+' + pr.pontos + ' pts</span></div></div>' + (pct > 0 ? '<div class="progress-bar"><div class="' + bc + '" style="width:' + pct + '%;"></div></div><div class="progress-desc">' + desc + '</div>' : '<div class="progress-bar"><div style="width:0%;"></div></div><div class="progress-desc">Errou tudo</div>') + '</div>';
      } else {
        liveF = '<div style="text-align:center;color:var(--accent-amber);font-size:12px;margin:16px 0;"><i class="ti ti-alert-circle"></i> Você não palpitou nesse jogo</div>';
      }
    }

    let rankH = '';
    if (hasScore) {
      const rankings = PARTICIPANTS.map(p => {
        const pred = getRandomPrediction(p.id, jogo.id);
        const prov = avaliarPalpite(pred, jogo.placar);
        return { ...p, palpite: pred, categoria: prov.categoria, pontos: prov.pontos, isMe: p.id === 'u1' };
      }).sort((a, b) => b.pontos - a.pontos);

      rankH = '<div class="gd-section-title">Ranking ao vivo</div><div class="live-ranking"><div class="ranking-header"><span class="rh-pos">#</span><span class="rh-player">Jogador</span><span class="rh-pick">Palpite</span><span class="rh-pts">Pts</span></div>' + rankings.map((r, i) => '<div class="ranking-row' + (r.isMe ? ' is-me' : '') + '"><span class="rr-pos">' + (i + 1) + 'º</span><span class="rr-player">' + r.avatar + ' ' + r.nome + (r.isMe ? ' (você)' : '') + '</span><span class="rr-pick">' + r.palpite.casa + ' × ' + r.palpite.fora + '</span><span class="rr-pts"><span class="result-pill ' + r.categoria + '">' + labelCategoria(r.categoria) + '</span> +' + r.pontos + '</span></div>').join('') + '</div>';
    }

    let infoH = jogo.local ? '<div class="gd-info"><i class="ti ti-map-pin"></i> ' + jogo.local + ' · ' + (jogo.estadio || '') + '</div>' : '';

    c.innerHTML = '<div class="gd-teams"><div class="gd-team">' + Flag(tc.iso, 'lg', tc.nome) + '<span class="gd-team-code">' + (tc.cod_br || jogo.casa) + '</span><span class="gd-team-name">' + tc.nome + '</span></div>' + scoreH + '<div class="gd-team">' + Flag(tf.iso, 'lg', tf.nome) + '<span class="gd-team-code">' + (tf.cod_br || jogo.fora) + '</span><span class="gd-team-name">' + tf.nome + '</span></div></div><div class="gd-meta">' + rl + '</div>' + cd + predH + liveF + rankH + infoH;

    bindDetailInputs(jogo, c, pk);
  }

  function bindDetailInputs(jogo, c, pk) {
    let sc = pk ? pk.casa : 0, sf = pk ? pk.fora : 0;
    const up = () => { const e1 = c.querySelector('#gd-score-casa'); if (e1) e1.textContent = sc; const e2 = c.querySelector('#gd-score-fora'); if (e2) e2.textContent = sf; };
    c.querySelector('.gd-btn-casa-up')?.addEventListener('click', () => { sc = Math.min(sc + 1, 20); up(); });
    c.querySelector('.gd-btn-casa-down')?.addEventListener('click', () => { sc = Math.max(sc - 1, 0); up(); });
    c.querySelector('.gd-btn-fora-up')?.addEventListener('click', () => { sf = Math.min(sf + 1, 20); up(); });
    c.querySelector('.gd-btn-fora-down')?.addEventListener('click', () => { sf = Math.max(sf - 1, 0); up(); });
    c.querySelector('#gd-btn-save')?.addEventListener('click', () => { predictions[jogo.id] = { casa: sc, fora: sf }; goBack(); });
    c.querySelector('#gd-btn-remove')?.addEventListener('click', () => { delete predictions[jogo.id]; goBack(); });
  }

  return { init, render };
})();
