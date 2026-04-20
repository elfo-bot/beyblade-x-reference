// Beyblade X Reference - Search, Filter & Sort Engine

const SearchEngine = {
  // Current filter state
  state: {
    query: '',
    tierFilter: 'all',
    typeFilter: 'all',
    categoryFilter: 'all',  // parts only
    sortBy: 'tier',
    sortAsc: true
  },

  tierOrder: { S: 1, A: 2, B: 3, C: 4, D: 5 },

  // Filter + sort beyblades
  filterBeyblades(beyblades) {
    let results = [...beyblades];

    // Text search
    if (this.state.query) {
      const q = this.state.query.toLowerCase();
      results = results.filter(b =>
        b.name.toLowerCase().includes(q) ||
        b.type.toLowerCase().includes(q) ||
        b.tier.toLowerCase() === q ||
        (b.set_name && b.set_name.toLowerCase().includes(q)) ||
        (b.blade && b.blade.toLowerCase().includes(q)) ||
        (b.ratchet && b.ratchet.toLowerCase().includes(q)) ||
        (b.bit && b.bit.toLowerCase().includes(q))
      );
    }

    // Tier filter
    if (this.state.tierFilter !== 'all') {
      results = results.filter(b => b.tier === this.state.tierFilter);
    }

    // Type filter
    if (this.state.typeFilter !== 'all') {
      results = results.filter(b => b.type === this.state.typeFilter);
    }

    // Sort
    results = this.sortItems(results);

    return results;
  },

  // Filter + sort parts
  filterParts(parts) {
    let results = [...parts];

    // Text search
    if (this.state.query) {
      const q = this.state.query.toLowerCase();
      results = results.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.type.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q)) ||
        (p.found_in && p.found_in.some(s => s.toLowerCase().includes(q)))
      );
    }

    // Type filter
    if (this.state.typeFilter !== 'all') {
      results = results.filter(p => p.type === this.state.typeFilter);
    }

    // Category filter (parts only)
    if (this.state.categoryFilter !== 'all') {
      results = results.filter(p => p.category === this.state.categoryFilter);
    }

    // Sort
    results = this.sortItems(results);

    return results;
  },

  sortItems(items) {
    const { sortBy, sortAsc } = this.state;
    const dir = sortAsc ? 1 : -1;

    items.sort((a, b) => {
      let va, vb;

      if (sortBy === 'tier') {
        va = this.tierOrder[a.tier] || 99;
        vb = this.tierOrder[b.tier] || 99;
      } else if (sortBy === 'name') {
        va = (a.name || '').toLowerCase();
        vb = (b.name || '').toLowerCase();
        return va < vb ? -1 * dir : va > vb ? 1 * dir : 0;
      } else if (sortBy === 'type') {
        va = (a.type || '').toLowerCase();
        vb = (b.type || '').toLowerCase();
        return va < vb ? -1 * dir : va > vb ? 1 * dir : 0;
      } else {
        // Stat-based sort
        va = (a.stats && a.stats[sortBy]) || 0;
        vb = (b.stats && b.stats[sortBy]) || 0;
      }

      return (va - vb) * dir;
    });

    return items;
  },

  // Reset filters
  reset() {
    this.state = {
      query: '',
      tierFilter: 'all',
      typeFilter: 'all',
      categoryFilter: 'all',
      sortBy: 'tier',
      sortAsc: true
    };
  }
};
