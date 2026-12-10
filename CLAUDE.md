このフォルダは私（小林純平、3DCGを学ぶ大学3年生）のポートフォリオHPです。
GitHub Pages（https://chiffonoff.github.io）で公開しています。リポジトリは chiffonoff/chiffonoff.github.io（main ブランチがそのまま公開される）。

デザインはもう決まっています：
- 配色：赤 #c32f35、こげ茶 #3f2327、クリーム #f4eae7
- 斜めにした太い英字（Anton）、方眼紙のマス目、マウスに反応する網点
- ローディング画面 → タイトル画面（右に3Dのパッケージ）→「PRESS START」で作品一覧へ

見た目を大きく変えるときは、先に何をどう変えるか聞いてから作業してください。

## 引き継ぎメモ（2026-12-10 時点）

Mac とデスクトップの2台で作業します。作業を始める前に GitHub の最新を取り込み（git pull）、終わったらコミットして GitHub に送って（git push）ください。私はターミナル操作に慣れていないので、git の操作はそちらでやってください。

### ファイル構成
- index.html：トップだけ（ローディング → タイトル画面＋3Dパッケージ）。ローディングは同じタブで1回だけ出す（sessionStorage）
- main.html：ABOUT・WORKS・CONTACT を1ページにまとめたもの
- style.css / script.js：2ページ共通。作品データ（WORKS）、ツールカード（ITEMS）、送り先（CONTACT_TO）、SNSリンク（SNS）は script.js の先頭近く
- transition.js：ページ移動の演出
- model.glb：パッケージの中の3Dモデル（index.html と同じ階層）。file:// で開くと fetch できず表示されないので、確認はローカルサーバー（python3 -m http.server 8123）で
- img/：作品画像（webp）。作品データの 'images/xxx.jpg' は自動で img/xxx.webp に読み替えている

### 決まったこと
- フォントは変えない（Anton ＋ Rajdhani ＋ Dela Gothic One ＋ Noto Sans JP のまま）
- トップの名前：大きく斜めの「shek」（小文字）＋その下に小さく「JUNPEI KOBAYASHI」
- トップの背景写真は開くたびにランダム。パソコンは横長の作品、スマホは縦長の作品から選ぶ。赤のグラデーションは左端と下端だけ、ゆらゆら動く網点は左の赤い部分だけ
- ページ移動の演出は行き先ごとに違う：WORKS＝斜めワイプ（行き先名が出る）、ABOUT＝網点、CONTACT＝方眼マス、トップへ戻る＝斜めワイプ「TITLE」
- main.html をスクロールすると、前のセクションの色の方眼マスがパラパラ消えて次の背景色になる（背景だけ。文字や作品は隠さない）。ページ末尾でちゃんと終わるようにしてある
- CONTACT の下に INSTAGRAM・X・BOOTH のリンク（script.js の SNS）
- 消したもの（戻さない）：トップの「NOW SHOWING／作品タイトル」、トップのボタン下の日本語説明、各見出し右の日本語（わたしについて／作品／おたより）、ツールカードの説明欄と「何作品に使用」、ABOUT の TEAM WORKS と STAGE、作品サムネイル上の半透明の作品名

### 外部サービス
- お問い合わせ：FormSubmit（送り先は script.js の CONTACT_TO）。有効化は送信元のサイトごとに1回必要。localhost:8123 は有効化済み。chiffonoff.github.io からはまだ（公開ページから1回送ると有効化メールが届く）
- 閲覧数：GoatCounter（https://shek.goatcounter.com）。index.html と main.html の head に計測コードあり。localhost では数えない

### 残っていること
- 公開ページのフォームの有効化（上記）
- 必要なら CONTACT_TO を FormSubmit のランダムな文字列に差し替えて、アドレスをソースから隠す（まだ私が決めていない）
