"""THE TINKER の8体をまとめてベイク＆書き出しする（Blender ではなく普通の Python で実行）。

使い方（リポジトリのフォルダで）:
  python tools/bake_all.py "C:\\Users\\...\\OneDrive\\...\\卓展2026\\Takuten2026_TheTinker_AllCaracters_Rigged_v2\\Character"
  オプション:
    --blender "C:\\Program Files\\Blender Foundation\\Blender 4.2\\blender.exe"  （PATH に無いとき）
    --size 2048        ベイク画像のサイズ
    --only yudy,raz    一部だけやり直す
    --use raz=パス.blend  候補が複数あるキャラの .blend を指定（何度でも書ける）
    --dry-run          どの .blend を使うか表示するだけ

やること:
  - フォルダ（サブフォルダ含む）から、ファイル名にキャラ名を含む .blend を1体1つ探す
    （_web.blend・.blend1 などのバックアップは除外）
  - 1体ずつ blender -b 元.blend --python tools/bake_export.py -- --out models/<file>.glb を実行
  - 最後に成功・失敗・注意の一覧を出す
元の .blend は bake_export.py が開くだけで、上書きはしない。
"""
import argparse
import glob
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# script.js の TINKER と同じ並び・ファイル名
CHARS = ["lunny", "yudy", "amber", "charoa", "chura", "4ngel", "opside", "raz"]


def find_blender(given):
    if given:
        return given
    hit = shutil.which("blender")
    if hit:
        return hit
    pats = [r"C:\Program Files\Blender Foundation\Blender*\blender.exe",
            "/Applications/Blender.app/Contents/MacOS/Blender"]
    for p in pats:
        found = sorted(glob.glob(p))
        if found:
            return found[-1]  # いちばん新しいバージョン
    sys.exit("Blender が見つかりません。--blender でパスを指定してください")


def find_blends(folder):
    blends = [p for p in glob.glob(os.path.join(folder, "**", "*.blend"), recursive=True)
              if not os.path.splitext(os.path.basename(p))[0].lower().endswith("_web")]
    table = {}
    for c in CHARS:
        hits = [p for p in blends if c in os.path.basename(p).lower()]
        table[c] = hits
    return table


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("folder", help="キャラの .blend が入っている Character フォルダ")
    ap.add_argument("--blender")
    ap.add_argument("--size", default="2048")
    ap.add_argument("--only", help="カンマ区切り（例: yudy,raz）")
    ap.add_argument("--use", action="append", default=[], help="キャラ=パス.blend")
    ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    if not os.path.isdir(a.folder):
        sys.exit("フォルダがありません: " + a.folder)
    targets = CHARS if not a.only else [c.strip().lower() for c in a.only.split(",")]
    bad = [c for c in targets if c not in CHARS]
    if bad:
        sys.exit("知らないキャラ名: " + ", ".join(bad) + "（使えるのは " + ", ".join(CHARS) + "）")

    table = find_blends(a.folder)
    for u in a.use:
        c, _, path = u.partition("=")
        if c.lower() not in CHARS or not os.path.isfile(path):
            sys.exit("--use の指定がおかしいです: " + u)
        table[c.lower()] = [path]
    plan, problems = [], []
    for c in targets:
        hits = table[c]
        if len(hits) == 1:
            plan.append((c, hits[0]))
            print(f"{c:7s} ← {hits[0]}")
        elif not hits:
            problems.append(f"{c}: ファイル名に「{c}」を含む .blend が見つかりません")
        else:
            problems.append(f"{c}: 候補が複数あります → " + " / ".join(hits))
    for p in problems:
        print("！", p)
    if a.dry_run:
        return
    if problems and not plan:
        sys.exit(1)

    blender = find_blender(a.blender)
    script = os.path.join(ROOT, "tools", "bake_export.py")
    os.makedirs(os.path.join(ROOT, "models"), exist_ok=True)
    done, failed, notes = [], [], []
    for c, blend in plan:
        out = os.path.join(ROOT, "models", c + ".glb")
        print(f"\n==== {c} ====")
        if os.path.exists(out):
            os.remove(out)  # 前回の glb を成功と見間違えないように
        cmd = [blender, "-b", blend, "--python-exit-code", "1", "--python", script, "--", "--out", out, "--size", a.size]
        r = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                           text=True, encoding="utf-8", errors="replace")
        print(r.stdout[-4000:])
        if r.returncode == 0 and os.path.exists(out):
            done.append(c)
            notes += [f"{c}: {l.strip()}" for l in r.stdout.splitlines() if l.startswith("注意:")]
        else:
            failed.append(c)

    print("\n==== まとめ ====")
    print("できた:", ", ".join(done) or "なし")
    print("失敗:", ", ".join(failed) or "なし")
    for p in problems:
        print("見つからず:", p)
    for n in notes:
        print(n)
    sys.exit(1 if failed or problems else 0)


if __name__ == "__main__":
    main()
