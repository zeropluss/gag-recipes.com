/**
 * GAG Recipes - Translation Data
 * 多言語対応のための翻訳データ
 */

window.Translations = {
  // 現在サポートしている言語
  supportedLanguages: ['ja', 'en'],
  
  // デフォルト言語
  defaultLanguage: 'ja',
  
  // 翻訳データ
  data: {
    ja: {
      // ナビゲーション
      nav: {
        home: 'ホーム',
        recipes: 'レシピ一覧',
        calculator: '計算機',
        guide: '攻略ガイド',
        tips: 'コツ・裏技'
      },
      
      // ヒーローセクション
      hero: {
        title: 'GAG料理レシピ完全ガイド',
        subtitle: 'Grow a Garden（GAG）の全料理レシピを日本語で完全網羅。バーガー、スープ、デザートなど100以上のレシピの材料、作り方、報酬を詳しく解説します。初心者から上級者まで、すべてのプレイヤーに対応した究極の攻略ガイドです。',
        stats: {
          recipes: 'レシピ数',
          ingredients: '食材種類',
          updates: '更新頻度'
        },
        buttons: {
          viewRecipes: 'レシピを見る',
          useCalculator: '計算機を使う'
        }
      },
      
      // 計算機セクション
      calculator: {
        title: 'GAG料理レシピ計算機',
        description: '材料の数量と変異効果を選択して、料理の価値と報酬を正確に計算できます。GAG料理レシピの効率的な作成をサポートします。',
        ingredients: '材料選択',
        mutations: '変異効果',
        growthMutations: '成長変異',
        temperatureMutations: '温度変異',
        result: '計算結果',
        totalValue: '総価値',
        currency: 'シェックル',
        multiplier: '総倍率',
        details: '計算詳細',
        noIngredients: '材料を選択してください',
        mutationTypes: {
          default: '通常',
          golden: 'ゴールデン',
          rainbow: 'レインボー',
          wet: '湿潤',
          chilled: '冷却',
          frozen: '凍結'
        }
      },
      
      // レシピセクション
      recipes: {
        title: 'GAG料理レシピ一覧',
        description: 'Grow a Gardenの全料理レシピを難易度別、カテゴリー別に整理。各レシピの材料、作り方、報酬を詳しく解説しています。',
        filters: {
          category: 'カテゴリー',
          difficulty: '難易度',
          search: '検索',
          searchPlaceholder: 'レシピ名や材料で検索...',
          all: 'すべて'
        },
        categories: {
          burger: 'バーガー',
          soup: 'スープ',
          salad: 'サラダ',
          dessert: 'デザート',
          drink: 'ドリンク'
        },
        difficulties: {
          easy: '簡単',
          medium: '普通',
          hard: '難しい',
          expert: 'エキスパート'
        },
        card: {
          ingredients: '必要な材料',
          rewards: {
            experience: '経験値',
            coins: 'コイン',
            rarity: 'レア度'
          },
          tips: 'コツ',
          actions: {
            favorite: 'お気に入り',
            favorited: 'お気に入り済み',
            share: '共有'
          }
        },
        noResults: {
          title: 'レシピが見つかりません',
          description: '検索条件を変更してもう一度お試しください。',
          clearFilters: 'すべてのフィルターをクリア'
        }
      },
      
      // ガイドセクション
      guide: {
        title: 'GAG料理レシピ攻略ガイド',
        description: '効率的なGAG料理レシピの作成方法、材料の入手方法、報酬の最大化戦略を詳しく解説します。',
        sections: {
          beginner: {
            title: '初心者向け戦略',
            description: 'GAG料理レシピを始めたばかりの方に向けた基本的な戦略とおすすめのレシピを紹介。効率的な材料収集方法と簡単なレシピから始める方法を解説します。',
            points: [
              '基本材料の効率的な収集方法',
              '初心者におすすめの簡単レシピ5選',
              '序盤の資源管理のコツ',
              'レベルアップの最適な順序'
            ]
          },
          efficiency: {
            title: '効率化テクニック',
            description: 'GAG料理レシピの作成効率を最大化するための高度なテクニック。時間短縮と資源の最適活用方法を詳しく説明します。',
            points: [
              'バッチ調理による時間短縮',
              '材料の事前準備と保存方法',
              '変異効果の効率的な活用法',
              '高価値レシピの優先順位'
            ]
          },
          advanced: {
            title: '高級レシピ攻略',
            description: 'レジェンダリー、ミシカル、ディバインクラスの高級GAG料理レシピの作成方法と必要な準備を詳しく解説します。',
            points: [
              'レア材料の入手方法',
              '高級レシピの成功率向上',
              '特殊変異の発生条件',
              '最高報酬を狙う戦略'
            ]
          },
          mutations: {
            title: '変異システム解説',
            description: 'GAG料理レシピの変異システムを完全理解。各変異の効果、発生条件、組み合わせ方法を詳しく説明します。',
            points: [
              '変異の種類と効果一覧',
              '変異の発生メカニズム',
              '最適な変異の組み合わせ',
              '変異効果の計算方法'
            ]
          }
        }
      },
      
      // コツセクション
      tips: {
        title: 'GAG料理レシピのコツと裏技',
        description: 'プロプレイヤーが実践しているGAG料理レシピの隠れたコツと効率的な裏技を大公開。これらのテクニックで料理の腕を格段に向上させましょう。',
        items: [
          {
            title: '材料の最適な組み合わせ',
            description: 'GAG料理レシピで最高の結果を得るための材料の黄金比率。特定の材料を組み合わせることで隠れたボーナス効果を発動させる方法を解説します。'
          },
          {
            title: 'タイミング調理法',
            description: '調理のタイミングがGAG料理レシピの品質に大きく影響します。最適な調理開始時間と完成のタイミングを見極める方法をマスターしましょう。'
          },
          {
            title: '隠しレシピの発見法',
            description: '公式には公開されていないGAG料理レシピの隠しレシピを発見する方法。特定の条件を満たすことで解放される秘密のレシピを紹介します。'
          },
          {
            title: '失敗回避テクニック',
            description: 'GAG料理レシピの失敗を防ぐための予防策と対処法。よくある失敗パターンを理解して、成功率を大幅に向上させる方法を学びます。'
          },
          {
            title: '資源効率化の秘訣',
            description: '限られた材料で最大の効果を得るGAG料理レシピの資源管理術。無駄を省き、効率的に高品質な料理を作る方法を詳しく説明します。'
          },
          {
            title: '上級者向け応用技',
            description: '熟練プレイヤーだけが知るGAG料理レシピの高度なテクニック。複数のレシピを同時進行させる方法や、特殊効果を重複させる裏技を公開します。'
          }
        ]
      },
      
      // FAQ
      faq: {
        title: 'よくある質問',
        description: 'GAG料理レシピについてよく寄せられる質問とその回答をまとめました。',
        items: [
          {
            question: 'GAG料理レシピで最も効率的な材料は何ですか？',
            answer: 'GAG料理レシピにおいて最も効率的な材料は、入手の容易さと汎用性を考慮すると、トマト、ピーマン、トウモロコシです。これらの材料は多くのレシピで使用でき、比較的短時間で栽培可能です。'
          },
          {
            question: '変異効果はどのように発生させるのですか？',
            answer: 'GAG料理レシピの変異効果は、特定の環境条件や材料の組み合わせによって発生します。温度、湿度、土壌の状態を調整し、特殊な肥料を使用することで変異の確率を高めることができます。'
          },
          {
            question: '高級レシピの成功率を上げる方法はありますか？',
            answer: 'GAG料理レシピの高級レシピの成功率を上げるには、材料の品質を最高レベルまで向上させ、適切な調理器具を使用し、レシピの手順を正確に守ることが重要です。また、特定のペットのスキルも成功率に影響します。'
          }
        ]
      },
      
      // フッター
      footer: {
        description: 'Grow a Garden（GAG）の料理レシピを日本語で完全網羅した究極のガイドサイト。初心者から上級者まで、すべてのプレイヤーをサポートします。',
        quickLinks: 'クイックリンク',
        support: 'サポート',
        latestInfo: '最新情報',
        latestDescription: 'GAG料理レシピの最新アップデート情報をお届けします。',
        copyright: '© 2025 GAG Recipes Japan. All rights reserved. | GAG料理レシピの完全ガイド',
        disclaimer: 'このサイトはファンサイトです。Grow a Gardenの公式サイトではありません。',
        links: {
          faq: 'よくある質問',
          contact: 'お問い合わせ',
          privacy: 'プライバシーポリシー',
          terms: '利用規約'
        }
      },
      
      // 共通UI要素
      ui: {
        loading: '読み込み中...',
        error: 'エラーが発生しました',
        retry: '再試行',
        close: '閉じる',
        back: '戻る',
        next: '次へ',
        previous: '前へ',
        save: '保存',
        cancel: 'キャンセル',
        confirm: '確認',
        delete: '削除',
        edit: '編集',
        add: '追加',
        remove: '削除',
        clear: 'クリア',
        reset: 'リセット',
        apply: '適用',
        search: '検索',
        filter: 'フィルター',
        sort: '並び替え',
        view: '表示',
        hide: '非表示',
        show: '表示',
        more: 'もっと見る',
        less: '閉じる',
        expand: '展開',
        collapse: '折りたたむ'
      },
      
      // 通知メッセージ
      notifications: {
        success: {
          saved: '保存しました',
          deleted: '削除しました',
          copied: 'クリップボードにコピーしました',
          favoriteAdded: 'お気に入りに追加しました',
          favoriteRemoved: 'お気に入りから削除しました'
        },
        error: {
          generic: 'エラーが発生しました',
          network: 'ネットワークエラーが発生しました',
          notFound: '見つかりませんでした',
          unauthorized: '権限がありません',
          validation: '入力内容に誤りがあります'
        },
        info: {
          loading: '読み込み中...',
          noData: 'データがありません',
          noResults: '検索結果がありません'
        }
      },
      
      // アクセシビリティ
      a11y: {
        skipToContent: 'メインコンテンツにスキップ',
        openMenu: 'メニューを開く',
        closeMenu: 'メニューを閉じる',
        expandItem: 'アイテムを展開',
        collapseItem: 'アイテムを折りたたむ',
        sortBy: 'で並び替え',
        filterBy: 'でフィルター',
        searchFor: 'を検索',
        goToTop: 'ページの先頭に戻る',
        currentPage: '現在のページ',
        page: 'ページ',
        of: '/',
        loading: '読み込み中',
        error: 'エラー',
        success: '成功'
      }
    },
    
    en: {
      // Navigation
      nav: {
        home: 'Home',
        recipes: 'Recipes',
        calculator: 'Calculator',
        guide: 'Guide',
        tips: 'Tips & Tricks'
      },
      
      // Hero Section
      hero: {
        title: 'Complete GAG Recipe Guide',
        subtitle: 'Comprehensive Japanese guide for all Grow a Garden (GAG) cooking recipes. Detailed explanations of ingredients, cooking methods, and rewards for 100+ recipes including burgers, soups, and desserts. The ultimate strategy guide for players of all levels.',
        stats: {
          recipes: 'Recipes',
          ingredients: 'Ingredients',
          updates: 'Updates'
        },
        buttons: {
          viewRecipes: 'View Recipes',
          useCalculator: 'Use Calculator'
        }
      },
      
      // Calculator Section
      calculator: {
        title: 'GAG Recipe Calculator',
        description: 'Select ingredient quantities and mutation effects to accurately calculate dish values and rewards. Supports efficient GAG recipe creation.',
        ingredients: 'Ingredient Selection',
        mutations: 'Mutation Effects',
        growthMutations: 'Growth Mutations',
        temperatureMutations: 'Temperature Mutations',
        result: 'Calculation Result',
        totalValue: 'Total Value',
        currency: 'Sheckles',
        multiplier: 'Total Multiplier',
        details: 'Calculation Details',
        noIngredients: 'Please select ingredients',
        mutationTypes: {
          default: 'Default',
          golden: 'Golden',
          rainbow: 'Rainbow',
          wet: 'Wet',
          chilled: 'Chilled',
          frozen: 'Frozen'
        }
      },
      
      // Recipes Section
      recipes: {
        title: 'GAG Recipe Database',
        description: 'All Grow a Garden recipes organized by difficulty and category. Detailed explanations of ingredients, cooking methods, and rewards for each recipe.',
        filters: {
          category: 'Category',
          difficulty: 'Difficulty',
          search: 'Search',
          searchPlaceholder: 'Search by recipe name or ingredients...',
          all: 'All'
        },
        categories: {
          burger: 'Burger',
          soup: 'Soup',
          salad: 'Salad',
          dessert: 'Dessert',
          drink: 'Drink'
        },
        difficulties: {
          easy: 'Easy',
          medium: 'Medium',
          hard: 'Hard',
          expert: 'Expert'
        },
        card: {
          ingredients: 'Required Ingredients',
          rewards: {
            experience: 'Experience',
            coins: 'Coins',
            rarity: 'Rarity'
          },
          tips: 'Tips',
          actions: {
            favorite: 'Favorite',
            favorited: 'Favorited',
            share: 'Share'
          }
        },
        noResults: {
          title: 'No recipes found',
          description: 'Try changing your search criteria.',
          clearFilters: 'Clear all filters'
        }
      },
      
      // Guide Section
      guide: {
        title: 'GAG Recipe Strategy Guide',
        description: 'Detailed explanations of efficient GAG recipe creation methods, ingredient acquisition, and reward maximization strategies.',
        sections: {
          beginner: {
            title: 'Beginner Strategies',
            description: 'Basic strategies and recommended recipes for newcomers to GAG recipes. Explains efficient ingredient collection methods and how to start with simple recipes.',
            points: [
              'Efficient basic ingredient collection methods',
              'Top 5 easy recipes for beginners',
              'Early game resource management tips',
              'Optimal leveling order'
            ]
          },
          efficiency: {
            title: 'Efficiency Techniques',
            description: 'Advanced techniques to maximize GAG recipe creation efficiency. Detailed explanations of time-saving and optimal resource utilization methods.',
            points: [
              'Time-saving through batch cooking',
              'Ingredient preparation and storage methods',
              'Efficient utilization of mutation effects',
              'High-value recipe priorities'
            ]
          },
          advanced: {
            title: 'Advanced Recipe Guide',
            description: 'Detailed explanations of creating Legendary, Mythical, and Divine class advanced GAG recipes and necessary preparations.',
            points: [
              'Methods to obtain rare ingredients',
              'Improving advanced recipe success rates',
              'Special mutation occurrence conditions',
              'Strategies for maximum rewards'
            ]
          },
          mutations: {
            title: 'Mutation System Explained',
            description: 'Complete understanding of the GAG recipe mutation system. Detailed explanations of each mutation\'s effects, occurrence conditions, and combination methods.',
            points: [
              'Complete list of mutation types and effects',
              'Mutation occurrence mechanisms',
              'Optimal mutation combinations',
              'Mutation effect calculation methods'
            ]
          }
        }
      },
      
      // Tips Section
      tips: {
        title: 'GAG Recipe Tips & Tricks',
        description: 'Hidden tips and efficient tricks practiced by pro players revealed. Dramatically improve your cooking skills with these techniques.',
        items: [
          {
            title: 'Optimal Ingredient Combinations',
            description: 'Golden ratios of ingredients for best results in GAG recipes. Explains how to activate hidden bonus effects by combining specific ingredients.'
          },
          {
            title: 'Timing Cooking Methods',
            description: 'Cooking timing greatly affects GAG recipe quality. Master the methods to determine optimal cooking start times and completion timing.'
          },
          {
            title: 'Hidden Recipe Discovery',
            description: 'Methods to discover hidden GAG recipes not officially published. Introduces secret recipes unlocked by meeting specific conditions.'
          },
          {
            title: 'Failure Prevention Techniques',
            description: 'Preventive measures and countermeasures to avoid GAG recipe failures. Learn to significantly improve success rates by understanding common failure patterns.'
          },
          {
            title: 'Resource Efficiency Secrets',
            description: 'GAG recipe resource management techniques for maximum effect with limited ingredients. Detailed explanations of methods to efficiently create high-quality dishes while minimizing waste.'
          },
          {
            title: 'Advanced Application Techniques',
            description: 'Advanced GAG recipe techniques known only to experienced players. Reveals tricks for simultaneous recipe progression and stacking special effects.'
          }
        ]
      },
      
      // FAQ
      faq: {
        title: 'Frequently Asked Questions',
        description: 'Common questions and answers about GAG recipes.',
        items: [
          {
            question: 'What are the most efficient ingredients in GAG recipes?',
            answer: 'The most efficient ingredients in GAG recipes, considering ease of acquisition and versatility, are tomatoes, bell peppers, and corn. These ingredients are used in many recipes and can be cultivated in relatively short time.'
          },
          {
            question: 'How do you trigger mutation effects?',
            answer: 'GAG recipe mutation effects occur through specific environmental conditions or ingredient combinations. You can increase mutation probability by adjusting temperature, humidity, and soil conditions, and using special fertilizers.'
          },
          {
            question: 'Are there ways to increase success rates for advanced recipes?',
            answer: 'To increase success rates for advanced GAG recipes, it\'s important to maximize ingredient quality, use appropriate cooking tools, and follow recipe steps precisely. Certain pet skills also affect success rates.'
          }
        ]
      },
      
      // Footer
      footer: {
        description: 'The ultimate guide site for Grow a Garden (GAG) cooking recipes with complete Japanese coverage. Supporting all players from beginners to advanced.',
        quickLinks: 'Quick Links',
        support: 'Support',
        latestInfo: 'Latest Info',
        latestDescription: 'Get the latest GAG recipe update information.',
        copyright: '© 2025 GAG Recipes Japan. All rights reserved. | Complete GAG Recipe Guide',
        disclaimer: 'This is a fan site. Not an official Grow a Garden website.',
        links: {
          faq: 'FAQ',
          contact: 'Contact',
          privacy: 'Privacy Policy',
          terms: 'Terms of Service'
        }
      },
      
      // Common UI Elements
      ui: {
        loading: 'Loading...',
        error: 'An error occurred',
        retry: 'Retry',
        close: 'Close',
        back: 'Back',
        next: 'Next',
        previous: 'Previous',
        save: 'Save',
        cancel: 'Cancel',
        confirm: 'Confirm',
        delete: 'Delete',
        edit: 'Edit',
        add: 'Add',
        remove: 'Remove',
        clear: 'Clear',
        reset: 'Reset',
        apply: 'Apply',
        search: 'Search',
        filter: 'Filter',
        sort: 'Sort',
        view: 'View',
        hide: 'Hide',
        show: 'Show',
        more: 'Show more',
        less: 'Show less',
        expand: 'Expand',
        collapse: 'Collapse'
      },
      
      // Notification Messages
      notifications: {
        success: {
          saved: 'Saved successfully',
          deleted: 'Deleted successfully',
          copied: 'Copied to clipboard',
          favoriteAdded: 'Added to favorites',
          favoriteRemoved: 'Removed from favorites'
        },
        error: {
          generic: 'An error occurred',
          network: 'Network error occurred',
          notFound: 'Not found',
          unauthorized: 'Unauthorized',
          validation: 'Input validation error'
        },
        info: {
          loading: 'Loading...',
          noData: 'No data available',
          noResults: 'No search results'
        }
      },
      
      // Accessibility
      a11y: {
        skipToContent: 'Skip to main content',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        expandItem: 'Expand item',
        collapseItem: 'Collapse item',
        sortBy: 'Sort by',
        filterBy: 'Filter by',
        searchFor: 'Search for',
        goToTop: 'Go to top',
        currentPage: 'Current page',
        page: 'Page',
        of: 'of',
        loading: 'Loading',
        error: 'Error',
        success: 'Success'
      }
    }
  }
};

// 翻訳システムのヘルパー関数
window.Translations.utils = {
  /**
   * 現在の言語を取得
   */
  getCurrentLanguage: () => {
    return localStorage.getItem('gag-recipes-language') || 
           navigator.language.substring(0, 2) || 
           window.Translations.defaultLanguage;
  },

  /**
   * 言語を設定
   */
  setLanguage: (language) => {
    if (window.Translations.supportedLanguages.includes(language)) {
      localStorage.setItem('gag-recipes-language', language);
      document.documentElement.setAttribute('lang', language);
      
      // 言語変更イベントを発火
      window.dispatchEvent(new CustomEvent('languageChanged', {
        detail: { language }
      }));
      
      return true;
    }
    return false;
  },

  /**
   * 翻訳テキストを取得
   */
  translate: (key, language = null) => {
    const currentLanguage = language || window.Translations.utils.getCurrentLanguage();
    const keys = key.split('.');
    let value = window.Translations.data[currentLanguage];

    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // フォールバック：デフォルト言語で試す
        if (currentLanguage !== window.Translations.defaultLanguage) {
          return window.Translations.utils.translate(key, window.Translations.defaultLanguage);
        }
        // それでも見つからない場合はキーをそのまま返す
        console.warn(`Translation key not found: ${key}`);
        return key;
      }
    }

    return value;
  },

  /**
   * 短縮形の翻訳関数
   */
  t: function(key, language = null) {
    return this.translate(key, language);
  },

  /**
   * 複数形対応の翻訳
   */
  translatePlural: (key, count, language = null) => {
    const currentLanguage = language || window.Translations.utils.getCurrentLanguage();
    
    // 日本語は複数形の概念がないので、そのまま返す
    if (currentLanguage === 'ja') {
      return window.Translations.utils.translate(key, language);
    }

    // 英語の場合の複数形処理
    const singular = window.Translations.utils.translate(key, language);
    if (count === 1) {
      return singular;
    } else {
      // 簡単な複数形ルール（実際のアプリケーションではより複雑なルールが必要）
      if (singular.endsWith('y')) {
        return singular.slice(0, -1) + 'ies';
      } else if (singular.endsWith('s') || singular.endsWith('sh') || singular.endsWith('ch')) {
        return singular + 'es';
      } else {
        return singular + 's';
      }
    }
  },

  /**
   * パラメータ付き翻訳
   */
  translateWithParams: (key, params = {}, language = null) => {
    let text = window.Translations.utils.translate(key, language);
    
    // パラメータを置換
    Object.keys(params).forEach(param => {
      const placeholder = `{${param}}`;
      text = text.replace(new RegExp(placeholder, 'g'), params[param]);
    });

    return text;
  },

  /**
   * HTML要素の翻訳を更新
   */
  updateElementTranslations: (container = document) => {
    const elements = container.querySelectorAll('[data-i18n]');
    
    elements.forEach(element => {
      const key = element.getAttribute('data-i18n');
      const translatedText = window.Translations.utils.translate(key);
      
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
        if (element.type === 'button' || element.type === 'submit') {
          element.value = translatedText;
        } else {
          element.placeholder = translatedText;
        }
      } else {
        element.textContent = translatedText;
      }
    });

    // aria-label の翻訳
    const ariaElements = container.querySelectorAll('[data-i18n-aria]');
    ariaElements.forEach(element => {
      const key = element.getAttribute('data-i18n-aria');
      const translatedText = window.Translations.utils.translate(key);
      element.setAttribute('aria-label', translatedText);
    });

    // title属性の翻訳
    const titleElements = container.querySelectorAll('[data-i18n-title]');
    titleElements.forEach(element => {
      const key = element.getAttribute('data-i18n-title');
      const translatedText = window.Translations.utils.translate(key);
      element.setAttribute('title', translatedText);
    });
  },

  /**
   * 数値のローカライズ
   */
  formatNumber: (number, language = null) => {
    const currentLanguage = language || window.Translations.utils.getCurrentLanguage();
    
    if (currentLanguage === 'ja') {
      return number.toLocaleString('ja-JP');
    } else {
      return number.toLocaleString('en-US');
    }
  },

  /**
   * 日付のローカライズ
   */
  formatDate: (date, options = {}, language = null) => {
    const currentLanguage = language || window.Translations.utils.getCurrentLanguage();
    
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };

    const formatOptions = { ...defaultOptions, ...options };

    if (currentLanguage === 'ja') {
      return new Intl.DateTimeFormat('ja-JP', formatOptions).format(date);
    } else {
      return new Intl.DateTimeFormat('en-US', formatOptions).format(date);
    }
  },

  /**
   * 通貨のローカライズ
   */
  formatCurrency: (amount, currency = 'JPY', language = null) => {
    const currentLanguage = language || window.Translations.utils.getCurrentLanguage();
    
    if (currentLanguage === 'ja') {
      return new Intl.NumberFormat('ja-JP', {
        style: 'currency',
        currency: currency
      }).format(amount);
    } else {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency === 'JPY' ? 'USD' : currency
      }).format(amount);
    }
  }
};

// グローバルな翻訳関数を設定
window.t = window.Translations.utils.t.bind(window.Translations.utils);
window.tPlural = window.Translations.utils.translatePlural.bind(window.Translations.utils);
window.tParams = window.Translations.utils.translateWithParams.bind(window.Translations.utils);

// 言語変更イベントリスナー
window.addEventListener('languageChanged', (e) => {
  // 全体の翻訳を更新
  window.Translations.utils.updateElementTranslations();
  
  // カスタムイベントで他のコンポーネントに通知
  window.dispatchEvent(new CustomEvent('translationsUpdated', {
    detail: { language: e.detail.language }
  }));
});

// 初期化時に現在の言語を設定
document.addEventListener('DOMContentLoaded', () => {
  const currentLanguage = window.Translations.utils.getCurrentLanguage();
  document.documentElement.setAttribute('lang', currentLanguage);
  window.Translations.utils.updateElementTranslations();
});