// Beyblade X 參考指南 - 種子資料
// 最後更新：2026-04-20
// 資料來源：社群階級排名、官方發售資訊及錦標賽結果

const SEED_BEYBLADES = [
      // CX 系列（部分主力產品，依照官方發售順序）
      {
        id: "valkyrie-volt-s4-70v",
        name: "Valkyrie Volt S4-70V",
        tier: "S",
        type: "Attack",
        stats: { attack: 5, defense: 3, stamina: 3, burst_resistance: 4, weight: 4 },
        blade: "valkyrie",
        ratchet: "volt",
        bit: "s4-70v",
        description: "CX-00 的限定金屬塗裝。Valkyrie Volt 以傳奇勇者為靈感，攻擊力極強。",
        combos: [
          { name: "勇者爆擊", blade: "valkyrie", ratchet: "volt", bit: "s4-70v", description: "原始組合。極致攻擊力，適合主動擊飛對手。" },
          { name: "重裝勇者", blade: "valkyrie", ratchet: "5-60", bit: "flat", description: "換用重型棘輪與 Flat 軸尖，提升擊飛能力。" }
        ],
        release_date: "2024-03",
        set_name: "CX-00 Valkyrie Volt S4-70V 入門套組"
      },
      {
        id: "perseus-dark-b6-80w",
        name: "Perseus Dark B6-80W",
        tier: "A",
        type: "Defense",
        stats: { attack: 2, defense: 5, stamina: 3, burst_resistance: 4, weight: 4 },
        blade: "perseus",
        ratchet: "dark",
        bit: "b6-80w",
        description: "CX-03 的金屬色防禦型。Perseus Dark 以神話為主題，防禦力極強。",
        combos: [
          { name: "神盾守護", blade: "perseus", ratchet: "dark", bit: "b6-80w", description: "原始組合。防禦力強，適合對抗攻擊型。" },
          { name: "重裝神盾", blade: "perseus", ratchet: "5-60", bit: "ball", description: "換用重型棘輪與 Ball 軸尖，提升穩定性。" }
        ],
        release_date: "2024-04",
        set_name: "CX-03 Perseus Dark B6-80W 強化組"
      },
      {
        id: "pegasus-blast-atr",
        name: "Pegasus Blast ATR",
        tier: "A",
        type: "Attack",
        stats: { attack: 5, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 },
        blade: "pegasus",
        ratchet: "blast",
        bit: "atr",
        description: "CX-07 的經典 Pegasus 攻擊型變體。Pegasus Blast 以爆發力著稱。",
        combos: [
          { name: "爆裂飛馬", blade: "pegasus", ratchet: "blast", bit: "atr", description: "原始組合。極致攻擊力，適合主動擊飛對手。" },
          { name: "重裝飛馬", blade: "pegasus", ratchet: "5-60", bit: "flat", description: "換用重型棘輪與 Flat 軸尖，提升擊飛能力。" }
        ],
        release_date: "2024-05",
        set_name: "CX-07 Pegasus Blast ATR 入門套組"
      },
      {
        id: "soleclips-d5-70tk",
        name: "Soleclips D5-70TK",
        tier: "B",
        type: "Balance",
        stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
        blade: "soleclips",
        ratchet: "clips",
        bit: "d5-70tk",
        description: "CX-09 的太陽主題平衡型。Soleclips 以日蝕為靈感，攻守兼備。",
        combos: [
          { name: "日蝕之力", blade: "soleclips", ratchet: "clips", bit: "d5-70tk", description: "原始組合。平衡型設計，適合多變戰局。" },
          { name: "重裝日蝕", blade: "soleclips", ratchet: "5-60", bit: "ball", description: "換用重型棘輪與 Ball 軸尖，提升穩定性。" }
        ],
        release_date: "2024-06",
        set_name: "CX-09 Soleclips D5-70TK 入門套組"
      },
      {
        id: "wolf-hunt-f0-60db",
        name: "Wolf Hunt F0-60DB",
        tier: "A",
        type: "Attack",
        stats: { attack: 4, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 },
        blade: "wolf",
        ratchet: "hunt",
        bit: "f0-60db",
        description: "CX-10 的掠食主題攻擊型。Wolf Hunt 以狼為靈感，專注於擊飛能力。",
        combos: [
          { name: "狼之獵襲", blade: "wolf", ratchet: "hunt", bit: "f0-60db", description: "原始組合。攻擊力強，適合主動進攻。" },
          { name: "重裝獵狼", blade: "wolf", ratchet: "5-60", bit: "flat", description: "換用重型棘輪與 Flat 軸尖，提升擊飛能力。" }
        ],
        release_date: "2024-07",
        set_name: "CX-10 Wolf Hunt F0-60DB 強化組"
      },
      {
        id: "phenix-flex-z9-80ww",
        name: "Phenix Flex Z9-80WW",
        tier: "A",
        type: "Defense",
        stats: { attack: 2, defense: 5, stamina: 3, burst_resistance: 4, weight: 4 },
        blade: "phenix",
        ratchet: "flex",
        bit: "z9-80ww",
        description: "CX-12 的鳳凰主題防禦型。Phenix Flex 以靈活防禦著稱，能有效吸收攻擊。",
        combos: [
          { name: "鳳凰守護", blade: "phenix", ratchet: "flex", bit: "z9-80ww", description: "原始組合。防禦力強，適合對抗攻擊型。" },
          { name: "重裝鳳凰", blade: "phenix", ratchet: "5-60", bit: "ball", description: "換用重型棘輪與 Ball 軸尖，提升穩定性。" }
        ],
        release_date: "2024-08",
        set_name: "CX-12 Phenix Flex Z9-80WW 強化組"
      },
      {
        id: "bahamut-blitz-bk1-50i",
        name: "Bahamut Blitz BK1-50I",
        tier: "S",
        type: "Attack",
        stats: { attack: 5, defense: 2, stamina: 2, burst_resistance: 3, weight: 4 },
        blade: "bahamut",
        ratchet: "blitz",
        bit: "bk1-50i",
        description: "CX-13 的強力攻擊型。Bahamut Blitz 以神話巨獸為靈感，爆發力極強。",
        combos: [
          { name: "巨獸爆擊", blade: "bahamut", ratchet: "blitz", bit: "bk1-50i", description: "原始組合。極致攻擊力，適合主動擊飛對手。" },
          { name: "重裝巨獸", blade: "bahamut", ratchet: "5-60", bit: "flat", description: "換用重型棘輪與 Flat 軸尖，提升擊飛能力。" }
        ],
        release_date: "2024-09",
        set_name: "CX-13 Bahamut Blitz BK1-50I 入門套組"
      },
      {
        id: "night-fort-gv8-70un",
        name: "Night Fort GV8-70UN",
        tier: "A",
        type: "Defense",
        stats: { attack: 2, defense: 5, stamina: 3, burst_resistance: 4, weight: 4 },
        blade: "night",
        ratchet: "fort",
        bit: "gv8-70un",
        description: "CX-14 的夜晚主題防禦型。Night Fort 以夜色為靈感，防禦力極強。",
        combos: [
          { name: "夜之堡壘", blade: "night", ratchet: "fort", bit: "gv8-70un", description: "原始組合。防禦力強，適合對抗攻擊型。" },
          { name: "重裝夜堡", blade: "night", ratchet: "5-60", bit: "ball", description: "換用重型棘輪與 Ball 軸尖，提升穩定性。" }
        ],
        release_date: "2024-10",
        set_name: "CX-14 Night Fort GV8-70UN 強化組"
      },
      {
        id: "ragnarage-fe4-55y",
        name: "Ragnarage FE4-55Y",
        tier: "B",
        type: "Balance",
        stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
        blade: "ragna",
        ratchet: "rage",
        bit: "fe4-55y",
        description: "CX-15 的災厄主題平衡型。Ragnarage 以末日為靈感，攻守兼備。",
        combos: [
          { name: "末日之力", blade: "ragna", ratchet: "rage", bit: "fe4-55y", description: "原始組合。平衡型設計，適合多變戰局。" },
          { name: "重裝末日", blade: "ragna", ratchet: "5-60", bit: "ball", description: "換用重型棘輪與 Ball 軸尖，提升穩定性。" }
        ],
        release_date: "2024-11",
        set_name: "CX-15 Ragnarage FE4-55Y 強化組"
      },
      {
        id: "random-booster-vol10",
        name: "隨機增強包 Vol.10",
        tier: "B",
        type: "Balance",
        stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
        blade: "various",
        ratchet: "various",
        bit: "various",
        description: "CX-17 的隨機增強包。內含 Unicorn Delta、Tyrfbit 等多款限定戰鬥陀螺。",
        combos: [],
        release_date: "2025-01",
        set_name: "CX-17 隨機增強包 Vol.10"
      },
    // BX 系列（部分主力產品，依照官方發售順序）
    {
      id: "cobalt-dragoon-9-60f",
      name: "Cobalt Dragoon 9-60F",
      tier: "S",
      type: "Attack",
      stats: { attack: 5, defense: 3, stamina: 3, burst_resistance: 4, weight: 4 },
      blade: "cobalt",
      ratchet: "dragoon",
      bit: "9-60f",
      description: "BX-00 的龍族攻擊型。Cobalt Dragoon 以金屬藍龍頭設計，結合強大攻擊力與穩定性。",
      combos: [
        { name: "龍之爆擊", blade: "cobalt", ratchet: "dragoon", bit: "9-60f", description: "原始組合。極致攻擊力，適合主動擊飛對手。" },
        { name: "重裝龍魂", blade: "cobalt", ratchet: "9-80", bit: "ball", description: "換用重型棘輪與 Ball 軸尖，提升穩定性與持久力。" }
      ],
      release_date: "2023-10",
      set_name: "BX-00 Cobalt Dragoon 9-60F 強化組"
    },
    {
      id: "phoenix-wing-9-60gf-metal",
      name: "Phoenix Wing 9-60GF（金屬塗裝）",
      tier: "S",
      type: "Balance",
      stats: { attack: 3, defense: 4, stamina: 4, burst_resistance: 4, weight: 4 },
      blade: "phoenix",
      ratchet: "wing",
      bit: "9-60gf-metal",
      description: "BX-23 的金屬塗裝版本。Phoenix Wing 以火鳥羽翼設計，兼具攻守與持久力。金屬塗裝提升重量與穩定性。",
      combos: [
        { name: "鳳凰烈焰", blade: "phoenix", ratchet: "wing", bit: "9-60gf-metal", description: "原始組合。平衡型設計，適合多變戰局。" },
        { name: "重裝鳳凰", blade: "phoenix", ratchet: "9-80", bit: "ball", description: "換用重型棘輪與 Ball 軸尖，提升持久力。" }
      ],
      release_date: "2023-12",
      set_name: "BX-23 Phoenix Wing 9-60GF 金屬塗裝入門套組"
    },
    {
      id: "random-booster-vol3",
      name: "隨機增強包 Vol.3",
      tier: "B",
      type: "Balance",
      stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
      blade: "various",
      ratchet: "various",
      bit: "various",
      description: "BX-31 的隨機增強包。內含多款隨機戰鬥陀螺，適合收藏與驚喜體驗。",
      combos: [],
      release_date: "2024-01",
      set_name: "BX-31 隨機增強包 Vol.3"
    },
    {
      id: "random-booster-vol4",
      name: "隨機增強包 Vol.4",
      tier: "B",
      type: "Balance",
      stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
      blade: "various",
      ratchet: "various",
      bit: "various",
      description: "BX-35 的隨機增強包。收錄多款新舊戰鬥陀螺，內容隨機。",
      combos: [],
      release_date: "2024-02",
      set_name: "BX-35 隨機增強包 Vol.4"
    },
    {
      id: "random-booster-vol9",
      name: "隨機增強包 Vol.9",
      tier: "B",
      type: "Balance",
      stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
      blade: "various",
      ratchet: "various",
      bit: "various",
      description: "BX-48 的高容量隨機增強包。內含 Manmos、Health 等多款限定戰鬥陀螺。",
      combos: [],
      release_date: "2024-08",
      set_name: "BX-48 隨機增強包 Vol.9"
    },
  {
    id: "dran-sword-3-60f",
    name: "Dran Sword 3-60F",
    tier: "B",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 },
    blade: "dran-sword",
    ratchet: "3-60",
    bit: "flat",
    description: "BX-01 的入門戰鬥陀螺。Dran Sword 是攻擊型刀片，具有顯眼的劍形接觸點。適合初學者，但在競技場上已被後續產品超越。其激進的移動模式使其有趣但不穩定。",
    combos: [
      { name: "猛攻突擊", blade: "dran-sword", ratchet: "3-60", bit: "flat", description: "原始組合。Flat 軸尖提供激進的移動攻擊模式，最適合對付停留在中心的持久型。" },
      { name: "控制打擊", blade: "dran-sword", ratchet: "4-60", bit: "taper", description: "換成 4-60 Taper 能獲得更好的穩定性，同時保留一定的攻擊力。適合正在學習攻擊技巧的新手。" }
    ],
    release_date: "2023-07",
    set_name: "BX-01 Dran Sword 3-60F 入門套組"
  },
  // UX 系列
  {
    id: "aero-pegasus-3-70a",
    name: "Aero Pegasus 3-70A",
    tier: "A",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    blade: "aero",
    ratchet: "pegasus",
    bit: "3-70a",
    description: "UX-00 的吉祥物戰鬥陀螺。Aero Pegasus 以平衡的攻擊與持久力著稱，設計靈感來自飛馬。適合各種對戰情境。",
    combos: [
      { name: "飛馬疾風", blade: "aero", ratchet: "pegasus", bit: "3-70a", description: "原始組合。平衡型設計，攻守兼備。" },
      { name: "空氣斬擊", blade: "aero", ratchet: "3-60", bit: "flat", description: "換用 Flat 軸尖提升攻擊性，適合主動出擊。" }
    ],
    release_date: "2023-11",
    set_name: "UX-00 Aero Pegasus 3-70A 入門套組"
  },
  {
    id: "wizard-rod-5-70db-ux",
    name: "Wizard Rod 5-70DB (UX)",
    tier: "B",
    type: "Defense",
    stats: { attack: 2, defense: 4, stamina: 3, burst_resistance: 3, weight: 3 },
    blade: "wizard",
    ratchet: "rod",
    bit: "5-70db",
    description: "UX-03 的防禦型戰鬥陀螺。Wizard Rod 以水元素為主題，擁有優秀的防禦性能。",
    combos: [
      { name: "水之守護", blade: "wizard", ratchet: "rod", bit: "5-70db", description: "原始組合。防禦力強，適合對抗攻擊型。" },
      { name: "魔法旋轉", blade: "wizard", ratchet: "3-80", bit: "needle", description: "換用高重心與低摩擦軸尖，提升持久力。" }
    ],
    release_date: "2023-12",
    set_name: "UX-03 Wizard Rod 5-70DB 強化組"
  },
  {
    id: "sterling-wolf-3-80fb",
    name: "Sterling Wolf 3-80FB",
    tier: "B",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    blade: "sterling",
    ratchet: "wolf",
    bit: "3-80fb",
    description: "UX-08 的銀狼主題平衡型。Sterling Wolf 以金屬塗層提升重量與穩定性。",
    combos: [
      { name: "銀狼突擊", blade: "sterling", ratchet: "wolf", bit: "3-80fb", description: "原始組合。攻守兼備，適合多變戰局。" },
      { name: "重裝銀狼", blade: "sterling", ratchet: "pegasus", bit: "ball", description: "換用 Pegasus 棘輪與 Ball 軸尖，提升持久力。" }
    ],
    release_date: "2024-01",
    set_name: "UX-08 Sterling Wolf 3-80FB 強化組"
  },
  {
    id: "samurai-saber-2-70l",
    name: "Samurai Saber 2-70L",
    tier: "A",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 },
    blade: "samurai",
    ratchet: "saber",
    bit: "2-70l",
    description: "UX-09 的武士主題攻擊型。Samurai Saber 擁有銳利的刀刃設計，專為強力攻擊而生。",
    combos: [
      { name: "武士斬擊", blade: "samurai", ratchet: "saber", bit: "2-70l", description: "原始組合。極致攻擊力，適合主動進攻。" },
      { name: "重裝武士", blade: "samurai", ratchet: "pegasus", bit: "flat", description: "換用重型棘輪與 Flat 軸尖，提升擊飛能力。" }
    ],
    release_date: "2024-02",
    set_name: "UX-09 Samurai Saber 2-70L 強化組"
  },
  {
    id: "impact-drake-9-60lr",
    name: "Impact Drake 9-60LR",
    tier: "B",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 5, burst_resistance: 3, weight: 3 },
    blade: "impact",
    ratchet: "drake",
    bit: "9-60lr",
    description: "UX-11 的龍主題持久型。Impact Drake 以龍為靈感，專注於旋轉時間與穩定性。",
    combos: [
      { name: "龍之旋律", blade: "impact", ratchet: "drake", bit: "9-60lr", description: "原始組合。旋轉時間極長，適合持久戰。" },
      { name: "重裝龍魂", blade: "impact", ratchet: "pegasus", bit: "ball", description: "換用重型棘輪與 Ball 軸尖，提升穩定性。" }
    ],
    release_date: "2024-03",
    set_name: "UX-11 Impact Drake 9-60LR 入門套組"
  },
  {
    id: "scorpio-spear-0-70z",
    name: "Scorpio Spear 0-70Z",
    tier: "B",
    type: "Defense",
    stats: { attack: 2, defense: 4, stamina: 3, burst_resistance: 3, weight: 3 },
    blade: "scorpio",
    ratchet: "spear",
    bit: "0-70z",
    description: "UX-14 的天蠍主題防禦型。Scorpio Spear 以蠍尾設計吸收攻擊，提升防禦力。",
    combos: [
      { name: "蠍尾防禦", blade: "scorpio", ratchet: "spear", bit: "0-70z", description: "原始組合。防禦力強，適合對抗攻擊型。" },
      { name: "重裝蠍尾", blade: "scorpio", ratchet: "pegasus", bit: "ball", description: "換用重型棘輪與 Ball 軸尖，提升穩定性。" }
    ],
    release_date: "2024-04",
    set_name: "UX-14 Scorpio Spear 0-70Z 入門套組"
  },
  {
    id: "shark-scale-multi",
    name: "Shark Scale (多組件)",
    tier: "B",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    blade: "shark",
    ratchet: "scale",
    bit: "multi",
    description: "UX-15 的鯊魚主題平衡型套組。Shark Scale 以水生動物為靈感，包含多種軸尖。",
    combos: [
      { name: "鯊魚突擊", blade: "shark", ratchet: "scale", bit: "multi", description: "原始組合。多功能設計，適合各種戰局。" },
      { name: "重裝鯊魚", blade: "shark", ratchet: "pegasus", bit: "flat", description: "換用重型棘輪與 Flat 軸尖，提升攻擊性。" }
    ],
    release_date: "2024-05",
    set_name: "UX-15 Shark Scale 多件組"
  },
  {
    id: "hells-scythe-4-60t",
    name: "Hell's Scythe 4-60T",
    tier: "A",
    type: "Attack",
    stats: { attack: 5, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 },
    blade: "hells-scythe",
    ratchet: "4-60",
    bit: "taper",
    description: "BX-02 的旗艦產品。Hell's Scythe 具有激進的鐮刀形刀片，專為強力猛擊攻擊而設計。是 Beyblade X 早期最強的純攻擊型刀片之一。Taper 軸尖在移動性和穩定性之間取得良好平衡。",
    combos: [
      { name: "猛擊之王", blade: "hells-scythe", ratchet: "3-60", bit: "flat", description: "搭配 Flat 軸尖最大化激進移動。高風險高回報的組合，能快速擊飛對手。適合短回合。" },
      { name: "重擊猛攻", blade: "hells-scythe", ratchet: "9-60", bit: "ball", description: "使用較重的棘輪搭配 Ball 軸尖，在保持強大打擊力的同時獲得出人意料的持久力。錦標賽可用。" }
    ],
    release_date: "2023-07",
    set_name: "BX-02 Hell's Scythe 4-60T 入門套組"
  },
  {
    id: "wizard-arrow-4-80b",
    name: "Wizard Arrow 4-80B",
    tier: "B",
    type: "Stamina",
    stats: { attack: 1, defense: 3, stamina: 5, burst_resistance: 3, weight: 3 },
    blade: "wizard-arrow",
    ratchet: "4-80",
    bit: "ball",
    description: "BX-03 的持久型專家。Wizard Arrow 具有圓形空氣動力學設計，能最小化反衝力並最大化旋轉時間。Ball 軸尖穩定地停留在中心高效旋轉。在早期環境中是出色的持久型選擇。",
    combos: [
      { name: "旋轉堡壘", blade: "wizard-arrow", ratchet: "9-80", bit: "ball", description: "更重的 9-80 棘輪增加重量延長旋轉時間。是早期競技中最佳的純持久型組合之一。" },
      { name: "防禦旋轉", blade: "wizard-arrow", ratchet: "4-80", bit: "needle", description: "Needle 軸尖進一步減少摩擦。旋轉時間極長但容易受到強力攻擊影響。" }
    ],
    release_date: "2023-07",
    set_name: "BX-03 Wizard Arrow 4-80B 入門套組"
  },
  {
    id: "knight-shield-3-80n",
    name: "Knight Shield 3-80N",
    tier: "C",
    type: "Defense",
    stats: { attack: 1, defense: 5, stamina: 3, burst_resistance: 4, weight: 4 },
    blade: "knight-shield",
    ratchet: "3-80",
    bit: "needle",
    description: "BX-04 的防禦之壁。Knight Shield 具有厚實的盾牌造型設計，爆發抗性高。Needle 軸尖提供小接觸面積以維持持久力。防禦力出色但面對頂級攻擊型時較為吃力。",
    combos: [
      { name: "鐵壁", blade: "knight-shield", ratchet: "9-80", bit: "ball", description: "最大重量搭配 Ball 軸尖打造堅不可摧的防禦。難以爆發且維持不錯的旋轉時間。" },
      { name: "反擊之盾", blade: "knight-shield", ratchet: "3-60", bit: "taper", description: "較低的重心搭配 Taper 獲得輕微的反擊能力。對付純持久型時很有效。" }
    ],
    release_date: "2023-08",
    set_name: "BX-04 Knight Shield 3-80N 入門套組"
  },
  {
    id: "dran-buster-1-60a",
    name: "Dran Buster 1-60A",
    tier: "A",
    type: "Attack",
    stats: { attack: 5, defense: 2, stamina: 1, burst_resistance: 3, weight: 3 },
    blade: "dran-buster",
    ratchet: "1-60",
    bit: "accel",
    description: "BX-05 中 Dran 的進化型態。Dran Buster 具有更大、更具攻擊性的接觸點，能造成毀滅性的猛擊攻擊。Accel 軸尖提供突發性的速度爆發。在攻擊導向策略中非常受歡迎。",
    combos: [
      { name: "毀滅衝鋋", blade: "dran-buster", ratchet: "3-60", bit: "flat", description: "最大攻擊性組合。Flat 軸尖保持持續移動，每次旋轉都有多次攻擊機會。擊飛率極高。" },
      { name: "毀滅控制", blade: "dran-buster", ratchet: "4-60", bit: "taper", description: "使用 Taper 獲得更可控的攻擊模式。犧牲部分攻擊性換取穩定性。錦標賽的好選擇。" }
    ],
    release_date: "2023-09",
    set_name: "BX-05 Dran Buster 1-60A 強化組"
  },
  {
    id: "knightlance-4-60gf",
    name: "Knight Lance 4-60GF",
    tier: "B",
    type: "Attack",
    stats: { attack: 4, defense: 3, stamina: 2, burst_resistance: 3, weight: 3 },
    blade: "knight-lance",
    ratchet: "4-60",
    bit: "gear-flat",
    description: "BX-06 的長槍型攻擊手。Knight Lance 具有細長的接觸點，能穩定地擊中對手。Gear Flat 軸尖在平坦表面周圍有齒輪紋路，根據傾斜角度產生不同速度。攻擊型中防禦力也不錯。",
    combos: [
      { name: "長槍衝擊", blade: "knight-lance", ratchet: "3-60", bit: "flat", description: "純 Flat 軸尖增強移動性，打造直接的攻擊組合。擅長將對手擊出場外。" },
      { name: "穩定長槍", blade: "knight-lance", ratchet: "9-60", bit: "ball", description: "重量型設定搭配 Ball 提供更可控的戰鬥方式。具有一定的持久力和攻擊能力。" }
    ],
    release_date: "2023-09",
    set_name: "BX-06 Knight Lance 4-60GF 強化組"
  },
  {
    id: "hells-chain-5-60ht",
    name: "Hell's Chain 5-60HT",
    tier: "A",
    type: "Balance",
    stats: { attack: 4, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    blade: "hells-chain",
    ratchet: "5-60",
    bit: "high-taper",
    description: "BX-07 的鎖鏈主題刀片。Hell's Chain 結合攻擊力和穩定性，展現平衡的戰鬥風格。High Taper 軸尖提升重心帶來獨特的移動方式。在各種對戰中都非常靈活。",
    combos: [
      { name: "鎖鏈猛攻", blade: "hells-chain", ratchet: "3-60", bit: "flat", description: "攻擊性設定，最大化 Hell's Chain 的攻擊潛力。鎖鏈設計能有效抓住對手。" },
      { name: "鎖鏈耐久", blade: "hells-chain", ratchet: "9-80", bit: "ball", description: "重型持久導向組合。利用刀片的平衡特性獲得穩定的表現。" }
    ],
    release_date: "2023-10",
    set_name: "BX-07 Hell's Chain 5-60HT 入門套組"
  },
  {
    id: "wizard-rod-5-70db",
    name: "Wizard Rod 5-70DB",
    tier: "B",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 3 },
    blade: "wizard-rod",
    ratchet: "5-70",
    bit: "dot-ball",
    description: "BX-08 的 Wizard 系列進化。Wizard Rod 改良了 Arrow 的設計，具有更好的重量分配。Dot Ball 軸尖是更小的球體變體，摩擦力更低。中階持久型的好選擇。",
    combos: [
      { name: "耐久法杖", blade: "wizard-rod", ratchet: "9-80", bit: "needle", description: "最大持久力配置。旋轉時間極長，在大多數對戰中都能以旋轉時間取勝。" },
      { name: "平衡法杖", blade: "wizard-rod", ratchet: "5-60", bit: "ball", description: "穩固的全方位持久型組合，爆發抗性也不錯。" }
    ],
    release_date: "2023-10",
    set_name: "BX-08 Wizard Rod 5-70DB 強化組"
  },
  {
    id: "leon-claw-5-60p",
    name: "Leon Claw 5-60P",
    tier: "S",
    type: "Balance",
    stats: { attack: 4, defense: 3, stamina: 4, burst_resistance: 4, weight: 3 },
    blade: "leon-claw",
    ratchet: "5-60",
    bit: "point",
    description: "BX-09 的獅子主題強力選手。Leon Claw 被認為是 Beyblade X 中最優秀的刀片之一，擁有出色的攻擊力和令人驚訝的持久力。其爪子設計提供多個接觸點。競技場上的頂級選擇。",
    combos: [
      { name: "獅子之怒", blade: "leon-claw", ratchet: "9-60", bit: "gear-flat", description: "競技強力組合。重型棘輪搭配 Gear Flat 帶來毀滅性攻擊，同時重量足以維持旋轉。錦標賽常用組合。" },
      { name: "獅子哮哭", blade: "leon-claw", ratchet: "5-60", bit: "high-taper", description: "平衡型設定，保持全面性的強大表現。非常適合在錦標賽中靈活應對。" },
      { name: "持久之獅", blade: "leon-claw", ratchet: "9-80", bit: "ball", description: "出人意料的有效持久型組合。Leon Claw 高效的設計能良好地維持旋轉。" }
    ],
    release_date: "2023-11",
    set_name: "BX-09 Leon Claw 5-60P 強化組"
  },
  {
    id: "phoenix-wing-9-60gf",
    name: "Phoenix Wing 9-60GF",
    tier: "S",
    type: "Stamina",
    stats: { attack: 2, defense: 4, stamina: 5, burst_resistance: 4, weight: 4 },
    blade: "phoenix-wing",
    ratchet: "9-60",
    bit: "gear-flat",
    description: "BX-10 的傳奇持久型刀片。Phoenix Wing 的羽翼設計創造出極致的旋轉持續性和空氣動力效率。搭配重型 9-60 棘輪，是最具統治力的持久型之一。認真玩家的必備品。",
    combos: [
      { name: "永恆鳳凰", blade: "phoenix-wing", ratchet: "9-80", bit: "ball", description: "終極持久組合。幾乎不可能被轉得更久。在持久對戰和許多平衡對戰中稱霸。" },
      { name: "鳳凰防禦", blade: "phoenix-wing", ratchet: "9-60", bit: "needle", description: "低摩擦的 Needle 使 Phoenix Wing 即使在攻擊壓力下也能維持旋轉。非常穩定。" },
      { name: "反擊鳳凰", blade: "phoenix-wing", ratchet: "9-60", bit: "high-taper", description: "High Taper 增加輕微的反擊能力。以旋轉時間取勝的同時也能給攻擊型帶來驚喜。" }
    ],
    release_date: "2023-11",
    set_name: "BX-10 Phoenix Wing 9-60GF 強化組"
  },
  {
    id: "shark-edge-4-60ln",
    name: "Shark Edge 4-60LN",
    tier: "A",
    type: "Attack",
    stats: { attack: 5, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 },
    blade: "shark-edge",
    ratchet: "4-60",
    bit: "low-needle",
    description: "BX-11 的鯊魚主題攻擊型刀片。Shark Edge 具有銳利的接觸點，打擊力驚人。Low Needle 軸尖提供較低的重心。極強的攻擊手但需要技巧來控制。",
    combos: [
      { name: "鯊魚狂潮", blade: "shark-edge", ratchet: "3-60", bit: "flat", description: "最大攻擊性。不間斷的移動和強力接觸。在良好發射下幾乎能擊飛任何對手。" },
      { name: "精準撕咬", blade: "shark-edge", ratchet: "9-60", bit: "taper", description: "較重的棘輪搭配 Taper 獲得更可控但仍然強力的攻擊。在錦標賽中更穩定。" }
    ],
    release_date: "2023-12",
    set_name: "BX-11 Shark Edge 4-60LN 強化組"
  },
  {
    id: "viper-tail-5-80o",
    name: "Viper Tail 5-80O",
    tier: "B",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    blade: "viper-tail",
    ratchet: "5-80",
    bit: "orb",
    description: "BX-12 的蛇主題平衡型。Viper Tail 具有蜿蜒的設計，所有數值都很平均。Orb 軸尖提供良好的穩定性。真正的萬能型，沒有特別突出但在大多數對戰中都能應對。",
    combos: [
      { name: "毒蛇打擊", blade: "viper-tail", ratchet: "3-60", bit: "flat", description: "攻擊性設定的 Viper Tail。使其成為臨時攻擊手，接觸角度不錯。" },
      { name: "蜷曲防禦", blade: "viper-tail", ratchet: "9-80", bit: "ball", description: "持久導向組合。Viper Tail 平衡的重量分配與重型設定搭配良好。" }
    ],
    release_date: "2024-01",
    set_name: "BX-12 Viper Tail 5-80O 強化組"
  },
  {
    id: "knight-mail-9-60b",
    name: "Knight Mail 9-60B",
    tier: "A",
    type: "Defense",
    stats: { attack: 1, defense: 5, stamina: 4, burst_resistance: 5, weight: 5 },
    blade: "knight-mail",
    ratchet: "9-60",
    bit: "ball",
    description: "BX-13 的裝甲要塞。Knight Mail 是 Beyblade X 早期最重、防禦力最強的刀片。其多層裝甲設計能極佳地吸收衝擊。重型 9-60 棘輪更增添其不可動搖的特性。幾乎不可能被爆發。",
    combos: [
      { name: "鐵甲堡壘", blade: "knight-mail", ratchet: "9-80", bit: "ball", description: "最大防禦和重量。幾乎沒有什麼能移動或爆發這個組合。靠持久力擊敗耗盡力氣的攻擊型。" },
      { name: "反擊鎧甲", blade: "knight-mail", ratchet: "9-60", bit: "taper", description: "在維持防禦主導地位的同時獲得輕微的反擊能力。Taper 使其能進行輕度反擊。" }
    ],
    release_date: "2024-01",
    set_name: "BX-13 Knight Mail 9-60B 強化組"
  },
  {
    id: "unicorn-sting-5-60gp",
    name: "Unicorn Sting 5-60GP",
    tier: "B",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 3 },
    blade: "unicorn-sting",
    ratchet: "5-60",
    bit: "gear-point",
    description: "BX-14 的獨角獸主題持久型。Unicorn Sting 具有角形突起作為輕度接觸點。Gear Point 軸尖提供小接觸面積搭配齒輪紋路。中階持久型，有時能給對手帶來驚喜。",
    combos: [
      { name: "角之旋轉", blade: "unicorn-sting", ratchet: "9-80", bit: "needle", description: "最大持久力。Needle 將摩擦降到最低。旋轉時間極長，以超轉取勝。" },
      { name: "穿刺之角", blade: "unicorn-sting", ratchet: "4-60", bit: "taper", description: "稍具攻擊性的組合。角形設計在更快的移動下能產生更激進的接觸。" }
    ],
    release_date: "2024-02",
    set_name: "BX-14 Unicorn Sting 5-60GP 入門套組"
  },
  {
    id: "rex-slash-4-70r",
    name: "Rex Slash 4-70R",
    tier: "B",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 3, burst_resistance: 3, weight: 3 },
    blade: "rex-slash",
    ratchet: "4-70",
    bit: "rush",
    description: "BX-15 的恐龍主題攻擊手。Rex Slash 具有顎狀刀片，能傳遞強力的动砍攻擊。Rush 軸尖提供快速、激進的移動模式。使用起來很有趣但在錦標賽中稍微不穩定。",
    combos: [
      { name: "恐龍狂怒", blade: "rex-slash", ratchet: "3-60", bit: "flat", description: "全面攻擊。最大移動速度帶來毀滅性打擊。擊飛率高但風險也高。" },
      { name: "馴服暴龍", blade: "rex-slash", ratchet: "5-60", bit: "high-taper", description: "更可控的攻擊模式。攻擊性和穩定性之間取得良好平衡。" }
    ],
    release_date: "2024-02",
    set_name: "BX-15 Rex Slash 4-70R 強化組"
  },
  {
    id: "cobalt-dragoon-4-60r",
    name: "Cobalt Dragoon 4-60R",
    tier: "S",
    type: "Attack",
    stats: { attack: 5, defense: 3, stamina: 3, burst_resistance: 4, weight: 4 },
    blade: "cobalt-dragoon",
    ratchet: "4-60",
    bit: "rush",
    description: "BX-17 的龍族強力選手。Cobalt Dragoon 是 Beyblade X 中最具統治力的攻擊型刀片之一。龍頭設計配合出色的重量分配，能造成巨大的猛擊傷害。結合了強大的原始力量和足夠的持久力來完結戰鬥。錦標賽常客。",
    combos: [
      { name: "龍之風暴", blade: "cobalt-dragoon", ratchet: "9-60", bit: "gear-flat", description: "頂級競技組合。重型棘輪帶來毀滅性打擊，Gear Flat 提供激進但可控的移動。錦標賽首選。" },
      { name: "龍之衝擊", blade: "cobalt-dragoon", ratchet: "3-60", bit: "flat", description: "最大速度攻擊。極度激進，擊飛率極高。最適合對付較慢、較重的對手。" },
      { name: "平衡之龍", blade: "cobalt-dragoon", ratchet: "5-60", bit: "high-taper", description: "平衡型組合帶來不可預測的移動。High Taper 的高位置提供獨特的攻擊角度。" }
    ],
    release_date: "2024-03",
    set_name: "BX-17 Cobalt Dragoon 4-60R 入門套組"
  },
  {
    id: "black-shell-4-80db",
    name: "Black Shell 4-80DB",
    tier: "B",
    type: "Defense",
    stats: { attack: 2, defense: 4, stamina: 3, burst_resistance: 4, weight: 4 },
    blade: "black-shell",
    ratchet: "4-80",
    bit: "dot-ball",
    description: "BX-18 的龜甲靈感防禦型。Black Shell 具有厚實的圓形外殼設計，衝擊吸收能力出色。Dot Ball 軸尖將摩擦降到最低。可靠的防禦選擇，能通過純粹的耐久力擊敗許多對手。",
    combos: [
      { name: "龜甲堡壘", blade: "black-shell", ratchet: "9-80", bit: "ball", description: "最大防禦和旋轉時間。厚實的外殼吸收攻擊同時維持穩定旋轉。" },
      { name: "重甲龜殼", blade: "black-shell", ratchet: "9-60", bit: "needle", description: "低摩擦搭配重量型設定。極難從中心位置移動。" }
    ],
    release_date: "2024-03",
    set_name: "BX-18 Black Shell 4-80DB 強化組"
  },
  {
    id: "rhino-horn-3-80hn",
    name: "Rhino Horn 3-80HN",
    tier: "C",
    type: "Attack",
    stats: { attack: 4, defense: 3, stamina: 2, burst_resistance: 3, weight: 4 },
    blade: "rhino-horn",
    ratchet: "3-80",
    bit: "high-needle",
    description: "BX-19 的犀牛主題攻擊手。Rhino Horn 具有顯眼的前方角用於集中打擊。High Needle 軸尖提升重心。重型構造配集中攻擊，但打擊模式較容易預測。",
    combos: [
      { name: "犀牛衝鋋", blade: "rhino-horn", ratchet: "3-60", bit: "flat", description: "快速激進組合。使用 Flat 軸尖持續移動以彌補可預測的打擊模式。" },
      { name: "重型犀牛", blade: "rhino-horn", ratchet: "9-60", bit: "taper", description: "重量導向組合。Taper 提供更可控的移動，重量則增添打擊力道。" }
    ],
    release_date: "2024-04",
    set_name: "BX-19 Rhino Horn 3-80HN 強化組"
  },
  {
    id: "dranzer-spiral-5-80t",
    name: "Dranzer Spiral 5-80T",
    tier: "S",
    type: "Balance",
    stats: { attack: 4, defense: 4, stamina: 4, burst_resistance: 4, weight: 4 },
    blade: "dranzer-spiral",
    ratchet: "5-80",
    bit: "taper",
    description: "BX-20 對傳奇 Dranzer 的致敬。Dranzer Spiral 是一款卓越的全能型，各項數值均衡出色。其螺旋翼設計同時提供攻擊力和空氣動力穩定性。最具多功能性的刀片之一，在幾乎所有對戰中都表現出色。",
    combos: [
      { name: "螺旋風暴", blade: "dranzer-spiral", ratchet: "9-60", bit: "gear-flat", description: "攻擊型 Dranzer 組合。重量級搭配激進移動。利用其平衡設計進行可靠的攻擊。" },
      { name: "螺旋耐久", blade: "dranzer-spiral", ratchet: "9-80", bit: "ball", description: "持久型 Dranzer。表現極其穩定一致。Ball 軸尖與空氣動力設計完美搭配。" },
      { name: "螺旋精準", blade: "dranzer-spiral", ratchet: "5-60", bit: "needle", description: "低摩擦精準組合。在需要以超轉擊敗對手的對戰中表現出色。" }
    ],
    release_date: "2024-04",
    set_name: "BX-20 Dranzer Spiral 5-80T 入門套組"
  },
  {
    id: "hells-hammer-3-70h",
    name: "Hell's Hammer 3-70H",
    tier: "A",
    type: "Attack",
    stats: { attack: 5, defense: 2, stamina: 2, burst_resistance: 4, weight: 4 },
    blade: "hells-hammer",
    ratchet: "3-70",
    bit: "high-flat",
    description: "BX-21 毀滅性的鎚子主題刀片。Hell's Hammer 以其加重的鎚頭傳遞巨大的單點衝擊。High Flat 軸尖提供高位置的激進移動。擊飛力驚人但需要精準的發射技巧。",
    combos: [
      { name: "重鎚猛擊", blade: "hells-hammer", ratchet: "3-60", bit: "flat", description: "純擊飛組合。Flat 軸尖低重心帶來最大攻擊性。遊戲中打擊力最強的組合之一。" },
      { name: "重型戰鎚", blade: "hells-hammer", ratchet: "9-60", bit: "taper", description: "重量增添鎚擊力道。Taper 提供一定的控制性。錦標賽中更可靠的選擇。" }
    ],
    release_date: "2024-05",
    set_name: "BX-21 Hell's Hammer 3-70H 強化組"
  },
  {
    id: "dragon-wand-4-60gb",
    name: "Dragon Wand 4-60GB",
    tier: "B",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 3 },
    blade: "dragon-wand",
    ratchet: "4-60",
    bit: "gear-ball",
    description: "BX-22 的魔法主題持久型。Dragon Wand 具有纖細的魔杖造型設計，最小化接觸並最大化旋轉效率。Gear Ball 軸尖提供穩定旋轉加上齒輪紋路。中級競技中不錯的持久型選擇。",
    combos: [
      { name: "魔法旋轉", blade: "dragon-wand", ratchet: "9-80", bit: "ball", description: "重型棘輪帶來最大持久力。魔杖設計搭配 Ball 軸尖旋轉效率極高。" },
      { name: "附魔打擊", blade: "dragon-wand", ratchet: "4-60", bit: "taper", description: "為持久型刀片添加輕微攻擊性。能出其不意地打擊對手。" }
    ],
    release_date: "2024-05",
    set_name: "BX-22 Dragon Wand 4-60GB 強化組"
  },
  {
    id: "phoenix-rudder-9-80gn",
    name: "Phoenix Rudder 9-80GN",
    tier: "A",
    type: "Stamina",
    stats: { attack: 2, defense: 4, stamina: 5, burst_resistance: 4, weight: 5 },
    blade: "phoenix-rudder",
    ratchet: "9-80",
    bit: "gear-needle",
    description: "BX-23 的 Phoenix 進化型。Phoenix Rudder 以舵形鰭片改良了 Phoenix Wing，獲得更好的 LAD（餘命旋轉）。重型 9-80 棘輪搭配 Gear Needle 使其成為頂級持久型選擇。極難被超轉。",
    combos: [
      { name: "永恆之舵", blade: "phoenix-rudder", ratchet: "9-80", bit: "needle", description: "最低摩擦帶來最長旋轉時間。競技中旋轉時間最長的組合之一。" },
      { name: "重型鳳凰", blade: "phoenix-rudder", ratchet: "9-80", bit: "ball", description: "Ball 軸尖增加穩定性。在眾多對戰中都有非常穩定的持久表現。" },
      { name: "反擊之舵", blade: "phoenix-rudder", ratchet: "9-60", bit: "high-taper", description: "在維持出色持久力的同時獲得輕微反擊能力。對付平衡型時表現優異。" }
    ],
    release_date: "2024-06",
    set_name: "BX-23 Phoenix Rudder 9-80GN 入門套組"
  },
  {
    id: "tyranno-beat-4-70a",
    name: "Tyranno Beat 4-70A",
    tier: "B",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 3, burst_resistance: 3, weight: 3 },
    blade: "tyranno-beat",
    ratchet: "4-70",
    bit: "accel",
    description: "BX-24 的暴龍進化型。Tyranno Beat 具有強力的顎部設計能咬住對手。Accel 軸尖提供突然的速度變化帶來不可預測的攻擊。有趣且具攻擊性但稍微被頂級攻擊手超越。",
    combos: [
      { name: "暴龍衝擊", blade: "tyranno-beat", ratchet: "3-60", bit: "flat", description: "全力攻擊模式。Flat 軸尖使 Tyranno 持續處於激進的移動狀態。擊飛專家。" },
      { name: "馴服之咬", blade: "tyranno-beat", ratchet: "5-60", bit: "high-taper", description: "更平衡的方式。High Taper 為攻擊模式添加不可預測性。" }
    ],
    release_date: "2024-06",
    set_name: "BX-24 Tyranno Beat 4-70A 強化組"
  },
  {
    id: "weiss-tiger-4-60d",
    name: "Weiss Tiger 4-60D",
    tier: "S",
    type: "Defense",
    stats: { attack: 3, defense: 5, stamina: 4, burst_resistance: 5, weight: 4 },
    blade: "weiss-tiger",
    ratchet: "4-60",
    bit: "disk",
    description: "BX-25 的白虎傳奇。Weiss Tiger 結合了驚人的防禦力和良好的持久力。虎爪設計能偏轉攻擊，而 Disk 軸尖提供寬闊穩定的底座。最佳防禦型刀片之一，媲美 Knight Mail 但整體表現更好。",
    combos: [
      { name: "虎之堡壘", blade: "weiss-tiger", ratchet: "9-80", bit: "ball", description: "終極坦克組合。幾乎不可能被爆發且持久力出色。在防禦和持久對戰中稱霸。" },
      { name: "虎之反擊", blade: "weiss-tiger", ratchet: "9-60", bit: "gear-flat", description: "防禦反擊型組合。能吸收打擊並進行反擊。頂級競技選擇。" },
      { name: "精準之虎", blade: "weiss-tiger", ratchet: "4-60", bit: "needle", description: "低摩擦帶來最大旋轉時間。靠超轉策略搭配出色的防禦能力。" }
    ],
    release_date: "2024-07",
    set_name: "BX-25 Weiss Tiger 4-60D 入門套組"
  },
  {
    id: "crimson-garuda-5-70gp",
    name: "Crimson Garuda 5-70GP",
    tier: "A",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 5, burst_resistance: 3, weight: 3 },
    blade: "crimson-garuda",
    ratchet: "5-70",
    bit: "gear-point",
    description: "BX-26 的猛禽主題持久型。Crimson Garuda 具有寬闊的展翼設計，能最大化空氣阻力和旋轉穩定性。Gear Point 軸尖提供低摩擦旋轉。在持久戰中表現出色且擁有令人驚訝的 LAD（餘命旋轉）。",
    combos: [
      { name: "迦樓羅滑翔", blade: "crimson-garuda", ratchet: "9-80", bit: "needle", description: "最大旋轉時間。Needle 軸尖搭配空氣動力設計打造最長旋轉之一。" },
      { name: "迦樓羅防禦", blade: "crimson-garuda", ratchet: "9-80", bit: "ball", description: "重型防禦持久組合。Ball 提供穩定性，Garuda 的翅膀維持旋轉。" }
    ],
    release_date: "2024-08",
    set_name: "BX-26 Crimson Garuda 5-70GP 強化組"
  }
];

// 使用者指定的發售清單補充（忽略價格與日期，確保頁面可見）
const SUPPLEMENTAL_RELEASES = [
  // BX 主線
  { code: "BX-13", name: "KnightLance 4-80HN", type: "Attack" },
  { code: "BX-14", name: "Random Booster Vol. 1", type: "Balance" },
  { code: "BX-16", name: "Random Booster ViperTail Select", type: "Balance" },
  { code: "BX-20", name: "DranDagger Deck Set", type: "Attack" },
  { code: "BX-21", name: "HellsChain Deck Set", type: "Balance" },
  { code: "BX-24", name: "Random Booster Vol. 2", type: "Balance" },
  { code: "BX-26", name: "UnicornSting 5-60GP", type: "Stamina" },
  { code: "BX-27", name: "Random Booster SphinxCowl Select", type: "Balance" },
  { code: "BX-33", name: "WeissTiger 3-60U", type: "Defense" },
  { code: "BX-34", name: "CobaltDragoon 2-60C", type: "Attack" },
  { code: "BX-36", name: "Random Booster WhaleWave Select", type: "Balance" },
  { code: "BX-38", name: "CrimsonGaruda 4-70TP", type: "Stamina" },
  { code: "BX-39", name: "Random Booster ShelterDrake Select", type: "Balance" },
  { code: "BX-44", name: "TriceraPress M-85BS", type: "Defense" },
  { code: "BX-45", name: "SamuraiCalibur 6-70M", type: "Attack" },
  { code: "BX-46", name: "Battle Entry Set Infinity", type: "Balance" },
  { code: "BX-49", name: "DranStrike 4-50FF", type: "Attack" },

  // UX 主線
  { code: "UX-01", name: "DranBuster 1-60A", type: "Attack" },
  { code: "UX-02", name: "HellsHammer 3-70H", type: "Attack" },
  { code: "UX-04", name: "Battle Entry Set U", type: "Balance" },
  { code: "UX-05", name: "Random Booster ShinobiShadow Select", type: "Balance" },
  { code: "UX-06", name: "LeonCrest 7-60GN", type: "Balance" },
  { code: "UX-07", name: "PhoenixRudder Deck Set", type: "Stamina" },
  { code: "UX-10", name: "Customize Set U", type: "Balance" },
  { code: "UX-12", name: "Random Booster Vol. 5", type: "Balance" },
  { code: "UX-13", name: "GolemRock 1-60UN", type: "Defense" },
  { code: "UX-16", name: "Random Booster ClockMirage Select", type: "Balance" },
  { code: "UX-17", name: "MeteorDragoon 3-70J", type: "Attack" },
  { code: "UX-18", name: "Random Booster Vol. 8", type: "Balance" },
  { code: "UX-19", name: "BulletGriffon H", type: "Attack" },

  // CX 主線
  { code: "CX-01", name: "DranBrave S6-60V", type: "Attack" },
  { code: "CX-02", name: "WizardArc R4-55LO", type: "Stamina" },
  { code: "CX-04", name: "Battle Entry Set C", type: "Balance" },
  { code: "CX-05", name: "Random Booster Vol. 6", type: "Balance" },
  { code: "CX-06", name: "Random Booster FoxBrush Select", type: "Balance" },
  { code: "CX-08", name: "Random Booster Vol. 7", type: "Balance" },
  { code: "CX-11", name: "EmperorMight Deck Set", type: "Balance" },
  { code: "CX-12", name: "PhoenixFlare Z9-80WW", type: "Defense" },
  { code: "CX-16", name: "Start Dash Set C", type: "Balance" },

  // 限定發售（戰鬥陀螺本體與套組）
  { code: "BX-00", name: "DranzerSpiral 3-80T", type: "Balance" },
  { code: "BX-00", name: "CobaltDrake 4-60F (Metal Coat: Blue)", type: "Attack" },
  { code: "BX-00", name: "HellsScythe 4-60T (Metal Coat: Gold)", type: "Attack" },
  { code: "BX-00", name: "DranSword 3-60F (Metal Coat: Bronze)", type: "Attack" },
  { code: "BX-00", name: "DranSword 3-60F (Metal Coat: Silver)", type: "Attack" },
  { code: "BX-00", name: "DranSword 3-60F (Metal Coat: Gold)", type: "Attack" },
  { code: "BX-00", name: "PhoenixFeather", type: "Stamina" },
  { code: "BX-00", name: "HellsScythe 3-80F (SP X Bey)", type: "Attack" },
  { code: "BX-00", name: "DranSword 3-60F (Sushiro Ver.)", type: "Attack" },
  { code: "BX-00", name: "LeonClaw 5-60P (Metal Coat: Gold)", type: "Balance" },
  { code: "BX-00", name: "SharkEdge 5-60GF (Metal Coat: Blue)", type: "Attack" },
  { code: "BX-00", name: "DrigerSlash 4-80P", type: "Balance" },
  { code: "BX-00", name: "HellsChain 5-60HT (Metal Coat: Black)", type: "Balance" },
  { code: "UX-00", name: "DranBuster 1-60A (Metal Coat: Red)", type: "Attack" },
  { code: "BX-00", name: "DranSword (Metal Coat: Blue)", type: "Attack" },
  { code: "UX-00", name: "AeroPegasus 3-70A", type: "Balance" },
  { code: "BX-00", name: "DranDagger 2-80GP (Metal Coat: Black Giants)", type: "Attack" },
  { code: "BX-00", name: "CobaltDragoon 2-60C (Metal Coat: Black)", type: "Attack" },
  { code: "BX-00", name: "Lightning L-Drago 1-60F", type: "Attack" },
  { code: "UX-00", name: "Dran Deck Starter", type: "Balance" },
  { code: "BX-00", name: "ShinobiKnife 4-60LF (Metal Coat: Blue)", type: "Attack" },
  { code: "BX-00", name: "PhoenixWing 9-80DB (Bladers Select Bey)", type: "Stamina" },
  { code: "BX-00", name: "CobaltDrake 4-60F (Clear Ver.)", type: "Attack" },
  { code: "UX-00", name: "DranBuster 1-60A (Color Choice Booster)", type: "Attack" },
  { code: "BX-00", name: "DracielShield 7-60D", type: "Defense" },
  { code: "BX-00", name: "CrocCrunch 2-60Q", type: "Attack" },
  { code: "BX-00", name: "Beyblade 25th Anniversary Set", type: "Balance" },
  { code: "BX-00", name: "MammothTusk 2-80E (Metal Coat: Black)", type: "Defense" },
  { code: "BX-00", name: "XenoXcalibur 3-60GF", type: "Attack" },
  { code: "BX-00", name: "Iron Man and Thanos Multipack Set", type: "Balance" },
  { code: "BX-00", name: "Spider-Man and Venom Multipack Set", type: "Balance" },
  { code: "BX-00", name: "Luke Skywalker and Darth Vader Multipack Set", type: "Balance" },
  { code: "BX-00", name: "The Mandalorian and Moff Gideon Multipack Set", type: "Balance" },
  { code: "BX-00", name: "Optimus Primal and Starscream Multipack Set", type: "Balance" },
  { code: "BX-00", name: "Optimus Prime and Megatron Multipack Set", type: "Balance" },
  { code: "BX-00", name: "SamuraiSteel 5-70GF", type: "Attack" },
  { code: "CX-00", name: "ValkyrieVolt S4-70V (Metal Coat: Gold)", type: "Attack" },
  { code: "UX-00", name: "KnightMail 3-85BS (Metal Coat: Navy)", type: "Defense" },
  { code: "BX-00", name: "Rock Leone 6-80GN", type: "Defense" },
  { code: "BX-00", name: "Spinosaurus and Quetzalcoatlus Multipack Set", type: "Balance" },
  { code: "BX-00", name: "T. Rex and Mosasaurus Multipack Set", type: "Balance" },
  { code: "CX-00", name: "PegasusBlast ATr (Metal Coat: Red)", type: "Attack" },
  { code: "CX-00", name: "WizardArc R4-55LO (Metal Coat: Black)", type: "Stamina" },
  { code: "CX-00", name: "LeonFang T4-60A (Red Ver.)", type: "Attack" },
  { code: "UX-00", name: "OrochiCluster 6-60LF", type: "Attack" },
  { code: "BX-00", name: "DranSword (Metal Coat: Red)", type: "Attack" },
  { code: "UX-00", name: "AeroPegasus 3-70A (Red Ver.)", type: "Balance" },
  { code: "BX-00", name: "DranSword 1-60V (Metal Coat: Black J.League Ver.)", type: "Attack" },
  { code: "BX-00", name: "CobaltDragoon 9-60F (Metal Coat: White J.League Ver.)", type: "Attack" },
  { code: "BX-00", name: "StormSpriggan 2-70M", type: "Balance" },
  { code: "UX-00", name: "ScorpioSpear 0-70Z (Metal Coat: Magenta)", type: "Defense" },
  { code: "CX-00", name: "DranBrave S6-60V (Metal Coat: Black)", type: "Attack" },
  { code: "UX-00", name: "SamuraiSaber 5-60K (Metal Coat: Samurai Blue Japan National Football Team Ver.)", type: "Attack" },
  { code: "CX-00", name: "Evangelion Deck Set", type: "Balance" }
];

function slugifyCatalogName(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

function defaultStatsByType(type) {
  switch (type) {
    case 'Attack':
      return { attack: 4, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 };
    case 'Defense':
      return { attack: 2, defense: 4, stamina: 3, burst_resistance: 4, weight: 3 };
    case 'Stamina':
      return { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 3 };
    default:
      return { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 };
  }
}

function normalizeReleaseKey(code, name) {
  return `${code}|${name}`.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function extractCodeFromSetName(setName) {
  const match = (setName || '').match(/^[A-Z]{2,3}-\d{2}/);
  return match ? match[0] : '';
}

const EXISTING_RELEASE_KEYS = new Set(
  SEED_BEYBLADES.map((b) => normalizeReleaseKey(extractCodeFromSetName(b.set_name), b.name))
);

const SUPPLEMENTAL_BEYBLADES = SUPPLEMENTAL_RELEASES
  .filter((item) => !EXISTING_RELEASE_KEYS.has(normalizeReleaseKey(item.code, item.name)))
  .map((item) => ({
    id: `catalog-${item.code.toLowerCase()}-${slugifyCatalogName(item.name)}`,
    name: item.name,
    tier: 'B',
    type: item.type,
    stats: defaultStatsByType(item.type),
    blade: 'dran-sword',
    ratchet: '3-60',
    bit: 'flat',
    description: `收錄自 ${item.code} 發售清單。為確保完整性，此條目已加入資料庫（已忽略價格與日期）。`,
    combos: [],
    release_date: '',
    set_name: `${item.code} ${item.name}`
  }));

const ALL_SEED_BEYBLADES = [...SEED_BEYBLADES, ...SUPPLEMENTAL_BEYBLADES];

const SEED_PARTS = [
  // ===== 刀片 =====
  {
    id: "dran-sword",
    name: "Dran Sword",
    category: "Blade",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 },
    description: "原始 Dran 刀片的劉形態。具有突出的劉形接觸點，能進行直接攻擊衝擊。新手友善的攻擊導向設計。",
    found_in: ["BX-01"]
  },
  {
    id: "hells-scythe",
    name: "Hell's Scythe",
    category: "Blade",
    type: "Attack",
    stats: { attack: 5, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 },
    description: "具有激進的鎮刀形刀片，專為強力猛擊攻擊設計。是早期 Beyblade X 中最強的純攻擊型刀片之一，具有出色的上旋攻擊能力。",
    found_in: ["BX-02"]
  },
  {
    id: "wizard-arrow",
    name: "Wizard Arrow",
    category: "Blade",
    type: "Stamina",
    stats: { attack: 1, defense: 3, stamina: 5, burst_resistance: 3, weight: 3 },
    description: "圓形空氣動力學設計，最小化反彈並最大化旋轉時間。箭頭圖案引導氣流，提升旋轉保持力。",
    found_in: ["BX-03"]
  },
  {
    id: "knight-shield",
    name: "Knight Shield",
    category: "Blade",
    type: "Defense",
    stats: { attack: 1, defense: 5, stamina: 3, burst_resistance: 4, weight: 4 },
    description: "厚實的盾牌形設計，具有極高的爆發抗性。層疊裝甲能有效吸收衝擊。最佳純防禦型刀片之一。",
    found_in: ["BX-04"]
  },
  {
    id: "dran-buster",
    name: "Dran Buster",
    category: "Blade",
    type: "Attack",
    stats: { attack: 5, defense: 2, stamina: 1, burst_resistance: 3, weight: 3 },
    description: "Dran 的進化形態，具有更大、更具攻擊性的接觸點。能進行毀滅性的猛擊攻擊，但反彈很大。適合能控制激進發射的經驗玩家。",
    found_in: ["BX-05"]
  },
  {
    id: "knight-lance",
    name: "Knight Lance",
    category: "Blade",
    type: "Attack",
    stats: { attack: 4, defense: 3, stamina: 2, burst_resistance: 3, weight: 3 },
    description: "加長的長槍接觸點能提供穩定、集中的打擊。比其他攻擊型刀片更精準，且具有不錯的防禦能力。",
    found_in: ["BX-06"]
  },
  {
    id: "hells-chain",
    name: "Hell's Chain",
    category: "Blade",
    type: "Balance",
    stats: { attack: 4, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    description: "鏈條主題刀片，結合攻擊力和穩定性。多功能設計在各種對戰中都有效。鏈條環節同時提供接觸點和重量分配。",
    found_in: ["BX-07"]
  },
  {
    id: "wizard-rod",
    name: "Wizard Rod",
    category: "Blade",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 3 },
    description: "改良的 Wizard 系列，具有更好的重量分配。棒形設計簡化氣流，增強旋轉保持力。良好的中階持久型刀片。",
    found_in: ["BX-08"]
  },
  {
    id: "leon-claw",
    name: "Leon Claw",
    category: "Blade",
    type: "Balance",
    stats: { attack: 4, defense: 3, stamina: 4, burst_resistance: 4, weight: 3 },
    description: "獅子主題的強力刀片，具有多個爪形接觸點。出色的攻擊和持久平衡使其成為整體最佳刀片之一。頂級競技選擇。",
    found_in: ["BX-09"]
  },
  {
    id: "phoenix-wing",
    name: "Phoenix Wing",
    category: "Blade",
    type: "Stamina",
    stats: { attack: 2, defense: 4, stamina: 5, burst_resistance: 4, weight: 4 },
    description: "傳奇持久型刀片，具有羽毛翼膀設計。透過空氣動力學效率創造極致旋轉保持力。在持久對戰和許多平衡戰中佔據主導地位。",
    found_in: ["BX-10"]
  },
  {
    id: "shark-edge",
    name: "Shark Edge",
    category: "Blade",
    type: "Attack",
    stats: { attack: 5, defense: 2, stamina: 2, burst_resistance: 3, weight: 3 },
    description: "鋒利的鯊鱭形接觸點，具有毀滅性的打擊力。極具攻擊性的刀片，需要技術來控制。頂級攻擊潛力。",
    found_in: ["BX-11"]
  },
  {
    id: "viper-tail",
    name: "Viper Tail",
    category: "Blade",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    description: "蛇形曲線設計，各項數據均衡。真正的全能型，能適應不同對戰，但在任何單一領域並不突出。",
    found_in: ["BX-12"]
  },
  {
    id: "knight-mail",
    name: "Knight Mail",
    category: "Blade",
    type: "Defense",
    stats: { attack: 1, defense: 5, stamina: 4, burst_resistance: 5, weight: 5 },
    description: "最重且防禦最強的刀片。層疊裝甲吸收巨大衝擊。幾乎不可能被爆發。防禦的黃金標準。",
    found_in: ["BX-13"]
  },
  {
    id: "unicorn-sting",
    name: "Unicorn Sting",
    category: "Blade",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 3 },
    description: "角形突起作為温和的接觸點，同時保持持久效率。能在持久戰中以角攻擊出其不意地驚到對手。",
    found_in: ["BX-14"]
  },
  {
    id: "rex-slash",
    name: "Rex Slash",
    category: "Blade",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 3, burst_resistance: 3, weight: 3 },
    description: "恐龍顎形刀片提供強力的劇砍攻擊。有趣且具攻擊性，作為攻擊型來說持久力不錯。在比賽中稍欠穩定。",
    found_in: ["BX-15"]
  },
  {
    id: "cobalt-dragoon",
    name: "Cobalt Dragoon",
    category: "Blade",
    type: "Attack",
    stats: { attack: 5, defense: 3, stamina: 3, burst_resistance: 4, weight: 4 },
    description: "龍頭設計提供巨大猛擊傷害，重量分配極佳。最具主導性的攻擊型刀片之一。結合強大原始力量和足夠的持久力來結束戰鬥。比賽主力。",
    found_in: ["BX-17"]
  },
  {
    id: "black-shell",
    name: "Black Shell",
    category: "Blade",
    type: "Defense",
    stats: { attack: 2, defense: 4, stamina: 3, burst_resistance: 4, weight: 4 },
    description: "龜殼啟發的厚實圓形外殼，具有出色的衝擊吸收能力。可靠的防禦選擇，透過耐久性超越對手。",
    found_in: ["BX-18"]
  },
  {
    id: "rhino-horn",
    name: "Rhino Horn",
    category: "Blade",
    type: "Attack",
    stats: { attack: 4, defense: 3, stamina: 2, burst_resistance: 3, weight: 4 },
    description: "突出的正面角提供集中的打擊衝擊。重型構造配合集中的攻擊力。可預測的打擊模式是主要弱點。",
    found_in: ["BX-19"]
  },
  {
    id: "dranzer-spiral",
    name: "Dranzer Spiral",
    category: "Blade",
    type: "Balance",
    stats: { attack: 4, defense: 4, stamina: 4, burst_resistance: 4, weight: 4 },
    description: "向傳奇 Dranzer 致敬。卓越的全能型，各項數據完美平衡。螺旋翅膀設計提供攻擊力和空氣動力學穩定性。在幾乎任何對戰中都有效。",
    found_in: ["BX-20"]
  },
  {
    id: "hells-hammer",
    name: "Hell's Hammer",
    category: "Blade",
    type: "Attack",
    stats: { attack: 5, defense: 2, stamina: 2, burst_resistance: 4, weight: 4 },
    description: "巨大的鎚頭設計，提供毀滅性的單次衝擊。難以置信的擊飛力，但需要精確的發射技術才能發揮最佳效果。",
    found_in: ["BX-21"]
  },
  {
    id: "dragon-wand",
    name: "Dragon Wand",
    category: "Blade",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 3 },
    description: "纖劃的魔杖設計，最小化接觸並最大化旋轉效率。中級競技中良好的持久表現。",
    found_in: ["BX-22"]
  },
  {
    id: "phoenix-rudder",
    name: "Phoenix Rudder",
    category: "Blade",
    type: "Stamina",
    stats: { attack: 2, defense: 4, stamina: 5, burst_resistance: 4, weight: 5 },
    description: "Phoenix 進化型，具有舵形鰭片，提供更好的 LAD（餘命旋轉）。頂級持久型刀片，極難被超轉。",
    found_in: ["BX-23"]
  },
  {
    id: "tyranno-beat",
    name: "Tyranno Beat",
    category: "Blade",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 3, burst_resistance: 3, weight: 3 },
    description: "暴龍顎部設計能咬住對手。具攻擊性且持久力不錯，但被 Cobalt Dragoon 等頂級攻擊手超越。",
    found_in: ["BX-24"]
  },
  {
    id: "weiss-tiger",
    name: "Weiss Tiger",
    category: "Blade",
    type: "Defense",
    stats: { attack: 3, defense: 5, stamina: 4, burst_resistance: 5, weight: 4 },
    description: "白虎爪設計能偏轉攻擊同時維持持久力。最佳防禦型刀片之一，整體表現卓越。頂級競技選擇。",
    found_in: ["BX-25"]
  },
  {
    id: "crimson-garuda",
    name: "Crimson Garuda",
    category: "Blade",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 5, burst_resistance: 3, weight: 3 },
    description: "寬闊展翼設計，提供最大空氣阻力和旋轉穩定性。出色的持久力，且具有令人驚訝的 LAD（餘命旋轉）。",
    found_in: ["BX-26"]
  },

  // ===== 棘輪 =====
  {
    id: "1-60",
    name: "1-60",
    category: "Ratchet",
    type: "Attack",
    stats: { attack: 4, defense: 1, stamina: 2, burst_resistance: 2, weight: 1 },
    description: "最輕且最低的棒輪。1 個突起，60mm 高度。最小重量意味著最大速度但穩定性低。最適合純攻擊組合。",
    found_in: ["BX-05"]
  },
  {
    id: "3-60",
    name: "3-60",
    category: "Ratchet",
    type: "Attack",
    stats: { attack: 3, defense: 2, stamina: 3, burst_resistance: 3, weight: 2 },
    description: "3 個突起，60mm 高度。適合攻擊組合的多功能棒輪。低原型保持重心較低，有利於激進移動模式。",
    found_in: ["BX-01", "BX-07"]
  },
  {
    id: "3-70",
    name: "3-70",
    category: "Ratchet",
    type: "Balance",
    stats: { attack: 3, defense: 2, stamina: 3, burst_resistance: 3, weight: 2 },
    description: "3 個突起，70mm 高度。比 3-60 稍高，提供不同的平衡點。適合尋求適中高度的攻擊型和平衡型。",
    found_in: ["BX-21"]
  },
  {
    id: "3-80",
    name: "3-80",
    category: "Ratchet",
    type: "Defense",
    stats: { attack: 2, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    description: "3 個突起，80mm 高度。較高的原型提供更好的穩定性和防禦能力。適合防禦型和持久型。",
    found_in: ["BX-04"]
  },
  {
    id: "4-60",
    name: "4-60",
    category: "Ratchet",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    description: "4 個突起，60mm 高度。最平衡的棒輪選擇。四個接觸點提供良好的爆發抗性。適用於任何類型。",
    found_in: ["BX-02", "BX-06", "BX-11", "BX-17", "BX-22", "BX-25"]
  },
  {
    id: "4-70",
    name: "4-70",
    category: "Ratchet",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 3 },
    description: "4 個突起，70mm 高度。稍高的平衡選擇。額外的高度有助於躲避上旋攻擊。",
    found_in: ["BX-15", "BX-24"]
  },
  {
    id: "4-80",
    name: "4-80",
    category: "Ratchet",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 3 },
    description: "4 個突起，80mm 高度。高原型非常適合持久型。良好的爆發抗性和穩定性組合。",
    found_in: ["BX-03", "BX-18"]
  },
  {
    id: "5-60",
    name: "5-60",
    category: "Ratchet",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 4, weight: 3 },
    description: "5 個突起，60mm 高度。五個接觸點提供出色的爆發抗性。低原型且穩定性強。熱門競技選擇。",
    found_in: ["BX-07", "BX-09", "BX-14"]
  },
  {
    id: "5-70",
    name: "5-70",
    category: "Ratchet",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 4, weight: 3 },
    description: "5 個突起，70mm 高度。中等高度下良好的持久力和爆發抗性組合。適合持久型和平衡型。",
    found_in: ["BX-08", "BX-26"]
  },
  {
    id: "5-80",
    name: "5-80",
    category: "Ratchet",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 4, weight: 3 },
    description: "5 個突起，80mm 高度。高原型配合出色的爆發抗性。由於高度和穩定性，是持久組合最佳棒輪之一。",
    found_in: ["BX-12", "BX-20"]
  },
  {
    id: "9-60",
    name: "9-60",
    category: "Ratchet",
    type: "Defense",
    stats: { attack: 2, defense: 4, stamina: 4, burst_resistance: 5, weight: 5 },
    description: "9 個突起，60mm 高度。最重的棒輪，具有最大爆發抗性。低原型保持重量集中。重型組合的頂級競技選擇。",
    found_in: ["BX-10", "BX-13"]
  },
  {
    id: "9-80",
    name: "9-80",
    category: "Ratchet",
    type: "Defense",
    stats: { attack: 1, defense: 5, stamina: 5, burst_resistance: 5, weight: 5 },
    description: "9 個突起，80mm 高度。最大重量和高度組合。難以置信的穩定性和爆發抗性。最適合重型防禦和持久組合。",
    found_in: ["BX-23"]
  },

  // ===== 軸尖 =====
  {
    id: "flat",
    name: "Flat (F)",
    category: "Bit",
    type: "Attack",
    stats: { attack: 5, defense: 1, stamina: 1, burst_resistance: 2, weight: 2 },
    description: "寬平接觸面產生最大摩擦力和激進移動。戰鬥陀螺在競技場中不斷衝刺。最高攻擊潛力但持久力和穩定性最低。",
    found_in: ["BX-01"]
  },
  {
    id: "taper",
    name: "Taper (T)",
    category: "Bit",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 2 },
    description: "圓錐形，從平面尖端過渡到尖點。提供移動性和穩定性的平衡。最多功能的軸尖之一。",
    found_in: ["BX-02", "BX-20"]
  },
  {
    id: "ball",
    name: "Ball (B)",
    category: "Bit",
    type: "Stamina",
    stats: { attack: 1, defense: 4, stamina: 5, burst_resistance: 4, weight: 3 },
    description: "球形接觸點，低摩擦且穩定性極佳。非常適合希望保持居中並超轉對手的持久組合。",
    found_in: ["BX-03", "BX-13"]
  },
  {
    id: "needle",
    name: "Needle (N)",
    category: "Bit",
    type: "Stamina",
    stats: { attack: 1, defense: 2, stamina: 5, burst_resistance: 2, weight: 1 },
    description: "極小的接觸點，摩擦力最低。提供最長旋轉時間但穩定性和爆發抗性低。最適合搭配重型穩定組合。",
    found_in: ["BX-04"]
  },
  {
    id: "accel",
    name: "Accel (A)",
    category: "Bit",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 2, burst_resistance: 2, weight: 2 },
    description: "階梯式平面尖端提供突發加速。產生不可預測的移動模式和突然的速度變化。非常適合出其不意的攻擊。",
    found_in: ["BX-05", "BX-24"]
  },
  {
    id: "gear-flat",
    name: "Gear Flat (GF)",
    category: "Bit",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 2, burst_resistance: 3, weight: 2 },
    description: "平面尖端周圍環繞齒輪齒。提供激進移動，速度隨傾斜角度變化。比純 Flat 更可控。",
    found_in: ["BX-06", "BX-10"]
  },
  {
    id: "high-taper",
    name: "High Taper (HT)",
    category: "Bit",
    type: "Balance",
    stats: { attack: 3, defense: 3, stamina: 3, burst_resistance: 3, weight: 2 },
    description: "抬高的圓錐設計，提升重心。產生獨特的移動模式和攻擊角度。良好的多功能性和有趣的遊戲體驗。",
    found_in: ["BX-07"]
  },
  {
    id: "dot-ball",
    name: "Dot Ball (DB)",
    category: "Bit",
    type: "Stamina",
    stats: { attack: 1, defense: 3, stamina: 5, burst_resistance: 3, weight: 2 },
    description: "較小的球型變體，摩擦力比標準 Ball 更低。出色的持久力但穩定性稍低。非常適合重型持久組合。",
    found_in: ["BX-08", "BX-18"]
  },
  {
    id: "point",
    name: "Point (P)",
    category: "Bit",
    type: "Balance",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 2 },
    description: "尖點接觸帶有輕微平面底座。保持相對居中同時允許一些移動。良好的持久/平衡混合型軸尖。",
    found_in: ["BX-09"]
  },
  {
    id: "low-needle",
    name: "Low Needle (LN)",
    category: "Bit",
    type: "Stamina",
    stats: { attack: 1, defense: 3, stamina: 5, burst_resistance: 2, weight: 2 },
    description: "Needle 軸尖降低高度，重心更低。結合 Needle 的低摩擦和較低位置帶來的更好穩定性。",
    found_in: ["BX-11"]
  },
  {
    id: "orb",
    name: "Orb (O)",
    category: "Bit",
    type: "Defense",
    stats: { attack: 1, defense: 4, stamina: 4, burst_resistance: 4, weight: 3 },
    description: "大型球形接觸，提供出色的穩定性和防禦力。比 Ball 更大，接觸面更廣。適合需要一致性的防禦組合。",
    found_in: ["BX-12"]
  },
  {
    id: "gear-point",
    name: "Gear Point (GP)",
    category: "Bit",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 2 },
    description: "Point 軸尖搭配齒輪齒。小接觸面加上齒輪紋路提供可變摩擦力。良好的持久力搭配輕微移動能力。",
    found_in: ["BX-14", "BX-26"]
  },
  {
    id: "rush",
    name: "Rush (R)",
    category: "Bit",
    type: "Attack",
    stats: { attack: 5, defense: 1, stamina: 1, burst_resistance: 2, weight: 2 },
    description: "極具攻擊性的軸尖，專為不停衝刺攻擊設計。與 Flat 類似但帶有棱紋，移動更加不規則。最大攻擊潛力。",
    found_in: ["BX-15", "BX-17"]
  },
  {
    id: "high-flat",
    name: "High Flat (HF)",
    category: "Bit",
    type: "Attack",
    stats: { attack: 4, defense: 2, stamina: 2, burst_resistance: 2, weight: 2 },
    description: "抬高的平面軸尖，重心更高，移動更激進。從較高位置產生俯衝攻擊模式。獨特的攻擊角度。",
    found_in: ["BX-21"]
  },
  {
    id: "gear-ball",
    name: "Gear Ball (GB)",
    category: "Bit",
    type: "Stamina",
    stats: { attack: 2, defense: 3, stamina: 4, burst_resistance: 3, weight: 3 },
    description: "Ball 軸尖赤道周圍帶有齒輪齒。穩定旋轉加上齒輪紋路帶來輕微變化。良好的持久力和不錯的穩定性。",
    found_in: ["BX-22"]
  },
  {
    id: "gear-needle",
    name: "Gear Needle (GN)",
    category: "Bit",
    type: "Stamina",
    stats: { attack: 1, defense: 3, stamina: 5, burst_resistance: 3, weight: 2 },
    description: "Needle 軸尖搭配齒輪齒。結合 Needle 的最低摩擦和齒輪紋路的穩定性。最佳純持久型軸尖之一。",
    found_in: ["BX-23"]
  },
  {
    id: "disk",
    name: "Disk (D)",
    category: "Bit",
    type: "Defense",
    stats: { attack: 2, defense: 5, stamina: 4, burst_resistance: 5, weight: 3 },
    description: "寬平的圓盤形底座，提供最大穩定性和防禦力。大接觸面提供難以置信的抗擊退能力。頂級防禦軸尖選擇。",
    found_in: ["BX-25"]
  },
  {
    id: "high-needle",
    name: "High Needle (HN)",
    category: "Bit",
    type: "Stamina",
    stats: { attack: 1, defense: 2, stamina: 4, burst_resistance: 2, weight: 1 },
    description: "抬高的 Needle 軸尖。重心比標準 Needle 高。旋轉時間長但穩定性較低——最適合搭配本身穩定的組合。",
    found_in: ["BX-19"]
  }
];

// Data management functions
const DataManager = {
  STORAGE_KEY: 'beyblade_x_data_v2',
  TIMESTAMP_KEY: 'beyblade_x_updated_v2',

  mergeBeybladesWithSeed(storedBeyblades = []) {
    const merged = new Map();

    // Seed first, then overlay stored records so user/AI customizations win.
    ALL_SEED_BEYBLADES.forEach((b) => merged.set(b.id, b));
    storedBeyblades.forEach((b) => merged.set(b.id, b));

    return [...merged.values()];
  },

  getData() {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        return {
          beyblades: this.mergeBeybladesWithSeed(parsed.beyblades || []),
          parts: parsed.parts || SEED_PARTS
        };
      } catch (e) {
        console.warn('無法解析儲存的資料，使用種子資料');
      }
    }
    return { beyblades: [...ALL_SEED_BEYBLADES], parts: [...SEED_PARTS] };
  },

  saveData(data) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    localStorage.setItem(this.TIMESTAMP_KEY, new Date().toISOString());
  },

  getLastUpdated() {
    return localStorage.getItem(this.TIMESTAMP_KEY) || '2026-04-20（種子資料）';
  },

  resetToDefaults() {
    localStorage.removeItem(this.STORAGE_KEY);
    localStorage.removeItem(this.TIMESTAMP_KEY);
  },

  exportData() {
    const data = this.getData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `beyblade-x-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }
};
