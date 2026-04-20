// Beyblade X Reference - Main App (Router, Init, Event Wiring)

const App = {
  currentView: 'beyblades', // 'beyblades' or 'parts'
  currentData: null,

  init() {
    // Load data
    this.currentData = DataManager.getData();

    // Set last updated
    document.getElementById('last-updated').textContent = DataManager.getLastUpdated();

    // Wire up navigation
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.switchView(btn.dataset.view);
      });
    });

    // Wire up search
    document.getElementById('search-input').addEventListener('input', (e) => {
      SearchEngine.state.query = e.target.value;
      this.refreshView();
    });

    // Wire up tier filter chips
    document.getElementById('tier-filter').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      // Deactivate all, activate clicked
      document.querySelectorAll('#tier-filter .chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      SearchEngine.state.tierFilter = chip.dataset.value;
      this.refreshView();
    });

    // Wire up type filter chips
    document.getElementById('type-filter').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      document.querySelectorAll('#type-filter .chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      SearchEngine.state.typeFilter = chip.dataset.value;
      this.refreshView();
    });

    // Wire up category filter chips (parts only)
    document.getElementById('category-filter').addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      document.querySelectorAll('#category-filter .chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      SearchEngine.state.categoryFilter = chip.dataset.value;
      this.refreshView();
    });

    // Wire up sort select
    document.getElementById('sort-select').addEventListener('change', (e) => {
      SearchEngine.state.sortBy = e.target.value;
      this.refreshView();
    });

    // Wire up sort direction toggle
    document.getElementById('sort-dir-btn').addEventListener('click', () => {
      SearchEngine.state.sortAsc = !SearchEngine.state.sortAsc;
      document.getElementById('sort-dir-btn').textContent = SearchEngine.state.sortAsc ? '↓' : '↑';
      this.refreshView();
    });

    // Wire up detail panel close
    document.getElementById('detail-close').addEventListener('click', () => {
      Renderer.closeDetailPanel();
    });
    document.getElementById('detail-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        Renderer.closeDetailPanel();
      }
    });

    // Wire up AI modal
    document.getElementById('ai-update-btn').addEventListener('click', () => {
      document.getElementById('ai-modal-overlay').classList.add('open');
    });
    document.getElementById('ai-modal-close').addEventListener('click', () => {
      document.getElementById('ai-modal-overlay').classList.remove('open');
    });
    document.getElementById('ai-modal-overlay').addEventListener('click', (e) => {
      if (e.target === e.currentTarget) {
        document.getElementById('ai-modal-overlay').classList.remove('open');
      }
    });

    // AI Run button
    document.getElementById('ai-run-btn').addEventListener('click', () => {
      const apiKey = document.getElementById('api-key-input').value.trim();
      if (!apiKey) {
        alert('請輸入您的 DeepSeek API 金鑰。');
        return;
      }
      const options = {
        updateTiers: document.getElementById('update-tiers').checked,
        updateCombos: document.getElementById('update-combos').checked,
        addNew: document.getElementById('update-new').checked
      };
      AIUpdater.runUpdate(apiKey, options);
    });

    // AI Export button
    document.getElementById('ai-export-btn').addEventListener('click', () => {
      DataManager.exportData();
    });

    // AI Reset button
    document.getElementById('ai-reset-btn').addEventListener('click', () => {
      if (confirm('確定要將所有資料恢復為預設值嗎？這將會移除所有 AI 更新的內容。')) {
        DataManager.resetToDefaults();
        this.currentData = DataManager.getData();
        document.getElementById('last-updated').textContent = DataManager.getLastUpdated();
        this.refreshView();
        document.getElementById('ai-result').className = 'ai-result success';
        document.getElementById('ai-result').textContent = '資料已成功恢復為預設值。';
        document.getElementById('ai-result').style.display = 'block';
      }
    });

    // Theme toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
      const html = document.documentElement;
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      document.getElementById('theme-toggle').textContent = next === 'dark' ? '🌙' : '☀️';
      localStorage.setItem('beyblade_x_theme', next);
    });

    // Restore theme
    const savedTheme = localStorage.getItem('beyblade_x_theme');
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
      document.getElementById('theme-toggle').textContent = savedTheme === 'dark' ? '🌙' : '☀️';
    }

    // Keyboard: Escape closes panels/modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        Renderer.closeDetailPanel();
        document.getElementById('ai-modal-overlay').classList.remove('open');
      }
    });

    // Initial render
    this.refreshView();
  },

  switchView(view) {
    this.currentView = view;

    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });

    // Update search placeholder
    const searchInput = document.getElementById('search-input');
    searchInput.placeholder = view === 'beyblades' ? '搜尋戰鬥陀螺...' : '搜尋零件...';

    // Show/hide category filter (parts only)
    document.getElementById('parts-category-filter').style.display =
      view === 'parts' ? '' : 'none';

    // Show/hide tier filter (beyblades only)
    document.getElementById('tier-filter').closest('.filter-group').style.display =
      view === 'beyblades' ? '' : 'none';

    // Reset filters on view switch
    SearchEngine.reset();
    searchInput.value = '';
    document.querySelectorAll('.filter-chips .chip').forEach(c => {
      c.classList.toggle('active', c.dataset.value === 'all');
    });
    document.getElementById('sort-select').value = 'tier';
    document.getElementById('sort-dir-btn').textContent = '↓';

    this.refreshView();
  },

  refreshView() {
    if (this.currentView === 'beyblades') {
      const filtered = SearchEngine.filterBeyblades(this.currentData.beyblades);
      Renderer.renderBeybladeList(filtered);
    } else {
      const filtered = SearchEngine.filterParts(this.currentData.parts);
      Renderer.renderPartsList(filtered);
    }
  },

  showDetail(type, id) {
    if (type === 'beyblade') {
      const bey = this.currentData.beyblades.find(b => b.id === id);
      if (bey) Renderer.renderBeybladeDetail(bey);
    } else if (type === 'part') {
      const part = this.currentData.parts.find(p => p.id === id);
      if (part) Renderer.renderPartDetail(part);
    }
  }
};

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => App.init());
