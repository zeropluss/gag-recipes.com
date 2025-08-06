/**
 * GAG Recipes - Recipe Database Module
 * レシピデータベースモジュール：レシピの管理、検索、フィルタリング
 */

class RecipeDatabase {
  constructor() {
    this.recipes = [];
    this.filteredRecipes = [];
    this.currentFilters = {
      category: 'all',
      difficulty: 'all',
      search: ''
    };
    
    // バインドメソッド
    this.init = this.init.bind(this);
    this.search = this.search.bind(this);
    this.filter = this.filter.bind(this);
    this.renderRecipes = this.renderRecipes.bind(this);
  }

  /**
   * データベースを初期化
   */
  async init() {
    try {
      await this.loadRecipeData();
      this.filteredRecipes = [...this.recipes];
      this.renderRecipes();
      console.log('RecipeDatabase initialized with', this.recipes.length, 'recipes');
    } catch (error) {
      console.error('Failed to initialize RecipeDatabase:', error);
    }
  }

  /**
   * レシピデータを読み込み
   */
  async loadRecipeData() {
    // GAG料理レシピの完全データベース
    this.recipes = [
      {
        id: 'burger_legendary',
        name: 'バーガー (レジェンダリー)',
        category: 'burger',
        difficulty: 'hard',
        cookingTime: 10,
        icon: '🍔',
        description: '完璧なバランスの伝説的なバーガー。新鮮な野菜と特製ソースが絶妙にマッチ。',
        ingredients: [
          { name: 'ピーマン', quantity: 1, icon: '🫑' },
          { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
          { name: 'トマト', quantity: 1, icon: '🍅' }
        ],
        rewards: {
          experience: 150,
          coins: 300,
          rarity: 'legendary'
        },
        tips: 'すべての材料を最高品質で準備することが成功の鍵です。'
      },
      {
        id: 'burger_mythical',
        name: 'バーガー (ミシカル)',
        category: 'burger',
        difficulty: 'expert',
        cookingTime: 15,
        icon: '🍔',
        description: '神秘的な力を持つ究極のバーガー。特別な材料が魔法のような味わいを生み出す。',
        ingredients: [
          { name: 'ピーマン', quantity: 1, icon: '🫑' },
          { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
          { name: 'トマト', quantity: 1, icon: '🍅' },
          { name: 'ボーンブロッサム', quantity: 1, icon: '💀' },
          { name: 'ビーンストーク', quantity: 1, icon: '🌱' }
        ],
        rewards: {
          experience: 250,
          coins: 500,
          rarity: 'mythical'
        },
        tips: 'レア材料の組み合わせが重要。タイミングを間違えると失敗する可能性があります。'
      },
      {
        id: 'soup_vegetable',
        name: '野菜スープ',
        category: 'soup',
        difficulty: 'easy',
        cookingTime: 5,
        icon: '🍲',
        description: '栄養満点の優しい味わいの野菜スープ。初心者にもおすすめの基本レシピ。',
        ingredients: [
          { name: 'ニンジン', quantity: 2, icon: '🥕' },
          { name: 'タマネギ', quantity: 1, icon: '🧅' },
          { name: 'ジャガイモ', quantity: 1, icon: '🥔' }
        ],
        rewards: {
          experience: 50,
          coins: 80,
          rarity: 'common'
        },
        tips: '材料を均等にカットすることで、より美味しく仕上がります。'
      },
      {
        id: 'soup_mushroom',
        name: 'マッシュルームスープ',
        category: 'soup',
        difficulty: 'medium',
        cookingTime: 8,
        icon: '🍲',
        description: '濃厚でクリーミーなマッシュルームスープ。きのこの旨味が凝縮された逸品。',
        ingredients: [
          { name: 'キノコ', quantity: 3, icon: '🍄' },
          { name: 'タマネギ', quantity: 1, icon: '🧅' },
          { name: 'ジャガイモ', quantity: 1, icon: '🥔' }
        ],
        rewards: {
          experience: 80,
          coins: 120,
          rarity: 'uncommon'
        },
        tips: 'キノコは種類を混ぜることで、より複雑な味わいになります。'
      },
      {
        id: 'salad_fresh',
        name: 'フレッシュサラダ',
        category: 'salad',
        difficulty: 'easy',
        cookingTime: 3,
        icon: '🥗',
        description: '新鮮な野菜をたっぷり使った爽やかなサラダ。ヘルシーで美味しい。',
        ingredients: [
          { name: 'レタス', quantity: 2, icon: '🥬' },
          { name: 'トマト', quantity: 1, icon: '🍅' },
          { name: 'ニンジン', quantity: 1, icon: '🥕' }
        ],
        rewards: {
          experience: 30,
          coins: 60,
          rarity: 'common'
        },
        tips: '野菜の鮮度が味の決め手。冷やして提供するとより美味しくなります。'
      },
      {
        id: 'salad_avocado',
        name: 'アボカドサラダ',
        category: 'salad',
        difficulty: 'medium',
        cookingTime: 6,
        icon: '🥗',
        description: 'クリーミーなアボカドが主役の栄養価の高いサラダ。',
        ingredients: [
          { name: 'アボカド', quantity: 2, icon: '🥑' },
          { name: 'レタス', quantity: 1, icon: '🥬' },
          { name: 'トマト', quantity: 1, icon: '🍅' }
        ],
        rewards: {
          experience: 70,
          coins: 110,
          rarity: 'uncommon'
        },
        tips: 'アボカドの熟度が重要。完熟したものを使用してください。'
      },
      {
        id: 'dessert_fruit',
        name: 'フルーツデザート',
        category: 'dessert',
        difficulty: 'easy',
        cookingTime: 4,
        icon: '🍰',
        description: '季節のフルーツを使った爽やかなデザート。自然の甘さが楽しめます。',
        ingredients: [
          { name: 'イチゴ', quantity: 2, icon: '🍓' },
          { name: 'バナナ', quantity: 1, icon: '🍌' },
          { name: 'リンゴ', quantity: 1, icon: '🍎' }
        ],
        rewards: {
          experience: 60,
          coins: 90,
          rarity: 'common'
        },
        tips: 'フルーツの組み合わせを変えることで、様々な味わいが楽しめます。'
      },
      {
        id: 'dessert_dragon',
        name: 'ドラゴンフルーツケーキ',
        category: 'dessert',
        difficulty: 'expert',
        cookingTime: 20,
        icon: '🍰',
        description: '伝説のドラゴンフルーツを使用した究極のデザート。一度食べたら忘れられない味。',
        ingredients: [
          { name: 'ドラゴンフルーツ', quantity: 1, icon: '🐉' },
          { name: 'スターフルーツ', quantity: 2, icon: '⭐' },
          { name: 'イチゴ', quantity: 3, icon: '🍓' }
        ],
        rewards: {
          experience: 300,
          coins: 600,
          rarity: 'legendary'
        },
        tips: 'レア材料の取り扱いには細心の注意を。温度管理が特に重要です。'
      },
      {
        id: 'drink_smoothie',
        name: 'フルーツスムージー',
        category: 'drink',
        difficulty: 'easy',
        cookingTime: 2,
        icon: '🥤',
        description: '新鮮なフルーツをブレンドした栄養満点のスムージー。',
        ingredients: [
          { name: 'バナナ', quantity: 1, icon: '🍌' },
          { name: 'イチゴ', quantity: 2, icon: '🍓' }
        ],
        rewards: {
          experience: 40,
          coins: 70,
          rarity: 'common'
        },
        tips: '氷を加えることで、より爽やかな仕上がりになります。'
      },
      {
        id: 'drink_special',
        name: 'スペシャルドリンク',
        category: 'drink',
        difficulty: 'hard',
        cookingTime: 12,
        icon: '🥤',
        description: '特別な材料を使った神秘的なドリンク。効果は飲んでからのお楽しみ。',
        ingredients: [
          { name: 'スターフルーツ', quantity: 1, icon: '⭐' },
          { name: 'ドラゴンフルーツ', quantity: 1, icon: '🐉' },
          { name: 'ボーンブロッサム', quantity: 1, icon: '💀' }
        ],
        rewards: {
          experience: 200,
          coins: 400,
          rarity: 'epic'
        },
        tips: '材料の順番が重要。レシピ通りの手順を守ってください。'
      }
    ];
  }

  /**
   * レシピを検索
   */
  search(query) {
    this.currentFilters.search = query;
    this.applyFilters();
  }

  /**
   * フィルターを適用
   */
  filter(filters) {
    Object.assign(this.currentFilters, filters);
    this.applyFilters();
  }

  /**
   * フィルターを実行
   */
  applyFilters() {
    this.filteredRecipes = this.recipes.filter(recipe => {
      // カテゴリフィルター
      if (this.currentFilters.category !== 'all' && recipe.category !== this.currentFilters.category) {
        return false;
      }

      // 難易度フィルター
      if (this.currentFilters.difficulty !== 'all' && recipe.difficulty !== this.currentFilters.difficulty) {
        return false;
      }

      // 検索フィルター
      if (this.currentFilters.search) {
        const searchTerm = this.currentFilters.search.toLowerCase();
        const searchableText = [
          recipe.name,
          recipe.description,
          ...recipe.ingredients.map(ing => ing.name)
        ].join(' ').toLowerCase();

        if (!searchableText.includes(searchTerm)) {
          return false;
        }
      }

      return true;
    });

    this.renderRecipes();
    this.updateResultsCount();
  }

  /**
   * レシピを描画
   */
  renderRecipes() {
    const recipesGrid = document.getElementById('recipes-grid');
    if (!recipesGrid) return;

    if (this.filteredRecipes.length === 0) {
      this.renderNoResults(recipesGrid);
      return;
    }

    recipesGrid.innerHTML = '';
    recipesGrid.classList.add('stagger-animation');

    this.filteredRecipes.forEach((recipe, index) => {
      const recipeCard = this.createRecipeCard(recipe, index);
      recipesGrid.appendChild(recipeCard);
    });

    // アニメーション用のクラスを追加
    setTimeout(() => {
      recipesGrid.querySelectorAll('.recipe-card').forEach((card, index) => {
        setTimeout(() => {
          card.classList.add('fade-in-up');
        }, index * 100);
      });
    }, 50);
  }

  /**
   * レシピカードを作成
   */
  createRecipeCard(recipe, index) {
    const card = document.createElement('article');
    card.className = 'recipe-card scroll-reveal hover-lift';
    card.dataset.recipeId = recipe.id;
    card.style.animationDelay = `${index * 0.1}s`;

    const difficultyText = this.getDifficultyText(recipe.difficulty);
    const rarityClass = this.getRarityClass(recipe.rewards.rarity);

    card.innerHTML = `
      <header class="recipe-header">
        <div class="recipe-icon">${recipe.icon}</div>
        <div class="recipe-title-container">
          <h3 class="recipe-title">${recipe.name}</h3>
          <div class="recipe-meta">
            <span class="recipe-difficulty ${recipe.difficulty}">${difficultyText}</span>
            <span class="recipe-time">${recipe.cookingTime}分</span>
          </div>
        </div>
      </header>

      <div class="recipe-description">
        <p>${recipe.description}</p>
      </div>

      <div class="recipe-ingredients">
        <h4>必要な材料</h4>
        <ul class="ingredients-list">
          ${recipe.ingredients.map(ingredient => `
            <li class="ingredient-item">
              <span class="ingredient-name">
                <span class="ingredient-icon">${ingredient.icon}</span>
                ${ingredient.name}
              </span>
              <span class="ingredient-quantity">x${ingredient.quantity}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <div class="recipe-rewards">
        <div class="reward-item">
          <span class="reward-value">${recipe.rewards.experience}</span>
          <span class="reward-label">経験値</span>
        </div>
        <div class="reward-item">
          <span class="reward-value">${recipe.rewards.coins}</span>
          <span class="reward-label">コイン</span>
        </div>
        <div class="reward-item ${rarityClass}">
          <span class="reward-value">${recipe.rewards.rarity}</span>
          <span class="reward-label">レア度</span>
        </div>
      </div>

      ${recipe.tips ? `
        <div class="recipe-tips">
          <h5>💡 コツ</h5>
          <p>${recipe.tips}</p>
        </div>
      ` : ''}

      <div class="recipe-actions">
        <button class="btn btn-primary recipe-favorite" aria-label="お気に入りに追加">
          ❤️ お気に入り
        </button>
        <button class="btn btn-secondary recipe-share" aria-label="レシピを共有">
          📤 共有
        </button>
      </div>
    `;

    // イベントリスナーを追加
    this.addCardEventListeners(card, recipe);

    return card;
  }

  /**
   * カードにイベントリスナーを追加
   */
  addCardEventListeners(card, recipe) {
    // お気に入りボタン
    const favoriteBtn = card.querySelector('.recipe-favorite');
    favoriteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.toggleFavorite(recipe.id);
      this.updateFavoriteButton(favoriteBtn, recipe.id);
    });

    // 共有ボタン
    const shareBtn = card.querySelector('.recipe-share');
    shareBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.shareRecipe(recipe);
    });

    // カードクリックで詳細表示
    card.addEventListener('click', () => {
      this.showRecipeDetail(recipe);
    });

    // キーボードアクセシビリティ
    card.setAttribute('tabindex', '0');
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        this.showRecipeDetail(recipe);
      }
    });

    // お気に入り状態を初期化
    this.updateFavoriteButton(favoriteBtn, recipe.id);
  }

  /**
   * お気に入りを切り替え
   */
  toggleFavorite(recipeId) {
    let favorites = JSON.parse(localStorage.getItem('gag-recipe-favorites') || '[]');
    
    if (favorites.includes(recipeId)) {
      favorites = favorites.filter(id => id !== recipeId);
    } else {
      favorites.push(recipeId);
    }
    
    localStorage.setItem('gag-recipe-favorites', JSON.stringify(favorites));
    
    // カスタムイベントを発火
    window.dispatchEvent(new CustomEvent('favoriteChanged', {
      detail: { recipeId, isFavorite: favorites.includes(recipeId) }
    }));
  }

  /**
   * お気に入りボタンの状態を更新
   */
  updateFavoriteButton(button, recipeId) {
    const favorites = JSON.parse(localStorage.getItem('gag-recipe-favorites') || '[]');
    const isFavorite = favorites.includes(recipeId);
    
    if (isFavorite) {
      button.innerHTML = '💖 お気に入り済み';
      button.classList.add('favorited');
    } else {
      button.innerHTML = '❤️ お気に入り';
      button.classList.remove('favorited');
    }
  }

  /**
   * レシピを共有
   */
  shareRecipe(recipe) {
    const shareData = {
      title: `GAG Recipes - ${recipe.name}`,
      text: `${recipe.description}\n\n必要な材料: ${recipe.ingredients.map(ing => `${ing.name} x${ing.quantity}`).join(', ')}`,
      url: `${window.location.origin}#recipe-${recipe.id}`
    };

    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      // フォールバック：クリップボードにコピー
      const shareText = `${shareData.title}\n${shareData.text}\n${shareData.url}`;
      navigator.clipboard.writeText(shareText).then(() => {
        this.showToast('レシピ情報をクリップボードにコピーしました！');
      }).catch(console.error);
    }
  }

  /**
   * レシピ詳細を表示
   */
  showRecipeDetail(recipe) {
    // モーダルまたは詳細ページの実装
    // 現在は簡単なアラートで代用
    const detailText = `
${recipe.name}

${recipe.description}

必要な材料:
${recipe.ingredients.map(ing => `• ${ing.name} x${ing.quantity}`).join('\n')}

報酬:
• 経験値: ${recipe.rewards.experience}
• コイン: ${recipe.rewards.coins}
• レア度: ${recipe.rewards.rarity}

調理時間: ${recipe.cookingTime}分
難易度: ${this.getDifficultyText(recipe.difficulty)}

${recipe.tips ? `💡 コツ: ${recipe.tips}` : ''}
    `;
    
    alert(detailText);
  }

  /**
   * 結果なしの表示
   */
  renderNoResults(container) {
    container.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon">🔍</div>
        <h3>レシピが見つかりません</h3>
        <p>検索条件を変更してもう一度お試しください。</p>
        <button class="btn btn-primary" onclick="window.gagApp.modules.database.clearFilters()">
          すべてのフィルターをクリア
        </button>
      </div>
    `;
  }

  /**
   * 結果数を更新
   */
  updateResultsCount() {
    const countElement = document.querySelector('.results-count');
    if (countElement) {
      countElement.textContent = `${this.filteredRecipes.length} 件のレシピが見つかりました`;
    }
  }

  /**
   * フィルターをクリア
   */
  clearFilters() {
    this.currentFilters = {
      category: 'all',
      difficulty: 'all',
      search: ''
    };

    // UI要素をリセット
    const categoryFilter = document.getElementById('category-filter');
    const difficultyFilter = document.getElementById('difficulty-filter');
    const searchInput = document.getElementById('search-input');

    if (categoryFilter) categoryFilter.value = 'all';
    if (difficultyFilter) difficultyFilter.value = 'all';
    if (searchInput) searchInput.value = '';

    this.applyFilters();
  }

  /**
   * 難易度テキストを取得
   */
  getDifficultyText(difficulty) {
    const difficultyMap = {
      'easy': '簡単',
      'medium': '普通',
      'hard': '難しい',
      'expert': 'エキスパート'
    };
    return difficultyMap[difficulty] || difficulty;
  }

  /**
   * レア度クラスを取得
   */
  getRarityClass(rarity) {
    return `rarity-${rarity}`;
  }

  /**
   * トースト通知を表示
   */
  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: var(--color-accent-primary);
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      z-index: 10000;
      animation: slideInUp 0.3s ease;
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideInDown 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  /**
   * お気に入りレシピを取得
   */
  getFavoriteRecipes() {
    const favorites = JSON.parse(localStorage.getItem('gag-recipe-favorites') || '[]');
    return this.recipes.filter(recipe => favorites.includes(recipe.id));
  }

  /**
   * IDでレシピを取得
   */
  getRecipeById(id) {
    return this.recipes.find(recipe => recipe.id === id);
  }

  /**
   * カテゴリ別レシピ数を取得
   */
  getRecipeCountsByCategory() {
    const counts = {};
    this.recipes.forEach(recipe => {
      counts[recipe.category] = (counts[recipe.category] || 0) + 1;
    });
    return counts;
  }
}

// モジュールをグローバルスコープに登録
window.RecipeDatabase = RecipeDatabase;