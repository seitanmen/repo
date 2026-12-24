# Shared tables for iMemEngn

Cheat tables made with iMemEngn that anyone can load from the app. The app
downloads the list (`index.json`) and a table only when the user asks for it.

## What may be sent

- Tables for games and apps that are played alone or offline, and for your own apps.
- Your own work, or work you have permission to share.
- Not accepted: tables for cheating in online or competitive games
  (multiplayer, rankings, anything decided on a server), for getting paid
  content without paying, or files with parts of a game in them.
- Everything in the file becomes public: the names, notes, groups, script and
  dates. Take out anything personal first.

A table can carry a Lua script. The app shows the script and never runs it on
import; it runs only when the user taps **Run Script**. Send scripts that can be
read: no obfuscated or encoded code.

## Exporting the file from the app

1. Open the panel in the game, then **Tools › Cheat Table**.
2. Tap **Export…** › **Share as File (.json)** and save the file.
   Values marked "this session only" are not exported, because their addresses
   change at every launch.
3. If the app was re-signed under another bundle id, set `"bundleID"` in the
   file back to the original one.

## Sending it

By pull request to this repository, with the file at

```
iMemEngn/tables/<bundle id>/<slug>.json
```

- `<bundle id>` is the game's, the same as `"bundleID"` in the file (`A-Z a-z 0-9 . -`).
- `<slug>` is a short name of your choice (`a-z 0-9 -`), such as `offline-gold`.
- 16 MB at most, with a script of 512 KB at most.

You can add `<slug>.meta.json` beside it. Every key is optional:

```json
{
  "app": "The game's name",
  "author": "Your name or handle",
  "note": "What the table does",
  "updated": "2026-01-31"
}
```

Without `"updated"`, the date in the table is used. Don't edit `index.json`:
`python3 tools/build.py` writes it, and stops with the file and the reason when
a table can't be accepted.

---

## 日本語

iMemEngn で作ったチートテーブルを、だれでもアプリから読み込めるように置く場所です。一覧（`index.json`）もテーブルも、ユーザーが操作したときだけアプリがダウンロードします。

### 送ってよいもの

- 1 人で、またはオフラインで遊ぶゲームやアプリ、自分で作ったアプリのテーブル。
- 自分で作ったもの、または共有の許可を得たもの。
- 受け付けないもの: オンラインゲームや対戦・競争のあるゲーム（マルチプレイ、ランキング、サーバー側で判定されるもの）でチートをするためのテーブル、有料コンテンツを支払わずに手に入れるためのテーブル、ゲームのデータの一部を含むファイル。
- 名前・メモ・グループ・スクリプト・日付など、ファイルの中身はすべて公開されます。個人情報は先に消してください。

テーブルには Lua スクリプトを入れられます。アプリはスクリプトの内容を表示し、読み込み時に実行することはありません。実行されるのは、ユーザーが「スクリプトを実行」をタップしたときだけです。スクリプトは読める形で送ってください（難読化やエンコードをしたものは不可）。

### アプリからの書き出し方

1. ゲーム内でパネルを開き、「ツール › チートテーブル」を開きます。
2. 「書き出す…」›「ファイルで共有（.json）」をタップして保存します。「このセッションのみ」の値は、起動のたびにアドレスが変わるため書き出されません。
3. 別のバンドル ID で再署名したアプリの場合は、ファイル内の `"bundleID"` を元の ID に戻してください。

### 送り方

このリポジトリへのプルリクエストで、次の場所にファイルを追加してください。

```
iMemEngn/tables/<バンドル ID>/<スラッグ>.json
```

- `<バンドル ID>` はゲームのもので、ファイル内の `"bundleID"` と同じにします（`A-Z a-z 0-9 . -`）。
- `<スラッグ>` は自由に決める短い名前です（`a-z 0-9 -`）。例: `offline-gold`
- 16 MB まで。スクリプトは 512 KB までです。

隣に `<スラッグ>.meta.json` を置くと、ゲーム名（`app`）、作者（`author`）、説明（`note`）、更新日（`updated`、`YYYY-MM-DD`）を付けられます。どれも省略できます（例は上の英語版）。`updated` を省略すると、テーブル内の日付を使います。`index.json` は `python3 tools/build.py` が生成するので編集しないでください。受け付けられないテーブルがあると、ファイル名と理由を表示して止まります。
