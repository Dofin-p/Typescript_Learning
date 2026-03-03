# vite-project

Vite + TypeScript の学習用プロジェクト。

## ディレクトリ構造

```
vite-project/
├── index.html          # エントリーポイントの HTML
├── package.json        # プロジェクト設定・依存関係・スクリプト定義
├── package-lock.json   # npm が生成する依存関係のロックファイル
├── tsconfig.json       # TypeScript コンパイラの設定
├── .gitignore          # Git 管理から除外するファイルの定義
├── public/
│   └── vite.svg        # Vite のロゴ画像（静的アセット）
└── src/
    ├── main.ts         # アプリのエントリーポイント
    ├── counter.ts      # カウンターのロジック
    ├── test.ts         # TypeScript 構文を試す学習用ファイル
    ├── style.css       # グローバルスタイル
    └── typescript.svg  # TypeScript のロゴ画像
```

## 各ファイルの役割

### ルート

| ファイル | 役割 |
|---|---|
| `index.html` | ブラウザが最初に読み込む HTML。`<div id="app">` を持ち、`src/main.ts` をモジュールとして読み込む |
| `package.json` | プロジェクト名・バージョン・依存パッケージ（vite, typescript）・npm スクリプトを定義する |
| `package-lock.json` | npm install 時に生成される、依存パッケージのバージョンを固定するロックファイル |
| `tsconfig.json` | TypeScript のコンパイル設定。`strict: true` で厳格な型チェックを有効化。`noEmit: true` のため JS の出力は Vite が担う |
| `.gitignore` | `node_modules`、`dist` などを Git 管理から除外する設定 |

### `public/`

| ファイル | 役割 |
|---|---|
| `vite.svg` | Vite のロゴ画像。`index.html` のファビコンおよび `main.ts` 内のリンクで使用 |

### `src/`

| ファイル | 役割 |
|---|---|
| `main.ts` | アプリのエントリーポイント。`#app` に HTML を挿入し、`setupCounter` と `test` を呼び出す |
| `counter.ts` | `setupCounter` 関数をエクスポート。ボタンのクリックイベントでカウンターをインクリメントする |
| `test.ts` | TypeScript の学習用ファイル。基本型・Union 型・interface・class・ジェネリクスなどを試したコード（大部分はコメントアウト済み）が書かれている |
| `style.css` | アプリ全体のグローバルスタイル。ライト/ダークのカラースキーム、ボタン・リンクのスタイルを定義する |
| `typescript.svg` | TypeScript のロゴ画像。`main.ts` 内のリンクで使用 |

## npm スクリプト

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバーを起動する（Vite） |
| `npm run build` | TypeScript の型チェック後、本番用にビルドする（`tsc && vite build`） |
| `npm run preview` | `build` で生成した成果物をローカルでプレビューする |
