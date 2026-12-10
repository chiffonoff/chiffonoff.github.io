このフォルダは私（小林純平、3DCGを学ぶ大学3年生）のポートフォリオHPです。
GitHub Pages（https://chiffonoff.github.io）で公開しています。リポジトリは chiffonoff/chiffonoff.github.io（main ブランチがそのまま公開される）。

デザインはもう決まっています：
- 配色：赤 #c32f35、こげ茶 #3f2327、クリーム #f4eae7
- 斜めにした太い英字（Anton）、方眼紙のマス目、マウスに反応する網点
- ローディング画面 → タイトル画面（右に3Dのパッケージ）→「PRESS START」で作品一覧へ

見た目を大きく変えるときは、先に何をどう変えるか聞いてから作業してください。

## 引き継ぎメモ（2026-12-10 時点）

メインの作業場所はデスクトップ（Windows）のパソコンです。Mac でも作業することがあります。作業を始める前に GitHub の最新を取り込み（git pull）、終わったらコミットして GitHub に送って（git push）ください。私はターミナル操作に慣れていないので、git の操作はそちらでやってください。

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
- ABOUT の写真は会場で撮った全身の写真（img/me.webp）。全身が入るよう枠は縦長 2:3
- WORKS から外した作品（戻さない）：「THE TINKER キャラクター・小物」「TRUMP」「Other Works」
- 消したもの（戻さない）：トップの「NOW SHOWING／作品タイトル」、トップのボタン下の日本語説明、各見出し右の日本語（わたしについて／作品／おたより）、ツールカードの説明欄と「何作品に使用」、ABOUT の TEAM WORKS と STAGE、作品サムネイル上の半透明の作品名

### 外部サービス
- お問い合わせ：FormSubmit（送り先は script.js の CONTACT_TO）。有効化は送信元のサイトごとに1回必要。localhost:8123 は有効化済み。chiffonoff.github.io からはまだ（公開ページから1回送ると有効化メールが届く）
- 閲覧数：GoatCounter（https://shek.goatcounter.com）。index.html と main.html の head に計測コードあり。localhost では数えない

### 残っていること
- **3Dモデルを THE TINKER のキャラ8体にする（次にやること）**
  - 元データ：デスクトップの OneDrive にある「卓展2026」フォルダの中の Takuten2026_TheTinker_AllCaracters_Rigged_v2\Character（キャラ1体ずつ別の .blend、リグ付き）
  - 色を Blender のノードで作っているので、そのまま glb に書き出すと色が消える（今の model.glb は手足が白、缶がほぼ黒になっている）。ノードの見た目を画像テクスチャにベイクしてから書き出す
  - 元の .blend は絶対に上書きしない。ベイク用は別名のコピー（例：○○_web.blend）を作ってそこで作業し、元のノードはあとから触れるように残す
  - 書き出した glb はこのリポジトリの models/ に置く。トップを開くたびに8体から1体をランダムで表示し、パッケージのキャラ名（今は「YUDY」固定）も表示中のキャラに合わせる。読み込めなかったときは今の model.glb を出す
  - Blender はコマンドラインから動かせる（blender -b ファイル.blend --python スクリプト.py）。書き出し後はローカルサーバーで表示と色を確認してから push
  - 【2026-12-10 済】サイト側：script.js の TINKER（8体の名前とファイル名）から開くたびに1体選び、models/<file>.glb を読む。キャラ名も切り替わる。読めなければ model.glb と「YUDY」に戻る（models/ が空の今はいつも YUDY）
  - 【2026-12-10 済】ベイク用スクリプト tools/bake_export.py（ダミーのリグ付きモデルで動作確認済み。本物の .blend ではまだ）
    - 使い方：blender -b 元の.blend --python tools/bake_export.py -- --out models/yudy.glb
    - 元の .blend は開くだけ。同じフォルダに ○○_web.blend（元ノードはつながずに残す）と ○○_web_bake.png を作る
    - サイトの three.js (r128) は2番目の UV を使えないので、glb はベイク用 UV（BakeUV）だけで書き出す。今の model.glb の色が崩れている原因の一つもこれ
    - 「注意：色の元が見つからず」と出たマテリアルは、ノードグループ等でたどれなかったもの。見た目を確認して必要ならスクリプトを直す
  - 【2026-12-10 済】8体まとめて実行するスクリプト tools/bake_all.py（偽の Blender で動作確認済み。本物ではまだ）
    - 使い方：python tools/bake_all.py "…\Takuten2026_TheTinker_AllCaracters_Rigged_v2\Character"（まず --dry-run でどの .blend を使うか確認）
    - ファイル名にキャラ名（lunny, yudy …）を含む .blend を探す。候補が複数なら --use raz=パス.blend で指定。Blender が PATH に無ければ --blender で指定
    - 最後に「できた／失敗／見つからず／注意」の一覧が出る。一部だけやり直すときは --only yudy,raz
  - 次：デスクトップで bake_all.py を実行 → ローカルサーバーで色を確認 → models/ を push
  - クラウドのセッションからはデスクトップのファイルに届かないので、この作業はデスクトップの Claude（Claude Desktop アプリ）でやる
- 公開ページのフォームの有効化（上記）
- 必要なら CONTACT_TO を FormSubmit のランダムな文字列に差し替えて、アドレスをソースから隠す（まだ私が決めていない）
