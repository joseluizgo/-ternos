/* ==========================================================================
   ⚔️ ETERNO — SCRIPT PRINCIPAL (VANILLA JAVASCRIPT)
   Sem frameworks, sem dependências externas, 100% puro
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Inicialização Geral
  initData();
  initCheckboxes();
  initProgressCalculator();
  initSearchAndFilters();
  initPotionsModal();
  initResourcesTracker();
  initJournalSystem();
  initMobileSidebar();
});

/* ==========================================================================
   1. BASE DE DADOS INTEGRADA (ENCANTAMENTOS, POÇÕES, VILLAGERS, ETC.)
   ========================================================================== */

const ETERNO_DATA = {
  // Encantamentos do Minecraft Java Edition
  enchantments: [
    { name: "Proteção (Protection)", maxLvl: "IV", type: "Armadura", desc: "Reduz quase todos os tipos de dano sofrido por entidades e ambiente.", items: "Todas as Armaduras", incompat: "Proteção contra Fogo, Explosão, Projéteis" },
    { name: "Remendo (Mending)", maxLvl: "I", type: "Todos", desc: "Repara a durabilidade do item utilizando orbes de experiência coletados.", items: "Todos os itens com durabilidade", incompat: "Infinidade (em Arcos)" },
    { name: "Inquebrável (Unbreaking)", maxLvl: "III", type: "Todos", desc: "Aumenta a durabilidade efetiva do item dando chance de não gastar uso.", items: "Todos os itens com durabilidade", incompat: "Nenhum" },
    { name: "Afiação (Sharpness)", maxLvl: "V", type: "Espada", desc: "Aumenta o dano causado em qualquer tipo de mob ou jogador.", items: "Espada, Machado", incompat: "Julgamento, Ruína dos Artrópodes" },
    { name: "Saque (Looting)", maxLvl: "III", type: "Espada", desc: "Aumenta a quantidade e raridade de drops ao derrotar mobs.", items: "Espada", incompat: "Nenhum" },
    { name: "Aspecto Flamejante (Fire Aspect)", maxLvl: "II", type: "Espada", desc: "Aplica efeito de fogo no alvo ao atacar com a espada.", items: "Espada", incompat: "Nenhum" },
    { name: "Golpe Varredura (Sweeping Edge)", maxLvl: "III", type: "Espada", desc: "Aumenta o dano do ataque varredura em alvos próximos.", items: "Espada", incompat: "Nenhum" },
    { name: "Eficiência (Efficiency)", maxLvl: "V", type: "Ferramentas", desc: "Aumenta drasticamente a velocidade de mineração/escavação.", items: "Picareta, Machado, Pá, Enxada", incompat: "Nenhum" },
    { name: "Fortuna (Fortune)", maxLvl: "III", type: "Ferramentas", desc: "Multiplica o drop de minérios (como Diamante, Quartzo, Redstone).", items: "Picareta, Machado, Pá, Enxada", incompat: "Toque Suave" },
    { name: "Toque Suave (Silk Touch)", maxLvl: "I", type: "Ferramentas", desc: "Minera blocos em sua forma original (ex: bloco de minério, vidro, gelo).", items: "Picareta, Machado, Pá, Enxada", incompat: "Fortuna" },
    { name: "Peso Pena (Feather Falling)", maxLvl: "IV", type: "Armadura", desc: "Reduz o dano de queda e teleportes com Ender Pearl.", items: "Botas", incompat: "Nenhum" },
    { name: "Passos Profundos (Depth Strider)", maxLvl: "III", type: "Armadura", desc: "Aumenta a velocidade de movimento dentro da água.", items: "Botas", incompat: "Caminhada Geada" },
    { name: "Respiração (Respiration)", maxLvl: "III", type: "Armadura", desc: "Estende o tempo de oxigênio sob a água e melhora visão aquática.", items: "Capacete", incompat: "Nenhum" },
    { name: "Afinidade Aquática (Aqua Affinity)", maxLvl: "I", type: "Armadura", desc: "Mantém a velocidade normal de mineração sob a água.", items: "Capacete", incompat: "Nenhum" },
    { name: "Furtividade Rápida (Swift Sneak)", maxLvl: "III", type: "Armadura", desc: "Aumenta a velocidade de caminhada agachado (Found in Ancient City).", items: "Calças", incompat: "Nenhum" },
    { name: "Força (Power)", maxLvl: "V", type: "Arco", desc: "Aumenta significativamente o dano causado por flechas disparadas.", items: "Arco", incompat: "Nenhum" },
    { name: "Infinidade (Infinity)", maxLvl: "I", type: "Arco", desc: "Permite atirar flechas normais sem consumir a flecha do inventário.", items: "Arco", incompat: "Remendo (Mending)" },
    { name: "Chama (Flame)", maxLvl: "I", type: "Arco", desc: "Dispara flechas incendiárias.", items: "Arco", incompat: "Nenhum" },
    { name: "Impacto (Punch)", maxLvl: "II", type: "Arco", desc: "Aumenta a repulsão/empurrão ao acertar alvos com o arco.", items: "Arco", incompat: "Nenhum" },
    { name: "Carga Rápida (Quick Charge)", maxLvl: "III", type: "Besta", desc: "Reduz o tempo de recarga da besta.", items: "Besta", incompat: "Nenhum" },
    { name: "Tiro Múltiplo (Multishot)", maxLvl: "I", type: "Besta", desc: "Dispara 3 flechas/fogos pelo custo de apenas 1.", items: "Besta", incompat: "Perfuração" },
    { name: "Perfuração (Piercing)", maxLvl: "IV", type: "Besta", desc: "Flechas atravessam entidades e podem ser recolhidas.", items: "Besta", incompat: "Tiro Múltiplo" },
    { name: "Lealdade (Loyalty)", maxLvl: "III", type: "Tridente", desc: "O tridente arremessado retorna automaticamente para a sua mão.", items: "Tridente", incompat: "Propulsão Aquática" },
    { name: "Propulsão Aquática (Riptide)", maxLvl: "III", type: "Tridente", desc: "Lança o jogador pelo ar/água quando usado durante chuva ou submerso.", items: "Tridente", incompat: "Lealdade, Canalização" },
    { name: "Canalização (Channeling)", maxLvl: "I", type: "Tridente", desc: "Invoca um raio no alvo atingido durante tempestades.", items: "Tridente", incompat: "Propulsão Aquática" },
    { name: "Empalamento (Impaling)", maxLvl: "V", type: "Tridente", desc: "Causa dano extra contra criaturas aquáticas.", items: "Tridente", incompat: "Nenhum" }
  ],

  // Poções do Minecraft (com receitas detalhadas para o Modal)
  potions: [
    {
      id: "cura",
      name: "Poção de Cura (Healing)",
      icon: "🧪",
      desc: "Restaura corações de vida instantaneamente.",
      base: "Poção Estranha (Awkward Potion)",
      ingredient: "Fatia de Melancia Reluzente (Glistering Melon)",
      effect: "Cura Instantânea I (4 Corações) ou Cura II (8 Corações)",
      duration: "Instantânea",
      upgrade: "Pó de Pedra Luminosa (Glowstone Dust) -> Cura II",
      splash: "Adicionar Pólvora (Gunpowder) para transformar em Arremessável",
      lingering: "Adicionar Bafo de Dragão (Dragon's Breath) para Poção Prolongada"
    },
    {
      id: "forca",
      name: "Poção de Força (Strength)",
      icon: "💪",
      desc: "Aumenta consideravelmente o dano de ataque corpo a corpo.",
      base: "Poção Estranha (Awkward Potion)",
      ingredient: "Pó de Chama (Blaze Powder)",
      effect: "+3 Dano de Ataque (Força I) ou +6 Dano de Ataque (Força II)",
      duration: "3:00 min (Base) / 8:00 min (Com Redstone)",
      upgrade: "Redstone -> Duração 8:00 min | Glowstone Dust -> Força II (1:30 min)",
      splash: "Adicionar Pólvora para arremessar em aliados/mobs",
      lingering: "Adicionar Bafo de Dragão para névoa de força"
    },
    {
      id: "velocidade",
      name: "Poção de Velocidade (Swiftness)",
      icon: "⚡",
      desc: "Aumenta a velocidade de movimento do jogador em até +40%.",
      base: "Poção Estranha (Awkward Potion)",
      ingredient: "Açúcar (Sugar)",
      effect: "+20% Velocidade (Nível I) ou +40% Velocidade (Nível II)",
      duration: "3:00 min (Base) / 8:00 min (Com Redstone)",
      upgrade: "Redstone -> Duração 8:00 min | Glowstone Dust -> Velocidade II (1:30 min)",
      splash: "Pólvora -> Arremessável",
      lingering: "Bafo de Dragão -> Prolongada"
    },
    {
      id: "visao_noturna",
      name: "Poção de Visão Noturna (Night Vision)",
      icon: "👁️",
      desc: "Permite enxergar no escuro total e embaixo d'água claramente.",
      base: "Poção Estranha (Awkward Potion)",
      ingredient: "Cenoura Dourada (Golden Carrot)",
      effect: "Visão brilhante em cavernas e noite",
      duration: "3:00 min (Base) / 8:00 min (Com Redstone)",
      upgrade: "Redstone -> Aumenta duração para 8:00 min",
      splash: "Pólvora -> Arremessável",
      lingering: "Bafo de Dragão -> Prolongada"
    },
    {
      id: "resistencia_fogo",
      name: "Poção de Resistência ao Fogo (Fire Resistance)",
      icon: "🔥",
      desc: "Imunidade total contra lava, fogo, cargas de blaze e magma.",
      base: "Poção Estranha (Awkward Potion)",
      ingredient: "Creme de Magma (Magma Cream)",
      effect: "Imunidade completa a dano por Fogo/Lava",
      duration: "3:00 min (Base) / 8:00 min (Com Redstone)",
      upgrade: "Redstone -> Aumenta duração para 8:00 min",
      splash: "Pólvora -> Arremessável em pets e amigos no Nether",
      lingering: "Bafo de Dragão -> Prolongada"
    },
    {
      id: "regeneracao",
      name: "Poção de Regeneração (Regeneration)",
      icon: "💖",
      desc: "Recupera vida continuamente ao longo do tempo.",
      base: "Poção Estranha (Awkward Potion)",
      ingredient: "Lágrima de Ghast (Ghast Tear)",
      effect: "Regenera 1 coração a cada 2.5s (Regen I) ou a cada 1.2s (Regen II)",
      duration: "0:45 min (Base) / 1:30 min (Com Redstone)",
      upgrade: "Redstone -> Duração 1:30 min | Glowstone Dust -> Regen II (0:22 min)",
      splash: "Pólvora -> Arremessável",
      lingering: "Bafo de Dragão -> Prolongada"
    },
    {
      id: "respiracao_aquatica",
      name: "Poção de Respiração Aquática (Water Breathing)",
      icon: "🦪",
      desc: "Impede que o medidor de ar diminua embaixo d'água.",
      base: "Poção Estranha (Awkward Potion)",
      ingredient: "Peixe-Balão (Pufferfish)",
      effect: "Respirar indefinidamente sob a água enquanto durar",
      duration: "3:00 min (Base) / 8:00 min (Com Redstone)",
      upgrade: "Redstone -> Duração 8:00 min",
      splash: "Pólvora -> Arremessável",
      lingering: "Bafo de Dragão -> Prolongada"
    },
    {
      id: "queda_lenta",
      name: "Poção de Queda Lenta (Slow Falling)",
      icon: "🪶",
      desc: "Evita todo dano de queda e faz o jogador flutuar suavemente.",
      base: "Poção Estranha (Awkward Potion)",
      ingredient: "Membrana de Phantom (Phantom Membrane)",
      effect: "Queda suave sem sofrer impacto no chão",
      duration: "1:30 min (Base) / 4:00 min (Com Redstone)",
      upgrade: "Redstone -> Duração 4:00 min",
      splash: "Pólvora -> Excelente para batalhas no The End",
      lingering: "Bafo de Dragão -> Prolongada"
    },
    {
      id: "invisibilidade",
      name: "Poção de Invisibilidade (Invisibility)",
      icon: "🫥",
      desc: "Torna o modelo do jogador invisível a mobs e outros jogadores.",
      base: "Poção de Visão Noturna",
      ingredient: "Olho de Aranha Fermentado (Fermented Spider Eye)",
      effect: "Invisibilidade total (Nota: Armadura ainda fica visível)",
      duration: "3:00 min (Base) / 8:00 min (Com Redstone)",
      upgrade: "Redstone -> Duração 8:00 min",
      splash: "Pólvora -> Arremessável",
      lingering: "Bafo de Dragão -> Prolongada"
    },
    {
      id: "mestre_tartaruga",
      name: "Poção do Mestre Tartaruga (Turtle Master)",
      icon: "🐢",
      desc: "Concede extrema resistência a dano, porém reduz a velocidade.",
      base: "Poção Estranha (Awkward Potion)",
      ingredient: "Casco de Tartaruga (Turtle Shell)",
      effect: "Resistência IV (+80% defesa) + Lentidão IV",
      duration: "0:20 min (Base) / 0:40 min (Com Redstone)",
      upgrade: "Redstone -> 0:40 min | Glowstone -> Resistência VI (90% redução)",
      splash: "Pólvora -> Arremessável",
      lingering: "Bafo de Dragão -> Prolongada"
    }
  ],

  // Guia de Villagers & Profissões
  villagers: [
    { profession: "Librarian (Bibliotecário)", block: "Bancada de Leitura (Lectern)", trades: "Livros Encantados (Mending, Unbreaking III), Estantes, Lanternas", utility: "Essencial para obter Mending e encantamentos raros sem mesa de encantar." },
    { profession: "Armorer (Armeiro)", block: "Alto-Forno (Blast Furnace)", trades: "Peças de Armadura de Diamante encantadas, Peças de Ferro, Cota de Malha", utility: "Permite conseguir Full Diamante sem minerar um único diamante!" },
    { profession: "Weaponsmith (Ferreiro de Armas)", block: "Rebolo (Grindstone)", trades: "Espadas e Machados de Diamante encantados, Sinos", utility: "Fornece ótimas armas de combate de alto nível." },
    { profession: "Toolsmith (Ferreiro de Ferramentas)", block: "Mesa de Ferreiro (Smithing Table)", trades: "Picaretas, Pá e Machados de Diamante", utility: "Ferramentas infinitas de diamante por trocas de esmeralda." },
    { profession: "Cleric (Clérigo)", block: "Suporte de Poções (Brewing Stand)", trades: "Pó de Redstone, Lápis-Lazúli, Pérolas do End, Garrafa de Encantamento", utility: "Fonte fácil de Ender Pearls antes do Nether/End." },
    { profession: "Farmer (Fazendeiro)", block: "Composteira (Composter)", trades: "Pão, Maçã Dourada, Troca de Trigo/Cenoura/Batata por Esmeraldas", utility: "Excelente para gerar Esmeraldas em massa no início do jogo." },
    { profession: "Fletcher (Flecheiro)", block: "Bancada de Flecheiro (Fletching Table)", trades: "Gravetos por Esmeraldas, Flechas Especiais, Arcos, Bestas", utility: "A melhor troca inicial: 32 gravetos = 1 Esmeralda!" },
    { profession: "Cartographer (Cartógrafo)", block: "Mesa de Cartografia (Cartography Table)", trades: "Mapa de Monumento Oceânico, Mapa de Mansão da Floresta, Molduras", utility: "Guia para encontrar estruturas raras no mundo." },
    { profession: "Mason (Pedreiro)", block: "Cortador de Pedra (Stonecutter)", trades: "Tijolos de Pedra, Terracota Colorida, Quartzo entalhado", utility: "Excelente fornecedor de blocos de construção para o Reino." }
  ]
};

/* ==========================================================================
   2. INICIALIZAÇÃO DE DADOS & RENDERING DINÂMICO
   ========================================================================== */

function initData() {
  renderEnchantments(ETERNO_DATA.enchantments);
  renderPotions(ETERNO_DATA.potions);
  renderVillagers(ETERNO_DATA.villagers);
}

// Renderiza lista de encantamentos
function renderEnchantments(list) {
  const container = document.getElementById('enchantmentsGrid');
  if (!container) return;

  container.innerHTML = list.map(enc => `
    <div class="enchant-card" data-type="${enc.type}">
      <div class="enchant-header">
        <div class="enchant-name">✨ ${enc.name}</div>
        <div class="enchant-max-lvl">Máx: ${enc.maxLvl}</div>
      </div>
      <div class="enchant-desc">${enc.desc}</div>
      <div class="enchant-tags">
        <span class="tag">📦 ${enc.items}</span>
        ${enc.incompat !== "Nenhum" ? `<span class="tag tag-incompatible">⚠️ Incompatível: ${enc.incompat}</span>` : ''}
      </div>
    </div>
  `).join('');
}

// Renderiza lista de poções
function renderPotions(list) {
  const container = document.getElementById('potionsGrid');
  if (!container) return;

  container.innerHTML = list.map(pot => `
    <div class="potion-card" onclick="openPotionModal('${pot.id}')">
      <div class="potion-icon-box">${pot.icon}</div>
      <div class="potion-info">
        <h4>${pot.name}</h4>
        <p>${pot.desc}</p>
      </div>
    </div>
  `).join('');
}

// Renderiza lista de villagers
function renderVillagers(list) {
  const container = document.getElementById('villagersGrid');
  if (!container) return;

  container.innerHTML = list.map(v => `
    <div class="villager-card">
      <h4>👨🌾 ${v.profession}</h4>
      <div class="villager-meta">
        <strong>Bloco de Trabalho:</strong> ${v.block}<br>
        <strong>Trades Principais:</strong> ${v.trades}
      </div>
      <p style="font-size:0.85rem; color:var(--text-parchment); line-height:1.4;">${v.utility}</p>
    </div>
  `).join('');
}

/* ==========================================================================
   3. SISTEMA DE CHECKBOXES & CÁLCULO DE PROGRESSO DINÂMICO
   ========================================================================== */

function initCheckboxes() {
  const checkboxes = document.querySelectorAll('.eterno-checkbox');
  const savedState = JSON.parse(localStorage.getItem('eterno_checkboxes') || '{}');

  checkboxes.forEach((cb, index) => {
    // Definir ID único se não possuir
    const id = cb.dataset.id || `cb_${index}`;
    cb.dataset.id = id;

    // Carregar estado salvo
    if (savedState[id]) {
      cb.checked = true;
      const parentLabel = cb.closest('.check-item');
      if (parentLabel) parentLabel.classList.add('checked');
    }

    // Event listener ao clicar
    cb.addEventListener('change', () => {
      const parentLabel = cb.closest('.check-item');
      if (cb.checked) {
        if (parentLabel) parentLabel.classList.add('checked');
      } else {
        if (parentLabel) parentLabel.classList.remove('checked');
      }

      saveCheckboxesState();
      updateGlobalProgress();
    });
  });
}

function saveCheckboxesState() {
  const checkboxes = document.querySelectorAll('.eterno-checkbox');
  const state = {};
  checkboxes.forEach(cb => {
    state[cb.dataset.id] = cb.checked;
  });
  localStorage.setItem('eterno_checkboxes', JSON.stringify(state));
}

function initProgressCalculator() {
  updateGlobalProgress();
}

function updateGlobalProgress() {
  const total = document.querySelectorAll('.eterno-checkbox').length;
  const checked = document.querySelectorAll('.eterno-checkbox:checked').length;
  const percent = total > 0 ? Math.round((checked / total) * 100) : 0;

  // Atualizar elementos de texto de porcentagem
  const percentDisplays = document.querySelectorAll('.progress-percent-val');
  percentDisplays.forEach(el => el.textContent = `${percent}%`);

  // Atualizar barras de progresso
  const fills = document.querySelectorAll('.progress-bar-fill');
  fills.forEach(fill => fill.style.width = `${percent}%`);

  // Contador Conquistas específico
  const advTotal = document.querySelectorAll('#advancementsSection .eterno-checkbox').length;
  const advChecked = document.querySelectorAll('#advancementsSection .eterno-checkbox:checked').length;
  const advCounter = document.getElementById('advancementCounter');
  if (advCounter) {
    advCounter.textContent = `${advChecked} / ${advTotal || 125}`;
  }
}

/* ==========================================================================
   4. BUSCA & FILTROS EM TEMPO REAL
   ========================================================================== */

function initSearchAndFilters() {
  // Pesquisa de Encantamentos
  const enchantSearch = document.getElementById('enchantSearch');
  if (enchantSearch) {
    enchantSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      filterEnchantments(query, currentEnchantFilter);
    });
  }

  // Filtros por Categoria de Encantamentos
  let currentEnchantFilter = 'Todos';
  const filterBtns = document.querySelectorAll('.enchant-filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentEnchantFilter = btn.dataset.filter;
      const query = enchantSearch ? enchantSearch.value.toLowerCase() : '';
      filterEnchantments(query, currentEnchantFilter);
    });
  });

  // Pesquisa de Poções
  const potionSearch = document.getElementById('potionSearch');
  if (potionSearch) {
    potionSearch.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase();
      const filtered = ETERNO_DATA.potions.filter(p => 
        p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query)
      );
      renderPotions(filtered);
    });
  }
}

function filterEnchantments(query, filterCategory) {
  const filtered = ETERNO_DATA.enchantments.filter(enc => {
    const matchesSearch = enc.name.toLowerCase().includes(query) || 
                          enc.desc.toLowerCase().includes(query) || 
                          enc.items.toLowerCase().includes(query);
    const matchesCategory = filterCategory === 'Todos' || enc.type.toLowerCase() === filterCategory.toLowerCase() || enc.type === 'Todos';
    return matchesSearch && matchesCategory;
  });
  renderEnchantments(filtered);
}

/* ==========================================================================
   5. MODAL DE DETALHES DA POÇÃO
   ========================================================================== */

function initPotionsModal() {
  const backdrop = document.getElementById('potionModal');
  if (!backdrop) return;

  // Fechar ao clicar fora do modal
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closePotionModal();
  });

  // Fechar com tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePotionModal();
  });
}

function openPotionModal(potionId) {
  const potion = ETERNO_DATA.potions.find(p => p.id === potionId);
  if (!potion) return;

  const modalTitle = document.getElementById('modalPotionTitle');
  const modalContent = document.getElementById('modalPotionContent');
  const backdrop = document.getElementById('potionModal');

  if (modalTitle) modalTitle.innerHTML = `${potion.icon} ${potion.name}`;
  if (modalContent) {
    modalContent.innerHTML = `
      <div class="modal-detail-row">
        <h5>🧪 Base do Preparo</h5>
        <p>${potion.base}</p>
      </div>
      <div class="modal-detail-row">
        <h5>🌿 Ingrediente Principal</h5>
        <p>${potion.ingredient}</p>
      </div>
      <div class="modal-detail-row">
        <h5>⚡ Efeito & Duração</h5>
        <p><strong>Efeito:</strong> ${potion.effect}<br><strong>Duração Padrão:</strong> ${potion.duration}</p>
      </div>
      <div class="modal-detail-row">
        <h5>✨ Aprimoramentos</h5>
        <p>${potion.upgrade}</p>
      </div>
      <div class="modal-detail-row">
        <h5>💥 Variações Especiais</h5>
        <p>• <strong>Arremessável:</strong> ${potion.splash}<br>• <strong>Prolongada (Lingering):</strong> ${potion.lingering}</p>
      </div>
    `;
  }

  if (backdrop) backdrop.classList.add('active');
}

function closePotionModal() {
  const backdrop = document.getElementById('potionModal');
  if (backdrop) backdrop.classList.remove('active');
}

/* ==========================================================================
   6. RASTREADOR DE RECURSOS E MATERIAIS DE CONSTRUÇÃO
   ========================================================================== */

const INITIAL_RESOURCES = [
  { id: "stone", name: "Pedra Lisa / Cobblestone", icon: "🪨", needed: 8000, collected: 5200 },
  { id: "wood", name: "Madeira (Troncos)", icon: "🪵", needed: 3500, collected: 2100 },
  { id: "glass", name: "Vidro", icon: "🪟", needed: 1200, collected: 850 },
  { id: "iron", name: "Lingote de Ferro", icon: "⚙️", needed: 2000, collected: 1450 },
  { id: "gold", name: "Lingote de Ouro", icon: "🪙", needed: 800, collected: 620 },
  { id: "diamond", name: "Diamante", icon: "💎", needed: 150, collected: 98 },
  { id: "netherite", name: "Lingote de Netherite", icon: "⬛", needed: 24, collected: 16 },
  { id: "quartz", name: "Quartzo do Nether", icon: "⚪", needed: 1500, collected: 900 }
];

function initResourcesTracker() {
  const savedRes = JSON.parse(localStorage.getItem('eterno_resources') || 'null');
  const resources = savedRes || INITIAL_RESOURCES;

  renderResources(resources);
}

function renderResources(resources) {
  const container = document.getElementById('resourcesGrid');
  if (!container) return;

  container.innerHTML = resources.map((res, index) => {
    const remaining = Math.max(0, res.needed - res.collected);
    const percent = Math.min(100, Math.round((res.collected / res.needed) * 100));

    return `
      <div class="resource-card">
        <div class="resource-header">
          <div class="resource-title">${res.icon} ${res.name}</div>
        </div>
        <div class="resource-numbers">
          <span>Necessário: <strong>${res.needed.toLocaleString()}</strong></span>
          <span>Obtido: <strong style="color:var(--text-gold);">${res.collected.toLocaleString()}</strong></span>
          <span>Falta: <strong style="color:var(--color-redstone);">${remaining.toLocaleString()}</strong></span>
        </div>
        <div class="progress-bar-container">
          <div class="progress-bar-fill" style="width: ${percent}%;"></div>
        </div>
        <div class="resource-controls">
          <input type="number" class="resource-input" id="res_input_${index}" value="${res.collected}" min="0" max="${res.needed * 2}">
          <button class="resource-btn" onclick="updateResourceCount(${index})">Salvar</button>
        </div>
      </div>
    `;
  }).join('');
}

function updateResourceCount(index) {
  const savedRes = JSON.parse(localStorage.getItem('eterno_resources') || JSON.stringify(INITIAL_RESOURCES));
  const input = document.getElementById(`res_input_${index}`);
  if (input && savedRes[index]) {
    savedRes[index].collected = parseInt(input.value, 10) || 0;
    localStorage.setItem('eterno_resources', JSON.stringify(savedRes));
    renderResources(savedRes);
  }
}

/* ==========================================================================
   7. DIÁRIO DE BORDO DA JORNADA
   ========================================================================== */

const PRESET_JOURNAL = [
  { day: "DIA 1 — A Chegada", text: "Encontramos o local perfeito no vale entre montanhas e floresta de carvalho para construir nosso Reino Eterno. Estabelecemos nosso abrigo provisório.", date: "Primeiros passos" },
  { day: "DIA 7 — Primeiros Diamantes", text: "Explorando uma profunda fenda de mineração nas camadas profundas (Y=-58), encontramos nossa primeira veia de 8 diamantes! Criamos nossa primeira picareta de diamante.", date: "Avanço tecnológico" },
  { day: "DIA 15 — A Expansão para o Nether", text: "Construímos o Nether Portal com obsidiana. Entramos na dimensão vermelha, localizamos uma Nether Fortress próxima e derrotamos Blazes para conseguir nossas primeiras Blaze Rods.", date: "Conquista do Nether" }
];

function initJournalSystem() {
  renderJournal();

  const form = document.getElementById('addJournalForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const dayInput = document.getElementById('journalDayInput');
      const textInput = document.getElementById('journalTextInput');

      if (dayInput && textInput && dayInput.value.trim() && textInput.value.trim()) {
        const savedJournal = JSON.parse(localStorage.getItem('eterno_journal') || JSON.stringify(PRESET_JOURNAL));
        const newEntry = {
          day: dayInput.value.trim(),
          text: textInput.value.trim(),
          date: new Date().toLocaleDateString('pt-BR')
        };
        savedJournal.unshift(newEntry);
        localStorage.setItem('eterno_journal', JSON.stringify(savedJournal));

        dayInput.value = '';
        textInput.value = '';
        renderJournal();
      }
    });
  }
}

function renderJournal() {
  const container = document.getElementById('journalTimeline');
  if (!container) return;

  const journalData = JSON.parse(localStorage.getItem('eterno_journal') || JSON.stringify(PRESET_JOURNAL));

  container.innerHTML = journalData.map(entry => `
    <div class="journal-entry">
      <div class="entry-day">📜 ${entry.day}</div>
      <div class="entry-text">${entry.text}</div>
      <div class="entry-date">Registrado em: ${entry.date}</div>
    </div>
  `).join('');
}

/* ==========================================================================
   8. MENU LATERAL RESPONSIVO (MOBILE SIDEBAR)
   ========================================================================== */

function initMobileSidebar() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');

  if (toggleBtn && sidebar && overlay) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('mobile-open');
      overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', () => {
      sidebar.classList.remove('mobile-open');
      overlay.classList.remove('active');
    });
  }
}
