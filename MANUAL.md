# 大学別クイズ大会 得点率表示システム

このシステムは、Google Formsで集めた回答データを大学別に集計し、ランキングとグラフで表示するWebサイトを構築するためのキットです。

## フォルダ構成
- `backend/`: 集計ロジック、GAS用コード、ローカルテスト用サーバー
- `frontend/`: ランキング表示用Webサイト (HTML/CSS/JS)

## セットアップ手順

### 1. Google Forms & Sheets の準備
1. クイズ大会用のGoogle Formを作成します。
   - 質問項目に「大学名」を含めてください。
   - フォームの回答先としてGoogleスプレッドシートを指定します。

### 2. Google Apps Script (GAS) の設定
1. 回答先のスプレッドシートを開き、「拡張機能」メニューから「Apps Script」を選択します。
2. 開いたエディタにある `Code.gs` の中身を削除し、このリポジトリの `backend/Code.js` の内容をコピー＆ペーストします。
3. 続けて、`backend/logic.js` の内容をコピーし、同じファイル（`Code.gs`）の末尾に追記するか、スクリプトファイルを追加して貼り付けます。
   - **注意**: `logic.js` の末尾にある `module.exports` のブロックはGASでは不要なので削除しても構いませんが、そのままでも動作には影響しません（`typeof module` チェックがあるため）。
4. コード内の `CORRECT_ANSWERS` 配列を、実際のクイズの正解に合わせて修正します。
   - 例: `const CORRECT_ANSWERS = ["東京", "りんご", "3"];`
5. `getQuizData` 関数内のデータ取得ロジック（列のインデックスなど）を、実際のスプレッドシートのレイアウトに合わせて調整します。
   - デフォルトでは、2列目（インデックス1）が大学名、3列目以降が回答と想定しています。

### 3. Web APIとして公開
1. Apps Scriptエディタ右上の「デプロイ」ボタン -> 「新しいデプロイ」をクリックします。
2. 「種類の選択」歯車アイコン -> 「ウェブアプリ」を選択します。
3. 設定項目:
   - **説明**: 任意（例: API v1）
   - **次のユーザーとして実行**: 「自分」
   - **アクセスできるユーザー**: **「全員」** (これを選択しないと、Webサイトからデータを取得できません)
4. 「デプロイ」をクリックし、発行された **ウェブアプリ URL** （`https://script.google.com/macros/s/.../exec`）をコピーします。

### 4. フロントエンドの設定
1. `frontend/script.js` を開きます。
2. 先頭の `const API_URL` の値を、先ほどコピーしたウェブアプリ URL に書き換えます。
   ```javascript
   const API_URL = 'https://script.google.com/macros/s/xxxxxxxxxxxxxxxxx/exec';
   ```
3. `frontend` フォルダの中身 (`index.html`, `style.css`, `script.js`) を、GitHub Pages や Netlify、Vercel などの静的サイトホスティングサービスにアップロードします。

## ローカルでのテスト方法 (開発者向け)

Node.js がインストールされている環境で、バックエンドのロジックやUIをテストできます。

1. モックサーバーの起動:
   ```bash
   node backend/server.js
   ```
   `http://localhost:3000/api/scores` でモックデータに基づいた集計結果が返されます。

2. テスト用データの編集:
   `backend/mock_data.json` を編集することで、様々な集計パターンをテストできます。

3. フロントエンドの確認:
   VS Codeの「Live Server」拡張機能などを使って `frontend/index.html` を開くと、ローカルサーバーのAPI（`localhost:3000`）からデータを取得して表示します。
