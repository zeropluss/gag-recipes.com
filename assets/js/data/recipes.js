/**
 * GAG Recipes - Complete Recipe Database
 * GAG料理レシピの完全データベース - Grow a Garden日本語版
 */

window.RecipeData = {
  // 完全な11レシピリスト
  recipes: [
    // バーガー
    {
      id: 'burger',
      name: { ja: 'バーガー', en: 'Burger' },
      category: 'main',
      difficulty: 'hard',
      cookingTime: 10,
      icon: '🍔',
      color: 'brown',
      description: {
        ja: '完璧なバランスの人気バーガー。新鮮な野菜と特製ソースが絶妙にマッチし、GAG料理レシピの代表的な主食メニューです。',
        en: 'Popular burger with perfect balance. Fresh vegetables and special sauce create an excellent main dish.'
      },
      variants: [
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'ピーマン', quantity: 1, icon: '🫑' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
            { name: 'トマト', quantity: 1, icon: '🍅' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'ピーマン', quantity: 1, icon: '🫑' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
            { name: 'トマト', quantity: 1, icon: '🍅' },
            { name: 'ボーンブロッサム', quantity: 1, icon: '💀' },
            { name: 'ビーンストーク', quantity: 1, icon: '🌱' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
            { name: 'トマト', quantity: 1, icon: '🍅' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'バイオレットコーン', quantity: 1, icon: '🌽' },
            { name: 'トマト', quantity: 1, icon: '🍅' },
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: 'すべての材料を準備してから調理を開始しましょう。基本レシピでレジェンダリーランクのバーガーが作れます。',
        en: 'Make sure you have all ingredients before starting to cook. The basic recipe creates a Legendary rarity burger.'
      }
    },

    // 寿司
    {
      id: 'sushi',
      name: { ja: '寿司', en: 'Sushi' },
      category: 'main',
      difficulty: 'medium',
      cookingTime: 7,
      icon: '🍣',
      color: 'turquoise',
      description: {
        ja: '最も検索される人気の寿司。竹と穀物の絶妙な組み合わせで、多くのプレイヤーが竹の準備不足に悩まされています。',
        en: 'Most searched popular sushi. Perfect combination of bamboo and grains, but many players struggle with bamboo preparation.'
      },
      variants: [
        {
          rarity: 'normal',
          name: { ja: 'ノーマルレシピ', en: 'Normal Recipe' },
          ingredients: [
            { name: '竹', quantity: 4, icon: '🎋' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'ピーマン', quantity: 1, icon: '🫑' },
            { name: 'ココナッツ', quantity: 1, icon: '🥥' },
            { name: '竹', quantity: 1, icon: '🎋' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'シュガーアップル', quantity: 3, icon: '🍎' },
            { name: '竹', quantity: 1, icon: '🎋' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' },
            { name: '竹', quantity: 1, icon: '🎋' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        }
      ],
      availability: 'divine',
      tips: {
        ja: '竹が必要です！多くのプレイヤーが準備できていません。寿司作りには精密さと適切な材料が重要です。',
        en: 'You need Bamboo! Many players don\'t have it ready. Making sushi requires precision and the right ingredients.'
      },
      specialNote: {
        ja: 'プリズマティック版は開発中（TBA）',
        en: 'Prismatic version is TBA'
      }
    },

    // ケーキ
    {
      id: 'cake',
      name: { ja: 'ケーキ', en: 'Cake' },
      category: 'dessert',
      difficulty: 'hard',
      cookingTime: 8,
      icon: '🎂',
      color: 'yellow',
      description: {
        ja: '甘くて美味しいケーキ。多様なレシピバリエーションがあり、GAG料理レシピの中でも特に人気の高いデザートです。',
        en: 'Sweet and delicious cake. Multiple recipe variations make this one of the most popular desserts in GAG recipes.'
      },
      variants: [
        {
          rarity: 'uncommon',
          name: { ja: 'アンコモンレシピ', en: 'Uncommon Recipe' },
          ingredients: [
            { name: 'トウモロコシ', quantity: 2, icon: '🌽' },
            { name: 'イチゴ', quantity: 2, icon: '🍓' }
          ]
        },
        {
          rarity: 'rare',
          name: { ja: 'レアレシピ', en: 'Rare Recipe' },
          ingredients: [
            { name: 'ブルーベリー', quantity: 1, icon: '🫐' },
            { name: 'ブドウ', quantity: 1, icon: '🍇' },
            { name: 'リンゴ', quantity: 1, icon: '🍎' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'キウイ', quantity: 2, icon: '🥝' },
            { name: 'バナナ', quantity: 2, icon: '🍌' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'シュガーアップル', quantity: 2, icon: '🍎' },
            { name: 'トウモロコシ', quantity: 2, icon: '🌽' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'バナナ', quantity: 1, icon: '🍌' },
            { name: 'キウイ', quantity: 1, icon: '🥝' },
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' },
            { name: 'シュガーアップル', quantity: 1, icon: '🍎' },
            { name: 'バナナ', quantity: 1, icon: '🍌' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: 'レシピが複雑になる場合があります。最新のガイドラインを確認してください。キウイとバナナの変異や大きさが成功率に影響します。',
        en: 'Recipe can be tricky - make sure you\'re following the latest guidelines. Kiwi and banana mutations increase success chances.'
      }
    },

    // ピザ
    {
      id: 'pizza',
      name: { ja: 'ピザ', en: 'Pizza' },
      category: 'main',
      difficulty: 'medium',
      cookingTime: 7,
      icon: '🍕',
      color: 'red',
      description: {
        ja: '人気のピザ。プリズマティックピザは最高の報酬を提供し、GAG料理レシピの中でも特に価値の高い料理です。',
        en: 'Popular pizza. Prismatic Pizza gives the best rewards and is one of the most valuable dishes in GAG recipes.'
      },
      variants: [
        {
          rarity: 'rare',
          name: { ja: 'レアレシピ', en: 'Rare Recipe' },
          ingredients: [
            { name: 'バナナ', quantity: 1, icon: '🍌' },
            { name: 'トマト', quantity: 1, icon: '🍅' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'トウモロコシ', quantity: 2, icon: '🌽' },
            { name: 'リンゴ', quantity: 2, icon: '🍎' },
            { name: 'ピーマン', quantity: 1, icon: '🫑' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'トマト', quantity: 1, icon: '🍅' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
            { name: 'ピーマン', quantity: 1, icon: '🫑' },
            { name: 'シュガーアップル', quantity: 2, icon: '🍎' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'シュガーアップル', quantity: 1, icon: '🍎' },
            { name: 'ボーンブロッサム', quantity: 1, icon: '💀' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'ビーンストーク', quantity: 1, icon: '🌱' },
            { name: 'バナナ', quantity: 1, icon: '🍌' },
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: 'プリズマティックピザは最高の報酬を与えます！ピザにはトマト + トウモロコシ + ピーマン + フィラー材料が必要です。',
        en: 'Prismatic Pizza gives the best rewards! Pizza requires tomato + corn + pepper + a filler item.'
      }
    },

    // アイスクリーム
    {
      id: 'ice_cream',
      name: { ja: 'アイスクリーム', en: 'Ice Cream' },
      category: 'dessert',
      difficulty: 'easy',
      cookingTime: 5,
      icon: '🍦',
      color: 'light_blue',
      description: {
        ja: '簡単で美味しいアイスクリーム。トウモロコシと甘い植物の組み合わせで作る、GAG料理レシピの中でも最も手軽なデザートです。',
        en: 'Easy and delicious ice cream. Made with corn and sweet plants, this is one of the most accessible desserts in GAG recipes.'
      },
      variants: [
        {
          rarity: 'uncommon',
          name: { ja: 'アンコモンレシピ', en: 'Uncommon Recipe' },
          ingredients: [
            { name: 'ブルーベリー', quantity: 1, icon: '🫐' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'バナナ', quantity: 2, icon: '🍌' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'バナナ', quantity: 1, icon: '🍌' },
            { name: 'シュガーアップル', quantity: 1, icon: '🍎' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'シュガーアップル', quantity: 3, icon: '🍎' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'シュガーグレーズ', quantity: 1, icon: '🍯' },
            { name: 'シュガーアップル', quantity: 1, icon: '🍎' },
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: 'アイスクリームはトウモロコシ + ゲーム内の任意の甘い植物で作れます。5分という最速の調理時間で、豚などの特定のペットの餌としても必要です。',
        en: 'Ice cream works with corn + any sweet plant in the game. Fastest recipe at only 5 minutes, and required for feeding certain pets like pigs.'
      }
    },

    // ワッフル
    {
      id: 'waffle',
      name: { ja: 'ワッフル', en: 'Waffle' },
      category: 'dessert',
      difficulty: 'medium',
      cookingTime: 6,
      icon: '🧇',
      color: 'golden',
      description: {
        ja: '黄金色の美味しいワッフル。イチゴとココナッツの基本的な組み合わせで作る、GAG料理レシピの人気デザートです。',
        en: 'Golden delicious waffle. Made with basic strawberry and coconut combination, this is a popular dessert in GAG recipes.'
      },
      variants: [
        {
          rarity: 'normal',
          name: { ja: 'ノーマルレシピ', en: 'Normal Recipe' },
          ingredients: [
            { name: 'イチゴ', quantity: 1, icon: '🍓' },
            { name: 'ココナッツ', quantity: 1, icon: '🥥' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'シュガーアップル', quantity: 1, icon: '🍎' },
            { name: 'スイカ', quantity: 1, icon: '🍉' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
            { name: 'シュガーグレーズ', quantity: 1, icon: '🍯' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'トランクィルブルーム', quantity: 1, icon: '🌸' },
            { name: 'スターフルーツ', quantity: 1, icon: '⭐' },
            { name: 'ココナッツ', quantity: 1, icon: '🥥' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'シュガーアップル', quantity: 1, icon: '🍎' },
            { name: 'ココナッツ', quantity: 1, icon: '🥥' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' },
            { name: 'シュガーアップル', quantity: 1, icon: '🍎' },
            { name: 'ココナッツ', quantity: 1, icon: '🥥' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: '基本のワッフルレシピはイチゴ + ココナッツの組み合わせです。テストサーバーでレシピの不整合が報告される場合があります。',
        en: 'The basic waffle recipe uses strawberry + coconut combination. Some players report recipe inconsistencies in test servers.'
      }
    },

    // サラダ
    {
      id: 'salad',
      name: { ja: 'サラダ', en: 'Salad' },
      category: 'healthy',
      difficulty: 'easy',
      cookingTime: 5,
      icon: '🥗',
      color: 'red',
      description: {
        ja: '新鮮で健康的なサラダ。最短の調理時間で、GAG料理レシピの中でも初心者に最適な簡単メニューです。',
        en: 'Fresh and healthy salad. With the shortest cooking time, this is the perfect easy menu for beginners in GAG recipes.'
      },
      variants: [
        {
          rarity: 'uncommon',
          name: { ja: 'アンコモンレシピ', en: 'Uncommon Recipe' },
          ingredients: [
            { name: 'トマト', quantity: 2, icon: '🍅' }
          ]
        },
        {
          rarity: 'rare',
          name: { ja: 'レアレシピ', en: 'Rare Recipe' },
          ingredients: [
            { name: 'トマト', quantity: 5, icon: '🍅' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'ブラッドバナナ', quantity: 2, icon: '🍌' },
            { name: 'トマト', quantity: 2, icon: '🍅' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'トマト', quantity: 1, icon: '🍅' },
            { name: 'ジャイアントパインコーン', quantity: 1, icon: '🌲' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'ビーンストーク', quantity: 4, icon: '🌱' },
            { name: 'トマト', quantity: 1, icon: '🍅' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'トマト', quantity: 1, icon: '🍅' },
            { name: 'ボーンブロッサム', quantity: 4, icon: '💀' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: 'サラダは5分という最短の調理時間です。シンプルなトマトの要求で初心者に最適です。',
        en: 'Salad has the shortest cooking time at only 5 minutes. Perfect for beginners with its simple tomato requirement.'
      }
    },

    // ホットドッグ
    {
      id: 'hot_dog',
      name: { ja: 'ホットドッグ', en: 'Hot Dog' },
      category: 'main',
      difficulty: 'medium',
      cookingTime: 6,
      icon: '🌭',
      color: 'red_orange',
      description: {
        ja: '中程度の難易度の美味しいホットドッグ。複数のプリズマティックバリエーションがあり、GAG料理レシピの人気メニューです。',
        en: 'Delicious hot dog with medium difficulty. Multiple prismatic variants available, making it a popular menu in GAG recipes.'
      },
      variants: [
        {
          rarity: 'normal',
          name: { ja: 'ノーマルレシピ', en: 'Normal Recipe' },
          ingredients: [
            { name: 'バナナ', quantity: 1, icon: '🍌' },
            { name: 'ピーマン', quantity: 1, icon: '🫑' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'ピーマン', quantity: 1, icon: '🫑' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'エンバーリリー', quantity: 1, icon: '🌺' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
            { name: 'エンバーリリー', quantity: 4, icon: '🌺' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
            { name: 'ボーンブロッサム', quantity: 4, icon: '💀' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: 'ホットドッグは中程度の難易度です。複数のプリズマティックバリエーションが利用可能で、エンバーリリーがミシカルバリエーションに必要です。',
        en: 'Hot dog has good medium difficulty level. Multiple prismatic variants available, and Ember Lily is needed for mythical variants.'
      }
    },

    // パイ
    {
      id: 'pie',
      name: { ja: 'パイ', en: 'Pie' },
      category: 'dessert',
      difficulty: 'medium',
      cookingTime: 7,
      icon: '🥧',
      color: 'golden',
      description: {
        ja: '黄金色の美味しいパイ。リンゴとカボチャの組み合わせでミシカルパイが作れる、GAG料理レシピの人気デザートです。',
        en: 'Golden delicious pie. Apple and pumpkin combination creates mythical pie, making it a popular dessert in GAG recipes.'
      },
      variants: [
        {
          rarity: 'normal',
          name: { ja: 'ノーマルレシピ', en: 'Normal Recipe' },
          ingredients: [
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
            { name: 'カボチャ', quantity: 1, icon: '🎃' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' },
            { name: 'ココナッツ', quantity: 1, icon: '🥥' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'リンゴ', quantity: 1, icon: '🍎' },
            { name: 'カボチャ', quantity: 1, icon: '🎃' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'ココナッツ', quantity: 1, icon: '🥥' },
            { name: 'ビーンストーク', quantity: 1, icon: '🌱' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'カボチャ', quantity: 1, icon: '🎃' },
            { name: 'ボーンブロッサム', quantity: 4, icon: '💀' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: 'これはミシカルパイを作る簡単なレシピです。基本のリンゴ + カボチャの組み合わせは分かりやすく効果的です。',
        en: 'This is a pretty simple recipe that creates mythical pie. The basic apple + pumpkin combination is straightforward and effective.'
      }
    },

    // サンドイッチ
    {
      id: 'sandwich',
      name: { ja: 'サンドイッチ', en: 'Sandwich' },
      category: 'main',
      difficulty: 'medium',
      cookingTime: 6,
      icon: '🥪',
      color: 'orange',
      description: {
        ja: '簡単で分かりやすいサンドイッチ。トマトとトウモロコシの基本レシピで、GAG料理レシピの初心者向けメニューです。',
        en: 'Simple and straightforward sandwich. Basic recipe with tomatoes and corn, perfect for beginners in GAG recipes.'
      },
      variants: [
        {
          rarity: 'normal',
          name: { ja: 'ノーマルレシピ', en: 'Normal Recipe' },
          ingredients: [
            { name: 'トマト', quantity: 2, icon: '🍅' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'カカオ', quantity: 1, icon: '🍫' },
            { name: 'トマト', quantity: 1, icon: '🍅' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'ジャイアントパインコーン', quantity: 2, icon: '🌲' },
            { name: 'トマト', quantity: 1, icon: '🍅' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' },
            { name: 'トマト', quantity: 1, icon: '🍅' },
            { name: 'トウモロコシ', quantity: 1, icon: '🌽' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'トマト', quantity: 1, icon: '🍅' },
            { name: 'バナナ', quantity: 1, icon: '🍌' },
            { name: 'ボーンブロッサム', quantity: 3, icon: '💀' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: 'これは初心者向けの簡単で分かりやすいレシピです。基本レシピはトマトとトウモロコシだけでノーマルランクのサンドイッチが作れます。',
        en: 'This is a simple and straightforward recipe for beginners. The basic recipe creates a normal rarity sandwich with just tomatoes and corn.'
      }
    },

    // ドーナツ
    {
      id: 'donut',
      name: { ja: 'ドーナツ', en: 'Donut' },
      category: 'dessert',
      difficulty: 'hard',
      cookingTime: 9,
      icon: '🍩',
      color: 'pink',
      description: {
        ja: '最も難しいレシピの一つで、最長の調理時間を要するドーナツ。3つの材料が必要で、GAG料理レシピの上級者向けメニューです。',
        en: 'One of the hardest recipes with the longest cooking time. Requires THREE ingredients, making it an advanced menu in GAG recipes.'
      },
      variants: [
        {
          rarity: 'uncommon',
          name: { ja: 'アンコモンレシピ', en: 'Uncommon Recipe' },
          ingredients: [
            { name: 'トウモロコシ', quantity: 2, icon: '🌽' },
            { name: 'スパイクマンゴー', quantity: 1, icon: '🥭' }
          ]
        },
        {
          rarity: 'legendary',
          name: { ja: 'レジェンダリーレシピ', en: 'Legendary Recipe' },
          ingredients: [
            { name: 'ブラッドバナナ', quantity: 1, icon: '🍌' },
            { name: 'ムーンメロン', quantity: 1, icon: '🍈' }
          ]
        },
        {
          rarity: 'mythical',
          name: { ja: 'ミシカルレシピ', en: 'Mythical Recipe' },
          ingredients: [
            { name: 'シュガーアップル', quantity: 1, icon: '🍎' },
            { name: 'トウモロコシ', quantity: 2, icon: '🌽' }
          ]
        },
        {
          rarity: 'divine',
          name: { ja: 'ディバインレシピ', en: 'Divine Recipe' },
          ingredients: [
            { name: 'ボーンブロッサム', quantity: 1, icon: '💀' },
            { name: 'シュガーアップル', quantity: 1, icon: '🍎' },
            { name: 'バナナ', quantity: 1, icon: '🍌' }
          ]
        },
        {
          rarity: 'prismatic',
          name: { ja: 'プリズマティックレシピ', en: 'Prismatic Recipe' },
          ingredients: [
            { name: 'シュガーグレーズ', quantity: 1, icon: '🍯' },
            { name: 'ボーンブロッサム', quantity: 4, icon: '💀' }
          ]
        }
      ],
      availability: 'prismatic',
      tips: {
        ja: 'ドーナツは最も困難なレシピの一つで、最長の調理時間（9分）を要します。基本レシピには3つの材料が必要：トウモロコシ + ブルーベリー + イチゴ。',
        en: 'Donut is one of the hardest recipes with the longest cooking time (9 minutes). Basic recipe requires THREE ingredients: corn + blueberry + strawberry.'
      }
    }
  ],

  // Chris P.の毎日の注文
  chrisPOrders: {
    current: {
      timeSlot: 'now',
      dish: 'pizza',
      reward: '2倍報酬',
      icon: '🍕',
      endTime: '12:00 PM'
    },
    schedule: [
      {
        time: '12:00 PM - 6:00 PM',
        dish: 'sushi',
        reward: 'モチマウスペット',
        icon: '🍣'
      },
      {
        time: '6:00 PM - 12:00 AM',
        dish: 'cake',
        reward: 'グルメエッグ',
        icon: '🎂'
      }
    ]
  },

  // 報酬システム
  rewards: [
    { name: 'シェクル', rarity: 'common', icon: '💰' },
    { name: '5x じょうろ', rarity: 'common', icon: '🚿' },
    { name: '変異スプレー（焦げ）', rarity: 'common', icon: '🔥' },
    { name: 'フォークフェンス', rarity: 'common', icon: '🍴' },
    { name: 'フードクレート', rarity: 'uncommon', icon: '📦' },
    { name: 'リクレイマー', rarity: 'uncommon', icon: '🔧' },
    { name: '3x トウモロコシの種', rarity: 'uncommon', icon: '🌽' },
    { name: 'アドバンススプリンクラー', rarity: 'rare', icon: '💧' },
    { name: 'グルメシードパック', rarity: 'rare', icon: '🎁', special: true },
    { name: 'アーティチョーク', rarity: 'rare', icon: '🥬' },
    { name: 'グルメエッグ', rarity: 'legendary', icon: '🥚', special: true },
    { name: '2x 小さなおもちゃ', rarity: 'legendary', icon: '🧸' },
    { name: '2x 変異スプレー（ハニーグレーズ）', rarity: 'legendary', icon: '🍯' },
    { name: 'プレッツェルカート', rarity: 'mythical', icon: '🥨' },
    { name: 'ミディアムおもちゃ', rarity: 'mythical', icon: '🎮' },
    { name: '2x グルメシードパック', rarity: 'mythical', icon: '🎁' },
    { name: '3x 変異スプレー（フライド）', rarity: 'divine', icon: '🍳' },
    { name: 'ペットシャード（フライド）', rarity: 'divine', icon: '💎', special: true },
    { name: '2x フードクレート', rarity: 'divine', icon: '📦' },
    { name: 'モチマウス', rarity: 'divine', icon: '🐭', special: true },
    { name: 'タコファーン', rarity: 'prismatic', icon: '🌮', special: true },
    { name: '4x グルメシードパック', rarity: 'prismatic', icon: '🎁' },
    { name: '3x グルメエッグ', rarity: 'prismatic', icon: '🥚' },
    { name: 'パンケーキスタック', rarity: 'prismatic', icon: '🥞' }
  ],

  // レア度情報
  rarities: {
    normal: { name: { ja: 'ノーマル', en: 'Normal' }, color: '#6b7280' },
    uncommon: { name: { ja: 'アンコモン', en: 'Uncommon' }, color: '#10b981' },
    rare: { name: { ja: 'レア', en: 'Rare' }, color: '#3b82f6' },
    legendary: { name: { ja: 'レジェンダリー', en: 'Legendary' }, color: '#f59e0b' },
    mythical: { name: { ja: 'ミシカル', en: 'Mythical' }, color: '#ec4899' },
    divine: { name: { ja: 'ディバイン', en: 'Divine' }, color: '#8b5cf6' },
    prismatic: { name: { ja: 'プリズマティック', en: 'Prismatic' }, color: '#ef4444' }
  },

  // 難易度情報
  difficulties: {
    easy: { name: { ja: '簡単', en: 'Easy' }, color: '#10b981', time: '< 5分' },
    medium: { name: { ja: '普通', en: 'Medium' }, color: '#f59e0b', time: '5-7分' },
    hard: { name: { ja: '難しい', en: 'Hard' }, color: '#ef4444', time: '> 7分' }
  },

  // プロのコツ
  proTips: [
    {
      id: 'bigger_plants',
      title: { ja: '大きな植物を使用', en: 'Use Bigger Plants' },
      description: { ja: '巨大または変異した作物は、より高いレア度の料理とより良い報酬を与えます！', en: 'Giant or mutated crops give higher rarity dishes and better rewards!' },
      icon: '🌱'
    },
    {
      id: 'chris_orders',
      title: { ja: 'Chris P.の注文をチェック', en: 'Check Chris P. Orders' },
      description: { ja: '適切なGAG料理レシピを彼に与えて、ボーナス報酬と限定アイテムを獲得しましょう。', en: 'Feed him the right GAG recipes for bonus rewards and exclusive items.' },
      icon: '🐷'
    },
    {
      id: 'prismatic_best',
      title: { ja: 'プリズマティック = 最高', en: 'Prismatic = Best' },
      description: { ja: 'ボーンブロッサムや特別な材料を使って、常にプリズマティックGAG料理レシピを目指しましょう。', en: 'Always aim for Prismatic GAG recipes using Bone Blossom or special ingredients.' },
      icon: '✨'
    },
    {
      id: 'extra_ingredients',
      title: { ja: '余分な材料OK', en: 'Extra Ingredients OK' },
      description: { ja: '空のスロットを任意の果物で埋めても、GAG料理レシピの結果は変わりません。', en: 'Fill empty slots with any fruit - it won\'t change the GAG recipe outcome.' },
      icon: '🍎'
    }
  ]
};

// ユーティリティ関数
window.RecipeData.utils = {
  // IDでレシピを取得
  getRecipeById: (id) => {
    return window.RecipeData.recipes.find(recipe => recipe.id === id);
  },

  // 難易度でフィルター
  getRecipesByDifficulty: (difficulty) => {
    if (difficulty === 'all') return window.RecipeData.recipes;
    return window.RecipeData.recipes.filter(recipe => recipe.difficulty === difficulty);
  },

  // カテゴリでフィルター
  getRecipesByCategory: (category) => {
    if (category === 'all') return window.RecipeData.recipes;
    return window.RecipeData.recipes.filter(recipe => recipe.category === category);
  },

  // 調理時間でフィルター
  getRecipesByTime: (timeFilter) => {
    switch(timeFilter) {
      case 'easy':
        return window.RecipeData.recipes.filter(recipe => recipe.cookingTime < 5);
      case 'medium':
        return window.RecipeData.recipes.filter(recipe => recipe.cookingTime >= 5 && recipe.cookingTime <= 7);
      case 'hard':
        return window.RecipeData.recipes.filter(recipe => recipe.cookingTime > 7);
      default:
        return window.RecipeData.recipes;
    }
  },

  // キーワード検索
  searchRecipes: (keyword) => {
    const searchTerm = keyword.toLowerCase();
    return window.RecipeData.recipes.filter(recipe => {
      const searchableText = [
        recipe.name.ja,
        recipe.name.en,
        recipe.description.ja,
        recipe.description.en,
        ...recipe.variants.map(v => v.ingredients.map(i => i.name)).flat()
      ].join(' ').toLowerCase();
      
      return searchableText.includes(searchTerm);
    });
  }
};