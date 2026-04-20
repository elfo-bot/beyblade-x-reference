// Beyblade X Reference - Rendering Engine

const Renderer = {
  typeIcons: {
    Attack: '⚔️',
    Defense: '🛡️',
    Stamina: '🌀',
    Balance: '⚖️'
  },

  categoryIcons: {
    Blade: '🗡️',
    Ratchet: '⚙️',
    Bit: '💎'
  },

  // Render filled stat bar segments
  statBar(value, max = 5) {
    let segments = '';
    for (let i = 1; i <= max; i++) {
      const filled = i <= value;
      let colorClass = '';
      if (filled) {
        if (value >= 4) colorClass = 'stat-high';
        else if (value >= 3) colorClass = 'stat-mid';
        else colorClass = 'stat-low';
      }
      segments += `<div class="stat-segment ${filled ? 'filled ' + colorClass : ''}"></div>`;
    }
    return `<div class="stat-bar">${segments}</div>`;
  },

  // Render stats row for cards
  statsRow(stats) {
    const labels = {
      attack: '攻',
      defense: '防',
      stamina: '持',
      burst_resistance: '爆',
      weight: '重'
    };
    return `<div class="stats-row">${
      Object.entries(labels).map(([key, label]) =>
        `<div class="stat-item">
          <span class="stat-label">${label}</span>
          ${this.statBar(stats[key] || 0)}
        </div>`
      ).join('')
    }</div>`;
  },

  // Render detailed stat bars for detail panel
  detailStats(stats) {
    const labels = {
      attack: '攻擊力',
      defense: '防禦力',
      stamina: '持久力',
      burst_resistance: '爆發抗性',
      weight: '重量'
    };
    return `<div class="detail-stats">${
      Object.entries(labels).map(([key, label]) => {
        const val = stats[key] || 0;
        let segments = '';
        for (let i = 1; i <= 5; i++) {
          const filled = i <= val;
          let colorClass = '';
          if (filled) {
            if (val >= 4) colorClass = 'stat-high';
            else if (val >= 3) colorClass = 'stat-mid';
            else colorClass = 'stat-low';
          }
          segments += `<div class="stat-segment ${filled ? 'filled ' + colorClass : ''}"></div>`;
        }
        return `<div class="detail-stat-item">
          <div class="detail-stat-value">${val}</div>
          <div class="detail-stat-label">${label}</div>
          <div class="detail-stat-bar">${segments}</div>
        </div>`;
      }).join('')
    }</div>`;
  },

  tierBadge(tier) {
    return `<span class="tier-badge tier-${tier.toLowerCase()}">${tier}</span>`;
  },

  typeLabels: {
    Attack: '攻擊',
    Defense: '防禦',
    Stamina: '持久',
    Balance: '平衡'
  },

  typeBadge(type) {
    return `<span class="type-badge type-${type.toLowerCase()}">${this.typeIcons[type] || ''} ${this.typeLabels[type] || type}</span>`;
  },

  categoryLabels: {
    Blade: '刀片',
    Ratchet: '棘輪',
    Bit: '軸尖'
  },

  categoryBadge(category) {
    return `<span class="category-badge">${this.categoryIcons[category] || ''} ${this.categoryLabels[category] || category}</span>`;
  },

  // ===== Beyblade List =====
  renderBeybladeList(beyblades) {
    const container = document.getElementById('content');
    if (beyblades.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <p>找不到符合搜尋條件的戰鬥陀螺。</p>
        </div>`;
      return;
    }

    const count = `<div class="results-count">找到 ${beyblades.length} 個戰鬥陀螺</div>`;
    const cards = beyblades.map(b => `
      <div class="card" data-id="${b.id}" data-view-type="beyblade" onclick="App.showDetail('beyblade', '${b.id}')">
        <div class="card-header">
          <span class="card-name">${this.escapeHtml(b.name)}</span>
          <div class="card-badges">
            ${this.tierBadge(b.tier)}
            ${this.typeBadge(b.type)}
          </div>
        </div>
        ${this.statsRow(b.stats)}
        <div class="card-parts">
          <span class="card-part-tag">🗡️ ${this.escapeHtml(this.getPartName(b.blade, 'Blade'))}</span>
          <span class="card-part-tag">⚙️ ${this.escapeHtml(this.getPartName(b.ratchet, 'Ratchet'))}</span>
          <span class="card-part-tag">💎 ${this.escapeHtml(this.getPartName(b.bit, 'Bit'))}</span>
        </div>
        <div class="card-set">${this.escapeHtml(b.set_name || '')}</div>
      </div>
    `).join('');

    container.innerHTML = count + `<div class="grid">${cards}</div>`;
  },

  // ===== Parts List =====
  renderPartsList(parts) {
    const container = document.getElementById('content');
    if (parts.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <p>找不到符合搜尋條件的零件。</p>
        </div>`;
      return;
    }

    const count = `<div class="results-count">找到 ${parts.length} 個零件</div>`;
    const cards = parts.map(p => `
      <div class="card" data-id="${p.id}" data-view-type="part" onclick="App.showDetail('part', '${p.id}')">
        <div class="card-header">
          <span class="card-name">${this.escapeHtml(p.name)}</span>
          <div class="card-badges">
            ${this.categoryBadge(p.category)}
            ${this.typeBadge(p.type)}
          </div>
        </div>
        ${this.statsRow(p.stats)}
        <div class="card-set">${this.escapeHtml(p.description ? p.description.slice(0, 100) + (p.description.length > 100 ? '...' : '') : '')}</div>
        <div class="card-parts">
          ${(p.found_in || []).map(s => `<span class="card-part-tag">${this.escapeHtml(s)}</span>`).join('')}
        </div>
      </div>
    `).join('');

    container.innerHTML = count + `<div class="grid">${cards}</div>`;
  },

  // ===== Beyblade Detail =====
  renderBeybladeDetail(beyblade) {
    const data = App.currentData;
    const findPart = (id) => data.parts.find(p => p.id === id);

    const bladePart = findPart(beyblade.blade);
    const ratchetPart = findPart(beyblade.ratchet);
    const bitPart = findPart(beyblade.bit);

    const partsSection = [
      { part: bladePart, category: 'Blade', id: beyblade.blade },
      { part: ratchetPart, category: 'Ratchet', id: beyblade.ratchet },
      { part: bitPart, category: 'Bit', id: beyblade.bit }
    ].map(({ part, category, id }) => {
      const name = part ? part.name : id;
      return `<div class="detail-part-link" onclick="event.stopPropagation(); App.showDetail('part', '${id}')">
        <span class="detail-part-category">${this.categoryIcons[category]} ${this.categoryLabels[category] || category}</span>
        <span class="detail-part-name">${this.escapeHtml(name)}</span>
        <span class="detail-part-arrow">→</span>
      </div>`;
    }).join('');

    const combosSection = (beyblade.combos || []).map(combo => {
      const comboParts = [
        { label: '刀片', id: combo.blade },
        { label: '棘輪', id: combo.ratchet },
        { label: '軸尖', id: combo.bit }
      ];
      return `<div class="combo-card">
        <div class="combo-name">${this.escapeHtml(combo.name)}</div>
        <div class="combo-parts">
          ${comboParts.map(cp => {
            const partData = findPart(cp.id);
            const name = partData ? partData.name : cp.id;
            return `<span class="combo-part-tag" onclick="event.stopPropagation(); App.showDetail('part', '${cp.id}')">${this.escapeHtml(cp.label)}: ${this.escapeHtml(name)}</span>`;
          }).join('')}
        </div>
        <div class="combo-desc">${this.escapeHtml(combo.description)}</div>
      </div>`;
    }).join('');

    document.getElementById('detail-content').innerHTML = `
      <div class="detail-header">
        <div class="detail-name">${this.escapeHtml(beyblade.name)}</div>
        <div class="detail-meta">
          ${this.tierBadge(beyblade.tier)}
          ${this.typeBadge(beyblade.type)}
          ${beyblade.set_name ? `<span style="font-size:0.85rem;color:var(--text-muted)">${this.escapeHtml(beyblade.set_name)}</span>` : ''}
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">能力值</div>
        ${this.detailStats(beyblade.stats)}
      </div>

      <div class="detail-section">
        <div class="detail-section-title">說明</div>
        <div class="detail-desc">${this.escapeHtml(beyblade.description)}</div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">組件</div>
        <div class="detail-parts">${partsSection}</div>
      </div>

      ${combosSection ? `<div class="detail-section">
        <div class="detail-section-title">熱門組合</div>
        ${combosSection}
      </div>` : ''}
    `;

    this.openDetailPanel();
  },

  // ===== Part Detail =====
  renderPartDetail(part) {
    const data = App.currentData;

    // Find beyblades that contain this part
    const containedIn = data.beyblades.filter(b =>
      b.blade === part.id || b.ratchet === part.id || b.bit === part.id
    );

    const foundInSection = containedIn.length > 0
      ? `<div class="found-in-list">${containedIn.map(b => `
        <div class="found-in-item" onclick="event.stopPropagation(); App.showDetail('beyblade', '${b.id}')">
          <div class="found-in-name">${this.escapeHtml(b.name)}</div>
          <div class="found-in-set">${this.escapeHtml(b.set_name || '')} ${this.tierBadge(b.tier)}</div>
        </div>
      `).join('')}</div>`
      : '<p style="color:var(--text-muted)">未在任何戰鬥陀螺套組中找到。</p>';

    // Also list the set IDs from found_in
    const setIds = (part.found_in || []).filter(s => !containedIn.some(b => b.set_name && b.set_name.includes(s)));

    document.getElementById('detail-content').innerHTML = `
      <div class="detail-header">
        <div class="detail-name">${this.escapeHtml(part.name)}</div>
        <div class="detail-meta">
          ${this.categoryBadge(part.category)}
          ${this.typeBadge(part.type)}
        </div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">能力值</div>
        ${this.detailStats(part.stats)}
      </div>

      <div class="detail-section">
        <div class="detail-section-title">說明</div>
        <div class="detail-desc">${this.escapeHtml(part.description)}</div>
      </div>

      <div class="detail-section">
        <div class="detail-section-title">所屬戰鬥陀螺套組</div>
        ${foundInSection}
      </div>

      ${setIds.length > 0 ? `<div class="detail-section">
        <div class="detail-section-title">可在以下套組中取得</div>
        <div class="card-parts">${setIds.map(s => `<span class="card-part-tag">${this.escapeHtml(s)}</span>`).join('')}</div>
      </div>` : ''}
    `;

    this.openDetailPanel();
  },

  // ===== Panel Helpers =====
  openDetailPanel() {
    document.getElementById('detail-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  },

  closeDetailPanel() {
    document.getElementById('detail-overlay').classList.remove('open');
    document.body.style.overflow = '';
  },

  // ===== Utility =====
  getPartName(partId, category) {
    const part = App.currentData.parts.find(p => p.id === partId);
    return part ? part.name : partId;
  },

  escapeHtml(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
};
