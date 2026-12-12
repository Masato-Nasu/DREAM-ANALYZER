# DREAM ANALYZER

**深層心理夢占い** — 夢を記録し、人物・場所・出来事・感情から心の奥にあるものを読み解くBYOK型PWAです。

<p align="center">
  <a href="https://masato-dream-analyzer.pages.dev/"><strong>PWAを開く</strong></a>
</p>

<p align="center">
  <img src="screenshot.png" width="900" alt="DREAM ANALYZER">
</p>

## Features

- 夢の内容、目覚めたときの感情、最近の状況を入力
- 複数の心理学的な見方を内部で比較し、一つの読み解きとして表示
- 初診後の質問に一度回答し、初診を残したまま再診断を表示
- 過去の夢をブラウザ内に保存
- AIが関連する過去の夢を選択し、複数の夢を時系列で分析
- 夢・分析結果・自由連想をJSONで書き出し
- OpenAI APIキーを保存しないBYOK方式
- ホーム画面へのインストールとオフライン起動に対応

## PWA

**起動URL:** https://masato-dream-analyzer.pages.dev/

対応ブラウザで上記URLを開き、ブラウザメニューの「アプリをインストール」または「ホーム画面に追加」を選択してください。

- Android / Chrome: メニュー →「アプリをインストール」
- iPhone / Safari: 共有 →「ホーム画面に追加」
- PC / Chrome・Edge: アドレスバー右側のインストールアイコン

旧版で保存した記録は旧URLを開いたブラウザに残ります。旧版の「記録を書き出す」からJSONを保存できます。

## Privacy

夢と分析結果はブラウザのローカルストレージに保存されます。APIキーは保存しません。ブラウザデータを削除すると記録も消えるため、必要に応じてJSONを書き出してください。

## Notes

本アプリは医療診断、心理療法、未来予測を行うものではありません。結果は、自分の経験や感情を振り返るための探索的な読み解きです。

## Development

```bash
npm install
npm run dev
```

## License

© 2026 MASATO LAB

## Privacy maintenance (2026-12-12)

AI analysis explicitly confirms the categories of information sent to OpenAI. Automatic selection sends up to 30 recent entries (dream text, dates, motifs); series analysis sends selected entries and their summaries. The API request sets `store: false` to disable Responses API response storage, not to guarantee zero provider retention. No API key is stored. Local dream records and exported JSON are not encrypted; use a private device and avoid identifiable details when submitting dreams. Existing records are not migrated or deleted.
