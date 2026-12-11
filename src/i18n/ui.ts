import type { LocaleCode } from './locales';

export interface DemoStepCopy {
  badge: string;
  title: string;
  desc: string;
  checks: string[];
}

export interface UiCopy {
  seoTitle: string;
  seoDescription: string;
  navGuides: string;
  navHow: string;
  navPricing: string;
  navGetApp: string;
  heroPill: string;
  heroTitle: string;
  heroLead: string;
  ctaAppStoreSmall: string;
  ctaExploreGuides: string;
  ctaDownloadNow: string;
  heroChips: string[];
  demoAriaLabel: string;
  demoPause: string;
  demoPlay: string;
  demoSteps: DemoStepCopy[];
  howEyebrow: string;
  howTitle: string;
  howSub: string;
  howSteps: { title: string; desc: string }[];
  mode1Tag: string;
  mode1Title: string;
  mode1Desc: string;
  mode2Tag: string;
  mode2Title: string;
  mode2Desc: string;
  honestyTitle: string;
  honestyItems: string[];
  guidesEyebrow: string;
  guidesTitle: string;
  guidesSub: string;
  catAll: string;
  catPassports: string;
  catVisas: string;
  catPrinting: string;
  catShooting: string;
  catCompare: string;
  guideCountTemplate: string;
  guideChecklistTitle: string;
  keepReading: string;
  calloutTitle: string;
  calloutDesc: string;
  pricingEyebrow: string;
  pricingTitle: string;
  numbersTitle: string;
  numbersDesc: string;
  numbersItems: { value: string; label: string }[];
  proTitle: string;
  proDesc: string;
  planYearlyName: string;
  planYearlySub: string;
  planWeeklyName: string;
  planWeeklySub: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  footerTagline: string;
  footerPrivacy: string;
  footerTerms: string;
  footerDownload: string;
  footerMoreApps: string;
  footerAppSublive: string;
  footerAppTmirror: string;
  footerAppShrinkkit: string;
  footerAppBrowserCast: string;
  footerAppFinderx: string;
  footerAppStudFinder: string;
  footerAppTools: string;
}

const EN: UiCopy = {
  seoTitle: 'SnapID — Passport & ID Photo Studio on iPhone',
  seoDescription:
    'Passport, visa and ID photos on iPhone: 270+ official specs for 100+ countries, wireless remote shutter, on-device background change, 4×6 print sheets.',
  navGuides: 'Guides',
  navHow: 'How it works',
  navPricing: 'Pricing',
  navGetApp: 'Get the app',
  heroPill: '100% On-Device • 270+ Official Specs',
  heroTitle: 'SnapID — passport & ID photos on iPhone',
  heroLead:
    'Shoot at 1.5 m with a wireless remote shutter, replace backgrounds cleanly on-device, pass official compliance checks, and export digital files or 4×6 print sheets — zero cloud upload.',
  ctaAppStoreSmall: 'Download on the',
  ctaExploreGuides: 'Browse 15 guides',
  ctaDownloadNow: 'Get SnapID on App Store',
  heroChips: ['iOS 16+', '100+ Countries', 'No Account', 'Zero Upload'],
  demoAriaLabel: 'SnapID 4-step workflow preview',
  demoPause: '❚❚ Pause demo',
  demoPlay: '▶ Play demo',
  demoSteps: [
    {
      badge: 'Step 1 • Pick Official Spec',
      title: '270+ Official Templates',
      desc: 'Search by country or document type — US Passport, Schengen Visa, UK, China, Japan, Canada, or custom mm/in/px.',
      checks: ['2×2 in / 35×45 mm', '300 DPI', 'Official Colors'],
    },
    {
      badge: 'Step 2 • Wireless Remote Camera',
      title: 'Shoot Solo at 1.5 Meters',
      desc: 'Open the local QR link on any second phone or laptop browser to preview live, focus, and trigger a 3s/10s shutter.',
      checks: ['Local Wi-Fi Only', 'No 2nd App', 'Zero Selfie Distortion'],
    },
    {
      badge: 'Step 3 • Hair-Level Cutout & Check',
      title: 'Auto-Crop & Compliance Checklist',
      desc: 'Aligns eye level and head-to-chin ratio, replaces the background cleanly on-device, and checks lighting, pose, and sharpness.',
      checks: ['Pure White / Gray / Blue', 'Eye-Level Lock', 'On-Device Vision'],
    },
    {
      badge: 'Step 4 • Export & 4×6 Print',
      title: 'Digital Upload or Low-Cost Print',
      desc: 'Save an embassy-ready JPEG/PNG sized for online forms, or a 4×6 inch 300 DPI sheet with cut lines for CVS, Walgreens, or Walmart.',
      checks: ['≤240 KB Ready', '4×6 Cut Marks', '6-Month Expiry Tracker'],
    },
  ],
  howEyebrow: 'How it works',
  howTitle: 'Four steps from wall to embassy-ready photo.',
  howSub: 'Built as a real camera studio, not a cloud beauty filter. Every step runs locally on your iPhone or iPad.',
  howSteps: [
    {
      title: 'Pick Official Spec',
      desc: 'Choose from 270+ official templates across 100+ countries & regions, or enter custom dimensions in mm, inches, or pixels.',
    },
    {
      title: 'Shoot or Import',
      desc: 'Capture with the built-in wireless remote camera at 1.5 m distance, or import an existing portrait from your photo library.',
    },
    {
      title: 'Crop, Cutout & Check',
      desc: 'Auto-level eyes, apply hair-level solid background replacement, and verify dimensions, head ratio, lighting, and pose.',
    },
    {
      title: 'Export & Print 4×6',
      desc: 'Export an embassy-compliant digital file or a 300 DPI 4×6 print sheet with cut marks for low-cost retail printing (under $0.50).',
    },
  ],
  mode1Tag: 'Capture Mode 1',
  mode1Title: 'Wireless Remote Camera (Local Wi-Fi)',
  mode1Desc:
    'Set your iPhone 1.5 m away on a tripod or shelf, scan the QR code from any browser (iPhone, Android, iPad, or Mac), and control live preview, tap-to-focus, exposure, zoom, and countdown shutter without installing a second app.',
  mode2Tag: 'Capture Mode 2',
  mode2Title: 'Import from Photo Library',
  mode2Desc:
    'Already have a sharp front-facing portrait taken in even lighting? Import it directly from Photos — SnapID runs the exact same geometry alignment, hair-level background cutout, compliance checklist, and 4×6 print layout.',
  honestyTitle: 'What SnapID does — and deliberately refuses to do',
  honestyItems: [
    '100% on-device processing using Apple Vision & Core Image — your portraits never leave your iPhone.',
    'Pure solid official backgrounds only (white, light gray, cream, light blue, red) with one-tap original toggle.',
    'No AI face reshaping, skin smoothing, or fake clothing swaps — alterations that get official passport applications rejected.',
    'No account required, no microphone permission, and no cloud storage of your biometric photos.',
  ],
  guidesEyebrow: 'Guides & Specifications',
  guidesTitle: 'Guides for the exact document you need',
  guidesSub: 'Step-by-step specifications, shooting tips, and low-cost printing workflows for passports, visas, and IDs.',
  catAll: 'All guides',
  catPassports: 'Passports',
  catVisas: 'Visas & IDs',
  catPrinting: 'Printing',
  catShooting: 'Shooting',
  catCompare: 'Compare',
  guideCountTemplate: 'Showing {shown} of {total} guides',
  guideChecklistTitle: 'Official compliance checklist',
  keepReading: 'Keep reading',
  calloutTitle: 'Skip the pricey pharmacy photo booth',
  calloutDesc:
    'Export a 300 DPI 4×6 print sheet in SnapID and print it at CVS, Walgreens, or Walmart for under $0.50 — or upload the compliant digital file directly.',
  pricingEyebrow: 'Numbers & Pricing',
  pricingTitle: 'Clear numbers, simple pricing',
  numbersTitle: 'What the numbers actually mean',
  numbersDesc: 'Verified directly against the built-in specification database and local export engine:',
  numbersItems: [
    { value: '270+', label: 'Official passport, visa, ID & license templates built in' },
    { value: '100+', label: 'Countries and regions covered offline, plus custom sizes' },
    { value: '300 DPI', label: 'Print-grade 4×6 inch (1800×1200 px) layout with cut lines' },
    { value: '0 bytes', label: 'Biometric photo data uploaded to any cloud server' },
  ],
  proTitle: 'Try SnapID Pro',
  proDesc:
    'Free to download and test the full workflow with your camera, photo library, or built-in sample photo. Requires iOS 16 or later.',
  planYearlyName: 'SnapID Pro Yearly',
  planYearlySub: 'Only $0.58/wk · Save 71% · Unlimited all year',
  planWeeklyName: 'SnapID Pro Weekly',
  planWeeklySub: 'Flexible weekly · Great for urgent trips',
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'Does SnapID upload my photos to the cloud?',
      a: 'No. Portrait segmentation, eye alignment, compliance checks, and 4×6 print rendering all run 100% locally on your iPhone or iPad. When using the wireless remote shutter, live preview stays strictly on your local Wi-Fi network.',
    },
    {
      q: 'How does the wireless remote camera work?',
      a: 'Start a remote session in SnapID and scan the QR code from any second phone, tablet, or laptop on the same Wi-Fi. You get live preview, tap-to-focus, zoom, exposure, and 0/3/10s countdown shutter right in the browser — no second app needed.',
    },
    {
      q: 'Can I print SnapID photos at CVS, Walgreens, or Walmart?',
      a: 'Yes. SnapID exports a standard 4×6 inch (1800×1200 px @ 300 DPI) print sheet with outer crop marks. Upload that 4×6 image as a regular photo print (about $0.39 at Walgreens, $0.42 at CVS, $0.18 at Walmart — prices checked Dec 2026) and trim along the marks.',
    },
    {
      q: 'Does SnapID retouch or alter my face with AI?',
      a: 'No. Embassies and passport agencies reject digitally altered faces. SnapID only performs compliant geometry cropping, solid background replacement, and optical quality checks — never face reshaping or beauty filters.',
    },
    {
      q: 'How much does SnapID Pro cost?',
      a: 'SnapID is free to download and test (including a built-in sample photo). SnapID Pro unlocks HD export, sharing, and 4×6 print layouts at $1.99/week or $29.99/year. You can cancel anytime in your iPhone subscription settings.',
    },
    {
      q: 'Which iPhone or iOS version do I need?',
      a: 'SnapID runs natively on iPhone and iPad with iOS 16 or later. The browser remote shutter works on any modern phone or computer browser on the same local network.',
    },
  ],
  footerTagline: 'Passport & ID Photo Studio • 270+ Official Specs • 100% On-Device',
  footerPrivacy: 'Privacy Policy',
  footerTerms: 'Terms of Service',
  footerDownload: 'Download on the App Store',
  footerMoreApps: "More apps",
  footerAppSublive: "SubLive — live subtitles for any video",
  footerAppTmirror: "TMirror — mirror your iPhone to the Tesla screen",
  footerAppShrinkkit: "ShrinkKit — compress videos on iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — mirror iPhone to any browser",
  footerAppFinderx: "FinderX — right-click new file on Mac Finder",
  footerAppStudFinder: "Stud Finder — find studs & metal in walls",
  footerAppTools: "Subtitle tools — convert & merge SRT/VTT/ASS subtitles",
};

const ZH_CN: UiCopy = {
  seoTitle: 'SnapID — 专业护照与证件照相机（纯本地离线）',
  seoDescription:
    '覆盖 100+ 国家与地区 270+ 项官方护照、签证与证件规格，支持局域网无线遥控拍摄、端侧发丝级换底、官方合规清单检测与 4×6 冲印排版，100% 本地处理不上传云端。',
  navGuides: '拍摄指南',
  navHow: '使用流程',
  navPricing: '价格说明',
  navGetApp: '下载 App',
  heroPill: '100% 本地离线 • 270+ 项官方规格',
  heroTitle: 'SnapID — 用 iPhone 拍出合规护照与证件照',
  heroLead:
    '支持 1.5 米无线遥控自拍、端侧发丝级换底、官方合规清单核验，以及电子版和 4×6 线下冲印排版导出——全程在 iPhone 本地完成，零云端上传。',
  ctaAppStoreSmall: '前往下载',
  ctaExploreGuides: '查看 15 篇指南',
  ctaDownloadNow: '前往 App Store 下载 SnapID',
  heroChips: ['iOS 16+', '100+ 个国家/地区', '免注册账号', '零云端上传'],
  demoAriaLabel: 'SnapID 四步制作流程演示',
  demoPause: '❚❚ 暂停演示',
  demoPlay: '▶ 播放演示',
  demoSteps: [
    {
      badge: '步骤 1 • 选择官方规格',
      title: '内置 270+ 项官方模板',
      desc: '按国家或证件类型秒搜：中国护照/签证、美护/美签、申根签证、英护、日韩加澳，亦支持自定义 mm/in/px。',
      checks: ['33×48 mm / 2×2 in', '300 DPI', '法定底色'],
    },
    {
      badge: '步骤 2 • 局域网无线遥控',
      title: '1.5 米单人遥控拍摄',
      desc: '用另一台手机或电脑浏览器扫码连接，即可实时取景、点按对焦、调节曝光并触发 3/10 秒倒计时快门。',
      checks: ['仅限本地 Wi-Fi', '遥控端免装 App', '告别广角大脸变形'],
    },
    {
      badge: '步骤 3 • 发丝级换底与合规检测',
      title: '智能构图与官方审查清单',
      desc: '自动对齐双眼水平与头身比例，端侧发丝级纯色换底，逐项核验尺寸、头占比、光照与清晰度。',
      checks: ['纯白 / 浅灰 / 蓝底 / 红底', '瞳孔水平校准', '端侧 Vision 检测'],
    },
    {
      badge: '步骤 4 • 电子版与 4×6 排版',
      title: '在线提交或低成本冲印',
      desc: '自动压缩满足领馆体积要求（如美签 ≤240KB），或生成带裁切十字标的 4×6 英寸 300 DPI 冲印排版图。',
      checks: ['≤240 KB 电子版', '4×6 裁切十字标', '6 个月有效期提醒'],
    },
  ],
  howEyebrow: '使用流程',
  howTitle: '四步闭环，从白墙到使领馆合规照。',
  howSub: '坚持专业相机与光学规范，不做虚假云端磨皮。所有图像处理均在 iPhone/iPad 本地完成。',
  howSteps: [
    {
      title: '选择官方规格',
      desc: '内置 100+ 个国家与地区 270+ 项官方护照、签证、驾照模板，也支持自定义宽高与 DPI。',
    },
    {
      title: '遥控拍摄或导入',
      desc: '通过局域网无线遥控器在 1.5 米外轻松自拍，或直接从系统相册导入已有正面人像。',
    },
    {
      title: '裁剪、换底与核验',
      desc: '自动双眼水平矫正与黄金比例构图，端侧发丝级纯色换底，并输出逐项官方合规审查清单。',
    },
    {
      title: '导出电子照与 4×6 排版',
      desc: '一键导出使领馆网申电子版，或带外侧裁切线的 4×6 英寸 300 DPI 冲印排版，省下高昂照相馆费用。',
    },
  ],
  mode1Tag: '入口 1',
  mode1Title: '局域网无线遥控相机',
  mode1Desc:
    '把 iPhone 架在 1.5 米外，用同一 Wi-Fi 下任意手机、iPad 或电脑浏览器扫码，即可获得实时预览、点按对焦、变焦、曝光补偿与倒计时快门——遥控端无需安装任何 App。',
  mode2Tag: '入口 2',
  mode2Title: '从系统相册导入',
  mode2Desc:
    '已有光线均匀的正面人像？直接从相册导入即可复用完整的智能构图、端侧发丝级换底、合规检查清单和 4×6 冲印排版能力。',
  honestyTitle: 'SnapID 坚持做什么，以及明确不做什么',
  honestyItems: [
    '100% 端侧本地处理（Apple Vision + Core Image），人像原图与成片绝不上传云端服务器。',
    '仅提供法定纯色合规背景替换（纯白、浅灰、奶白、淡蓝、红底），支持一键切换原图核对。',
    '拒绝 AI 瘦脸、虚假磨皮和换装——这些会导致护照与签证官方审核直接拒签。',
    '无需注册登录、不申请麦克风权限，本地私有保管并提供 6 个月照片有效期提醒。',
  ],
  guidesEyebrow: '规格与实战指南',
  guidesTitle: '按你要办理的证件，直接查标准与避坑指南',
  guidesSub: '涵盖热门国家护照、签证规格、无线遥控自拍技巧与 4×6 线下低成本冲印方案。',
  catAll: '全部指南',
  catPassports: '各国护照',
  catVisas: '签证与证件',
  catPrinting: '冲印与排版',
  catShooting: '拍摄技巧',
  catCompare: '方案对比',
  guideCountTemplate: '当前显示 {shown} / 共 {total} 篇指南',
  guideChecklistTitle: '官方合规核对要点',
  keepReading: '继续阅读',
  calloutTitle: '告别高价照相馆与药店拍立得',
  calloutDesc:
    '用 SnapID 导出 300 DPI 标准 4×6 英寸冲印排版，在 CVS / Walgreens / 冲印店花几毛钱即可洗出多张合规证件照，或直接上传电子版。',
  pricingEyebrow: '核心数据与定价',
  pricingTitle: '透明的参数，简单的订阅方案',
  numbersTitle: '这些数字代表什么',
  numbersDesc: '全部对应应用内置规格库与本地渲染引擎的实测能力：',
  numbersItems: [
    { value: '270+ 项', label: '内置全球官方护照、签证、身份证与驾照模板' },
    { value: '100+ 个', label: '离线覆盖的国家与地区，并支持完全自定义尺寸' },
    { value: '300 DPI', label: '标准 4×6 英寸（1800×1200 px）带裁切线冲印排版' },
    { value: '0 字节', label: '上传至外部云端服务器的人像隐私数据' },
  ],
  proTitle: '解锁 SnapID Pro',
  proDesc:
    '免费下载并完整体验全部流程（支持内置样张测试）。需要 iOS 16 或更高版本。',
  planYearlyName: 'SnapID Pro 年度会员',
  planYearlySub: '折合 $0.58/周 · 立省 71% · 全年无限次使用',
  planWeeklyName: 'SnapID Pro 周度会员',
  planWeeklySub: '灵活按周订阅 · 适合临时紧急出行办证',
  faqTitle: '常见问题',
  faqs: [
    {
      q: 'SnapID 会把我的照片上传到云端吗？',
      a: '不会。人像发丝级抠图、双眼水平对齐、合规检测与 4×6 冲印排版全部 100% 在你的 iPhone / iPad 本地运行。使用无线遥控拍照时，实时预览仅在你的本地局域网内传输。',
    },
    {
      q: '无线遥控拍照需要两台设备都安装 App 吗？',
      a: '不需要。只要拍摄主机（iPhone/iPad）运行 SnapID，同一 Wi-Fi 下的任意手机、平板或电脑浏览器扫码即可遥控预览、对焦和拍照。',
    },
    {
      q: '导出的 4×6 冲印排版支持 CVS、Walgreens 或国内冲印店吗？',
      a: '完全支持。SnapID 严格按 4×6 英寸（1800×1200 px @ 300 DPI）输出并附带外侧裁切十字标，按普通 6 寸照片冲印后沿十字线裁剪即可。',
    },
    {
      q: 'SnapID 会对人脸做 AI 美颜或瘦脸吗？',
      a: '不会。各国使领馆和护照机构严禁修改面部生物特征。SnapID 仅做合规几何裁剪、纯色底色替换与光学检测，确保照片顺利过审。',
    },
    {
      q: 'SnapID Pro 的价格是多少？',
      a: '应用免费下载，可先用相机、相册或内置样张体验流程。SnapID Pro 提供 $1.99/周 和 $29.99/年 两种自动续期订阅，可随时在 iPhone 设置中取消。',
    },
    {
      q: '支持哪些设备与系统版本？',
      a: '原生支持运行 iOS 16 及以上版本的 iPhone 和 iPad；浏览器无线遥控端兼容同一局域网下的各类主流手机与桌面浏览器。',
    },
  ],
  footerTagline: '专业护照与证件照相机 • 270+ 项官方规格 • 100% 本地离线',
  footerPrivacy: '隐私政策',
  footerTerms: '服务条款',
  footerDownload: '前往 App Store 下载',
  footerMoreApps: "其他 App",
  footerAppSublive: "SubLive — 任何视频的实时字幕",
  footerAppTmirror: "TMirror — 把 iPhone 投到特斯拉屏幕",
  footerAppShrinkkit: "ShrinkKit — 在 iPhone 上压缩视频",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — 把 iPhone 投到浏览器",
  footerAppFinderx: "FinderX — Mac Finder 右键新建文件",
  footerAppStudFinder: "Stud Finder — 找墙内的立柱与金属",
  footerAppTools: "字幕工具 — SRT/VTT/ASS 字幕转换与合并",
};

const ZH_TW: UiCopy = {
  ...ZH_CN,
  seoTitle: 'SnapID — 專業護照與證件照相機（100% 本機離線）',
  seoDescription:
    '內建 100+ 國 270+ 項官方護照與簽證規格，支援區網無線遙控拍攝、本機髮絲級去背換底、官方合規檢核與 4×6 沖洗排版，完全不上傳雲端。',
  navGuides: '拍攝指南',
  navHow: '使用流程',
  navPricing: '價格方案',
  navGetApp: '下載 App',
  heroPill: '100% 本機離線 • 270+ 項官方規格',
  heroTitle: 'SnapID — 用 iPhone 拍出合規護照與證件照',
  heroLead:
    '支援 1.5 公尺無線遙控自拍、本機髮絲級去背換底、官方合規清單核驗，以及電子檔與 4×6 沖洗排版匯出——全程在 iPhone 本機完成，零雲端上傳。',
  ctaExploreGuides: '瀏覽 15 篇指南',
  ctaDownloadNow: '前往 App Store 下載 SnapID',
  heroChips: ['iOS 16+', '100+ 個國家/地區', '免註冊帳號', '零雲端上傳'],
  guidesEyebrow: '規格與實戰指南',
  guidesTitle: '依照您要辦理的證件，快速查閱官方規格',
  guidesSub: '涵蓋熱門國家護照、簽證規範、無線遙控自拍教學與 4×6 低成本沖洗流程。',
  catAll: '全部指南',
  catPassports: '各國護照',
  catVisas: '簽證與證件',
  catPrinting: '沖洗排版',
  catShooting: '拍攝技巧',
  catCompare: '方案比較',
  guideCountTemplate: '目前顯示 {shown} / 共 {total} 篇指南',
  guideChecklistTitle: '官方合規核對清單',
  keepReading: '繼續閱讀',
  pricingEyebrow: '核心數據與定價',
  pricingTitle: '透明的規格，簡單的訂閱方案',
  faqTitle: '常見問題',
  footerTagline: '專業護照與證件照相機 • 270+ 項官方規格 • 100% 本機離線',
  footerPrivacy: '隱私權政策',
  footerTerms: '服務條款',
  footerDownload: '前往 App Store 下載',
  footerMoreApps: "其他 App",
  footerAppSublive: "SubLive — 任何影片的即時字幕",
  footerAppTmirror: "TMirror — 把 iPhone 投到特斯拉螢幕",
  footerAppShrinkkit: "ShrinkKit — 在 iPhone 上壓縮影片",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — 把 iPhone 投到瀏覽器",
  footerAppFinderx: "FinderX — Mac Finder 右鍵新增檔案",
  footerAppStudFinder: "Stud Finder — 找牆內的立柱與金屬",
  footerAppTools: "字幕工具 — SRT/VTT/ASS 字幕轉換與合併",
};

const JA: UiCopy = {
  ...EN,
  seoTitle: 'SnapID — iPhoneで撮るパスポート・証明写真スタジオ',
  seoDescription:
    '100カ国以上・270種類以上の公式パスポート・ビザ規格に対応。Wi-Fiワイヤレスリモコン撮影、端末内での背景変更、公式チェックリスト、4×6プリント配置まで完全オフライン処理。',
  navGuides: 'ガイド',
  navHow: '使い方',
  navPricing: '料金',
  navGetApp: 'アプリを入手',
  heroPill: '100% 端末内処理 • 270種類以上の公式規格',
  heroTitle: 'SnapID — iPhoneで完璧な証明写真を',
  heroLead:
    '1.5m離れた位置からのワイヤレスリモコン撮影、端末内での自然な背景変更、公式チェックリスト確認、電子申請用データやL判/4×6プリント出力までクラウド送信ゼロで完結。',
  ctaAppStoreSmall: 'App Storeから',
  ctaExploreGuides: '15件のガイドを見る',
  ctaDownloadNow: 'App StoreでSnapIDを入手',
  heroChips: ['iOS 16+', '100カ国以上対応', 'アカウント不要', 'クラウド送信ゼロ'],
  demoPause: '❚❚ 一時停止',
  demoPlay: '▶ デモを再生',
  howEyebrow: '使い方',
  howTitle: '4ステップで申請可能な証明写真を作成。',
  howSub: 'クラウド美肌フィルターではなく、本格的な撮影スタジオ設計。すべての処理はiPhone/iPad内で完結します。',
  guidesEyebrow: 'ガイド・規格一覧',
  guidesTitle: '必要な書類の公式サイズと撮影ガイド',
  guidesSub: '主要国のパスポート・ビザ規格、1.5mリモコン撮影のコツ、格安プリント手順を解説。',
  catAll: 'すべて',
  catPassports: 'パスポート',
  catVisas: 'ビザ・ID',
  catPrinting: 'プリント',
  catShooting: '撮影テクニック',
  catCompare: '比較',
  guideCountTemplate: '{total}件中 {shown}件のガイドを表示',
  guideChecklistTitle: '公式コンプライアンス確認項目',
  keepReading: '関連ガイドを読む',
  calloutTitle: '高額な証明写真機はもう不要',
  calloutDesc:
    'SnapIDで300 DPIの4×6プリント用レイアウトを書き出せば、店頭プリントで数十円〜100円ほどで印刷できます。',
  pricingEyebrow: 'スペックと料金',
  pricingTitle: '明確なスペック、シンプルな料金',
  faqTitle: 'よくある質問',
  footerTagline: 'パスポート・証明写真スタジオ • 270以上の公式規格 • 完全オンデバイス',
  footerPrivacy: 'プライバシーポリシー',
  footerTerms: '利用規約',
  footerDownload: 'App Storeでダウンロード',
  footerMoreApps: "その他のアプリ",
  footerAppSublive: "SubLive — あらゆる動画にリアルタイム字幕",
  footerAppTmirror: "TMirror — iPhoneをテスラの画面にミラーリング",
  footerAppShrinkkit: "ShrinkKit — iPhoneで動画を圧縮",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — iPhoneをブラウザにミラーリング",
  footerAppFinderx: "FinderX — MacのFinderで右クリック新規ファイル",
  footerAppStudFinder: "Stud Finder — 壁の中の柱・金属を探す",
  footerAppTools: "字幕ツール — SRT/VTT/ASS字幕の変換・結合",
};

const KO: UiCopy = {
  ...EN,
  seoTitle: 'SnapID — iPhone 여권 및 증명사진 스튜디오',
  seoDescription:
    '100개국 이상 270개 이상의 공식 여권·비자 규격 지원. Wi-Fi 무선 원격 촬영, 온디바이스 배경 교체, 공식 규정 체크리스트, 4×6 인화 레이아웃까지 클라우드 업로드 없이 완료.',
  navGuides: '가이드',
  navHow: '사용 방법',
  navPricing: '요금',
  navGetApp: '앱 받기',
  heroPill: '100% 온디바이스 • 270개 이상의 공식 규격',
  heroTitle: 'SnapID — 아이폰으로 완성하는 여권·증명사진',
  heroLead:
    '1.5m 거리 무선 원격 셔터 촬영, 온디바이스 배경 교체, 공식 규정 체크리스트, 온라인 제출용 파일 및 4×6 인화지 출력까지 사진 업로드 없이 기기 내에서 안전하게 처리합니다.',
  ctaAppStoreSmall: '다운로드:',
  ctaExploreGuides: '15개 가이드 보기',
  ctaDownloadNow: 'App Store에서 SnapID 받기',
  heroChips: ['iOS 16+', '100개국 이상 지원', '계정 불필요', '클라우드 업로드 없음'],
  demoPause: '❚❚ 데모 일시정지',
  demoPlay: '▶ 데모 재생',
  howEyebrow: '사용 방법',
  howTitle: '4단계로 규정에 맞는 증명사진 완성.',
  howSub: '과도한 보정 필터가 아닌 실제 스튜디오 광학 기준. 모든 처리는 iPhone/iPad 기기 내부에서 실행됩니다.',
  guidesEyebrow: '가이드 및 규격',
  guidesTitle: '필요한 서류별 공식 규격과 촬영 가이드',
  guidesSub: '주요 국가 여권·비자 규격, 혼자 찍는 원격 셔터 팁, 저렴한 4×6 인화 방법을 확인하세요.',
  catAll: '전체',
  catPassports: '여권',
  catVisas: '비자·신분증',
  catPrinting: '인화',
  catShooting: '촬영 팁',
  catCompare: '비교',
  guideCountTemplate: '총 {total}개 중 {shown}개 가이드 표시',
  guideChecklistTitle: '공식 규정 체크리스트',
  keepReading: '관련 가이드 더 보기',
  calloutTitle: '비싼 사진관 촬영 비용을 아끼세요',
  calloutDesc:
    'SnapID에서 300 DPI 4×6 인화 시트를 저장해 일반 사진 인화로 출력하거나 온라인 규격 파일을 바로 제출하세요.',
  pricingEyebrow: '핵심 수치 및 요금',
  pricingTitle: '투명한 수치, 명확한 요금제',
  faqTitle: '자주 묻는 질문',
  footerTagline: '여권 및 증명사진 스튜디오 • 270개 이상의 공식 규격 • 100% 온디바이스',
  footerPrivacy: '개인정보 처리방침',
  footerTerms: '이용약관',
  footerDownload: 'App Store에서 다운로드',
  footerMoreApps: "다른 앱",
  footerAppSublive: "SubLive — 모든 동영상 실시간 자막",
  footerAppTmirror: "TMirror — iPhone을 테슬라 화면에 미러링",
  footerAppShrinkkit: "ShrinkKit — iPhone에서 동영상 압축",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — iPhone을 브라우저에 미러링",
  footerAppFinderx: "FinderX — Mac Finder 우클릭 새 파일",
  footerAppStudFinder: "Stud Finder — 벽 속 기둥·금속 찾기",
  footerAppTools: "자막 도구 — SRT/VTT/ASS 자막 변환·병합",
};

const ES: UiCopy = {
  ...EN,
  seoTitle: 'SnapID — Estudio de Fotos de Pasaporte y DNI en iPhone',
  seoDescription:
    'Fotos oficiales de pasaporte, visa y DNI en iPhone: 270+ formatos de 100+ países, disparador Wi-Fi, fondo en el dispositivo y hojas 4×6.',
  navGuides: 'Guías',
  navHow: 'Cómo funciona',
  navPricing: 'Precios',
  navGetApp: 'Descargar',
  heroPill: '100% en tu dispositivo • 270+ formatos oficiales',
  heroTitle: 'SnapID — fotos de pasaporte y DNI en iPhone',
  heroLead:
    'Toma fotos a 1,5 m con disparador remoto inalámbrico, cambia el fondo con precisión en el dispositivo, pasa la lista de verificación oficial y exporta archivos digitales o plantillas 4×6 sin subir nada a la nube.',
  ctaAppStoreSmall: 'Descárgalo en el',
  ctaExploreGuides: 'Ver 15 guías',
  ctaDownloadNow: 'Descargar SnapID en App Store',
  heroChips: ['iOS 16+', '100+ países', 'Sin cuenta', 'Cero subidas'],
  demoPause: '❚❚ Pausar demo',
  demoPlay: '▶ Reproducir demo',
  howEyebrow: 'Cómo funciona',
  howTitle: 'Cuatro pasos hacia una foto lista para la embajada.',
  howSub: 'Diseñado como un estudio fotográfico real, no un filtro en la nube. Todo corre localmente en tu iPhone o iPad.',
  guidesEyebrow: 'Guías y especificaciones',
  guidesTitle: 'Guías para el documento exacto que necesitas',
  guidesSub: 'Medidas oficiales, consejos de iluminación a 1,5 m e impresión 4×6 económica.',
  catAll: 'Todas',
  catPassports: 'Pasaportes',
  catVisas: 'Visas e ID',
  catPrinting: 'Impresión',
  catShooting: 'Toma de foto',
  catCompare: 'Comparar',
  guideCountTemplate: 'Mostrando {shown} de {total} guías',
  guideChecklistTitle: 'Lista de verificación oficial',
  keepReading: 'Seguir leyendo',
  calloutTitle: 'Evita la costosa foto de farmacia',
  calloutDesc:
    'Exporta una hoja 4×6 a 300 DPI en SnapID e imprímela en CVS, Walgreens o Walmart por menos de $0.50.',
  pricingEyebrow: 'Datos y precios',
  pricingTitle: 'Números claros, precios simples',
  faqTitle: 'Preguntas frecuentes',
  footerTagline: 'Estudio de fotos de pasaporte e ID • 270+ formatos • 100% local',
  footerPrivacy: 'Política de privacidad',
  footerTerms: 'Términos de servicio',
  footerDownload: 'Descargar en App Store',
  footerMoreApps: "Más apps",
  footerAppSublive: "SubLive — subtítulos en vivo para cualquier video",
  footerAppTmirror: "TMirror — refleja tu iPhone en la pantalla del Tesla",
  footerAppShrinkkit: "ShrinkKit — comprime videos en el iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — refleja el iPhone en cualquier navegador",
  footerAppFinderx: "FinderX — archivo nuevo con clic derecho en Finder",
  footerAppStudFinder: "Stud Finder — encuentra montantes y metal en paredes",
  footerAppTools: "Herramientas de subtítulos — convierte y une subtítulos SRT/VTT/ASS",
};

const DE: UiCopy = {
  ...EN,
  seoTitle: 'SnapID — Biometrisches Passbild-Studio für iPhone',
  seoDescription:
    'Pass-, Visa- und Ausweisfotos auf dem iPhone: 270+ offizielle Formate aus 100+ Ländern, WLAN-Fernauslöser, lokaler Hintergrundwechsel, 4×6-Druckbögen.',
  navGuides: 'Ratgeber',
  navHow: 'So funktioniert’s',
  navPricing: 'Preise',
  navGetApp: 'App laden',
  heroPill: '100% auf dem Gerät • 270+ offizielle Formate',
  heroTitle: 'SnapID — Pass- & Ausweisfotos auf dem iPhone',
  heroLead:
    'Fotografiere aus 1,5 m Abstand per WLAN-Fernauslöser, ersetze den Hintergrund lokal auf dem Gerät, prüfe alle Vorgaben und exportiere digitale Dateien oder 4×6-Druckbögen — ganz ohne Cloud-Upload.',
  ctaAppStoreSmall: 'Laden im',
  ctaExploreGuides: '15 Ratgeber ansehen',
  ctaDownloadNow: 'SnapID im App Store laden',
  heroChips: ['iOS 16+', '100+ Länder', 'Kein Konto', 'Kein Upload'],
  demoPause: '❚❚ Demo pausieren',
  demoPlay: '▶ Demo starten',
  howEyebrow: 'So funktioniert’s',
  howTitle: 'In vier Schritten zum behördengerechten Passfoto.',
  howSub: 'Gebaut wie ein echtes Fotostudio, kein Cloud-Beauty-Filter. Alles läuft lokal auf deinem iPhone oder iPad.',
  guidesEyebrow: 'Ratgeber & Formate',
  guidesTitle: 'Anleitungen für dein genaues Dokument',
  guidesSub: 'Offizielle Maße, Tipps gegen Schatten und günstiger 300-DPI-Druck.',
  catAll: 'Alle',
  catPassports: 'Reisepässe',
  catVisas: 'Visa & Ausweise',
  catPrinting: 'Drucken',
  catShooting: 'Fotografieren',
  catCompare: 'Vergleich',
  guideCountTemplate: '{shown} von {total} Ratgebern angezeigt',
  guideChecklistTitle: 'Offizielle Prüf-Checkliste',
  keepReading: 'Weiterlesen',
  calloutTitle: 'Spare dir den teuren Fotoautomaten',
  calloutDesc:
    'Exportiere einen 300-DPI-4×6-Bogen in SnapID und drucke ihn für wenige Cent — oder nutze die digitale Datei direkt.',
  pricingEyebrow: 'Zahlen & Preise',
  pricingTitle: 'Klare Zahlen, faire Preise',
  faqTitle: 'Häufig gestellte Fragen',
  footerTagline: 'Pass- & Ausweisfoto-Studio • 270+ Formate • 100% lokal',
  footerPrivacy: 'Datenschutz',
  footerTerms: 'Nutzungsbedingungen',
  footerDownload: 'Im App Store laden',
  footerMoreApps: "Weitere Apps",
  footerAppSublive: "SubLive — Live-Untertitel für jedes Video",
  footerAppTmirror: "TMirror — iPhone auf den Tesla-Bildschirm spiegeln",
  footerAppShrinkkit: "ShrinkKit — Videos auf dem iPhone komprimieren",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — iPhone in jeden Browser spiegeln",
  footerAppFinderx: "FinderX — neue Datei per Rechtsklick im Mac Finder",
  footerAppStudFinder: "Stud Finder — Ständer & Metall in Wänden finden",
  footerAppTools: "Untertitel-Tools — SRT/VTT/ASS-Untertitel konvertieren & zusammenführen",
};

const FR: UiCopy = {
  ...EN,
  seoTitle: 'SnapID — Studio Photo Passeport & Identité sur iPhone',
  seoDescription:
    'Photos d’identité, de passeport et de visa conformes sur iPhone : 270+ formats officiels de 100+ pays, déclencheur Wi-Fi, détourage local, planches 4×6.',
  navGuides: 'Guides',
  navHow: 'Fonctionnement',
  navPricing: 'Tarifs',
  navGetApp: 'Télécharger',
  heroPill: '100% sur l’appareil • 270+ formats officiels',
  heroTitle: 'SnapID — photos de passeport et d’identité sur iPhone',
  heroLead:
    'Prenez la photo à 1,5 m avec le déclencheur Wi-Fi sans fil, remplacez l’arrière-plan localement, vérifiez la conformité officielle et exportez en numérique ou planche 4×6 sans aucun envoi cloud.',
  ctaAppStoreSmall: 'Télécharger dans',
  ctaExploreGuides: 'Voir les 15 guides',
  ctaDownloadNow: 'Télécharger SnapID sur l’App Store',
  heroChips: ['iOS 16+', '100+ pays', 'Sans compte', 'Zéro cloud'],
  demoPause: '❚❚ Mettre en pause',
  demoPlay: '▶ Lancer la démo',
  howEyebrow: 'Fonctionnement',
  howTitle: 'Quatre étapes pour une photo conforme.',
  howSub: 'Conçu comme un vrai studio photo, jamais un filtre beauté cloud. Tout s’exécute localement sur iPhone ou iPad.',
  guidesEyebrow: 'Guides et normes',
  guidesTitle: 'Des guides pour chaque document officiel',
  guidesSub: 'Dimensions exactes, conseils d’éclairage à 1,5 m et impression 4×6 économique.',
  catAll: 'Tous',
  catPassports: 'Passeports',
  catVisas: 'Visas & ID',
  catPrinting: 'Impression',
  catShooting: 'Prise de vue',
  catCompare: 'Comparer',
  guideCountTemplate: '{shown} sur {total} guides affichés',
  guideChecklistTitle: 'Liste de contrôle officielle',
  keepReading: 'Continuer la lecture',
  calloutTitle: 'Évitez les cabines photo hors de prix',
  calloutDesc:
    'Exportez une planche 4×6 à 300 DPI dans SnapID et imprimez-la à petit prix, ou téléversez le fichier numérique conforme.',
  pricingEyebrow: 'Chiffres et tarifs',
  pricingTitle: 'Chiffres transparents, tarifs simples',
  faqTitle: 'Questions fréquentes',
  footerTagline: 'Studio photo passeport & identité • 270+ formats • 100% local',
  footerPrivacy: 'Confidentialité',
  footerTerms: 'Conditions d’utilisation',
  footerDownload: 'Télécharger sur l’App Store',
  footerMoreApps: "Autres apps",
  footerAppSublive: "SubLive — sous-titres en direct pour toute vidéo",
  footerAppTmirror: "TMirror — affichez votre iPhone sur l’écran Tesla",
  footerAppShrinkkit: "ShrinkKit — compressez vos vidéos sur iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — affichez l’iPhone dans un navigateur",
  footerAppFinderx: "FinderX — nouveau fichier au clic droit dans le Finder",
  footerAppStudFinder: "Stud Finder — trouvez montants et métal dans les murs",
  footerAppTools: "Outils de sous-titres — convertir et fusionner des sous-titres SRT/VTT/ASS",
};

const PT_BR: UiCopy = {
  ...EN,
  seoTitle: 'SnapID — Estúdio de Foto para Passaporte e RG no iPhone',
  seoDescription:
    'Faça fotos oficiais de passaporte, visto e documentos no iPhone: 270+ formatos de 100+ países, disparo remoto via Wi-Fi, recorte local e folha 4×6.',
  navGuides: 'Guias',
  navHow: 'Como funciona',
  navPricing: 'Preços',
  navGetApp: 'Baixar app',
  heroPill: '100% no dispositivo • 270+ formatos oficiais',
  heroTitle: 'SnapID — fotos de passaporte e documentos no iPhone',
  heroLead:
    'Fotografe a 1,5 m com controle remoto sem fio, troque o fundo localmente com precisão, valide os requisitos oficiais e exporte o arquivo digital ou folha 4×6 sem enviar nada à nuvem.',
  ctaAppStoreSmall: 'Baixar na',
  ctaExploreGuides: 'Ver 15 guias',
  ctaDownloadNow: 'Baixar SnapID na App Store',
  heroChips: ['iOS 16+', '100+ países', 'Sem conta', 'Zero nuvem'],
  demoPause: '❚❚ Pausar demo',
  demoPlay: '▶ Reproduzir demo',
  howEyebrow: 'Como funciona',
  howTitle: 'Quatro passos até uma foto pronta para o consulado.',
  howSub: 'Feito como um estúdio fotográfico real, sem filtros artificiais na nuvem. Tudo roda localmente no seu iPhone.',
  guidesEyebrow: 'Guias e formatos',
  guidesTitle: 'Guias para o documento exato que você precisa',
  guidesSub: 'Medidas oficiais, dicas de iluminação a 1,5 m e impressão 4×6 econômica.',
  catAll: 'Todos',
  catPassports: 'Passaportes',
  catVisas: 'Vistos e ID',
  catPrinting: 'Impressão',
  catShooting: 'Captura',
  catCompare: 'Comparar',
  guideCountTemplate: 'Mostrando {shown} de {total} guias',
  guideChecklistTitle: 'Checklist oficial de conformidade',
  keepReading: 'Continue lendo',
  calloutTitle: 'Economize nos custos de estúdio e farmácia',
  calloutDesc:
    'Exporte uma folha 4×6 em 300 DPI no SnapID e imprima como foto comum por centavos, ou envie o arquivo digital.',
  pricingEyebrow: 'Números e preços',
  pricingTitle: 'Números claros, preços simples',
  faqTitle: 'Perguntas frequentes',
  footerTagline: 'Estúdio de foto para passaporte e ID • 270+ formatos • 100% local',
  footerPrivacy: 'Política de Privacidade',
  footerTerms: 'Termos de Uso',
  footerDownload: 'Baixar na App Store',
  footerMoreApps: "Outros apps",
  footerAppSublive: "SubLive — legendas ao vivo para qualquer vídeo",
  footerAppTmirror: "TMirror — espelhe o iPhone na tela do Tesla",
  footerAppShrinkkit: "ShrinkKit — comprima vídeos no iPhone",
  footerAppBrowserCast: "Screen Mirroring: Browser Cast — espelhe o iPhone em qualquer navegador",
  footerAppFinderx: "FinderX — novo arquivo com clique direito no Finder",
  footerAppStudFinder: "Stud Finder — encontre montantes e metal nas paredes",
  footerAppTools: "Ferramentas de legendas — converta e una legendas SRT/VTT/ASS",
};

const UI_MAP: Record<LocaleCode, UiCopy> = {
  en: EN,
  ja: JA,
  ko: KO,
  es: ES,
  de: DE,
  fr: FR,
  'pt-br': PT_BR,
  'zh-tw': ZH_TW,
  'zh-cn': ZH_CN,
};

export function getUiCopy(locale: LocaleCode): UiCopy {
  return UI_MAP[locale] ?? EN;
}
