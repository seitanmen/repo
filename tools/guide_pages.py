#!/usr/bin/env python3
"""Write the step-by-step injection guides: iMemEngn/guides/<tool>/index.html.

The images come from tools/make_guides.py (assets/guides/<tool>/NN.jpg); the
steps here are in the same order. Text is English. Run after changing a guide:
    python3 tools/guide_pages.py
"""
import html
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VERSION = "0.2.5"
DEB = f"iMemEngn-{VERSION}-inject.deb"
DYLIB = f"iMemEngn-{VERSION}.dylib"

RESULT_STEP = ("Open the game",
               "<p>The iMemEngn button appears at the right edge of the screen a moment after the game starts. "
               "Tap it to open the panel. iMemEngn runs only inside this game.</p>")

GUIDES = {
    "sideloadly": {
        "title": "Sideloadly",
        "where": "on a Windows PC or Mac",
        "shown": "Sideloadly 0.80 on a Mac (the Windows version has the same layout)",
        "lead": "Sideloadly runs on a Windows PC or Mac. It signs the game with your Apple ID, adds iMemEngn "
                "while signing, and installs the game on your iPhone over a cable.",
        "needs": [
            "<strong>A computer:</strong> a Windows PC or Mac with Sideloadly. On Windows, Sideloadly also needs "
            "iTunes and iCloud from Apple's website (not the Microsoft Store versions).",
            f'<strong>iMemEngn:</strong> <a href="../../../downloads/{DEB}" download>{DEB}</a>, saved on the computer.',
            "<strong>The game:</strong> a decrypted IPA of the game, saved on the computer.",
            "<strong>Your iPhone</strong>, a cable, and an Apple ID to sign with.",
        ],
        "steps": [
            ("Load the game's IPA",
             "<p>Click the IPA icon, or drag the IPA onto it, and choose the game's IPA.</p>"),
            ("Choose your iPhone and Apple ID",
             "<p>Connect your iPhone with the cable and pick it under <b>iDevice</b>. Enter your Apple ID under "
             "<b>Apple ID</b>. Both are hidden in these screenshots.</p>"),
            ("Turn on tweak injection",
             "<p>Click <b>Advanced Options</b>. Under <b>Tweak Injection</b>, tick <b>Inject dylibs/frameworks</b>, "
             "then click <b>+dylib/deb/bundle</b>.</p>"),
            ("Add the deb and start",
             f"<p>Choose <code>{DEB}</code>. It appears in the list. Click <b>Start</b> and enter your Apple ID "
             "password when Sideloadly asks. Sideloadly signs the game and installs it on your iPhone.</p>"
             "<p>The first time, you may need to trust your Apple ID on the iPhone in <b>Settings › General › "
             "VPN &amp; Device Management</b>, and turn on <b>Developer Mode</b>.</p>"),
            RESULT_STEP,
        ],
    },
    "livecontainer": {
        "title": "LiveContainer",
        "shown": "LiveContainer 3.8.0",
        "lead": "LiveContainer runs apps inside itself, so you can add iMemEngn to a game without re-signing "
                "the game's IPA. iMemEngn goes into a tweak folder that only that game uses.",
        "file": DYLIB,
        "file_note": "LiveContainer loads .dylib files (not .deb).",
        "cert": "LiveContainer installed with SideStore or AltStore, with its certificate imported "
                "(needed on iOS 26 and later).",
        "steps": [
            ("Import the certificate",
             "<p>In LiveContainer, open <b>Settings</b> and tap <b>Import Certificate</b> "
             "(or <b>Import Certificate from SideStore</b>). Without it, LiveContainer cannot run apps on iOS 26 "
             "and later.</p>"),
            ("Add the game",
             "<p>On the <b>Apps</b> tab, tap <b>+</b> and choose <b>Install IPA File</b>.</p>"),
            ("Choose the game's IPA",
             "<p>Pick the IPA in Files. The game appears in My Apps.</p>"),
            ("Make a tweak folder",
             "<p>On the <b>Tweaks</b> tab, tap <b>+</b> and choose <b>New folder</b>. A folder keeps iMemEngn "
             "out of your other apps; files placed directly on the Tweaks tab load into every app.</p>"),
            ("Name it iMemEngn",
             "<p>Type <code>iMemEngn</code> and tap <b>OK</b>.</p>"),
            ("Import the dylib",
             f"<p>Open the new folder, tap <b>+</b>, choose <b>Import Tweak</b>, select <code>{DYLIB}</code> "
             "and tap <b>Open</b>.</p>"),
            ("Check it is on",
             "<p>The dylib is listed in the folder with its switch on.</p>"),
            ("Open the game's settings",
             "<p>Back on the <b>Apps</b> tab, touch and hold the game, then tap <b>Settings</b>.</p>"),
            ("Pick the tweak folder",
             "<p>Tap <b>Tweak Folder</b> and choose <b>iMemEngn</b>.</p>"),
            ("Run the game",
             "<p>Go back and tap <b>Run</b>.</p>"),
            RESULT_STEP,
        ],
    },
    "feather": {
        "title": "Feather",
        "shown": "Feather 2.9.0",
        "lead": "Feather signs apps on your iPhone. Add iMemEngn as a tweak when you sign the game, "
                "then install the signed game.",
        "file": DEB,
        "file_note": "Feather also accepts the .dylib.",
        "cert": "Your signing certificate: a .p12 file, its password and the matching .mobileprovision.",
        "steps": [
            ("Add your certificate",
             "<p>Open <b>Settings</b> and tap <b>Certificates</b>, then <b>+</b>.</p>"),
            ("Import the certificate files",
             "<p>Tap <b>Import Certificate File</b> for the .p12 and <b>Import Provisioning File</b> for the "
             ".mobileprovision, enter the certificate's password, and tap <b>Save</b>.</p>"),
            ("Import the game",
             "<p>On the <b>Library</b> tab, tap <b>+</b> and choose <b>Import from Files</b>.</p>"),
            ("Choose the game's IPA",
             "<p>Pick the IPA in Files and tap <b>Open</b>.</p>"),
            ("Start signing the game",
             "<p>Tap <b>Sign</b> next to the game.</p>"),
            ("Open Tweaks",
             "<p>Under <b>Advanced</b>, tap <b>Modify</b> and then <b>Tweaks</b>.</p>"),
            ("Add the deb",
             f"<p>Tap <b>+</b>, select <code>{DEB}</code> and tap <b>Open</b>.</p>"),
            ("Check the tweak",
             "<p>The deb is listed under Tweaks. Leave the injection path and folder as they are, "
             "and go back.</p>"),
            ("Sign and install",
             "<p>Under <b>Signing</b>, choose your certificate, then tap <b>Start Signing</b>. "
             "Install the signed game when Feather asks.</p>"),
            RESULT_STEP,
        ],
    },
    "esign": {
        "title": "eSign",
        "shown": "eSign 5.0.2",
        "lead": "eSign signs apps on your iPhone and can add libraries while signing. Add iMemEngn's deb, "
                "sign the game with your certificate, then install it.",
        "file": DEB,
        "file_note": "eSign also accepts the .dylib.",
        "cert": "Your signing certificate: a .p12 file, its password and the matching .mobileprovision.",
        "steps": [
            ("Add your certificate",
             "<p>Open <b>Settings</b> and tap <b>Certificate Management</b> to import your .p12 and "
             ".mobileprovision. Enter the certificate's password when asked.</p>"),
            ("Import files",
             "<p>On the <b>File</b> tab, tap <b>•••</b> and choose <b>Import</b>.</p>"),
            ("Choose the IPA, then the deb",
             f"<p>Pick the game's IPA. Then use <b>Import</b> again for <code>{DEB}</code>.</p>"),
            ("Add the IPA to your apps",
             "<p>When eSign asks “Import App Library?”, tap <b>Import</b>.</p>"),
            ("Open the library settings",
             "<p>Open <b>Settings</b>, then <b>Sign Default Config</b>, and tap <b>Add library (dylib, framework, "
             "deb)</b>.</p>"),
            ("Choose the deb",
             f"<p>Select <code>{DEB}</code> and tap <b>OK</b>.</p>"),
            ("Check the library",
             "<p>The deb is listed under Add library. Everything you sign from now on gets iMemEngn, so remove "
             "it here after signing the game. The <b>Signature</b> screen has the same section if you would "
             "rather add it to one app at a time.</p>"),
            ("Sign the game",
             "<p>On the <b>Apps</b> tab, tap the game and choose <b>Signature</b>. Pick your certificate, sign, "
             "and install the signed game from the <b>Signed</b> list.</p>"),
            RESULT_STEP,
        ],
    },
}

PAGE = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Inject iMemEngn with {title} — step-by-step guide</title>
<meta name="description" content="How to add iMemEngn to a game's IPA with {title} {where}, without a jailbreak. Step-by-step screenshots.">
<meta name="theme-color" content="#E9ECF0">
<link rel="icon" type="image/png" sizes="32x32" href="../../../assets/favicon-32.png">
<link rel="apple-touch-icon" href="../../../assets/apple-touch-icon.png">
<link rel="stylesheet" href="../../../assets/site.css">
<link rel="stylesheet" href="../../../assets/guide.css">
</head>
<body>
<header class="nav">
  <a class="brand" href="../../"><img src="../../../assets/imemengn.png?v=2" alt="" width="28" height="28"><span>iMemEngn</span></a>
  <a class="btn btn-small" href="../../#no-jailbreak">Install</a>
</header>
<main class="guide">
  <p class="crumb"><a href="../../#no-jailbreak">Install without a jailbreak</a></p>
  <h1>Inject iMemEngn with {title}</h1>
  <p class="lead">{lead}</p>

  <h2>Before you start</h2>
  <ul class="needs">
{needs}
  </ul>
  <p class="callout">iMemEngn runs only inside the game you add it to. On non-jailbroken devices, it supports the latest iOS versions, subject to app and injection method compatibility.
  Screens: {shown}, with iME Arena, a demo game created to test iMemEngn. Your screens may differ slightly between versions.</p>

  <h2>Steps</h2>
  <ol class="steps-list">
{steps}
  </ol>

  <section class="guide-foot">
    <p>Other ways to inject iMemEngn:</p>
    <div class="other-guides">
{others}
    </div>
    <p>iMemEngn does not bypass anti-cheat. Changing values in online games can get your account banned.</p>
  </section>
</main>
<footer class="foot">
  <a href="../../">iMemEngn</a>
  <a href="../../../list/">All packages</a>
  <a href="https://github.com/seitanmen/repo">GitHub</a>
</footer>
</body>
</html>
"""

STEP = """    <li{li_class}>
      <div class="step-text"><h3>{title}</h3>{body}</div>
      <figure class="{fig_class}"><img src="../../../assets/guides/{tool}/{n:02d}.jpg" width="{w}" height="{h}" loading="lazy" alt="{alt}"></figure>
    </li>"""


def jpeg_size(path):
    """Width and height of a JPEG, read from its SOF marker."""
    data = path.read_bytes()
    i = 2
    while i < len(data):
        if data[i] != 0xFF:
            i += 1
            continue
        marker = data[i + 1]
        length = int.from_bytes(data[i + 2:i + 4], "big")
        if marker in (0xC0, 0xC1, 0xC2):
            return int.from_bytes(data[i + 7:i + 9], "big"), int.from_bytes(data[i + 5:i + 7], "big")
        i += 2 + length
    raise ValueError(f"no size in {path}")


def step_html(tool, n, title, body):
    w, h = jpeg_size(ROOT / "assets" / "guides" / tool / f"{n:02d}.jpg")
    phone = w == 600
    # Phone screens sit in an iPhone frame; desktop windows don't. Wide windows get the full width.
    li_class = "" if phone else (' class="desk"' if h >= w else ' class="wide"')
    fig_class = "shot-frame" if phone else "wide-frame"
    return STEP.format(title=html.escape(title), body=body, tool=tool, n=n, w=w, h=h,
                       li_class=li_class, fig_class=fig_class,
                       alt=html.escape(f"Step {n}: {strip_tags(body)}"))


def needs_html(g):
    items = g.get("needs") or [
        f'<strong>iMemEngn:</strong> <a href="../../../downloads/{g["file"]}" download>{g["file"]}</a>. '
        f'{g["file_note"]} Save it to Files.',
        "<strong>The game:</strong> a decrypted IPA of the game, saved to Files.",
        f'<strong>Signing:</strong> {g["cert"]}',
    ]
    return "\n".join(f"    <li>{x}</li>" for x in items)

ALL = [("sideloadly", "Sideloadly"), ("livecontainer", "LiveContainer"), ("feather", "Feather"), ("esign", "eSign")]


def strip_tags(s):
    import re
    return html.unescape(re.sub(r"<[^>]+>", "", s))


def main():
    for tool, g in GUIDES.items():
        steps = "\n".join(step_html(tool, i, t, b) for i, (t, b) in enumerate(g["steps"], 1))
        others = "\n".join(f'      <a class="btn btn-quiet btn-small" href="../{k}/">{v}</a>'
                           for k, v in ALL if k != tool and (k in GUIDES or (ROOT / "iMemEngn" / "guides" / k).is_dir()))
        out = ROOT / "iMemEngn" / "guides" / tool
        out.mkdir(parents=True, exist_ok=True)
        (out / "index.html").write_text(PAGE.format(
            title=g["title"], where=g.get("where", "on iPhone"), lead=g["lead"], needs=needs_html(g),
            shown=g["shown"], steps=steps, others=others))
        print(f"iMemEngn/guides/{tool}/index.html: {len(g['steps'])} steps")


if __name__ == "__main__":
    main()
