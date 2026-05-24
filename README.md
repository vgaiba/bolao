# Bolão Copa 2026 🏆

App mobile-first para bolão da Copa do Mundo FIFA 2026 (Canadá, México, EUA).
104 jogos · 48 seleções · 16 cidades-sede · 11/jun a 19/jul 2026.

## Estrutura

```
app/
  index.html              ← SPA vanilla (única página)
  css/
    tokens.css             ← Design tokens (cores, dark theme)
    app.css                ← Layout mobile-first + game detail
  js/
    app.js                 ← Bootstrap + config modal
    data/
      teams.js             ← 48 seleções com ISO + código BR
      matches.js           ← 104 jogos (tabela FIFA completa)
      participants.js      ← Mock: 6 participantes + palpites
      api.js               ← Cliente football-data.org (token opcional)
    utils/
      date.js              ← startOfWeek, addDays, isoDate...
      format.js            ← pt-BR: meses, countdown, plural
      scoring.js           ← avaliarPalpite (cravou/vencedor/saldo/zerou)
    components/
      flag.js              ← Bandeiras SVG + fallback de iniciais
    screens/
      calendar.js          ← Agenda + push de detalhe do jogo
```

## Funcionalidades implementadas

### ✅ Agenda / Calendário
- Strip semanal navegável (7 dias) com bolinhas indicadoras de jogos
- Swipe touch + mouse drag para trocar semanas
- Botão "Hoje" para voltar à semana atual
- Lista de jogos do dia com cards completos
- Bandeiras SVG dos países (flag-icons CDN)
- Códigos de 3 letras no padrão brasileiro (ALE, HOL, EUA...)
- Countdown regressivo por jogo
- Estados: agendado, ao vivo, encerrado, adiado
- Dias sem jogos: mensagem + próximo jogo
- Tab bar inferior (Agenda, Ranking, Bolão, Perfil, Ajustes)

### ✅ Palpite (pré-jogo)
- Push para página de detalhe do jogo
- Inputs de placar com botões −/+
- Salvar/atualizar/remover palpite
- Palpite salvo aparece em âmbar no card da agenda

### ✅ Ao vivo (durante o jogo)
- Badge "AO VIVO" pulsando com minuto da partida
- Footer com palpite do usuário + pontuação provisória
- Barra de progresso colorida (verde/azul/âmbar)
- Ranking ao vivo de todos os participantes
- Ordenado por pontos, sua linha destacada

### ✅ Fundamento
- Tema dark mobile-first
- Responsivo até 480px
- Configuração de token football-data.org (localStorage)
- Fallback para dados mockados da FIFA

## Como rodar

```bash
cd app
python3 -m http.server 3000 --bind 0.0.0.0
# Abrir http://localhost:3000
```

Ou com Node.js:
```bash
npx serve app -p 3000
```

## Tecnologias

- **Vanilla JS** (sem frameworks, sem build step)
- **flag-icons** (lipis/flag-icons@7.2.3) — bandeiras SVG
- **Tabler Icons** (@tabler/icons-webfont@3.5.0) — ícones
- **Google Fonts** (Inter + JetBrains Mono)
- **football-data.org API** (opcional, competition ID WC/2000)

---

## Próximas features (TODO)

### 🔲 Fase 1 — Completar estados do jogo
- [ ] **Jogo encerrado**: ranking final com filtros por categoria (cravou/vencedor/saldo/zerou)
- [ ] **Animação de gol**: fade-in no número novo do placar
- [ ] **Intervalo / prorrogação**: badge muda estado

### 🔲 Fase 2 — Ranking geral
- [ ] Leaderboard somatório de todos os jogos
- [ ] Filtros por bolão, período
- [ ] Badges de conquistas

### 🔲 Fase 3 — Multi-bolão
- [ ] Criar/entrar em bolões
- [ ] Convite por link/código
- [ ] Gerenciar participantes

### 🔲 Fase 4 — Infra
- [ ] Persistência dos palpites (localStorage → backend)
- [ ] WebSocket/SSE para placar em tempo real
- [ ] Autenticação de usuários
- [ ] Backend (API REST para bolões)

### 🔲 Fase 5 — UX
- [ ] Notificações push (início de jogo, gol)
- [ ] Compartilhar bolão
- [ ] Modo offline
- [ ] PWA (manifest + service worker)

---

## Fonte dos dados

- Tabela oficial da FIFA: [fifa.com](https://www.fifa.com/pt/tournaments/mens/worldcup/canadamexicousa2026/articles/copa-mundo-2026-tabela-jogos)
- API de futebol: [football-data.org](https://www.football-data.org)
- Bandeiras: [flag-icons](https://github.com/lipis/flag-icons)
