# seitanmen's Repo

An apt repository for jailbroken iOS, served with GitHub Pages.

**Source URL:** `https://seitanmen.github.io/repo/`

[Add to Sileo](sileo://source/https://seitanmen.github.io/repo/) ·
[Web page](https://seitanmen.github.io/repo/)

## Packages

| Package | Builds |
| --- | --- |
| iMemEngn — in-app memory editor and game tools (beta) | rootless (`iphoneos-arm64`), rootful (`iphoneos-arm`), roothide (`iphoneos-arm64e`) |

The rootful and roothide builds have not been tried on a real device yet.

## Updating the repo

1. Put the new `.deb` files in `debs/` and remove the ones you no longer
   want to offer.
2. If a package is new, add it to `PACKAGES_META` in `tools/build.py`.
3. Rebuild the index:

   ```sh
   python3 tools/build.py
   ```

   This writes `Packages` (plain, `.gz`, `.bz2`, `.xz`, and `.zst` when
   `zstd` is installed), `Release`, the depictions and `index.html`.
4. Commit and push. GitHub Pages serves the `main` branch root.

`tools/make_icons.py` redraws `CydiaIcon.png`, the package icon and the
Sileo header (needs Pillow).

---

## 日本語

脱獄 iOS 向けの apt リポジトリです。GitHub Pages で配信しています。

- Sileo などに `https://seitanmen.github.io/repo/` を追加してください。
- iMemEngn はベータ版です。rootful 版と roothide 版は実機でまだ試していません。
- 更新手順: `debs/` に deb を置く → `python3 tools/build.py` → コミットして push。
