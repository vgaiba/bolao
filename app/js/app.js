/* ============================================================ */
/* APP — Inicialização e bootstrap                               */
/* ============================================================ */

(function () {
  'use strict';

  // Aguarda DOM pronto
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  async function init() {
    console.log('⚽ App de Bolão — Copa 2026 iniciando...');

    // Inicializa API (carrega token do localStorage)
    API.init();

    // Se tem token, mostra no console
    if (API.hasToken()) {
      console.log('🔑 API token configurado. Buscando dados do football-data.org...');
    } else {
      console.log('💾 Usando dados mockados da FIFA. Configure um token em Configurações.');
    }

    // Inicializa a tela do calendário
    await CalendarScreen.init();

    // Configura tabs
    setupTabs();

    console.log('✅ App pronto!');
  }

  function setupTabs() {
    const tabs = document.querySelectorAll('.tab-bar .tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Remove active de todas
        tabs.forEach(t => t.classList.remove('active'));
        // Ativa a clicada
        tab.classList.add('active');

        const tabName = tab.dataset.tab;
        if (tabName === 'config') {
          showConfigModal();
        }
      });
    });
  }

  /** Modal simples de configuração (token da API) */
  function showConfigModal() {
    const currentToken = localStorage.getItem('bolao_api_token') || '';

    const html = `
      <div class="config-overlay" id="config-overlay">
        <div class="config-modal">
          <h3>⚙️ Configurações</h3>
          <div class="config-section">
            <label>Token football-data.org</label>
            <input type="text" id="api-token-input" value="${escapeHtml(currentToken)}"
                   placeholder="Cole seu token X-Auth-Token aqui">
            <p class="config-hint">
              Obtenha um token gratuito em
              <a href="https://www.football-data.org/client/register" target="_blank" rel="noopener">
                football-data.org
              </a>
            </p>
          </div>
          <div class="config-section">
            <label>Sobre</label>
            <p class="config-hint">
              App de bolão para a Copa do Mundo 2026.<br>
              104 jogos · 48 seleções · 16 cidades-sede.
            </p>
          </div>
          <div class="config-actions">
            <button id="config-save" class="btn-primary">Salvar</button>
            <button id="config-cancel" class="btn-secondary">Cancelar</button>
          </div>
        </div>
      </div>
    `;

    const overlay = document.createElement('div');
    overlay.innerHTML = html;
    document.body.appendChild(overlay);

    document.getElementById('config-overlay').addEventListener('click', (e) => {
      if (e.target.id === 'config-overlay') closeConfig();
    });

    document.getElementById('config-save').addEventListener('click', () => {
      const token = document.getElementById('api-token-input').value.trim();
      API.setToken(token);
      closeConfig();
      if (token) {
        CalendarScreen.init(); // recarrega com API
      }
    });

    document.getElementById('config-cancel').addEventListener('click', closeConfig);

    function closeConfig() {
      const el = document.getElementById('config-overlay');
      if (el) el.remove();
      // Reativa tab agenda
      const agendaTab = document.querySelector('.tab-bar .tab[data-tab="agenda"]');
      const configTab = document.querySelector('.tab-bar .tab[data-tab="config"]');
      if (agendaTab) agendaTab.classList.add('active');
      if (configTab) configTab.classList.remove('active');
    }
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

})();
