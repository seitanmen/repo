#!/usr/bin/env python3
"""Rebuild the apt index for this repo from the .deb files in debs/.

Writes Packages (+ .gz/.bz2/.xz/.zst), Release, the Sileo/HTML
depictions and the package list (list/index.html). The root
index.html redirects to the hand-written iMemEngn page (iMemEngn/index.html); both are left alone. Run from anywhere:

    python3 tools/build.py

Needs only the Python standard library. `zstd` on PATH is used for
Packages.zst when present; otherwise that file is skipped.
"""
import bz2
import functools
import gzip
import hashlib
import html
import io
import json
import lzma
import shutil
import subprocess
import sys
import tarfile
from datetime import datetime, timezone
from email.utils import format_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE_URL = "https://seitanmen.github.io/repo/"
REPO_NAME = "seitanmen's Repo"
TINT = "#FFAA1F"

# Per-package text that is not in the deb's control file.
# Keys are Package ids.
IME_FEATURES = [
    "Memory search: exact / unknown / range / group, I8–F64, XOR (ObscuredInt-style), text and AoB",
    "Pointer scanner, memory viewer, watchpoints (find what writes)",
    "Cheat tables, offset patcher and ARM64 disassembler",
    "IL2CPP class / field / method browser for Unity games",
    "Game speed (Unity timeScale, display link, clock)",
    "Touch record & playback",
    "Lua scripts with a GameGuardian-compatible gg.* API, their own cheat menus, and an editor with suggestions and error checks",
    "Location spoofing with routes, map HUD and joystick",
    "English, Japanese, Simplified Chinese and Korean UI",
]
IME_CHANGELOG = [
    ("0.2.5", [
        "Watchpoints: opening the page no longer runs the environment check. It runs only after you tap "
        "Check Environment (or + Add) and confirm. On iOS 27 the check made iOS close the app, so just "
        "opening the page closed it",
        "Korean: help sheets, notices and toasts no longer wrap in the middle of a word",
    ]),
    ("0.2.4", [
        "Simplified Chinese and Korean: the panel, the Settings page and the browser file page",
        "Settings › Language is now a menu: Automatic, English, 日本語, 简体中文, 한국어. Automatic takes the "
        "first supported language in your device's language order",
        "Fix (Japanese): one Lua syntax error message showed the line number and the symbol swapped",
        "Tools: the AoB note now says it searches the app's code when you pick a read-only range",
    ]),
    ("0.2.3", [
        "Files & Libraries: reach the app's files from a browser on the same Wi-Fi (off at every launch, "
        "password, read-only until you allow writing or deleting)",
        "Lua editor: variables are resolved per block and function, table members per variable, "
        "goto labels are checked and suggested, and the script list picks up files added from outside",
        "Memory Viewer: write a value or bytes at a row without leaving the viewer",
        "Location: apps that record visits (CLVisit) get arrivals and departures at the fake position",
        "ime.version / ime.versionInt; gg.VERSION and gg.VERSION_INT now give iMemEngn's version; "
        "a script's ime.pause no longer ends a pause you made from the Quick Bar",
        "Rootless: the package creates the Preferences folder that Settings writes to when the "
        "bootstrap didn't, so the app selection reaches every app",
    ]),
    ("0.2.2", [
        "Lua scripts can make their own cheat menu (ime.menu) with toggles, inputs and buttons; "
        "its values are kept across launches, and a script can run at app launch",
        "Lua editor in the style of VS Code: suggestions with documentation, inline completion, "
        "parameter hints, error and typo highlighting, quick fixes and a Problems list",
        "GameGuardian functions that iMemEngn doesn't have are reported with their ime.* alternative, "
        "and the editor rewrites gg.* to ime.*; new ime.pause / ime.resume",
        "Pause the game from the Quick Bar and the Speed tab; the game pauses while the panel is open "
        "and counts down before resuming",
        "Free Orb placement, vertical Quick Bar, four-finger tap to unhide",
        "New tools: Files & Libraries, App Cleaner and Device Spoof",
        "Memory: a write test to find the source value; more search, freeze, viewer, table, touch and "
        "location options",
        "IL2CPP: save fields as chains that survive restarts, show array elements",
        "Paste without iOS's \"Allow Paste\" prompt",
        "arm64e build, so the tweak also loads into Apple's apps; Settings icon",
        "The tweak is now two files, iMemEngn_Core.dylib and iMemEngn_UI.dylib",
    ]),
    ("0.2.1", [
        "Fix: in landscape on iPad, the game no longer stops responding to "
        "touches while iMemEngn is loaded",
    ]),
    ("0.2.0", [
        "First public release on this repo",
        "Location spoofing, speed, touch, Lua and IL2CPP tools",
        "English / Japanese localization",
    ]),
]
IME_SHOTS = [
    ("assets/screenshots/orb.jpg", "Floating button over a game"),
    ("assets/screenshots/memory.jpg", "Memory search"),
    ("assets/screenshots/speed.jpg", "Game speed"),
    ("assets/screenshots/tools.jpg", "Tools"),
]
IME_NOTE = (
    "Works inside the game's own process. Anti-cheat evasion is not "
    "included; features the OS does not allow show \"not available\".\n\n"
    "**Status:** beta. Jailbroken iOS 16 and later: the rootless build is "
    "the main one, with a roothide build too, and a rootful build intended "
    "for older iOS versions (not yet tested on a physical device). Please "
    "report issues.\n\n"
    "On non-jailbroken devices, inject iMemEngn "
    "into the game's IPA with Sideloadly, LiveContainer, Feather, eSign or "
    "a similar tool, and it runs only inside that game. Supports the latest "
    "iOS versions, subject to app and injection method compatibility. Guides: "
    "https://seitanmen.github.io/repo/iMemEngn/#no-jailbreak"
)
IME_NOTE_JA = (
    "ゲーム自身のプロセス内で動作します。アンチチート回避は含みません。"
    "OS が許可しない機能は「この環境では使えません」と表示されます。\n\n"
    "ベータ版です。脱獄環境は iOS 16 以降が対象で、rootless 版が主な対象、"
    "roothide 版もあります。古いiOS向けの rootful 版は実機での動作未確認です。\n\n"
    "入獄環境（脱獄不要）では、Sideloadly・LiveContainer・Feather・"
    "eSign などでゲームの IPA に注入すると、そのゲーム内でのみ動作します。"
    "最新のiOSバージョンにも対応しています（アプリや署名・注入方法によって制限があります）。"
    "手順: https://seitanmen.github.io/repo/iMemEngn/#no-jailbreak"
)

PACKAGES_META = {
    "com.seitanmen.imemengn": {
        "features": IME_FEATURES, "changelog": IME_CHANGELOG,
        "shots": IME_SHOTS, "note": IME_NOTE, "note_ja": IME_NOTE_JA,
        "icon": "assets/imemengn.png",
    },
    "com.seitanmen.imemengn.roothide": {
        "features": IME_FEATURES,
        "changelog": IME_CHANGELOG[:5] + [("0.2.0-1", [
            "Fix the install location: files now go to the roothide jbroot's "
            "Library folders, so the tweak and its settings load",
        ])] + IME_CHANGELOG[5:],
        "shots": IME_SHOTS, "note": IME_NOTE, "note_ja": IME_NOTE_JA,
        "icon": "assets/imemengn.png",
    },
}

FIELD_ORDER = [
    "Package", "Name", "Version", "Architecture", "Section", "Depends",
    "Conflicts", "Replaces", "Provides", "Maintainer", "Author",
    "Description", "Homepage", "Depiction", "SileoDepiction", "Icon",
    "Installed-Size", "Filename", "Size", "MD5sum", "SHA1", "SHA256",
]


def read_ar(path):
    data = path.read_bytes()
    if not data.startswith(b"!<arch>\n"):
        raise ValueError(f"{path.name}: not an ar archive")
    pos, members = 8, {}
    while pos < len(data):
        header = data[pos:pos + 60]
        name = header[:16].decode().strip().rstrip("/")
        size = int(header[48:58].decode().strip())
        members[name] = data[pos + 60:pos + 60 + size]
        pos += 60 + size + (size & 1)
    return members


def decompress(name, blob):
    if name.endswith(".gz"):
        return gzip.decompress(blob)
    if name.endswith(".xz"):
        return lzma.decompress(blob)
    if name.endswith(".zst"):
        return subprocess.run(["zstd", "-dc"], input=blob, check=True,
                              capture_output=True).stdout
    if name.endswith(".tar"):
        return blob
    raise ValueError(f"unsupported member {name}")


def parse_control(text):
    fields, key = {}, None
    for line in text.splitlines():
        if not line.strip():
            continue
        if line[0] in " \t" and key:
            fields[key] += "\n" + line
            continue
        key, _, value = line.partition(":")
        key = key.strip()
        fields[key] = value.strip()
    return fields


def deb_info(path):
    members = read_ar(path)
    ctl_name = next(n for n in members if n.startswith("control.tar"))
    data_name = next(n for n in members if n.startswith("data.tar"))
    with tarfile.open(fileobj=io.BytesIO(
            decompress(ctl_name, members[ctl_name]))) as tf:
        member = next(m for m in tf.getmembers()
                      if m.name.lstrip("./") == "control")
        control = parse_control(tf.extractfile(member).read().decode())
    with tarfile.open(fileobj=io.BytesIO(
            decompress(data_name, members[data_name]))) as tf:
        installed = sum(m.size for m in tf.getmembers() if m.isfile())
    blob = path.read_bytes()
    control.setdefault("Installed-Size", str(max(1, installed // 1024)))
    control.update({
        "Filename": f"debs/{path.name}",
        "Size": str(len(blob)),
        "MD5sum": hashlib.md5(blob).hexdigest(),
        "SHA1": hashlib.sha1(blob).hexdigest(),
        "SHA256": hashlib.sha256(blob).hexdigest(),
    })
    return control


def format_stanza(fields):
    keys = [k for k in FIELD_ORDER if k in fields]
    keys += sorted(k for k in fields if k not in FIELD_ORDER)
    return "".join(f"{k}: {fields[k]}\n" for k in keys)


def _order(c):
    # dpkg: "~" sorts before everything (even the end of the string), letters before other symbols.
    if c == "~":
        return -1
    if c.isalpha():
        return ord(c)
    return ord(c) + 256


def _cmp_part(a, b):
    """Compare an upstream version or a Debian revision the way dpkg does."""
    a, b = list(a), list(b)
    while a or b:
        while (a and not a[0].isdigit()) or (b and not b[0].isdigit()):
            ca = _order(a.pop(0)) if a and not a[0].isdigit() else 0
            cb = _order(b.pop(0)) if b and not b[0].isdigit() else 0
            if ca != cb:
                return (ca > cb) - (ca < cb)
        na = nb = 0
        while a and a[0].isdigit():
            na = na * 10 + int(a.pop(0))
        while b and b[0].isdigit():
            nb = nb * 10 + int(b.pop(0))
        if na != nb:
            return (na > nb) - (na < nb)
    return 0


def _split(v):
    epoch, _, rest = v.partition(":") if ":" in v else ("0", "", v)
    upstream, _, revision = rest.rpartition("-") if "-" in rest else (rest, "", "")
    return int(epoch or 0), upstream, revision


def compare_versions(x, y):
    ex, ux, rx = _split(x)
    ey, uy, ry = _split(y)
    if ex != ey:
        return (ex > ey) - (ex < ey)
    return _cmp_part(ux, uy) or _cmp_part(rx, ry)


version_key = functools.cmp_to_key(compare_versions)


def write_compressed(raw):
    files = {"Packages": raw}
    files["Packages.gz"] = gzip.compress(raw, 9, mtime=0)
    files["Packages.bz2"] = bz2.compress(raw, 9)
    files["Packages.xz"] = lzma.compress(raw)
    zstd = shutil.which("zstd")
    if zstd:
        files["Packages.zst"] = subprocess.run(
            [zstd, "-19", "-q", "-c"], input=raw, check=True,
            capture_output=True).stdout
    else:
        stale = ROOT / "Packages.zst"
        if stale.exists():
            stale.unlink()
        print("note: zstd not found, Packages.zst skipped", file=sys.stderr)
    for name, blob in files.items():
        (ROOT / name).write_bytes(blob)
    return files


def write_release(files):
    now = format_datetime(datetime.now(timezone.utc), usegmt=True)
    lines = [
        f"Origin: {REPO_NAME}",
        f"Label: {REPO_NAME}",
        "Suite: stable",
        "Version: 1.0",
        "Codename: ios",
        f"Date: {now}",
        "Architectures: iphoneos-arm iphoneos-arm64 iphoneos-arm64e",
        "Components: main",
        "Description: iMemEngn and other tools by seitanmen",
    ]
    for title, algo in (("MD5Sum", hashlib.md5), ("SHA256", hashlib.sha256)):
        lines.append(f"{title}:")
        for name, blob in files.items():
            lines.append(f" {algo(blob).hexdigest()} {len(blob)} {name}")
    (ROOT / "Release").write_text("\n".join(lines) + "\n")


def sileo_depiction(pkg_id, versions, meta):
    latest = versions[0]
    md = "\n".join(f"- {f}" for f in meta["features"])
    details = [
        {"class": "DepictionSubheaderView", "title": "Features",
         "useBoldText": True},
        {"class": "DepictionMarkdownView", "markdown": md,
         "tintColor": TINT},
        {"class": "DepictionScreenshotsView", "itemCornerRadius": 12,
         "itemSize": "{160, 284}",
         "screenshots": [{"url": BASE_URL + url, "accessibilityText": alt}
                         for url, alt in meta["shots"]]},
        {"class": "DepictionSeparatorView"},
        {"class": "DepictionMarkdownView", "markdown": meta["note"],
         "tintColor": TINT},
        {"class": "DepictionSubheaderView", "title": "日本語",
         "useBoldText": True},
        {"class": "DepictionMarkdownView", "markdown": meta["note_ja"],
         "tintColor": TINT},
        {"class": "DepictionSeparatorView"},
        {"class": "DepictionTableTextView", "title": "Version",
         "text": latest["Version"]},
        {"class": "DepictionTableTextView", "title": "Builds",
         "text": ", ".join(sorted({v["Architecture"] for v in versions}))},
        {"class": "DepictionTableTextView", "title": "Developer",
         "text": latest.get("Author", "")},
    ]
    changes = []
    for ver, notes in meta["changelog"]:
        changes.append({"class": "DepictionSubheaderView",
                        "title": ver, "useBoldText": True})
        changes.append({"class": "DepictionMarkdownView",
                        "markdown": "\n".join(f"- {n}" for n in notes),
                        "tintColor": TINT})
    return {
        "minVersion": "0.1",
        "class": "DepictionTabView",
        "tintColor": TINT,
        "headerImage": BASE_URL + "assets/header.png",
        "tabs": [
            {"tabname": "Details", "class": "DepictionStackView",
             "tintColor": TINT, "views": details},
            {"tabname": "Changelog", "class": "DepictionStackView",
             "tintColor": TINT, "views": changes},
        ],
    }


PAGE_CSS = """
:root{color-scheme:dark;--bg:#0e0e11;--card:#1b1b20;--line:#2a2a31;
--text:#f2f2f5;--dim:#9a9aa5;--accent:#FFAA1F}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);
font:16px/1.55 -apple-system,BlinkMacSystemFont,"Hiragino Sans",sans-serif}
main{max-width:720px;margin:0 auto;padding:32px 20px 64px}
a{color:var(--accent)}
.hero{display:flex;gap:18px;align-items:center;margin-bottom:24px}
.hero img{width:84px;height:84px;border-radius:20px}
h1{font-size:28px;margin:0}
h2{font-size:18px;margin:32px 0 12px}
.sub{color:var(--dim);margin:2px 0 0}
.card{background:var(--card);border:1px solid var(--line);
border-radius:16px;padding:16px 18px;margin:12px 0}
.btns{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0}
.btn{display:inline-block;padding:10px 16px;border-radius:12px;
background:var(--accent);color:#1a1200;font-weight:600;text-decoration:none}
.btn.alt{background:var(--line);color:var(--text)}
code{background:#000;border:1px solid var(--line);border-radius:8px;
padding:2px 8px;font-size:14px;word-break:break-all}
.pkg{display:flex;gap:14px;align-items:center;text-decoration:none;
color:inherit}
.pkg img{width:56px;height:56px;border-radius:13px}
.pkg b{display:block}
.pkg span{color:var(--dim);font-size:14px}
.shots{display:flex;gap:12px;overflow-x:auto;padding-bottom:6px}
.shots img{height:360px;border-radius:14px;border:1px solid var(--line)}
ul{padding-left:20px}
footer{color:var(--dim);font-size:13px;margin-top:40px}
"""


def page(title, body, depth):
    up = "../" * depth
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>
<link rel="icon" href="{up}CydiaIcon.png">
<style>{PAGE_CSS}</style>
</head>
<body><main>
{body}
<footer>{html.escape(REPO_NAME)} · <a href="{up}">Home</a></footer>
</main></body>
</html>
"""


def html_depiction(pkg_id, versions, meta):
    latest = versions[0]
    e = html.escape
    feats = "".join(f"<li>{e(f)}</li>" for f in meta["features"])
    shots = "".join(f'<img src="../../{u}" alt="{e(a)}" loading="lazy">'
                    for u, a in meta["shots"])
    builds = "".join(
        f"<li>{e(v['Name'])} — <code>{e(v['Architecture'])}</code></li>"
        for v in versions)
    log = "".join(
        f"<h3>{e(ver)}</h3><ul>{''.join(f'<li>{e(n)}</li>' for n in notes)}</ul>"
        for ver, notes in meta["changelog"])

    def paras(text):
        return "".join(f"<p>{e(p)}</p>".replace("**", "")
                       for p in text.split("\n\n"))

    body = f"""
<div class="hero"><img src="../../{meta['icon']}" alt="">
<div><h1>{e(latest['Name'].split(' (')[0])}</h1>
<p class="sub">{e(latest['Description'])}</p></div></div>
<div class="shots">{shots}</div>
<h2>Features</h2><div class="card"><ul>{feats}</ul></div>
<h2>Notes</h2><div class="card">{paras(meta['note'])}</div>
<h2>日本語</h2><div class="card">{paras(meta['note_ja'])}</div>
<h2>Builds</h2><div class="card"><ul>{builds}</ul>
<p class="sub">Version {e(latest['Version'])} · Package <code>{e(pkg_id)}</code></p></div>
<h2>Changelog</h2><div class="card">{log}</div>
"""
    return page(latest["Name"].split(" (")[0], body, 2)


def landing(groups):
    e = html.escape
    rows = []
    for pkg_id, versions in groups.items():
        v = versions[0]
        meta = PACKAGES_META.get(pkg_id, {})
        icon = meta.get("icon", "CydiaIcon.png")
        archs = ", ".join(sorted({x["Architecture"] for x in versions}))
        name = v["Name"]
        if len({x["Architecture"] for x in versions}) > 1:
            name = name.split(" (")[0]  # one row covers rootful + rootless
        rows.append(
            f'<div class="card"><a class="pkg" href="../depictions/{e(pkg_id)}/">'
            f'<img src="../{icon}" alt=""><div><b>{e(name)}</b>'
            f'<span>{e(v["Version"])} · {e(archs)}</span></div></a></div>')
    url = BASE_URL
    body = f"""
<div class="hero"><img src="../CydiaIcon.png" alt="">
<div><h1>{e(REPO_NAME)}</h1>
<p class="sub">Tweaks for jailbroken iOS · 脱獄 iOS 向け tweak</p></div></div>
<div class="btns">
<a class="btn" href="sileo://source/{url}">Add to Sileo</a>
<a class="btn alt" href="zbra://sources/add/{url}">Add to Zebra</a>
<a class="btn alt" href="cydia://url/https://cydia.saurik.com/api/share#?source={url}">Add to Cydia</a>
</div>
<div class="card">Source URL: <code>{url}</code></div>
<h2>Packages</h2>
{''.join(rows)}
"""
    return page(REPO_NAME + " packages", body, 1)


def main():
    debs = sorted((ROOT / "debs").glob("*.deb"))
    if not debs:
        sys.exit("no .deb files in debs/")
    infos = [deb_info(p) for p in debs]
    groups = {}
    for info in infos:
        pkg_id = info["Package"]
        if pkg_id not in PACKAGES_META:
            sys.exit(f"add {pkg_id} to PACKAGES_META in tools/build.py")
        meta = PACKAGES_META[pkg_id]
        info["Depiction"] = f"{BASE_URL}depictions/{pkg_id}/"
        info["SileoDepiction"] = f"{BASE_URL}depictions/{pkg_id}/depiction.json"
        info["Icon"] = BASE_URL + meta["icon"]
        groups.setdefault(pkg_id, []).append(info)
    for versions in groups.values():
        versions.sort(key=lambda v: version_key(v["Version"]), reverse=True)
    # Newest first within each package, so clients and depictions agree on the latest version.

    raw = "\n".join(format_stanza(i) for vs in groups.values() for i in vs).encode()
    write_release(write_compressed(raw))

    for pkg_id, versions in groups.items():
        meta = PACKAGES_META[pkg_id]
        out = ROOT / "depictions" / pkg_id
        out.mkdir(parents=True, exist_ok=True)
        (out / "depiction.json").write_text(json.dumps(
            sileo_depiction(pkg_id, versions, meta),
            ensure_ascii=False, indent=2) + "\n")
        (out / "index.html").write_text(html_depiction(pkg_id, versions, meta))
    # index.html at the root (a redirect) and iMemEngn/ are hand-written (not generated).
    (ROOT / "list").mkdir(exist_ok=True)
    (ROOT / "list" / "index.html").write_text(landing(groups))
    (ROOT / ".nojekyll").write_text("")
    for info in infos:
        print(f"{info['Package']} {info['Version']} {info['Architecture']}")


if __name__ == "__main__":
    main()
