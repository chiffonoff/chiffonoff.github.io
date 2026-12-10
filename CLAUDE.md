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
- models/：パッケージの中の3Dモデル。THE TINKER の8体（4ngel・amber・charoa・chura・lunny・opside・raz・yudy の .glb）。トップを開くたびに1体をランダムで出し、パッケージのキャラ名もそれに合わせる。パッケージの下の◀▶で切り替えられる（script.js の CHARS）
- model.glb：models/ が読めなかったときの予備（旧 YUDY、色が欠けている版）。file:// で開くと fetch できず表示されないので、確認はローカルサーバー（python3 -m http.server 8123）で
- tools/bake_web.py：3Dモデルの書き出しスクリプト（下の「3Dモデルの作り方」）
- img/：作品画像（webp）。作品データの 'images/xxx.jpg' は自動で img/xxx.webp に読み替えている

### 決まったこと
- フォントは変えない（Anton ＋ Rajdhani ＋ Dela Gothic One ＋ Noto Sans JP のまま）
- トップの名前：大きく斜めの「shek」（小文字）＋その下に小さく「JUNPEI KOBAYASHI」
- トップの背景写真は開くたびにランダム。パソコンは横長の作品、スマホは縦長の作品から選ぶ。赤のグラデーションは左端と下端だけ、ゆらゆら動く網点は左の赤い部分だけ
- ページ移動の演出は行き先ごとに違う：WORKS＝斜めワイプ（行き先名が出る）、ABOUT＝網点、CONTACT＝方眼マス、トップへ戻る＝斜めワイプ「TITLE」
- main.html をスクロールすると、前のセクションの色の方眼マスがパラパラ消えて次の背景色になる（背景だけ。文字や作品は隠さない）。ページ末尾でちゃんと終わるようにしてある
- CONTACT の下に INSTAGRAM・X・BOOTH のリンク（script.js の SNS）
- 配色はキャラごとに変わる（今の赤・こげ茶・クリームは YUDY の配色）。8体の3色は transition.js の先頭の TINKER。トップは開くたびにランダム、◀▶で変えるとサイト全体の色も変わる。main.html は最後に選んだキャラの色（localStorage）。style.css の色は var(--red) などの変数経由にしてある
- トップのパッケージ（窓）は傾けずに水平。キャラは自動で回転し、マウスで少し傾く（ドラッグで回せる）
- ABOUT の写真は会場で撮った全身の写真（img/me.webp）。全身が入るよう枠は縦長 2:3
- WORKS から外した作品（戻さない）：「THE TINKER キャラクター・小物」「TRUMP」「Other Works」
- 消したもの（戻さない）：トップの「NOW SHOWING／作品タイトル」、トップのボタン下の日本語説明、各見出し右の日本語（わたしについて／作品／おたより）、ツールカードの説明欄と「何作品に使用」、ABOUT の TEAM WORKS と STAGE、作品サムネイル上の半透明の作品名

### 外部サービス
- お問い合わせ：FormSubmit（送り先は script.js の CONTACT_TO）。CONTACT_TO は Gmail アドレスではなく FormSubmit のランダム文字列（2026-12-10 に差し替え。アドレスをソースに出さないため）。有効化は送信元のサイトごとに1回必要。localhost:8123 は有効化済み。chiffonoff.github.io も 2026-12-10 に有効化メールを処理した
- 安全対策：フォームにボットよけの見えない欄（_honey）。three.js などCDNのスクリプトには integrity（改ざんチェック）付き。CDNのバージョンを変えるときは integrity も作り直す。CLAUDE.md と tools/ は _config.yml で公開サイトから外している（GitHub のリポジトリでは見える）
- 閲覧数：GoatCounter（https://shek.goatcounter.com）。index.html と main.html の head に計測コードあり。localhost では数えない

### 3Dモデルの作り方（2026-12-10 に8体とも作成済み）
- 元データ：デスクトップの C:\Users\Admin\Documents\卓展2026\Takuten2026_TheTinker_AllCaracters_Rigged_v2\Takuten2026_TheTinker_AllCaracters_Rigged_v2\Character の ○○_Rigged.blend（テクスチャは .blend に埋め込み済み）
- 元の .blend は絶対に上書きしない。スクリプトは開いた直後に同じフォルダへ ○○_web.blend として別名保存し、以降はそちらだけ保存する。元のマテリアルも _web.blend の中に手つかずで残る
- やっていること：見えている部品をポーズ・モディファイア適用済みで1つにまとめ、新しいUVを作り、Cycles で色（ディフューズの色）・発光・粗さ・金属度を 1024px の画像にベイク → JPEG 入りの glb に書き出し（リグ・アニメなし、Tポーズ）
- 素体（と目）は焼き込まない。「レイヤーウェイト(Facing) → カラーランプ」のマテリアルは、ランプの色・位置・Blend・発光の強さを glb のマテリアルに tinker_ramp として入れ、script.js の ramp() がブラウザで同じ計算をして塗る（回すと縁の色が変わる）。ノイズの凸凹は再現していない
- それ以外のマテリアルにあるレイヤーウェイトは、焼き込みのとき Facing=0.4 / Fresnel=0.3 の固定値にしている
- 金属度と粗さもベイクして glb に入れている（1枚の画像：G=粗さ、B=金属度）。金属は周りが映らないと黒くなるので、トップの3D表示に部屋の映り込み（three.js の RoomEnvironment）を入れてある
- 作り直すとき：`"C:\Program Files\Blender Foundation\Blender 5.1\blender.exe" -b <○○_Rigged.blend> --python tools/bake_web.py -- models/<名前>.glb 1024`

### 残っていること
- 公開ページ（chiffonoff.github.io）から送って、本文が https://chiffonoff.github.io/... の「HPからのおたより」が Gmail に届くか確認する
