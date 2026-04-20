// Beyblade X Reference - DeepSeek AI Update Module

const AIUpdater = {
  isRunning: false,

  async runUpdate(apiKey, options) {
    if (this.isRunning) return;
    this.isRunning = true;

    const statusEl = document.getElementById('ai-status');
    const statusText = document.getElementById('ai-status-text');
    const resultEl = document.getElementById('ai-result');

    statusEl.style.display = 'block';
    resultEl.style.display = 'none';
    statusText.textContent = '正在連線至 DeepSeek API...';

    try {
      const currentData = App.currentData;
      const existingNames = currentData.beyblades.map(b => b.name).join(', ');

      const prompt = this.buildPrompt(existingNames, options);

      statusText.textContent = '正在取得最新 Beyblade X 資料...';

      const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'system',
              content: 'You are a Beyblade X expert with comprehensive knowledge of all releases, competitive tier rankings, tournament results, and popular combo builds. You must respond ONLY with valid JSON — no markdown, no explanation, no code fences. Output raw JSON only.'
            },
            { role: 'user', content: prompt }
          ],
          temperature: 0.3,
          max_tokens: 8000
        })
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new Error(`API Error ${response.status}: ${errBody}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      if (!content) {
        throw new Error('DeepSeek 回應為空。');
      }

      statusText.textContent = '正在處理 AI 回應...';

      const parsed = this.parseResponse(content);
      const merged = this.mergeData(currentData, parsed, options);

      DataManager.saveData(merged);
      App.currentData = merged;
      App.refreshView();

      document.getElementById('last-updated').textContent = DataManager.getLastUpdated();

      const stats = [];
      if (parsed.beyblades?.length) stats.push(`${parsed.beyblades.length} 個戰鬥陀螺已更新/新增`);
      if (parsed.parts?.length) stats.push(`${parsed.parts.length} 個零件已更新/新增`);

      resultEl.className = 'ai-result success';
      resultEl.textContent = `更新成功！${stats.join('、')}。`;
      resultEl.style.display = 'block';
      statusEl.style.display = 'none';

    } catch (err) {
      console.error('AI Update error:', err);
      resultEl.className = 'ai-result error';
      resultEl.textContent = `更新失敗：${err.message}`;
      resultEl.style.display = 'block';
      statusEl.style.display = 'none';
    } finally {
      this.isRunning = false;
    }
  },

  buildPrompt(existingNames, options) {
    const parts = [
      'I need you to provide the latest Beyblade X (BX series) data in JSON format.',
      `I already have these beyblades: ${existingNames}.`,
      '',
      'Return a JSON object with two arrays: "beyblades" and "parts".',
      ''
    ];

    if (options.updateTiers) {
      parts.push('- Update tier rankings (S/A/B/C/D) based on the current competitive meta and community consensus. S=top tier, D=bottom tier.');
    }
    if (options.updateCombos) {
      parts.push('- Include 1-3 popular competitive combos for each beyblade, with part IDs and descriptions of why the combo is effective.');
    }
    if (options.addNew) {
      parts.push('- Add any new Beyblade X releases that are not in my existing list. Include all their parts too.');
    }

    parts.push('');
    parts.push('Each beyblade object must have this exact structure:');
    parts.push(JSON.stringify({
      id: "string (lowercase-hyphenated)",
      name: "string",
      tier: "S|A|B|C|D",
      type: "Attack|Defense|Stamina|Balance",
      stats: { attack: "1-5", defense: "1-5", stamina: "1-5", burst_resistance: "1-5", weight: "1-5" },
      blade: "part-id",
      ratchet: "part-id",
      bit: "part-id",
      description: "2-3 sentences about the beyblade",
      combos: [{ name: "string", blade: "part-id", ratchet: "part-id", bit: "part-id", description: "why this combo works" }],
      release_date: "YYYY-MM",
      set_name: "BX-## Name"
    }, null, 2));

    parts.push('');
    parts.push('Each part object must have this exact structure:');
    parts.push(JSON.stringify({
      id: "string (lowercase-hyphenated)",
      name: "string",
      category: "Blade|Ratchet|Bit",
      type: "Attack|Defense|Stamina|Balance",
      stats: { attack: "1-5", defense: "1-5", stamina: "1-5", burst_resistance: "1-5", weight: "1-5" },
      description: "1-2 sentences",
      found_in: ["BX-##"]
    }, null, 2));

    parts.push('');
    parts.push('Stats are integers from 1-5 where 5 is strongest/heaviest.');
    parts.push('Make sure all part IDs referenced in beyblades exist in the parts array.');
    parts.push('Return ONLY the JSON object, no markdown, no explanation.');

    return parts.join('\n');
  },

  parseResponse(content) {
    // Try to extract JSON from the response, handling possible markdown fences
    let jsonStr = content.trim();

    // Remove markdown code fences if present
    if (jsonStr.startsWith('```')) {
      jsonStr = jsonStr.replace(/^```(?:json)?\s*\n?/, '').replace(/\n?```\s*$/, '');
    }

    const parsed = JSON.parse(jsonStr);

    if (!parsed || typeof parsed !== 'object') {
      throw new Error('Response is not a valid JSON object.');
    }

    // Validate structure
    if (parsed.beyblades && !Array.isArray(parsed.beyblades)) {
      throw new Error('beyblades must be an array.');
    }
    if (parsed.parts && !Array.isArray(parsed.parts)) {
      throw new Error('parts must be an array.');
    }

    // Basic validation of items
    if (parsed.beyblades) {
      parsed.beyblades = parsed.beyblades.filter(b =>
        b && b.id && b.name && b.tier && b.type && b.stats
      );
    }
    if (parsed.parts) {
      parsed.parts = parsed.parts.filter(p =>
        p && p.id && p.name && p.category && p.type && p.stats
      );
    }

    return parsed;
  },

  mergeData(current, incoming, options) {
    const merged = {
      beyblades: [...current.beyblades],
      parts: [...current.parts]
    };

    // Merge beyblades
    if (incoming.beyblades) {
      for (const newBey of incoming.beyblades) {
        const idx = merged.beyblades.findIndex(b => b.id === newBey.id);
        if (idx >= 0) {
          // Update existing
          const existing = merged.beyblades[idx];
          if (options.updateTiers) existing.tier = newBey.tier;
          if (options.updateCombos && newBey.combos) existing.combos = newBey.combos;
          if (newBey.description) existing.description = newBey.description;
          if (newBey.stats) existing.stats = newBey.stats;
        } else if (options.addNew) {
          // Add new
          merged.beyblades.push(newBey);
        }
      }
    }

    // Merge parts
    if (incoming.parts) {
      for (const newPart of incoming.parts) {
        const idx = merged.parts.findIndex(p => p.id === newPart.id);
        if (idx >= 0) {
          // Update existing
          merged.parts[idx] = { ...merged.parts[idx], ...newPart };
        } else if (options.addNew) {
          merged.parts.push(newPart);
        }
      }
    }

    return merged;
  }
};
