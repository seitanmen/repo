# seitanmen's Repo

An apt repository for jailbroken iOS, served with GitHub Pages.

**Source URL:** `https://seitanmen.github.io/repo/`

[Add to Sileo](sileo://source/https://seitanmen.github.io/repo/) ·
[Web page](https://seitanmen.github.io/repo/)

## Packages

| Package | Builds |
| --- | --- |
| iMemEngn — in-app memory editor and game tools (beta) | rootless (`iphoneos-arm64`), rootful (`iphoneos-arm`), roothide (`iphoneos-arm64e`) |

For jailbroken iOS 16 and later; the rootless build is the main one. The rootful build is intended for older iOS versions (not yet tested on a physical device).

On non-jailbroken devices, iMemEngn is injected into a game's IPA and runs only inside that game. It supports the latest iOS versions, subject to app and injection method compatibility. The files are in `downloads/` (not in the apt index) and the step-by-step guides are in `iMemEngn/guides/`.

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
   `list/index.html`. The iMemEngn page `iMemEngn/index.html` is
   hand-written (`assets/site.css`, `assets/site.js`, iPhone screens in
   `assets/site/`, iPad screens in `assets/site/ipad/`) and is not generated.
   The root `index.html` redirects to it for now.
4. Commit and push. GitHub Pages serves the `main` branch root.

`tools/make_icons.py` redraws `CydiaIcon.png`, the package icon and the
Sileo header (needs Pillow).

The injection guides: `tools/make_guides.py <captures-dir>` marks up the
screenshots into `assets/guides/` (Sideloadly's window shots get the Apple ID,
device name/UDID and local paths pixelated by `MASKS`), and `tools/guide_pages.py` writes
`iMemEngn/guides/<tool>/index.html` (the old `guides/<tool>/` URLs redirect there).

Device frames in `assets/frames/` (iPhone 15 Pro, iPad mini) come from
[MockUPhone](https://mockuphone.com/), which takes them from Apple Design Resources.
The iPad screens (`assets/site/ipad/`) were taken in landscape on the iPad mini
(A17 Pro) simulator with `demoapp/run_sim.sh`; the page shows them in the
landscape iPad frame and picks iPhone or iPad by the visitor's device
(`?device=ipad` or `?device=iphone` overrides).

---

## 日本語

脱獄 iOS 向けの apt リポジトリです。GitHub Pages で配信しています。

- Sileo などに `https://seitanmen.github.io/repo/` を追加してください。
- iMemEngn はベータ版です。脱獄環境は iOS 16 以降が対象で、古いiOS向けの rootful 版は実機での動作未確認です。
- 入獄環境（脱獄不要）では、ゲームの IPA に注入して使えます（そのゲーム内でのみ動作）。最新のiOSバージョンにも対応しています（アプリや署名・注入方法によって制限があります）。注入用ファイルは `downloads/`（apt の索引には含めない）、画像付き手順は `iMemEngn/guides/` にあります。
- iMemEngn の紹介ページ（`iMemEngn/index.html`）は手書きです。トップ（`index.html`）は当面そこへ転送します。パッケージ一覧は `list/` に生成されます。
- 更新手順: `debs/` に deb を置く → `python3 tools/build.py` → コミットして push。
