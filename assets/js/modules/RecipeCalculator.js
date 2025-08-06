/**
 * GAG Recipes - Recipe Calculator Module
 * 料理計算機モジュール：材料と変異効果を基に価値を計算
 */

class RecipeCalculator {
  constructor() {
    this.selectedIngredients = new Map();
    this.mutations = {
      growth: 'default',
      temperature: 'default',
      environmental: []
    };
    this.multipliers = {
      growth: { default: 1, golden: 20, rainbow: 50 },
      temperature: { default: 0, wet: 1, chilled: 1, frozen: 9 },
      environmental: {
        choc: 1, moonlit: 1, pollinated: 2, bloodlit: 3,
        burnt: 3, plasma: 4, honey_glazed: 4, heavenly: 4,
        cooked: 9, zombified: 24, molten: 24, shocked: 99,
        celestial: 119, disco: 124, meteoric: 124,
        voidtouched: 134, dawnbound: 149
      }
    };
    
    // バインドメソッド
    this.init = this.init.bind(this);
    this.calculate = this.calculate.bind(this);
    this.updateDisplay = this.updateDisplay.bind(this);
  }

  /**
   * 計算機を初期化
   */
  async init() {
    try {
      await this.loadIngredientData();
      this.setupEventListeners();
      this.renderIngredientSelector();
      this.updateDisplay();
      console.log('RecipeCalculator initialized');
    } catch (error) {
      console.error('Failed to initialize RecipeCalculator:', error);
    }
  }

  /**
   * 材料データを読み込み
   */
  async loadIngredientData() {
    // 基本的な材料データ（実際のアプリケーションではAPIから取得）
    this.ingredientData = [
      { id: 'tomato', name: 'トマト', baseValue: 10, icon: '🍅', rarity: 'common' },
      { id: 'bell_pepper', name: 'ピーマン', baseValue: 12, icon: '🫑', rarity: 'common' },
      { id: 'corn', name: 'トウモロコシ', baseValue: 15, icon: '🌽', rarity: 'common' },
      { id: 'carrot', name: 'ニンジン', baseValue: 8, icon: '🥕', rarity: 'common' },
      { id: 'potato', name: 'ジャガイモ', baseValue: 6, icon: '🥔', rarity: 'common' },
      { id: 'onion', name: 'タマネギ', baseValue: 9, icon: '🧅', rarity: 'common' },
      { id: 'lettuce', name: 'レタス', baseValue: 7, icon: '🥬', rarity: 'common' },
      { id: 'mushroom', name: 'キノコ', baseValue: 14, icon: '🍄', rarity: 'uncommon' },
      { id: 'avocado', name: 'アボカド', baseValue: 25, icon: '🥑', rarity: 'uncommon' },
      { id: 'banana', name: 'バナナ', baseValue: 18, icon: '🍌', rarity: 'uncommon' },
      { id: 'strawberry', name: 'イチゴ', baseValue: 22, icon: '🍓', rarity: 'uncommon' },
      { id: 'apple', name: 'リンゴ', baseValue: 20, icon: '🍎', rarity: 'uncommon' },
      { id: 'dragon_fruit', name: 'ドラゴンフルーツ', baseValue: 100, icon: '🐉', rarity: 'legendary' },
      { id: 'star_fruit', name: 'スターフルーツ', baseValue: 85, icon: '⭐', rarity: 'epic' },
      { id: 'bone_blossom', name: 'ボーンブロッサム', baseValue: 150, icon: '💀', rarity: 'mythical' },
      { id: 'beanstalk', name: 'ビーンストーク', baseValue: 120, icon: '🌱', rarity: 'legendary' }
    ];
  }

  /**
   * イベントリスナーを設定
   */
  setupEventListeners() {
    // 成長変異の選択
    document.querySelectorAll('input[name="growth"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.mutations.growth = e.target.value;
        this.calculate();
      });
    });

    // 温度変異の選択
    document.querySelectorAll('input[name="temperature"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.mutations.temperature = e.target.value;
        this.calculate();
      });
    });

    // 環境変異の選択（将来の拡張用）
    document.addEventListener('environmentalMutationChange', (e) => {
      this.mutations.environmental = e.detail.selected;
      this.calculate();
    });

    // レイアウト再計算イベント
    window.addEventListener('layoutRecalculate', () => {
      this.updateDisplay();
    });
  }

  /**
   * 材料選択UIを描画
   */
  renderIngredientSelector() {
    const ingredientGrid = document.getElementById('ingredient-grid');
    if (!ingredientGrid) return;

    ingredientGrid.innerHTML = '';

    this.ingredientData.forEach(ingredient => {
      const ingredientCard = this.createIngredientCard(ingredient);
      ingredientGrid.appendChild(ingredientCard);
    });
  }

  /**
   * 材料カードを作成
   */
  createIngredientCard(ingredient) {
    const card = document.createElement('div');
    card.className = `ingredient-card ${ingredient.rarity}`;
    card.dataset.ingredientId = ingredient.id;
    
    card.innerHTML = `
      <div class="ingredient-icon">${ingredient.icon}</div>
      <div class="ingredient-name">${ingredient.name}</div>
      <div class="ingredient-value">${ingredient.baseValue}</div>
      <div class="ingredient-controls">
        <button class="quantity-btn minus" data-action="decrease">-</button>
        <span class="quantity-display">0</span>
        <button class="quantity-btn plus" data-action="increase">+</button>
      </div>
    `;

    // イベントリスナーを追加
    const minusBtn = card.querySelector('.minus');
    const plusBtn = card.querySelector('.plus');
    const quantityDisplay = card.querySelector('.quantity-display');

    minusBtn.addEventListener('click', () => {
      this.updateIngredientQuantity(ingredient.id, -1);
      this.updateQuantityDisplay(card, ingredient.id);
    });

    plusBtn.addEventListener('click', () => {
      this.updateIngredientQuantity(ingredient.id, 1);
      this.updateQuantityDisplay(card, ingredient.id);
    });

    return card;
  }

  /**
   * 材料の数量を更新
   */
  updateIngredientQuantity(ingredientId, change) {
    const currentQuantity = this.selectedIngredients.get(ingredientId) || 0;
    const newQuantity = Math.max(0, Math.min(99, currentQuantity + change));
    
    if (newQuantity === 0) {
      this.selectedIngredients.delete(ingredientId);
    } else {
      this.selectedIngredients.set(ingredientId, newQuantity);
    }

    this.calculate();
  }

  /**
   * 数量表示を更新
   */
  updateQuantityDisplay(card, ingredientId) {
    const quantityDisplay = card.querySelector('.quantity-display');
    const quantity = this.selectedIngredients.get(ingredientId) || 0;
    
    quantityDisplay.textContent = quantity;
    
    // カードの状態を更新
    if (quantity > 0) {
      card.classList.add('selected');
    } else {
      card.classList.remove('selected');
    }
  }

  /**
   * 価値を計算
   */
  calculate() {
    let totalValue = 0;
    let totalMultiplier = 1;

    // 基本価値を計算
    for (const [ingredientId, quantity] of this.selectedIngredients) {
      const ingredient = this.ingredientData.find(i => i.id === ingredientId);
      if (ingredient) {
        totalValue += ingredient.baseValue * quantity;
      }
    }

    // 変異効果を適用
    totalMultiplier = this.calculateMultipliers();
    totalValue = Math.floor(totalValue * totalMultiplier);

    // 結果を保存
    this.lastCalculation = {
      totalValue,
      totalMultiplier,
      ingredients: Array.from(this.selectedIngredients.entries()),
      mutations: { ...this.mutations }
    };

    // 表示を更新
    this.updateDisplay();

    // カスタムイベントを発火
    window.dispatchEvent(new CustomEvent('calculationUpdate', {
      detail: this.lastCalculation
    }));
  }

  /**
   * 変異倍率を計算
   */
  calculateMultipliers() {
    let multiplier = 1;

    // 成長変異
    multiplier *= this.multipliers.growth[this.mutations.growth] || 1;

    // 温度変異（加算）
    const tempBonus = this.multipliers.temperature[this.mutations.temperature] || 0;
    multiplier += tempBonus;

    // 環境変異（将来の拡張用）
    this.mutations.environmental.forEach(env => {
      const envBonus = this.multipliers.environmental[env] || 0;
      multiplier += envBonus;
    });

    return Math.max(1, multiplier);
  }

  /**
   * 表示を更新
   */
  updateDisplay() {
    if (!this.lastCalculation) {
      this.displayEmptyState();
      return;
    }

    this.updateValueDisplay();
    this.updateCalculationDetails();
  }

  /**
   * 価値表示を更新
   */
  updateValueDisplay() {
    const totalValueElement = document.getElementById('total-value');
    const totalMultiplierElement = document.getElementById('total-multiplier');

    if (totalValueElement) {
      totalValueElement.textContent = this.formatNumber(this.lastCalculation.totalValue);
    }

    if (totalMultiplierElement) {
      totalMultiplierElement.textContent = this.lastCalculation.totalMultiplier.toFixed(2);
    }
  }

  /**
   * 計算詳細を更新
   */
  updateCalculationDetails() {
    const detailsElement = document.getElementById('calculation-details');
    if (!detailsElement) return;

    if (this.lastCalculation.ingredients.length === 0) {
      detailsElement.innerHTML = '<p class="no-ingredients">材料を選択してください</p>';
      return;
    }

    let detailsHTML = '<div class="calculation-breakdown">';
    detailsHTML += '<h4>計算詳細</h4>';
    detailsHTML += '<div class="ingredient-breakdown">';

    this.lastCalculation.ingredients.forEach(([ingredientId, quantity]) => {
      const ingredient = this.ingredientData.find(i => i.id === ingredientId);
      if (ingredient) {
        const itemValue = ingredient.baseValue * quantity;
        detailsHTML += `
          <div class="breakdown-item">
            <span class="item-name">${ingredient.icon} ${ingredient.name} x${quantity}</span>
            <span class="item-value">${this.formatNumber(itemValue)}</span>
          </div>
        `;
      }
    });

    detailsHTML += '</div>';

    // 変異効果の詳細
    if (this.lastCalculation.totalMultiplier > 1) {
      detailsHTML += '<div class="mutation-breakdown">';
      detailsHTML += '<h5>変異効果</h5>';
      
      if (this.mutations.growth !== 'default') {
        const multiplier = this.multipliers.growth[this.mutations.growth];
        detailsHTML += `<div class="mutation-item">成長変異: x${multiplier}</div>`;
      }
      
      if (this.mutations.temperature !== 'default') {
        const bonus = this.multipliers.temperature[this.mutations.temperature];
        detailsHTML += `<div class="mutation-item">温度変異: +${bonus}</div>`;
      }
      
      detailsHTML += '</div>';
    }

    detailsHTML += '</div>';
    detailsElement.innerHTML = detailsHTML;
  }

  /**
   * 空の状態を表示
   */
  displayEmptyState() {
    const totalValueElement = document.getElementById('total-value');
    const totalMultiplierElement = document.getElementById('total-multiplier');
    const detailsElement = document.getElementById('calculation-details');

    if (totalValueElement) totalValueElement.textContent = '0';
    if (totalMultiplierElement) totalMultiplierElement.textContent = '1.00';
    if (detailsElement) {
      detailsElement.innerHTML = '<p class="no-ingredients">材料を選択して計算を開始してください</p>';
    }
  }

  /**
   * 数値をフォーマット
   */
  formatNumber(num) {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toLocaleString('ja-JP');
  }

  /**
   * 計算をリセット
   */
  reset() {
    this.selectedIngredients.clear();
    this.mutations = {
      growth: 'default',
      temperature: 'default',
      environmental: []
    };

    // UIをリセット
    document.querySelectorAll('.ingredient-card').forEach(card => {
      card.classList.remove('selected');
      const quantityDisplay = card.querySelector('.quantity-display');
      if (quantityDisplay) quantityDisplay.textContent = '0';
    });

    // ラジオボタンをリセット
    document.querySelectorAll('input[name="growth"][value="default"]').forEach(radio => {
      radio.checked = true;
    });
    document.querySelectorAll('input[name="temperature"][value="default"]').forEach(radio => {
      radio.checked = true;
    });

    this.calculate();
  }

  /**
   * 現在の設定を保存
   */
  saveConfiguration(name) {
    const config = {
      name,
      ingredients: Array.from(this.selectedIngredients.entries()),
      mutations: { ...this.mutations },
      timestamp: Date.now()
    };

    const savedConfigs = JSON.parse(localStorage.getItem('gag-calculator-configs') || '[]');
    savedConfigs.push(config);
    localStorage.setItem('gag-calculator-configs', JSON.stringify(savedConfigs));

    return config;
  }

  /**
   * 保存された設定を読み込み
   */
  loadConfiguration(configId) {
    const savedConfigs = JSON.parse(localStorage.getItem('gag-calculator-configs') || '[]');
    const config = savedConfigs.find(c => c.timestamp === configId);

    if (config) {
      this.selectedIngredients = new Map(config.ingredients);
      this.mutations = { ...config.mutations };
      
      // UIを更新
      this.updateUIFromConfiguration();
      this.calculate();
      
      return true;
    }
    
    return false;
  }

  /**
   * 設定からUIを更新
   */
  updateUIFromConfiguration() {
    // 材料の数量表示を更新
    document.querySelectorAll('.ingredient-card').forEach(card => {
      const ingredientId = card.dataset.ingredientId;
      this.updateQuantityDisplay(card, ingredientId);
    });

    // 変異選択を更新
    document.querySelectorAll(`input[name="growth"][value="${this.mutations.growth}"]`).forEach(radio => {
      radio.checked = true;
    });
    document.querySelectorAll(`input[name="temperature"][value="${this.mutations.temperature}"]`).forEach(radio => {
      radio.checked = true;
    });
  }
}

// モジュールをグローバルスコープに登録
window.RecipeCalculator = RecipeCalculator;