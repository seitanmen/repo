// iMemEngn product page: pin the phone, swap its screen and the readout as the steps scroll by,
// switch English / Japanese, and copy the source URL.
(() => {
  const JA = {
    skip: "インストールへ移動",
    addSileo: "Sileo に追加",
    addZebra: "Zebra に追加",
    otherWays: "ほかの入れ方",
    heroTitle: "ゲームが<wbr>覚えている<wbr>数字を、<wbr>書き換える。",
    heroLead: "iMemEngn は、遊んでいるゲームの中で動くメモリエディタです。値を探し、絞り込み、書き換えるまで、ゲームから離れずにできます。",
    heroFine: "ベータ版。画面は iOS 27 と、試すために作ったゲーム iME Arena です。",
    s1Title: "見えている<wbr>数字で<wbr>検索する。",
    s1Body: "ゴールドは 1,260。1260 と入れて検索します。8〜64 ビット整数、浮動小数点、文字列、バイト列、XOR で隠された値をゲームのメモリから探せます。",
    s2Title: "少し遊んで、<wbr>絞り込む。",
    s2Body: "最初の検索では、メモリ中の 1260 がすべて見つかります。戦闘に勝つとゴールドは 1,284。新しい数字で絞り込むと、11 件が 1 件になります。",
    s2bTitle: "残りは 1 件",
    s2bBody: "残ったアドレスは 1 つ。結果は 1 秒に 2 回更新されるので、遊びながら値の変化を確かめられます。",
    s3Title: "書き換える。",
    s3Body: "結果をタップし、新しい値を入れて書き込みます。固定（Freeze）すれば値をそのまま保ち、指定した値より下がらないようにもできます。",
    s3bTitle: "ゲームが新しい値を使う",
    s3bBody: "パネルを閉じると、ゲームはもう 50,000 から数えています。",
    s4Title: "速さを<wbr>変えて遊ぶ。",
    s4Body: "0.25× から 10× まで。Unity のゲームではゲーム自身の時間の速さを変えます。それ以外のゲームは、画面の更新タイミングか時計で速めます。",
    s5Title: "Unity ゲームの<wbr>中身を見る。",
    s5Body: "IL2CPP ブラウザは、クラスごとにフィールドの名前・型・オフセットを一覧にし、動いているオブジェクトを探します。この例では gold は PlayerData の 0x28 バイト目にあります。",
    s6Title: "ほかにも、<wbr>道具は<wbr>そろっています。",
    t1: "ポインタースキャン。ゲームを再起動しても同じ値をまた見つけられます",
    t2: "値を書き込んだコードを突き止めるウォッチポイント",
    t3: "チートテーブル、オフセットパッチ、ARM64 逆アセンブラ",
    t4: "GameGuardian の gg.* 関数が使える Lua スクリプト",
    t5: "タッチの記録と再生",
    t6: "ルート、歩く速さ、ジョイスティック付きの位置情報の偽装",
    installTitle: "インストール",
    jbTitle: "脱獄した<wbr>端末で",
    jbBody: "Sileo、Zebra、Irisin などのパッケージマネージャにこのソースを追加し、iMemEngn をインストールします。設定アプリで選んだアプリの中で動きます。",
    copy: "コピー",
    copied: "コピーしました",
    buildsCaption: "ビルドごとの確認状況",
    colBuild: "ビルド",
    colStatus: "状況",
    stRootless: "主なビルド",
    stRoothide: "iOS 27 の Irisin でインストールを確認",
    stRootful: "実機ではまだ試していません",
    ipaTitle: "脱獄なしで",
    ipaBody: "iMemEngn.dylib をゲームの IPA に入れ、Sideloadly などで再署名します。そのゲームの中だけで動きます。このページの画面はこの方法で撮りました。",
    ipaFine: "IPA 用の dylib はまだ公開していません。",
    notesTitle: "使う前に",
    n1: "iMemEngn はアンチチートを回避しません。オンラインゲームでは、値の書き換えでアカウントが停止されることがあります。",
    n2: "iOS が許可しないことは、回避せずに「この環境では使えません」と表示します。",
    n3: "ベータ版です。問題があれば知らせてください。",
    fPackages: "すべてのパッケージ",
    fDetails: "パッケージの詳細と変更履歴",
    "alt-01-game": "デモゲーム iME Arena。画面の右端に iMemEngn のボタン。所持ゴールドは 1,260。",
    "alt-02-search": "メモリタブ。値の欄に 1260 を入れ、32 ビット整数を選んだところ。",
    "alt-03-results": "検索結果は 11 件。ほとんどが 1260。",
    "alt-04-refined": "1284 で絞り込むと、残りは 1 件。",
    "alt-05-edit": "0x658c571d8 の値を編集中。50000 を入力し、書き込みと固定のボタンがある。",
    "alt-06-after": "ゲームに戻ると、ゴールドは 50,000。",
    "alt-07-speed": "Speed タブ。0.25× から 10× までのプリセットと、Unity・画面更新・時計の方式。",
    "alt-09-il2cpp": "IL2CPP ツールで Arena.PlayerData のフィールドを表示。gold のオフセットは 0x28。",
    "alt-08-tools": "Tools タブ: チートテーブル、メモリビューア、オフセットパッチ、ウォッチポイント、逆アセンブラ、IL2CPP、Lua スクリプト、位置情報。",
    langLabel: "言語",
    storyLabel: "iMemEngn でできること",
    copyFailed: "コピーできませんでした。URL を長押ししてコピーしてください。",
    docTitle: "iMemEngn — ゲームの中で動くメモリエディタ",
    docDesc: "iMemEngn は iOS 向けのアプリ内メモリエディタです。値を探し、絞り込み、書き換え、ゲームの速さを変え、Unity IL2CPP のクラスを調べられます。",
  };
  const CAPTION_JA = { gold: "ゴールド", search: "検索", matches: "件", match: "件", "new value": "新しい値", speed: "速さ" };

  const root = document.documentElement;
  const nodes = [...document.querySelectorAll("[data-i18n]")];
  const english = new Map(nodes.map((n) => [n, n.textContent]));
  const altNodes = [...document.querySelectorAll("[data-i18n-alt]")].map((n) => [n, n.alt]);
  const labelNodes = [...document.querySelectorAll("[data-i18n-label]")].map((n) => [n, n.getAttribute("aria-label")]);
  const metaDesc = document.querySelector('meta[name="description"]');
  const enTitle = document.title, enDesc = metaDesc ? metaDesc.content : "";
  let lang = "en";

  const readout = document.querySelector(".readout");
  const readValue = document.querySelector(".readout-value");
  const readCaption = document.querySelector(".readout-caption");
  const shots = new Map([...document.querySelectorAll(".shot")].map((img) => [img.dataset.shot, img]));
  const steps = [...document.querySelectorAll(".step")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let current = null;
  let shownValue = readValue.textContent;
  let pendingCaption = null;
  let swapTimer = 0;

  const caption = (key) => (lang === "ja" && CAPTION_JA[key]) || key;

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
    for (const [n, en] of altNodes) n.alt = (ja && JA[n.dataset.i18nAlt]) || en;
    for (const [n, en] of labelNodes) n.setAttribute("aria-label", (ja && JA[n.dataset.i18nLabel]) || en);
    document.title = ja ? JA.docTitle : enTitle;
    if (metaDesc) metaDesc.content = ja ? JA.docDesc : enDesc;
    for (const b of document.querySelectorAll("[data-lang]")) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    }
    if (current) {
      pendingCaption = current.dataset.caption;
      if (!swapTimer) readCaption.textContent = caption(pendingCaption);
    }
    try { localStorage.setItem("ime-lang", lang); } catch (_) { /* private mode */ }
  }

  function activate(step) {
    if (step === current) return;
    current = step;
    for (const s of steps) s.classList.toggle("is-active", s === step);
    for (const [name, img] of shots) {
      const on = name === step.dataset.shot;
      img.classList.toggle("is-active", on);
      if (on) img.loading = "eager";
    }
    // Only the latest step wins: a quick scroll back cancels a swap still in flight.
    const value = step.dataset.readout;
    pendingCaption = step.dataset.caption;
    clearTimeout(swapTimer); swapTimer = 0;
    if (shownValue === value || reduce) {
      readout.classList.remove("is-swapping");
      readValue.textContent = shownValue = value;
      readCaption.textContent = caption(pendingCaption);
      return;
    }
    readout.classList.add("is-swapping");
    swapTimer = setTimeout(() => {
      swapTimer = 0;
      readValue.textContent = shownValue = value;
      readCaption.textContent = caption(pendingCaption);
      readout.classList.remove("is-swapping");
    }, 220);
  }

  // The step crossing a thin band of the viewport owns the phone: the middle on wide screens,
  // and just below the pinned phone on narrow ones, where the text is visible.
  const narrow = window.matchMedia("(max-width: 860px)");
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
