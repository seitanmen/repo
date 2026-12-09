// iMemEngn product page: pin the device, swap its screen and the readout as the steps scroll by
// (an iPad on iPad, an iPhone everywhere else; both in the hero),
// switch English / Japanese, and copy the source URL.
(() => {
  const JA = {
    skip: "インストール方法へ移動",
    addSileo: "Sileo に追加",
    addZebra: "Zebra に追加",
    howInstall: "インストール方法",
    heroTitle: "ゲーム内の<wbr>数値を<wbr>書き換える。",
    heroLead: "iMemEngn は、ゲーム内で動作するメモリエディタです。ゲームを閉じずに、値の検索・絞り込み・書き換えができます。",
    wayJbName: "脱獄環境",
    wayJb: "iOS 16 以降。このリポジトリからインストールします。",
    wayIpaName: "入獄環境<wbr>（脱獄不要）",
    wayIpa: "最新のiOSバージョンにも対応。ゲームの IPA に注入し、そのゲーム内でのみ動作します。",
    heroFine: "ベータ版です。画面は動作確認用のデモゲーム「iME Arena」です。",
    s1Title: "画面に出ている<wbr>数値で<wbr>検索する。",
    s1Body: "所持ゴールドは 1,260。検索欄に 1260 と入力して検索します。8〜64 ビット整数、浮動小数点数、文字列、バイトパターン、XOR で難読化された値をゲームのメモリから検索できます。",
    s2Title: "ゲームを進めて、<wbr>絞り込む。",
    s2Body: "最初の検索では、メモリ内の 1260 がすべて見つかります。戦闘に勝って所持ゴールドが 1,284 になったら、その値で再検索します。候補が 1 件に絞り込まれます。",
    s2bTitle: "残りは 1 件",
    s2bBody: "候補のアドレスは 1 つだけになりました。結果は毎秒 2 回更新されるので、プレイしながら値の変化を確認できます。",
    s3Title: "値を<wbr>書き換える。",
    s3Body: "検索結果をタップし、新しい値を入力して書き込みます。Freeze を使うと、値を固定したり、指定した値を下回らないようにしたりできます。",
    s3bTitle: "書き換えた値がゲームに反映される",
    s3bBody: "パネルを閉じると、所持ゴールドは 50,000 になっています。",
    s4Title: "ゲームの<wbr>速度を<wbr>変える。",
    s4Body: "0.25 倍から 10 倍まで変更できます。Unity 製のゲームでは、ゲーム内部の時間スケールを変更します。そのほかのゲームでは、画面の更新タイミングかシステムの時計を使って速度を変えます。",
    s5Title: "Unity 製ゲームの<wbr>中身を<wbr>調べる。",
    s5Body: "IL2CPP ブラウザでは、クラスごとにフィールドの名前・型・オフセットを確認でき、実行中のインスタンスも検索できます。この例では、gold フィールドは PlayerData のオフセット 0x28 にあります。",
    s6Title: "その他の<wbr>便利な<wbr>機能。",
    t1: "ポインタースキャン（ゲームを再起動した後も同じ値を見つけられます）",
    t2: "値を書き換えたコードを特定するウォッチポイント",
    t3: "チートテーブル、オフセットパッチャー、ARM64 逆アセンブラ",
    t4: "GameGuardian の gg.* API に対応した Lua スクリプト",
    t5: "タッチ操作の記録と再生",
    t6: "移動ルート・移動速度・ジョイスティックに対応した位置情報の偽装",
    installTitle: "インストール",
    jbTitle: "脱獄環境",
    jbReq: "iOS 16 以降",
    jbBody: "Sileo や Zebra などのパッケージマネージャにこのリポジトリを追加し、iMemEngn をインストールします。そのあと、設定アプリで使いたいアプリに対して有効にしてください。",
    copy: "コピー",
    copied: "コピーしました",
    copyFailed: "コピーできませんでした。URL を長押ししてコピーしてください。",
    buildsCaption: "ビルド",
    colBuild: "ビルド",
    colStatus: "対象",
    stRootless: "rootless の脱獄（メインのビルド）",
    stRoothide: "roothide の脱獄",
    stRootful: "古いiOS向け（実機での動作未確認）",
    ipaTitle: "入獄環境（脱獄不要）",
    ipaReq: "最新のiOSバージョンにも対応",
    ipaBody: "使用する署名ツールで iMemEngn をゲームの IPA に注入し、そのゲームをインストールします。iMemEngn は、注入したゲーム内でのみ動作します。システム全体やほかのアプリでは動作しません。",
    ipaCompat: "最新のiOSバージョンにも対応しています（アプリや署名・注入方法によって制限があります）。",
    dlTitle: "注入用のファイル",
    dlDeb: "Sideloadly・Feather・eSign 用",
    dlDylib: "LiveContainer 用",
    guidesTitle: "画像付きの手順（英語）",
    gSideloadly: "Windows PC・Mac で",
    gOnDevice: "iPhone で",
    notesTitle: "使用上の注意",
    n1: "iMemEngn はアンチチートを回避しません。オンラインゲームで値を書き換えると、アカウントが停止されることがあります。",
    n4: "iOS のバージョン、アプリ、インストール方法によっては、一部の機能が使えないことがあります。",
    n3: "ベータ版です。不具合や問題を発見した場合は、ご報告ください。",
    fPackages: "すべてのパッケージ",
    fDetails: "パッケージの詳細と変更履歴",
    langLabel: "言語",
    storyLabel: "iMemEngn でできること",
    docTitle: "iMemEngn — iOS のゲーム内で動作するメモリエディタ",
    docDesc: "iMemEngn は iOS のゲーム内で動作するメモリエディタです。値の検索・絞り込み・書き換え、ゲーム速度の変更、Unity IL2CPP のクラスの確認ができます。脱獄環境は iOS 16 以降、入獄環境（脱獄不要）でも IPA への注入で最新のiOSバージョンに対応します。",
    "alt-01-game": "デモゲーム iME Arena。画面の右端に iMemEngn のボタン。所持ゴールドは 1,260。",
    "alt-02-search": "メモリタブ。値の欄に 1260 を入れ、32 ビット整数を選んだところ。",
    "alt-03-results": "1260 の検索結果。",
    "alt-04-refined": "1284 で絞り込むと、残りは 1 件。",
    "alt-05-edit": "0x658c571d8 の値を編集中。50000 を入力し、書き込みと固定のボタンがある。",
    "alt-06-after": "ゲームに戻ると、ゴールドは 50,000。",
    "alt-07-speed": "Speed タブ。0.25× から 10× までのプリセットと、Unity・画面更新・時計の方式。",
    "alt-09-il2cpp": "IL2CPP ツールで Arena.PlayerData のフィールドを表示。gold のオフセットは 0x28。",
    "alt-08-tools": "Tools タブ: チートテーブル、メモリビューア、オフセットパッチ、ウォッチポイント、逆アセンブラ、IL2CPP、Lua スクリプト、位置情報。",
  };

  const root = document.documentElement;
  const nodes = [...document.querySelectorAll("[data-i18n]")];
  const english = new Map(nodes.map((n) => [n, n.textContent]));
  let altNodes = null;
  const labelNodes = [...document.querySelectorAll("[data-i18n-label]")].map((n) => [n, n.getAttribute("aria-label")]);
  const metaDesc = document.querySelector('meta[name="description"]');
  const enTitle = document.title, enDesc = metaDesc ? metaDesc.content : "";
  let lang = "en";

  // iPadOS asks for desktop sites with a Mac user agent; a Mac has no touch points. ?device= overrides.
  const forced = new URLSearchParams(location.search).get("device");
  const isIPad = /iPad/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  const device = forced === "ipad" || forced === "iphone" ? forced : (isIPad ? "ipad" : "iphone");
  root.dataset.device = device;
  const stage = document.querySelector(".stage");
  const mine = document.querySelector(device === "ipad" ? ".tablet" : ".phone");
  const other = document.querySelector(device === "ipad" ? ".phone" : ".tablet");
  mine.removeAttribute("aria-hidden");
  other.setAttribute("aria-hidden", "true");
  if (device === "ipad") {
    // The iPad screens carry the descriptions; the phone's are kept for the language switch.
    const phoneImgs = [...other.querySelectorAll(".shot")];
    mine.querySelectorAll(".shot").forEach((img, i) => {
      const p = phoneImgs.find((x) => x.dataset.shot === img.dataset.shot) || phoneImgs[i];
      img.alt = p.alt; img.dataset.i18nAlt = p.dataset.i18nAlt;
    });
  }

  const readout = document.querySelector(".readout");
  const readValue = document.querySelector(".readout-value");
  const shots = new Map([...mine.querySelectorAll(".shot")].map((img) => [img.dataset.shot, img]));
  const steps = [...document.querySelectorAll(".step")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = null;
  let shownValue = readValue.textContent;
  let swapTimer = 0;

  function setLang(next) {
    lang = next === "ja" ? "ja" : "en";
    root.lang = lang;
    for (const n of nodes) {
      const key = n.dataset.i18n;
      const ja = lang === "ja" && JA[key];
      // JA strings are constants in this file; <wbr> marks where a heading may break.
      if (ja && ja.includes("<wbr>")) n.innerHTML = ja; else n.textContent = ja || english.get(n);
    }
    const ja = lang === "ja";
    altNodes = altNodes || [...document.querySelectorAll("[data-i18n-alt]")].map((n) => [n, n.alt]);
    for (const [n, en] of altNodes) n.alt = (ja && JA[n.dataset.i18nAlt]) || en;
    for (const [n, en] of labelNodes) n.setAttribute("aria-label", (ja && JA[n.dataset.i18nLabel]) || en);
    document.title = ja ? JA.docTitle : enTitle;
    if (metaDesc) metaDesc.content = ja ? JA.docDesc : enDesc;
    for (const b of document.querySelectorAll("[data-lang]")) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    }
    try { localStorage.setItem("ime-lang", lang); } catch (_) { /* private mode */ }
  }

  function activate(step) {
    if (step === current) return;
    current = step;
    stage.classList.toggle("is-hero", step.classList.contains("step-hero"));
    for (const s of steps) s.classList.toggle("is-active", s === step);
    for (const [name, img] of shots) {
      const on = name === step.dataset.shot;
      img.classList.toggle("is-active", on);
      if (on) img.loading = "eager";
    }
    // Only the latest step wins: a quick scroll back cancels a swap still in flight.
    const value = (device === "ipad" && step.dataset.readoutIpad) || step.dataset.readout;
    clearTimeout(swapTimer); swapTimer = 0;
    if (shownValue === value || reduce) {
      readout.classList.remove("is-swapping");
      readValue.textContent = shownValue = value;
      return;
    }
    readout.classList.add("is-swapping");
    swapTimer = setTimeout(() => {
      swapTimer = 0;
      readValue.textContent = shownValue = value;
      readout.classList.remove("is-swapping");
    }, 220);
  }

  // The step crossing a thin band of the viewport owns the phone: the middle on wide screens,
  // and just below the pinned phone on narrow ones, where the text is visible.
  const narrow = window.matchMedia("(max-width: 860px) and (orientation: portrait), (max-width: 560px)");
  let io = null;
  function observe() {
    if (io) io.disconnect();
    io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) activate(e.target);
    }, { rootMargin: narrow.matches ? "-74% 0px -18% 0px" : "-45% 0px -45% 0px" });
    steps.forEach((s) => io.observe(s));
  }
  observe();
  if (narrow.addEventListener) narrow.addEventListener("change", observe);
  else if (narrow.addListener) narrow.addListener(observe); // Safari 13 and older

  // The pinned phone sits right under the nav, whatever height the nav ends up with.
  const nav = document.querySelector(".nav");
  const setNav = () => root.style.setProperty("--nav", nav.offsetHeight + "px");
  setNav();
  if ("ResizeObserver" in window) new ResizeObserver(setNav).observe(nav);
  else window.addEventListener("resize", setNav);
  activate(steps[0]);

  // Warm the next screens once the page has settled, so swaps never show a blank phone.
  window.addEventListener("load", () => {
    setTimeout(() => shots.forEach((img) => { img.loading = "eager"; }), 600);
  });

  for (const b of document.querySelectorAll("[data-lang]")) {
    b.addEventListener("click", () => setLang(b.dataset.lang));
  }
  let saved = null;
  try { saved = localStorage.getItem("ime-lang"); } catch (_) { /* private mode */ }
  setLang(saved || ((navigator.language || "").toLowerCase().startsWith("ja") ? "ja" : "en"));

  const copy = document.getElementById("copy");
  const status = document.getElementById("copy-status");
  copy.addEventListener("click", async () => {
    const source = document.getElementById("source-url");
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      const done = lang === "ja" ? JA.copied : "Copied";
      copy.textContent = done;
      status.textContent = done;
      setTimeout(() => { copy.textContent = lang === "ja" ? JA.copy : english.get(copy); status.textContent = ""; }, 1800);
    } catch (_) {
      // Clipboard blocked: select the URL so a long press or Cmd-C copies it.
      const range = document.createRange();
      range.selectNodeContents(source);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
      status.textContent = lang === "ja" ? JA.copyFailed : "Could not copy. Press and hold the URL to copy it.";
    }
  });
})();
