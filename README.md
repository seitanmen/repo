# seitanmen's Repo

An apt repository for jailbroken iOS, served with GitHub Pages.

**Source URL:** `https://seitanmen.github.io/repo/`

[Add to Sileo](sileo://source/https://seitanmen.github.io/repo/) ·
[Web page](https://seitanmen.github.io/repo/)

## Packages

| Package | Builds |
| --- | --- |
| iMemEngn — in-app memory editor and game tools (beta) | rootless (`iphoneos-arm64`), rootful (`iphoneos-arm`), roothide (`iphoneos-arm64e`) |

The rootless build is the main one. The roothide build installs with Irisin on iOS 27; the rootful build has not been tried on a device yet.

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

---

## 日本語

脱獄 iOS 向けの apt リポジトリです。GitHub Pages で配信しています。

- Sileo などに `https://seitanmen.github.io/repo/` を追加してください。
- iMemEngn はベータ版です。roothide 版は iOS 27 の Irisin でインストールを確認、rootful 版は実機でまだ試していません。
- トップページ（`index.html`）は手書きの紹介ページです。パッケージ一覧は `list/` に生成されます。
- 更新手順: `debs/` に deb を置く → `python3 tools/build.py` → コミットして push。
