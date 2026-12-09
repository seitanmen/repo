# seitanmen's Repo

An apt repository for jailbroken iOS, served with GitHub Pages.

**Source URL:** `https://seitanmen.github.io/repo/`

[Add to Sileo](sileo://source/https://seitanmen.github.io/repo/) ·
[Web page](https://seitanmen.github.io/repo/)

## Packages

| Package | Builds |
| --- | --- |
| iMemEngn — in-app memory editor and game tools (beta) | rootless (`iphoneos-arm64`), rootful (`iphoneos-arm`), roothide (`iphoneos-arm64e`) |

For jailbroken iOS 16 and later; the rootless build is the main one. The rootful build for older iOS versions has not been tested on a device yet.

Without a jailbreak, iMemEngn works up to the latest iOS by injecting it into a game's IPA. The files are in `downloads/` (not in the apt index) and the step-by-step guides are in `guides/`.

## Updating the repo

1. Put the new `.deb` files in `debs/` and remove the ones you no longer
   want to offer.
2. If a package is new, add it to `PACKAGES_META` in `tools/build.py`.
3. Rebuild the index:

   ```sh
   python3 tools/build.py
   ```

   This writes `Packages` (plain, `.gz`, `.bz2`, `.xz`, and `.zst` when
   `zstd` is installed), `Release`, the depictions and the package list
   `list/index.html`. The root `index.html` is the hand-written product
   page (`assets/site.css`, `assets/site.js`, screens in `assets/site/`)
   and is not generated.
4. Commit and push. GitHub Pages serves the `main` branch root.

`tools/make_icons.py` redraws `CydiaIcon.png`, the package icon and the
Sileo header (needs Pillow).

The injection guides: `tools/make_guides.py <captures-dir>` marks up the
screenshots into `assets/guides/` (Sideloadly's window shots get the Apple ID,
device name/UDID and local paths pixelated by `MASKS`), and `tools/guide_pages.py` writes
`guides/<tool>/index.html`.

---

## 日本語

脱獄 iOS 向けの apt リポジトリです。GitHub Pages で配信しています。

- Sileo などに `https://seitanmen.github.io/repo/` を追加してください。
- iMemEngn はベータ版です。脱獄環境は iOS 16 以降が対象で、古い iOS 向けの rootful 版は実機での動作が未確認です。
- 非脱獄環境では、ゲームの IPA に注入して最新の iOS まで使えます（そのゲームの中だけで動作）。注入用ファイルは `downloads/`（apt の索引には含めない）、画像付き手順は `guides/` にあります。
- トップページ（`index.html`）は手書きの紹介ページです。パッケージ一覧は `list/` に生成されます。
- 更新手順: `debs/` に deb を置く → `python3 tools/build.py` → コミットして push。
