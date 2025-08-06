# 🍪 GAG料理レシピ - ローカルサーバー起動ガイド

## 🚨 問題の解決方法

### 問題1: CORS エラー
```
Access to internal resource at 'file:///D:/manifest.json' from origin 'null' has been blocked by CORS policy
```

### 問題2: Favicon が表示されない
```
GET file:///D:/assets/images/favicon.svg net::ERR_FILE_NOT_FOUND
```

## ✅ 解決策：ローカルHTTPサーバーを使用

### 方法1: Node.js サーバー（推奨）
```bash
# Node.js がインストールされている場合
start-node-server.bat をダブルクリック
```

### 方法2: Python サーバー
```bash
# Python がインストールされている場合
start-server.bat をダブルクリック
```

### 方法3: 手動でサーバー起動

#### Node.js の場合:
```bash
node server.js
```

#### Python の場合:
```bash
python server.py
```

## 🌐 アクセス方法

サーバー起動後、ブラウザで以下のURLにアクセス：

- **メインサイト**: http://localhost:8000
- **ロゴテスト**: http://localhost:8000/logo-test.html

## 🔧 技術的な修正内容

### 1. Favicon の修正
- SVG ファイルパスの問題を解決
- Data URL を使用したインライン favicon
- 複数形式の favicon 対応

### 2. CORS 問題の解決
- ローカル HTTP サーバーで提供
- 適切な MIME タイプ設定
- Cross-Origin ヘッダーの追加

### 3. ファイルパスの修正
- 絶対パス（/assets/...）から相対パス（assets/...）に変更
- manifest.json のパス修正

## 📁 ファイル構造
```
gag-recipes.com/
├── index.html              # メインページ
├── logo-test.html          # ロゴテストページ
├── manifest.json           # PWA manifest
├── server.js               # Node.js サーバー
├── server.py               # Python サーバー
├── start-node-server.bat   # Node.js 起動スクリプト
├── start-server.bat        # Python 起動スクリプト
├── assets/
│   ├── images/
│   │   ├── logo.svg        # メインロゴ
│   │   ├── favicon.svg     # ファビコン
│   │   ├── apple-touch-icon.svg
│   │   └── og-image.svg    # SNS 共有画像
│   ├── css/               # スタイルシート
│   └── js/                # JavaScript ファイル
```

## 🚀 起動手順

1. **いずれかの起動スクリプトをダブルクリック**:
   - `start-node-server.bat` (Node.js 推奨)
   - `start-server.bat` (Python)

2. **ブラウザが自動で開きます**
   - 開かない場合は手動で http://localhost:8000 にアクセス

3. **ロゴとファビコンが正しく表示されることを確認**

## ✅ 確認ポイント

- [ ] ブラウザタブにクッキーのファビコンが表示される
- [ ] ナビゲーションバーにロゴが表示される
- [ ] フッターにロゴが表示される
- [ ] CORS エラーが発生しない
- [ ] すべてのリソースが正常に読み込まれる

## 🔍 トラブルシューティング

### ポート 8000 が使用中の場合
```bash
# サーバーファイルの PORT 変数を変更
const PORT = 8001; // または他の空いているポート
```

### Node.js/Python がインストールされていない場合
1. **Node.js**: https://nodejs.org からダウンロード
2. **Python**: https://python.org からダウンロード

### それでも問題が解決しない場合
1. ブラウザのキャッシュをクリア
2. プライベート/シークレットモードで試行
3. 別のブラウザで試行

## 📞 サポート

問題が解決しない場合は、以下の情報と共にお知らせください：
- 使用OS
- ブラウザの種類とバージョン
- エラーメッセージの全文
- 実行したコマンド

---
🍪 **GAG Recipes Japan** - 美味しい料理で楽しいゲーム体験を！