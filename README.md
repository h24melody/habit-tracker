# Habit Tracker

GitHub Pagesに公開するPWAです。外部ライブラリ・データベース不要。記録は localStorage に保存し、JSONでバックアップできます。

## 公開手順
1. GitHubで `habit-tracker` という Public リポジトリを作成します。
2. ZIPを解凍し、このファイルを含む中身をリポジトリ直下へアップロードし、Commit changesを押します。ZIP自体はアップロードしません。
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root) → Save。
4. Pagesの公開URLをSafariで開き、共有 → ホーム画面に追加 → ウェブアプリとして開く → 追加。

## ファイル構成
- index.html: 画面・デザイン・記録処理
- manifest.webmanifest: PWA設定
- sw.js: オフライン起動用キャッシュ
- icon-*.png: アプリアイコン

## 注意
- 公開URLとコードは第三者も閲覧可能。記録は端末内に保存され、共有されません。
- Safariとホーム画面版の記録が分かれる場合があるため、ホーム画面から使い始めてください。
- バックアップJSONは公開リポジトリに置かないでください。復元は既存記録を置換します。
- 項目削除は過去ログも削除。目標変更は過去の達成率にも反映されます。
- オフライン起動は初回オンラインアクセスとキャッシュ完了後。更新時はsw.jsのキャッシュバージョンも変更してください。
- PCでローカル確認するなら、このフォルダで `python -m http.server 8000` を実行し、ブラウザで http://localhost:8000/ を開いてください。
