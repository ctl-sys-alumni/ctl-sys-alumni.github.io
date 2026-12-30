# 制御・システム待兼会（旧称 制御・システム同窓会）サイト

Hugo（extended v0.145.0、テーマ無し）。`main` に push すると GitHub Actions が GitHub Pages に公開する。
2026-12 に Jimdo（control-systems.jimdofree.com）から移行。

## 更新のしかた

- **お知らせ**: `content/news/YYYY-MM-DD-slug/index.md` を作る。同じフォルダに画像と PDF を置く
  - `image: image.jpg` と `imageAlt` … 記事の写真。人物の肖像は `portrait: true`（右寄せの小さい表示）
  - `photo-01.jpg`, `photo-02.jpg` … 置くだけで写真一覧になる
  - `files: [{file: xxx.pdf, label: 表示名}]` … 添付ファイル
  - トップで大きく出るのは `image` のある最新の記事。画像のない記事は右の一覧に並ぶ
  - 日付の代わりに文字を出すときは `dateLabel`
  - 日時や場所は定義リスト（`日時` の次の行に `: 内容`）で書く
- **役員** `data/officers.yaml`、**学年幹事と最新の期** `data/classes.yaml`、**研究室と系譜図** `data/labs.yaml`、**連絡先** `data/contact.yaml`
- **CSS** は `assets/css/main.css` の 1 ファイル。色と書体は先頭の変数で変える

## 決めごと

- 名称は `hugo.yaml` の `title`、旧称は `params.formerName`。2026-12 に改称。過去のお知らせ記事の名称は当時のまま変えない
- 卒業生・修了生と教職員として在籍した人は、手続きなしで全員が会員（2026-12 決定）。「入会」の案内は置かず、連絡先の登録は任意とする
- 個人のメールアドレスは載せない。移行時に、終了した行事の返信先や出欠票、幹事名簿の画像 5 点、第9回関東支部の案内 PDF（個人アドレス入り）を外した
- 研究室一覧にはご逝去を書かない。訃報は、大学・学会の公表かご遺族の了承がある場合に「お知らせ」で扱う（2026-12 決定）
- `material/` は作業資料。gitignore 済みで公開しない
- 独自ドメインを使う場合は、DNS を向ける前に GitHub でドメインの所有権を検証する

## 確認

`hugo server --port 1316`
