// iMemEngn product page: pin the device, swap its screen and the readout as the steps scroll by
// (an iPad on iPad, an iPhone everywhere else; both in the hero),
// switch English / Japanese / Simplified Chinese / Korean, and copy the source URL.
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
    "alt-07-speed": "スピードタブ。0.25× から 10× までのプリセットと、Unity・画面更新・時計の方式。",
    "alt-09-il2cpp": "IL2CPP ツールで Arena.PlayerData のフィールドを表示。gold のオフセットは 0x28。",
    "alt-08-tools": "ツールタブ: チートテーブル、メモリビューア、オフセットパッチ、ウォッチポイント、逆アセンブラ、IL2CPP、Lua スクリプト、位置情報。",
  };

  const ZH = {
    skip: "跳到安装方法",
    addSileo: "添加到 Sileo",
    addZebra: "添加到 Zebra",
    howInstall: "安装方法",
    heroTitle: "修改游戏中的<wbr>数值。",
    heroLead: "iMemEngn 是一款在游戏内运行的内存编辑器。无需离开游戏，就能搜索数值、缩小结果范围并进行修改。",
    wayJbName: "越狱设备",
    wayJb: "iOS 16 及更高版本。从本软件源安装。",
    wayIpaName: "未越狱设备",
    wayIpa: "支持最新的 iOS 版本。注入游戏的 IPA 后，只在该游戏内运行。",
    heroFine: "Beta 版。截图中的游戏是为测试 iMemEngn 而制作的演示游戏 iME Arena。",
    s1Title: "用屏幕上<wbr>看到的数值<wbr>搜索。",
    s1Body: "游戏中显示金币为 1,260。输入 1260 并搜索。iMemEngn 可在游戏内存中搜索 8～64 位整数、浮点数、文本、字节特征和经 XOR 加密的数值。",
    s2Title: "继续游戏，<wbr>再用\u2060“改善”<wbr>缩小结果。", // \u2060: no break before the quote
    s2Body: "第一次搜索会找到内存中所有的 1260。赢下一场战斗后，金币增加到 1,284。用新数值再次搜索，结果就缩小到 1 个。",
    s2bTitle: "只剩 1 个结果",
    s2bBody: "只剩下一个地址。结果每秒刷新两次，可以一边玩一边看着数值变化。",
    s3Title: "修改<wbr>数值。",
    s3Body: "轻点该结果，输入新的数值，再轻点“写入”。“冻结”可以把数值固定住，或者让它不低于你设定的值。",
    s3bTitle: "修改结果反映到游戏中",
    s3bBody: "关闭面板后，金币已经变成 50,000。",
    s4Title: "改变<wbr>游戏速度。",
    s4Body: "可在 0.25× 到 10× 之间调整游戏速度。在 Unity 游戏中，iMemEngn 会更改游戏的时间缩放（timeScale）。其他游戏则通过画面刷新时间或系统时钟来变速。",
    s5Title: "查看 Unity 游戏的内部。",
    s5Body: "IL2CPP 浏览器按类列出游戏的字段，显示每个字段的名称、类型和偏移，还能查找存活的实例。在本例中，gold 字段位于 PlayerData 的偏移 0x28 处。",
    s6Title: "更多<wbr>工具。",
    t1: "指针扫描（游戏重新启动后也能再次找到同一个数值）",
    t2: "监视点，找出是哪段代码写入了某个地址",
    t3: "作弊表、偏移补丁和 ARM64 反汇编器",
    t4: "Lua 脚本，支持 GameGuardian 的 gg.* API",
    t5: "触控录制与播放",
    t6: "虚拟定位，支持路线、可调的移动速度和摇杆",
    installTitle: "安装",
    jbTitle: "越狱设备",
    jbReq: "iOS 16 及更高版本",
    jbBody: "在 Sileo、Zebra 等包管理器中添加本软件源，然后安装 iMemEngn。之后在“设置”中为想要使用它的应用开启。",
    copy: "拷贝",
    copied: "已拷贝",
    copyFailed: "无法拷贝。请长按网址进行拷贝。",
    buildsCaption: "构建版本",
    colBuild: "构建",
    colStatus: "适用于",
    stRootless: "rootless 越狱（主要构建）",
    stRoothide: "roothide 越狱",
    stRootful: "面向较旧的 iOS 版本（尚未在实机上测试）",
    ipaTitle: "未越狱设备",
    ipaReq: "支持最新的 iOS 版本",
    ipaBody: "用你常用的签名工具把 iMemEngn 注入游戏的 IPA，然后安装该游戏。iMemEngn 只在注入的游戏内运行，不会作用于整个系统或其他应用。",
    ipaCompat: "支持最新的 iOS 版本，但取决于应用和注入方式的兼容性。",
    dlTitle: "注入用文件",
    dlDeb: "用于 Sideloadly、Feather 和 eSign",
    dlDylib: "用于 LiveContainer",
    guidesTitle: "图文教程（英文）",
    gSideloadly: "在 Windows 电脑或 Mac 上",
    gOnDevice: "在 iPhone 上",
    notesTitle: "使用前须知",
    n1: "iMemEngn 不会绕过反作弊。在网络游戏中修改数值可能导致账号被封禁。",
    n4: "根据 iOS 版本、应用以及 iMemEngn 的安装方式，部分功能可能无法使用。",
    n3: "iMemEngn 是 Beta 版软件。如发现任何问题，欢迎反馈。",
    fPackages: "所有软件包",
    fDetails: "软件包详情和更新日志",
    langLabel: "语言",
    storyLabel: "iMemEngn 能做什么",
    docTitle: "iMemEngn — 在 iOS 游戏内运行的内存编辑器",
    docDesc: "iMemEngn 是在 iOS 游戏内运行的内存编辑器。可以搜索数值、缩小结果并修改，还能更改游戏速度、浏览 Unity IL2CPP 的类。越狱设备支持 iOS 16 及更高版本；未越狱设备通过注入 IPA 使用，支持最新的 iOS 版本。",
    "alt-01-game": "演示游戏 iME Arena，屏幕右边缘有 iMemEngn 按钮。玩家有 1,260 金币。",
    "alt-02-search": "内存标签页：数值栏中输入了 1260，并选择了 32 位整数。",
    "alt-03-results": "1260 的搜索结果。",
    "alt-04-refined": "用 1284 进行“改善”后，只剩 1 个结果。",
    "alt-05-edit": "正在修改 0x658c571d8 处的数值：已输入 50000，并有写入和冻结按钮。",
    "alt-06-after": "回到游戏，金币显示为 50,000。",
    "alt-07-speed": "变速标签页：0.25× 到 10× 的预设，以及 Unity、画面刷新、时钟三种方式。",
    "alt-09-il2cpp": "IL2CPP 工具显示 Arena.PlayerData 的字段，gold 位于偏移 0x28。",
    "alt-08-tools": "工具标签页：作弊表、内存查看器、偏移补丁、监视点、反汇编器、IL2CPP、Lua 脚本和定位。",
  };

  const KO = {
    skip: "설치 방법으로 건너뛰기",
    addSileo: "Sileo에 추가",
    addZebra: "Zebra에 추가",
    howInstall: "설치 방법",
    heroTitle: "게임에 저장된 값을 바꾸세요.",
    heroLead: "iMemEngn은 게임 안에서 실행되는 메모리 에디터입니다. 게임을 떠나지 않고 값을 검색하고, 결과를 좁히고, 수정할 수 있습니다.",
    wayJbName: "탈옥 기기",
    wayJb: "iOS 16 이상. 이 저장소에서 설치합니다.",
    wayIpaName: "비탈옥 기기",
    wayIpa: "최신 iOS 버전도 지원합니다. 게임의 IPA에 주입하며, 그 게임 안에서만 동작합니다.",
    heroFine: "베타 버전입니다. 스크린샷 속 게임은 iMemEngn 테스트용으로 만든 데모 게임 iME Arena입니다.",
    s1Title: "화면에 보이는 값으로 검색하세요.",
    s1Body: "게임에 골드가 1,260으로 표시됩니다. 1260을 입력하고 검색합니다. iMemEngn은 게임 메모리에서 8~64비트 정수, 부동소수점 수, 텍스트, 바이트 패턴, XOR로 숨겨진 값을 검색합니다.",
    s2Title: "게임을 진행한 다음 재검색하세요.",
    s2Body: "첫 검색에서는 메모리에 있는 1260이 모두 검색됩니다. 전투에서 이기면 골드가 1,284로 늘어납니다. 새 값으로 다시 검색하면 결과가 하나로 좁혀집니다.",
    s2bTitle: "남은 결과는 1개",
    s2bBody: "주소가 하나만 남았습니다. 결과는 1초에 두 번 갱신되므로, 플레이하면서 값이 바뀌는 것을 볼 수 있습니다.",
    s3Title: "값을 바꾸세요.",
    s3Body: "결과를 탭하고 새 값을 입력한 다음 ‘쓰기’를 탭합니다. ‘고정’을 사용하면 값을 그대로 유지하거나, 설정한 값 아래로 내려가지 않게 할 수 있습니다.",
    s3bTitle: "바꾼 값이 게임에 반영됩니다",
    s3bBody: "패널을 닫으면 골드가 50,000이 되어 있습니다.",
    s4Title: "게임 속도를 바꾸세요.",
    s4Body: "게임 속도를 0.25×에서 10×까지 조절합니다. Unity 게임에서는 iMemEngn이 게임의 타임 스케일(timeScale)을 변경합니다. 다른 게임은 화면 갱신 타이밍이나 시스템 시계를 통해 속도를 바꿉니다.",
    s5Title: "Unity 게임의 내부를 살펴보세요.",
    s5Body: "IL2CPP 브라우저는 게임의 클래스를 나열하고 각 필드의 이름, 타입, 오프셋을 보여 주며, 살아 있는 인스턴스도 찾습니다. 이 예에서 gold 필드는 PlayerData의 오프셋 0x28에 있습니다.",
    s6Title: "더 많은 도구.",
    t1: "포인터 스캔(게임을 재시작한 후에도 같은 값을 다시 찾을 수 있음)",
    t2: "어떤 코드가 주소에 쓰는지 보여 주는 감시점",
    t3: "치트 테이블, 오프셋 패처, ARM64 디스어셈블러",
    t4: "GameGuardian의 gg.* API를 지원하는 Lua 스크립트",
    t5: "터치 기록 및 재생",
    t6: "경로, 조절 가능한 이동 속도, 조이스틱을 지원하는 위치 스푸핑",
    installTitle: "설치",
    jbTitle: "탈옥 기기",
    jbReq: "iOS 16 이상",
    jbBody: "Sileo, Zebra 등의 패키지 관리자에 이 저장소를 추가하고 iMemEngn을 설치합니다. 그런 다음 설정 앱에서 사용할 앱에 대해 켜세요.",
    copy: "복사",
    copied: "복사됨",
    copyFailed: "복사할 수 없습니다. URL을 길게 눌러 복사하세요.",
    buildsCaption: "빌드",
    colBuild: "빌드",
    colStatus: "대상",
    stRootless: "rootless 탈옥(기본 빌드)",
    stRoothide: "roothide 탈옥",
    stRootful: "이전 iOS 버전용(아직 실기기에서 테스트하지 않음)",
    ipaTitle: "비탈옥 기기",
    ipaReq: "최신 iOS 버전 지원",
    ipaBody: "원하는 서명 도구로 iMemEngn을 게임의 IPA에 주입한 다음 게임을 설치합니다. iMemEngn은 주입한 게임 안에서만 동작하며, 시스템 전체나 다른 앱에서는 동작하지 않습니다.",
    ipaCompat: "최신 iOS 버전을 지원합니다(앱과 주입 방식에 따라 제한이 있을 수 있음).",
    dlTitle: "주입용 파일",
    dlDeb: "Sideloadly, Feather, eSign용",
    dlDylib: "LiveContainer용",
    guidesTitle: "단계별 가이드(영어)",
    gSideloadly: "Windows PC 또는 Mac에서",
    gOnDevice: "iPhone에서",
    notesTitle: "사용 전 주의 사항",
    n1: "iMemEngn은 안티치트를 우회하지 않습니다. 온라인 게임에서 값을 바꾸면 계정이 정지될 수 있습니다.",
    n4: "iOS 버전, 앱, iMemEngn 설치 방법에 따라 일부 기능을 사용하지 못할 수 있습니다.",
    n3: "iMemEngn은 베타 소프트웨어입니다. 문제가 있으면 알려 주세요.",
    fPackages: "모든 패키지",
    fDetails: "패키지 세부 정보 및 변경 내역",
    langLabel: "언어",
    storyLabel: "iMemEngn으로 할 수 있는 일",
    docTitle: "iMemEngn — iOS 게임 안에서 실행되는 메모리 에디터",
    docDesc: "iMemEngn은 iOS 게임 안에서 실행되는 메모리 에디터입니다. 값을 검색하고 재검색하여 수정하고, 게임 속도를 바꾸고, Unity IL2CPP 클래스를 살펴볼 수 있습니다. 탈옥 기기는 iOS 16 이상을 지원하며, 탈옥하지 않은 기기에서도 IPA 주입으로 최신 iOS 버전을 지원합니다.",
    "alt-01-game": "데모 게임 iME Arena. 화면 오른쪽 끝에 iMemEngn 버튼, 보유 골드는 1,260.",
    "alt-02-search": "메모리 탭. 값 입력란에 1260을 입력하고 32비트 정수를 선택한 화면.",
    "alt-03-results": "1260의 검색 결과.",
    "alt-04-refined": "1284로 재검색한 뒤 하나만 남은 결과.",
    "alt-05-edit": "0x658c571d8의 값을 수정하는 화면. 입력한 50000과 쓰기, 고정 버튼.",
    "alt-06-after": "게임으로 돌아온 화면. 골드는 50,000.",
    "alt-07-speed": "속도 탭. 0.25×부터 10×까지의 프리셋과 Unity, 화면 갱신, 시계 방식.",
    "alt-09-il2cpp": "IL2CPP 도구에 표시된 Arena.PlayerData의 필드. gold의 오프셋은 0x28.",
    "alt-08-tools": "도구 탭: 치트 테이블, 메모리 뷰어, 오프셋 패처, 감시점, 디스어셈블러, IL2CPP, Lua 스크립트, 위치.",
  };

  // Keys are the values of <html lang> and of the buttons' data-lang; English is the markup itself.
  const DICTS = { ja: JA, "zh-Hans": ZH, ko: KO };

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

  // <wbr> marks where a heading may break. The strings are constants in this file, but they are
  // still built from text nodes and <wbr> elements rather than parsed as HTML.
  function setText(n, text) {
    if (!text.includes("<wbr>")) { n.textContent = text; return; }
    n.textContent = "";
    text.split("<wbr>").forEach((part, i) => {
      if (i) n.appendChild(document.createElement("wbr"));
      if (part) n.appendChild(document.createTextNode(part));
    });
  }

  // The string for a key in the current language, or undefined for English.
  const hasOwn = Object.hasOwn || ((o, k) => Object.prototype.hasOwnProperty.call(o, k)); // Safari < 15.4
  const tr = (key) => (hasOwn(DICTS, lang) ? DICTS[lang][key] : undefined);
  const copyStatus = document.getElementById("copy-status");

  // save: only a tap on the switch is remembered; the detected language is not.
  function setLang(next, save) {
    lang = hasOwn(DICTS, next) ? next : "en";
    root.lang = lang;
    for (const n of nodes) setText(n, tr(n.dataset.i18n) || english.get(n));
    altNodes = altNodes || [...document.querySelectorAll("[data-i18n-alt]")].map((n) => [n, n.alt]);
    for (const [n, en] of altNodes) n.alt = tr(n.dataset.i18nAlt) || en;
    for (const [n, en] of labelNodes) n.setAttribute("aria-label", tr(n.dataset.i18nLabel) || en);
    document.title = tr("docTitle") || enTitle;
    if (metaDesc) metaDesc.content = tr("docDesc") || enDesc;
    for (const b of document.querySelectorAll("[data-lang]")) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    }
    copyStatus.textContent = ""; // a copy message in the old language would linger
    if (save) {
      try { localStorage.setItem("ime-lang-choice", lang); } catch (_) { /* private mode */ }
    }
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
    b.addEventListener("click", () => setLang(b.dataset.lang, true));
  }
  // The inline script in <head> already picked the language (saved choice, then the browser's).
  setLang(root.lang);

  const copy = document.getElementById("copy");
  copy.addEventListener("click", async () => {
    const source = document.getElementById("source-url");
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      const done = tr("copied") || "Copied";
      copy.textContent = done;
      copyStatus.textContent = done;
      setTimeout(() => { copy.textContent = tr("copy") || english.get(copy); copyStatus.textContent = ""; }, 1800);
    } catch (_) {
      // Clipboard blocked: select the URL so a long press or Cmd-C copies it.
      const range = document.createRange();
      range.selectNodeContents(source);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
      copyStatus.textContent = tr("copyFailed") || "Could not copy. Press and hold the URL to copy it.";
    }
  });
})();
