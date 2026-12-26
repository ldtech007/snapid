import type { LocaleCode } from '../i18n/locales';

export type GuideCategory = 'passports' | 'visas' | 'printing' | 'shooting' | 'compare';

export interface GuideSpecItem {
  label: string;
  value: string;
}

export interface GuideStep {
  title: string;
  body: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideItem {
  slug: string;
  category: GuideCategory;
  badge: string;
  shortTitle: string;
  title: string;
  excerpt: string;
  readTime: string;
  specPill: string;
  specs: GuideSpecItem[];
  steps: GuideStep[];
  checklist: string[];
  faqs: GuideFaq[];
}

interface LocalizedGuideOverride {
  badge?: string;
  shortTitle?: string;
  title?: string;
  excerpt?: string;
  readTime?: string;
  specPill?: string;
  specs?: GuideSpecItem[];
  steps?: GuideStep[];
  checklist?: string[];
  faqs?: GuideFaq[];
}

export const GUIDE_SLUGS = [
  'us-passport-photo',
  'uk-passport-photo',
  'china-passport-visa-photo',
  'canada-passport-photo',
  'japan-korea-passport-photo',
  'passport-photo-validity',
  'schengen-visa-photo',
  'us-visa-ds160-photo',
  'green-card-dv-lottery-photo',
  'drivers-license-id-photo',
  'cvs-walgreens-4x6-print',
  'digital-vs-print-passport-photo',
  'wireless-remote-shutter',
  'avoid-passport-photo-rejection',
  'offline-privacy-background-removal',
  'home-vs-cvs-passport-photo',
  'baby-passport-photo-at-home',
  'india-passport-photo-size',
  'vietnam-evisa-photo',
  'taiwan-passport-photo',
  'singapore-passport-photo',
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

const EN_GUIDES: GuideItem[] = [
  {
    slug: 'us-passport-photo',
    category: 'passports',
    badge: 'Passport • United States',
    shortTitle: 'US Passport Photo (2×2 in)',
    title: 'US Passport Photo at Home (2×2 in): Rules & Steps',
    excerpt:
      'Exact US Department of State rules: 2×2 inches (51×51 mm), head height 1–1⅜ in, white or off-white background, digital JPEG or 4×6 print sheet.',
    readTime: '3 min read',
    specPill: '2×2 in • 300 DPI',
    specs: [
      { label: 'Print Size', value: '2 × 2 in (51 × 51 mm)' },
      { label: 'Digital Size', value: '600×600 to 1200×1200 px' },
      { label: 'Background', value: 'White or off-white' },
      { label: 'Head Height', value: '1 to 1⅜ in (50%–69%)' },
    ],
    steps: [
      {
        title: 'Select "US Passport (2×2 in)" in SnapID',
        body: 'Open SnapID and choose the official US Passport template. It locks the 1:1 aspect ratio, 300 DPI target, and white background profile automatically.',
      },
      {
        title: 'Stand 1.5 m from the camera and 20 cm from the wall',
        body: 'Use SnapID’s wireless remote shutter on a second phone or laptop browser so you avoid wide-angle selfie distortion and wall shadows.',
      },
      {
        title: 'Auto-align eyes, replace background, and run compliance checks',
        body: 'SnapID levels both pupils, scales head height to 50%–69% of the frame, replaces the background cleanly on-device, and checks lighting and glasses.',
      },
      {
        title: 'Export digital JPEG or 4×6 print sheet',
        body: 'Save a single JPEG for online renewal or export a 4×6 inch sheet with cut marks to print at CVS, Walgreens, or Walmart for under $0.50.',
      },
    ],
    checklist: [
      'Taken within the last 6 months (SnapID tracks your 6-month expiry date automatically).',
      'No eyeglasses — US State Department rules prohibit glasses in passport photos.',
      'Neutral expression or natural smile with both eyes open, facing straight ahead.',
      'Plain white or off-white background with zero harsh shadows behind the ears.',
    ],
    faqs: [
      {
        q: 'Can I wear glasses in a US passport photo?',
        a: 'No. Eyeglasses have not been allowed in US passport photos since 2016, except with a signed medical statement.',
      },
      {
        q: 'What file size is required for online US passport renewal?',
        a: 'JPEG format, square 1:1 aspect ratio, at least 600×600 pixels. (The strict ≤240 KB cap applies to DS-160 visa uploads.) SnapID handles sizing and compression automatically.',
      },
      {
        q: "Can I take a US passport photo at home myself?",
        a: "Yes, if it meets the State Department rules checked on Dec 24, 2026: color photo from the last 6 months, 2×2 in, head 1–1⅜ in, plain white or off-white background, and no glasses. The SnapID US template frames and checks those points; final acceptance is the State Department’s call.",
      },
      {
        q: "White or off-white background — which is correct?",
        a: "Both are accepted, as long as the background is plain with no shadows, texture, or objects. The SnapID US template exports plain white, which sits inside that rule; a patterned or shadowed wall is the thing to avoid.",
      },
    ],
  },
  {
    slug: 'uk-passport-photo',
    category: 'passports',
    badge: 'Passport • United Kingdom',
    shortTitle: 'UK Passport Photo (35×45 mm)',
    title: 'UK Passport Photo Requirements (35×45 mm)',
    excerpt:
      'HM Passport Office specifications: 35×45 mm print or 600×750 px minimum digital, plain cream or light grey background, neutral expression.',
    readTime: '3 min read',
    specPill: '35×45 mm • Cream/Grey',
    specs: [
      { label: 'Print Size', value: '35 × 45 mm' },
      { label: 'Digital Min', value: '600 × 750 px (≥50 KB)' },
      { label: 'Background', value: 'Cream / Light grey (#F0EDE8)' },
      { label: 'Head Height', value: '29–34 mm' },
    ],
    steps: [
      {
        title: 'Choose the UK Passport template',
        body: 'Select United Kingdom Passport in SnapID to apply the 35×45 mm proportion and HMPO-compliant light grey/cream backdrop.',
      },
      {
        title: 'Capture evenly lit front-facing portrait at 1.5 m',
        body: 'Face a window with soft daylight, stand 20 cm away from the wall, and keep your mouth closed with a neutral expression.',
      },
      {
        title: 'Verify HMPO framing and background',
        body: 'SnapID aligns head height between 29 and 34 mm and checks for red-eye, glare, or uneven shadows.',
      },
      {
        title: 'Export digital file or 4×6 print sheet',
        body: 'Upload the high-resolution digital JPEG directly to GOV.UK online applications or print a 4×6 sheet if applying by paper.',
      },
    ],
    checklist: [
      'Plain cream or light grey background — avoid overly bright blown-out white if it washes out light hair.',
      'Neutral expression with mouth closed; no smiling or frowning.',
      'No glasses unless essential (and never with glare or tinted lenses).',
      'No digital beauty retouching or red-eye paint-over.',
    ],
    faqs: [
      {
        q: 'Can I upload a SnapID digital photo directly to GOV.UK?',
        a: 'Yes. GOV.UK lets you upload a digital photo directly from your device without needing a photo booth code.',
      },
      {
        q: 'Why does the UK prefer light grey or cream?',
        a: 'HM Passport Office recommends plain light grey or cream so facial edges and light hair remain clearly separated from the background.',
      },
      {
        q: 'How recent must a UK passport photo be?',
        a: 'Taken in the last month — much stricter than the 6-month window most countries allow — and you need a new photo for every new passport, even if your appearance has not changed (GOV.UK, checked Dec 26, 2026). Do not reuse the photo from your old passport.',
      },
      {
        q: 'What file size and editing rules apply to the digital photo?',
        a: 'At least 600×750 px, between 50 KB and 10 MB, in colour, clear and in focus, and unaltered by computer software. Export without beauty filters or retouching; final acceptance is HM Passport Office’s call.',
      },
    ],
  },
  {
    slug: 'china-passport-visa-photo',
    category: 'passports',
    badge: 'Passport & Visa • China',
    shortTitle: 'China Passport & Visa (33×48 mm)',
    title: 'China Passport & Visa Photo Specs (33×48 mm)',
    excerpt:
      'Strict NIA & COVA requirements: 33×48 mm print, 354×472 to 420×560 px digital, pure white background, ears visible, and dark clothing.',
    readTime: '3 min read',
    specPill: '33×48 mm • White',
    specs: [
      { label: 'Print Size', value: '33 × 48 mm' },
      { label: 'Digital Pixels', value: '354×472 to 420×560 px' },
      { label: 'Background', value: 'Pure white (#FFFFFF)' },
      { label: 'File Size', value: '40 KB – 120 KB JPEG' },
    ],
    steps: [
      {
        title: 'Pick China Passport / COVA Visa template',
        body: 'SnapID configures the exact 33×48 mm ratio, pure white background, and strict pixel/file-size bounds required by Chinese consulates.',
      },
      {
        title: 'Wear dark clothing and show both ears',
        body: 'Avoid white or pale tops against a white background. Tuck hair behind both ears and remove necklaces or earrings.',
      },
      {
        title: 'Use wireless remote capture at 1.5 m',
        body: 'Shoot at eye level with even front lighting so there are no shadows under the chin or nose.',
      },
      {
        title: 'Export compliant JPEG or 4×6 print sheet',
        body: 'SnapID automatically sizes the JPEG for COVA / China Consular App uploads and generates a 4×6 print sheet when paper copies are needed.',
      },
    ],
    checklist: [
      'Both ears and eyebrows must be clearly visible.',
      'Wear dark or contrasting clothing — never white.',
      'No glasses, hats, or visible jewelry.',
      'JPEG file size strictly between 40 KB and 120 KB for COVA online forms.',
    ],
    faqs: [
      {
        q: 'Why does the China Consular App reject photos so often?',
        a: 'Most rejections come from white shirts blending into the background, covered ears, uneven shadows, or file sizes outside 40–120 KB. SnapID checks all of these locally.',
      },
      {
        q: 'Does the same photo work for both China Passport and China Visa?',
        a: 'Yes, both use the 33×48 mm pure white specification.',
      },
    ],
  },
  {
    slug: 'canada-passport-photo',
    category: 'passports',
    badge: 'Passport • Canada',
    shortTitle: 'Canada Passport Photo (50×70 mm)',
    title: 'Canada Passport & PR Photo Requirements (50×70 mm)',
    excerpt:
      'IRCC dimensions: 50×70 mm (2×2¾ in), crown-to-chin 31–36 mm, plain white/light background, and strict neutral expression.',
    readTime: '3 min read',
    specPill: '50×70 mm • 31–36 mm head',
    specs: [
      { label: 'Print Size', value: '50 × 70 mm (2 × 2¾ in)' },
      { label: 'Head Height', value: '31–36 mm (crown to chin)' },
      { label: 'Background', value: 'Plain white / light' },
      { label: 'DPI', value: '300 DPI minimum' },
    ],
    steps: [
      {
        title: 'Select Canada Passport / PR (50×70 mm)',
        body: 'SnapID applies the taller 50×70 mm frame and maps your crown-to-chin measurement to the exact 31–36 mm IRCC window.',
      },
      {
        title: 'Shoot with zero shadows at 1.5 m',
        body: 'Canada IRCC is famously strict about shadows behind the ears and under the chin. Stand 20+ cm from the wall facing a bright window.',
      },
      {
        title: 'Verify neutral expression and framing',
        body: 'Check the compliance list in SnapID to confirm centered shoulders, level eyes, and clean white backdrop.',
      },
      {
        title: 'Export digital PR upload or 4×6 print sheet',
        body: 'Use digital JPEG for online PR/eTA portals, or check whether your paper passport application requires a commercial photographer stamp on the back.',
      },
    ],
    checklist: [
      'Crown-to-chin height strictly 31–36 mm.',
      'Neutral facial expression, mouth closed, no smiling.',
      'Uniform lighting with zero shadows on face or background.',
      'Note: Paper Canadian passport applications require the photographer’s name/date stamp on the back; online IRCC portals accept digital uploads directly.',
    ],
    faqs: [
      {
        q: 'Can I use a home photo for Canadian PR online renewal?',
        a: 'Yes, online PR card and citizenship portals accept digital 50×70 mm photos that meet IRCC pixel and lighting specs.',
      },
    ],
  },
  {
    slug: 'japan-korea-passport-photo',
    category: 'passports',
    badge: 'Passport • Japan & Korea',
    shortTitle: 'Japan & Korea Passport (35×45 mm)',
    title: 'Japan & South Korea Passport Photo Rules (35×45 mm)',
    excerpt:
      'Exact 35×45 mm rules for Japanese and Korean passports & visas: 32–36 mm head height, plain white/light background, and 6-month recency.',
    readTime: '3 min read',
    specPill: '35×45 mm • 300 DPI',
    specs: [
      { label: 'Print Size', value: '35 × 45 mm' },
      { label: 'Head Height', value: '32–36 mm (Japan: 34±2 mm)' },
      { label: 'Background', value: 'Plain white (#FFFFFF)' },
      { label: 'Top Margin', value: '4±2 mm above head' },
    ],
    steps: [
      {
        title: 'Pick Japan or South Korea Passport template',
        body: 'SnapID includes dedicated templates for Japan (34±2 mm head, 4±2 mm top margin) and South Korea (32–36 mm head, pure white background).',
      },
      {
        title: 'Capture front-facing portrait with hair away from eyes',
        body: 'Ensure bangs do not cover eyebrows or eyes, and keep shoulders square to the camera at 1.5 m distance.',
      },
      {
        title: 'Apply hair-level background cleanup',
        body: 'Replace uneven wall tones with pure white on-device while preserving natural hair edges.',
      },
      {
        title: 'Export digital or 4×6 / L-size print sheet',
        body: 'Save for online MyNaPortal / Government24 applications or print a 300 DPI sheet with trim marks.',
      },
    ],
    checklist: [
      'Head height 32–36 mm with 2–6 mm margin above the hair.',
      'Plain white background with no patterns or color cast.',
      'No colored contact lenses, thick frames, or beauty filters.',
      'Taken within the last 6 months.',
    ],
    faqs: [
      {
        q: 'Are Japan and South Korea passport photo dimensions identical?',
        a: 'Both are 35×45 mm with nearly identical 32–36 mm head height, though South Korea strictly requires pure white while Japan allows plain light backgrounds.',
      },
    ],
  },
  {
    slug: 'passport-photo-validity',
    category: 'passports',
    badge: 'Passport • Validity & Expiry',
    shortTitle: 'Passport Photo Validity & Expiry',
    title: 'How Long Is a Passport Photo Valid?',
    excerpt:
      'Most passport and visa photos must be taken within the last 6 months — the UK allows only the last month. SnapID tracks the 6-month window for you.',
    readTime: '4 min read',
    specPill: '6-Month Rule • UK: 1 Month',
    specs: [
      { label: 'US Passport & Visa', value: 'Within last 6 months' },
      { label: 'UK Passport', value: 'Within last month' },
      { label: 'Schengen Visa', value: 'Not older than 6 months' },
      { label: 'China Visa & DV Lottery', value: 'Within last 6 months' },
    ],
    steps: [
      {
        title: 'A photo has no expiry date — but it has an acceptance window',
        body: 'No authority prints an expiry date on your photo. Instead, each application sets a recency window: the US Department of State says your passport photo "needs to have been taken within the last 6 months", and the same 6-month rule covers US visa (DS-160) photos. Once your photo is older than the window, it is simply refused — the window works like an expiry date.',
      },
      {
        title: 'The windows, country by country',
        body: 'US passport and US visa: within the last 6 months (travel.state.gov). Schengen visa: not older than 6 months under the EU Visa Code (member-state checklists, e.g. the Czech MFA, state this word for word). China visa: within the last 6 months (photo requirements published by Chinese embassies and the COVA application). Canada passport: within the last 6 months, and the photographer writes the date on the back of the print (canada.ca). DV Lottery: within the last 6 months — and reusing the photo from a previous year\'s entry makes you ineligible. The UK is the strict outlier: GOV.UK requires a photo "taken in the last month", plus a brand-new photo for every new passport, even if your appearance has not changed.',
      },
      {
        title: 'Do not confuse photo validity with passport validity',
        body: 'The document and the photo run on different clocks. A US passport issued at age 16 or older is valid for 10 years (5 years under 16), but the photo you submit with a renewal must still be from the last 6 months — you cannot reuse the decade-old photo printed in your old passport. A valid passport never makes an old photo acceptable, and a fresh photo never extends an expiring passport.',
      },
      {
        title: 'Retake early if your appearance changed',
        body: 'Six months is the outer limit, not a guarantee. The US Department of State warns that if a photo does not reflect your current appearance — even if it is not older than 6 months — the embassy or consulate will request a new one. Major hairstyle changes, new facial hair, or significant weight change are all reasons to reshoot inside the window, and children\'s faces change faster still.',
      },
      {
        title: 'Let SnapID track the 6-month window for you',
        body: 'SnapID tracks your 6-month expiry date automatically: every photo you save carries its validity window, and the automatic 6-month validity reminder warns you before you submit an outdated photo. When the reminder fires, reshoot in a minute with the official template for your document — no studio visit, no guessing from file dates.',
      },
    ],
    checklist: [
      'Check the taken date before reusing any saved photo — most windows close at 6 months.',
      'Applying for a UK passport? The window is the last month, not the last 6 months.',
      'Never reuse last year\'s DV Lottery photo — the State Department makes reused entries ineligible.',
      'Retake early after a big appearance change, even inside the 6-month window.',
      'SnapID tracks your 6-month expiry date automatically, with a reminder before it lapses.',
    ],
    faqs: [
      {
        q: 'Does a passport photo expire?',
        a: 'There is no printed expiry date, but acceptance windows act like one: most authorities only accept photos taken within the last 6 months, and the UK only within the last month. A photo older than the window is refused, so treat 6 months as its working expiry.',
      },
      {
        q: 'Can I reuse the photo in my current passport when I renew?',
        a: 'Almost never. A US passport is valid for 10 years, but the renewal photo must be taken within the last 6 months, so the photo in your old passport is far too old. The UK goes further: GOV.UK requires a new photo for every new passport, even if your appearance has not changed.',
      },
      {
        q: 'Is a 5-month-old photo still OK if I look different now?',
        a: 'Not necessarily. The US Department of State says that if your photo does not reflect your current appearance, the embassy or consulate will request a new photo — even when the photo is under 6 months old. If you have changed significantly, retake it.',
      },
      {
        q: 'How does SnapID\'s expiry tracking work?',
        a: 'SnapID tracks the 6-month validity window of your saved photo automatically and reminds you before the window lapses, so you never submit an outdated photo by mistake. When it is time, retake the photo in the app with the official template for the document you are applying for.',
      },
    ],
  },
  {
    slug: 'schengen-visa-photo',
    category: 'visas',
    badge: 'Visa • Europe (29 Countries)',
    shortTitle: 'Schengen Visa Photo (35×45 mm)',
    title: 'Schengen Visa Photo Requirements: 29 Countries',
    excerpt:
      'ICAO-compliant 35×45 mm photo rules for France, Germany, Italy, Spain, and all Schengen states: 70%–80% face coverage, light grey/white backdrop.',
    readTime: '3 min read',
    specPill: '35×45 mm • 70–80% face',
    specs: [
      { label: 'Print Size', value: '35 × 45 mm' },
      { label: 'Face Coverage', value: '70%–80% (32–36 mm)' },
      { label: 'Background', value: 'Light grey (#E0E0E0) / White' },
      { label: 'Recency', value: 'Within 6 months' },
    ],
    steps: [
      {
        title: 'Select Schengen Visa (35×45 mm) in SnapID',
        body: 'One template covers France, Germany, Italy, Spain, Netherlands, Switzerland, and all 29 Schengen member states.',
      },
      {
        title: 'Shoot straight-on at 1.5 m distance',
        body: 'Use the wireless remote shutter so your head is completely level with zero lens distortion.',
      },
      {
        title: 'Check the 70%–80% face proportion',
        body: 'SnapID aligns the top of head and chin to ICAO biometric guidelines and switches to light grey or pure white on-device.',
      },
      {
        title: 'Print a 4×6 sheet with 6–8 copies',
        body: 'VFS Global and TLScontact centers require 2 identical glossy/matte prints — printing a 4×6 sheet gives you spares for under $0.50.',
      },
    ],
    checklist: [
      'Face covers 70%–80% of the vertical height (32–36 mm).',
      'Neutral expression, eyes open and looking directly into the lens.',
      'Plain light grey or off-white background with zero shadows.',
      'High-resolution 300 DPI print on quality photo paper.',
    ],
    faqs: [
      {
        q: 'Do VFS Global and TLScontact accept home-printed 4×6 trimmed photos?',
        a: 'Yes, as long as they are printed on real photo paper at 300 DPI and trimmed cleanly to 35×45 mm — never plain office copy paper.',
      },
    ],
  },
  {
    slug: 'us-visa-ds160-photo',
    category: 'visas',
    badge: 'Visa • US DS-160 / DS-260',
    shortTitle: 'US Visa DS-160 Photo (≤240 KB)',
    title: 'US Visa DS-160 Photo Guide (600×600 px, ≤240 KB)',
    excerpt:
      'Pass the strict CEAC DS-160 photo validator on the first try: 1:1 square, 600×600 to 1200×1200 px, sRGB JPEG under 240 KB, pure white.',
    readTime: '3 min read',
    specPill: '600×600 px • ≤240 KB',
    specs: [
      { label: 'Dimensions', value: '600×600 – 1200×1200 px' },
      { label: 'Max File Size', value: '240 KB (JPEG sRGB)' },
      { label: 'Background', value: 'Pure white (#FFFFFF)' },
      { label: 'Eye Height', value: '56%–69% from bottom' },
    ],
    steps: [
      {
        title: 'Select US Visa DS-160 in SnapID',
        body: 'SnapID sets the square 1:1 crop, eye-height band (56%–69% from bottom), and strict ≤240 KB JPEG export cap.',
      },
      {
        title: 'Shoot without glasses in even daylight',
        body: 'Remove all eyeglasses and stand 20 cm from the wall to eliminate shadow halos that trigger CEAC rejection.',
      },
      {
        title: 'Run on-device compliance check',
        body: 'Verify head proportion, pure white background, and sharp eye focus before exporting.',
      },
      {
        title: 'Export ≤240 KB JPEG + optional 4×6 print',
        body: 'Upload the JPEG directly to the CEAC DS-160 form and optionally print a 2×2 in backup copy for your embassy interview.',
      },
    ],
    checklist: [
      'Square 1:1 JPEG between 600×600 and 1200×1200 pixels.',
      'File size strictly ≤240 KB — SnapID optimizes quality automatically.',
      'Pure white background, no glasses, no shadows.',
      'Bring 1–2 printed 2×2 in copies to the consulate interview as backup.',
    ],
    faqs: [
      {
        q: 'Why did CEAC say "Photo failed quality standards: compression or background"?',
        a: 'Usually the file exceeded 240 KB, was overly compressed, or had grey wall shadows. SnapID exports clean sRGB JPEGs sized right under 240 KB.',
      },
    ],
  },
  {
    slug: 'green-card-dv-lottery-photo',
    category: 'visas',
    badge: 'Immigration • USCIS / DV',
    shortTitle: 'Green Card & DV Lottery Photo',
    title: 'US Green Card (I-485) & DV Lottery Photo Checklist',
    excerpt:
      'Avoid automatic DV Lottery disqualification: fresh photo under 6 months old, 600×600 px, ≤240 KB, zero digital face alterations.',
    readTime: '3 min read',
    specPill: '2×2 in • ≤240 KB',
    specs: [
      { label: 'Dimensions', value: '600 × 600 px (2 × 2 in)' },
      { label: 'Max File Size', value: '240 KB JPEG' },
      { label: 'Background', value: 'Plain white (#FFFFFF)' },
      { label: 'Recency', value: 'Must be new (< 6 months)' },
    ],
    steps: [
      {
        title: 'Pick US Green Card / DV Lottery template',
        body: 'Applies exact 600×600 px square dimensions and 50%–69% head height.',
      },
      {
        title: 'Take a brand-new photo',
        body: 'Never reuse last year’s DV entry photo — the State Department automatically disqualifies duplicate photos.',
      },
      {
        title: 'Keep facial features 100% authentic',
        body: 'SnapID never applies beauty filters or face slimming, protecting your entry from biometric rejection.',
      },
      {
        title: 'Export digital + 6-month expiry reminder',
        body: 'Save your ≤240 KB JPEG and let SnapID track the 6-month validity window.',
      },
    ],
    checklist: [
      'Never reuse a photo from a previous DV Lottery entry.',
      'Exactly 600×600 px JPEG under 240 KB.',
      'No glasses, hats, or digital facial retouching.',
      'Plain white background with natural head-and-shoulders framing.',
    ],
    faqs: [
      {
        q: 'Does DV Lottery allow background replacement?',
        a: 'It is always best to shoot against a plain white or light wall first. SnapID lets you toggle between original background and clean white cutout with one tap.',
      },
    ],
  },
  {
    slug: 'drivers-license-id-photo',
    category: 'visas',
    badge: 'IDs • Custom Dimensions',
    shortTitle: 'Driver’s License & Custom ID Sizes',
    title: 'Driver’s License & Custom ID Photo Sizes',
    excerpt:
      'Need 1×1 inch, 25×35 mm, 30×40 mm, or a specific pixel size for a work badge or exam portal? Set any custom dimension and DPI in SnapID.',
    readTime: '2 min read',
    specPill: 'Custom mm / in / px',
    specs: [
      { label: 'Units', value: 'mm, inch, or px' },
      { label: 'Resolution', value: 'Custom (default 300 DPI)' },
      { label: 'Backgrounds', value: 'White, Blue, Red, Grey' },
      { label: 'Output', value: 'Digital + 4×6 Print Sheet' },
    ],
    steps: [
      {
        title: 'Open Custom Size in SnapID',
        body: 'Enter your exact width, height, unit (mm, inches, or pixels), and target DPI.',
      },
      {
        title: 'Shoot or import any portrait',
        body: 'Use the wireless remote shutter or pick an existing portrait from your iPhone library.',
      },
      {
        title: 'Choose required background color',
        body: 'Switch between pure white, light blue, red, or light grey with hair-level edge blending.',
      },
      {
        title: 'Export single file or tiled 4×6 sheet',
        body: 'SnapID automatically tiles as many copies as fit cleanly on a 4×6 print sheet with trim marks.',
      },
    ],
    checklist: [
      'Supports mm, inches, and exact pixel dimensions.',
      'Works for exams (IELTS, TOEFL, CPA), student IDs, work badges, and international driving permits.',
      'Supports blue, red, white, and grey backdrops.',
      '100% offline — zero uploads.',
    ],
    faqs: [
      {
        q: 'Can I make a 1×1 inch (25×25 mm) or 1-inch Chinese ID photo (25×35 mm)?',
        a: 'Yes. Both built-in templates and custom mm/in/px dimensions are supported, including red and blue backgrounds.',
      },
    ],
  },
  {
    slug: 'cvs-walgreens-4x6-print',
    category: 'printing',
    badge: 'Printing • Save $16+',
    shortTitle: 'Print for Under $0.50 at CVS & Walgreens',
    title: 'Print Passport Photos for Under $0.50',
    excerpt:
      'Stop paying $16.99–$17.99 for pharmacy passport photos. Export a 300 DPI 4×6 sheet with cut marks in SnapID and order a standard 4×6 print.',
    readTime: '3 min read',
    specPill: '4×6 in • 1800×1200 px',
    specs: [
      { label: 'Sheet Size', value: '4 × 6 inch (10 × 15 cm)' },
      { label: 'Resolution', value: '1800 × 1200 px @ 300 DPI' },
      { label: 'Copies / Sheet', value: '2 to 8 photos' },
      { label: 'Typical Cost', value: '$0.18–$0.42 per sheet' },
    ],
    steps: [
      {
        title: 'Export a 4×6 Print Sheet in SnapID',
        body: 'After passing the compliance check, pick 4×6 inch print layout with outer cut marks enabled and save it to Photos.',
      },
      {
        title: 'Order a regular "4×6 photo print" (not "Passport Photo")',
        body: 'Open the CVS, Walgreens, or Walmart app/kiosk, select standard 4×6 print ($0.18 at Walmart, $0.39 at Walgreens, $0.42 at CVS), and upload your saved sheet.',
      },
      {
        title: 'Turn off auto-crop or borderless zoom if prompted',
        body: 'SnapID’s 4×6 layout already matches exact 3:2 proportions at 300 DPI, preserving 1:1 physical dimensions.',
      },
      {
        title: 'Trim cleanly along the outer crop marks',
        body: 'Use a paper trimmer or sharp scissors along the subtle corner marks to get 2–8 exact-size official prints.',
      },
    ],
    checklist: [
      'Select glossy or matte photo paper (both are accepted by US & Schengen rules).',
      'Always order a standard 4×6 print — not the $16.99–$17.99 in-store passport service.',
      'Check that "Fill / Auto-enhance" is disabled at the kiosk.',
      'Trim carefully along the outer crosshairs so no mark remains on the final photo.',
    ],
    faqs: [
      {
        q: 'Will a 4×6 print have the exact 2×2 inch physical size?',
        a: 'Yes. SnapID renders at exact 300 DPI (1800×1200 px for 6×4 in), so every 2×2 in tile measures 600×600 px and prints at 1:1 physical scale.',
      },
    ],
  },
  {
    slug: 'digital-vs-print-passport-photo',
    category: 'printing',
    badge: 'Printing • Decision Guide',
    shortTitle: 'Digital vs 4×6 Print Sheet',
    title: 'Digital vs Print Passport Photo: Which Do You Need?',
    excerpt:
      'Online portals need exact pixel and KB limits; in-person renewals need 300 DPI physical prints. SnapID exports both from one shot.',
    readTime: '2 min read',
    specPill: 'Digital + Print',
    specs: [
      { label: 'Digital Export', value: 'sRGB JPEG / PNG' },
      { label: 'Size Cap', value: 'Auto-fit (e.g. ≤240 KB)' },
      { label: 'Print Export', value: '4×6 in @ 300 DPI' },
      { label: 'Cut Guides', value: 'Outer corner crosshairs' },
    ],
    steps: [
      {
        title: 'Check your application channel',
        body: 'Online renewals (US online passport, DS-160, GOV.UK, COVA) require a single digital JPEG. Mail-in or VFS/embassy visits require physical prints.',
      },
      {
        title: 'Shoot once in SnapID',
        body: 'SnapID stores your full-resolution local master so you never have to re-shoot.',
      },
      {
        title: 'Export Digital for online portals',
        body: 'Automatically matches exact pixel dimensions and file-size ceilings with clean EXIF metadata.',
      },
      {
        title: 'Export 4×6 Print Sheet as backup',
        body: 'Keep a 4×6 sheet in Photos in case an officer asks for physical backup copies at the appointment.',
      },
    ],
    checklist: [
      'Digital: exact pixel width/height and strict KB cap.',
      'Print: 300 DPI on real photo paper, never plain printer paper.',
      'Both can be exported from the same SnapID session in seconds.',
    ],
    faqs: [
      {
        q: 'Can I print a passport photo on a home inkjet printer?',
        a: 'Only if you use glossy/matte photo paper at 100% scale (no fit-to-page scaling). For best durability and color accuracy, a retail 4×6 photo print (under $0.50) is recommended.',
      },
    ],
  },
  {
    slug: 'wireless-remote-shutter',
    category: 'shooting',
    badge: 'Shooting • Remote Camera',
    shortTitle: 'Solo Shooting with Remote Shutter',
    title: 'Take Your Own Passport Photo Solo: Wireless Remote',
    excerpt:
      'Selfies at arm’s length distort your nose and fail proportion checks. Use SnapID’s local Wi-Fi remote camera to shoot solo at 1.5 m.',
    readTime: '3 min read',
    specPill: 'Local Wi-Fi • No 2nd App',
    specs: [
      { label: 'Distance', value: '1.5 m (5 ft) from camera' },
      { label: 'Wall Gap', value: '20–50 cm from wall' },
      { label: 'Remote End', value: 'Any browser (no app)' },
      { label: 'Countdown', value: '0s / 3s / 10s shutter' },
    ],
    steps: [
      {
        title: 'Place your iPhone at eye level 1.5 m away',
        body: 'Prop your iPhone on a tripod, bookshelf, or stack of books using the sharper rear camera.',
      },
      {
        title: 'Open Remote Camera in SnapID and scan the QR code',
        body: 'Scan with any second phone, tablet, or laptop on the same Wi-Fi network. Approve pairing on your iPhone.',
      },
      {
        title: 'Check live framing, tap to focus, and set 3s timer',
        body: 'See yourself live in the browser, verify head-and-shoulders alignment, tap your face to lock focus/exposure, and hit the 3s countdown so you can look straight at the lens.',
      },
      {
        title: 'Review thumbnail and proceed to compliance check',
        body: 'Photos stay privately on your host iPhone — nothing is downloaded to the browser or sent to any server.',
      },
    ],
    checklist: [
      'Uses rear camera at 1.5 m for studio-grade optical geometry.',
      'Works with any iPhone, Android, iPad, or Mac/Windows browser.',
      'Pairing requires explicit host approval and stays strictly on local Wi-Fi.',
      'Use the 3s countdown so your eyes look directly into the iPhone lens.',
    ],
    faqs: [
      {
        q: 'Does the second device need to install SnapID?',
        a: 'No. The remote controller runs directly inside Safari, Chrome, or Edge over your local Wi-Fi.',
      },
    ],
  },
  {
    slug: 'avoid-passport-photo-rejection',
    category: 'shooting',
    badge: 'Shooting • Optical Guide',
    shortTitle: '8 Reasons Photos Get Rejected',
    title: '8 Reasons Passport Photos Get Rejected — And Fixes',
    excerpt:
      'Master the 1.5 m distance rule, 20 cm wall gap, and front window lighting to avoid shadows, glare, tilted heads, and wide-angle distortion.',
    readTime: '4 min read',
    specPill: '1.5 m Rule • 20 cm Wall',
    specs: [
      { label: 'Camera Distance', value: '1.5 m (eliminates distortion)' },
      { label: 'Wall Distance', value: '≥20 cm (eliminates shadows)' },
      { label: 'Light Source', value: 'Even front daylight' },
      { label: 'Head Tilt', value: 'Within ±2° (auto-leveled)' },
    ],
    steps: [
      {
        title: 'Fix 1–2: Distance (1.5 m) & Wall Gap (20 cm)',
        body: 'Arm’s-length selfies enlarge the nose and shrink the ears; standing flat against a wall casts a hard dark outline behind your head.',
      },
      {
        title: 'Fix 3–4: Side Shadows & Overhead Glare',
        body: 'Stand directly facing a bright window instead of sideways to it, and turn off harsh overhead downlights that cast eye-socket shadows.',
      },
      {
        title: 'Fix 5–6: Glasses, Bangs & Clothing Contrast',
        body: 'Remove glasses, sweep bangs clear of eyebrows/eyes, and wear a medium or dark shirt so your shoulders stand out against a white backdrop.',
      },
      {
        title: 'Fix 7–8: Expression & No AI Retouching',
        body: 'Keep a relaxed neutral expression with mouth closed, and never apply beauty filters — SnapID checks sharpness, pose, and lighting locally.',
      },
    ],
    checklist: [
      '1.5 m from camera + rear lens = zero wide-angle distortion.',
      '20–50 cm from wall = soft, shadow-free backdrop.',
      'Face the window directly for even left/right cheek lighting.',
      'Verify every green tick in SnapID’s compliance checklist before exporting.',
    ],
    faqs: [
      {
        q: 'Can SnapID fix strong side-lighting shadows on my face?',
        a: 'No software can honestly fix a half-shadowed face without altering facial structure. SnapID detects uneven facial lighting and guides you to turn toward the light and reshoot.',
      },
    ],
  },
  {
    slug: 'offline-privacy-background-removal',
    category: 'shooting',
    badge: 'Privacy • On-Device AI',
    shortTitle: 'Offline Hair-Level Cutout & Privacy',
    title: 'Hair-Level Background Removal, 100% On-Device',
    excerpt:
      'Most passport photo sites upload your biometric portrait to cloud servers. SnapID runs portrait segmentation and de-fringing 100% locally.',
    readTime: '3 min read',
    specPill: '0 Bytes Uploaded',
    specs: [
      { label: 'Segmentation', value: 'Apple Vision + Core Image' },
      { label: 'Edge Quality', value: 'Guided filter + de-fringing' },
      { label: 'Cloud Upload', value: '0 bytes (100% offline)' },
      { label: 'Account', value: 'None required' },
    ],
    steps: [
      {
        title: 'Why biometric photo privacy matters',
        body: 'High-resolution front-facing portraits are sensitive biometric data. Free web tools often store uploads on third-party servers.',
      },
      {
        title: 'How SnapID cuts out hair locally',
        body: 'SnapID uses Apple’s on-device person segmentation with guided edge filtering and color de-fringing to preserve fine hair strands cleanly.',
      },
      {
        title: 'Switch official solid colors or original background',
        body: 'Toggle between pure white, light grey, cream, light blue, red, or your original backdrop with one tap.',
      },
      {
        title: 'Private local vault with 6-month expiry tracking',
        body: 'Completed photos stay in your private on-device task store until you explicitly save to Photos or share.',
      },
    ],
    checklist: [
      'Works in Airplane Mode — zero internet needed for editing or export.',
      'No account creation, no login, no microphone permission.',
      'One-tap toggle between clean cutout and original background.',
      'Automatic 6-month validity reminder so you never submit an outdated photo.',
    ],
    faqs: [
      {
        q: 'Does SnapID require Apple Intelligence or the latest iPhone?',
        a: 'No. SnapID’s on-device Vision and Core Image pipeline runs smoothly on any iPhone or iPad with iOS 16 or later.',
      },
    ],
  },
  {
    slug: 'home-vs-cvs-passport-photo',
    category: 'compare',
    badge: 'Compare • Cost & Quality',
    shortTitle: 'SnapID vs CVS / Walgreens: Cost Compared',
    title: 'SnapID at Home vs CVS & Walgreens Passport Photos',
    excerpt:
      'Compare cost, retakes, digital files, and privacy between taking your passport photo at home with SnapID versus paying $16.99–$17.99 in-store.',
    readTime: '3 min read',
    specPill: 'Under $0.50 vs $16.99+',
    specs: [
      { label: 'CVS / Walgreens', value: '$16.99–$17.99 (2 prints only)' },
      { label: 'SnapID + 4×6', value: 'Under $0.50 print + digital' },
      { label: 'Retakes', value: 'Unlimited at home' },
      { label: 'Global Specs', value: '270+ specs (100+ countries)' },
    ],
    steps: [
      {
        title: 'Price: under $0.50 a sheet vs $16.99+ per person',
        body: 'For a family of four, pharmacy passport booths cost nearly $70. Printing 4×6 sheets from SnapID costs under $2 total.',
      },
      {
        title: 'Digital + Print included together',
        body: 'Many pharmacies charge extra for a digital copy or only provide US 2×2 prints. SnapID exports both digital and 4×6 sheets across 270+ global specs.',
      },
      {
        title: 'Unlimited retakes with live remote preview',
        body: 'No rushed counter lighting or awkward expressions — take as many shots as you want at 1.5 m until every compliance check is green.',
      },
      {
        title: 'When an in-store booth still makes sense',
        body: 'If you need a commercial photographer’s physical back-stamp for a paper Canadian passport application, visit a studio; for almost all other passports and visas, SnapID + a sub-$0.50 print is faster and cheaper.',
      },
    ],
    checklist: [
      'Save $16+ per person on retail printing.',
      'Get both compliant digital uploads and 300 DPI 4×6 print sheets.',
      '270+ international templates (not just US 2×2).',
      '100% private on-device processing.',
    ],
    faqs: [
      {
        q: 'Are home-taken passport photos legally accepted?',
        a: 'Yes. The US Department of State, HM Passport Office (UK), Schengen consulates, and most countries explicitly accept home-taken photos as long as they meet official size, lighting, and background specifications.',
      },
    ],
  },
  {
    slug: 'baby-passport-photo-at-home',
    category: 'shooting',
    badge: 'Shooting • Babies & Newborns',
    shortTitle: 'Baby Passport Photo at Home',
    title: 'Baby Passport Photo at Home: White-Sheet Setup',
    excerpt:
      'Lay your baby on a plain white sheet, shoot from directly above, and crop to the official 2×2 in size — no studio, no hands or pacifier in frame.',
    readTime: '3 min read',
    specPill: '2×2 in • White sheet',
    specs: [
      { label: 'Print Size', value: '2 × 2 in (51 × 51 mm), same as adults' },
      { label: 'Head Height', value: '1 to 1⅜ in (25–35 mm), chin to crown' },
      { label: 'Background', value: 'Plain white or off-white sheet' },
      { label: 'Taken Within', value: 'Last 6 months' },
    ],
    steps: [
      {
        title: 'Spread a plain white sheet and smooth every wrinkle',
        body: 'Lay a plain white or off-white sheet on a bed or the floor. The US Department of State explicitly allows laying a baby on a sheet, or covering a car seat with one, because babies cannot stand against a wall. Wrinkles and shadows on the sheet are the most common reason baby photos get rejected, so pull it taut.',
      },
      {
        title: 'Pick a calm moment and remove anything covering the face',
        body: 'Shoot right after a feed and a nap, when your baby is relaxed and alert. Take off hats and headbands, remove the pacifier, and keep hands, toys, and your own face out of the frame — the baby must be the only person in the photo.',
      },
      {
        title: 'Shoot from directly above in soft window light',
        body: 'Position the phone straight above your baby’s face, about an arm’s length away, near a window but out of direct sun. Turn the flash off to avoid red-eye and harsh shadows. A rolled towel under the sheet can cradle the head so it stays facing the camera.',
      },
      {
        title: 'Crop and check in SnapID, then export print or digital',
        body: 'Open the best shot in SnapID, choose your country’s passport template (for example US Passport 2×2 in), and let it level the face, size the head to 1–1⅜ in, and clean up the background on-device. Export a 4×6 print sheet or a digital JPEG, and retake as many times as you need — babies rarely cooperate on the first try.',
      },
    ],
    checklist: [
      'Plain white or off-white background with no wrinkles, shadows, or patterns.',
      'Face fully visible: no pacifier, hat, hands, or toys covering it.',
      'Head centered and sized 1–1⅜ in from chin to top of head (US size).',
      'Photo taken within the last 6 months — babies change fast, so do not reuse an older shot.',
    ],
    faqs: [
      {
        q: 'Can a baby’s eyes be closed in a passport photo?',
        a: 'For infants, the US Department of State accepts eyes that are partly or even fully closed, especially for newborns. Aim for open eyes when you can, but a sleepy newborn photo is not automatically rejected. Older children must have both eyes open.',
      },
      {
        q: 'Can I hold my baby up for the passport photo?',
        a: 'Your face and hands must not appear in the photo. Laying the baby on a white sheet, or propping them in a car seat covered with a white sheet, keeps the background plain and keeps you out of frame.',
      },
      {
        q: 'Is the baby passport photo size different from an adult’s?',
        a: 'No. A US baby passport photo is the same 2×2 inches (51×51 mm) as an adult’s, with the head measuring 1 to 1⅜ inches. Other countries use their own sizes — pick the matching template in SnapID before you crop.',
      },
    ],
  },
  {
    slug: 'india-passport-photo-size',
    category: 'passports',
    badge: 'Passport \u2022 India',
    shortTitle: 'India Passport Photo Size',
    title: "India Passport Photo Size: 630×810 vs 2×2 in",
    excerpt:
      "Depends where you apply: ICAO upload 630×810 px, face 80–85% on plain white; 2×2 in (51×51 mm) print at missions abroad; no photo at a Passport Seva Kendra.",
    readTime: '3 min read',
    specPill: '630\u00d7810 px \u2022 White bg',
    specs: [
      { label: 'Digital Upload', value: '630 \u00d7 810 px, face 80\u201385% of frame' },
      { label: 'Print Abroad / OCI / Visa', value: '51 \u00d7 51 mm (2 \u00d7 2 in), head 25\u201335 mm' },
      { label: 'Background', value: 'Plain white; wear dark clothing' },
      { label: 'At a PSK in India', value: 'Photo taken at the counter' },
    ],
    steps: [
      {
        title: 'Check your route first \u2014 the size follows it',
        body: 'Since September 2025, passport applications ask for an ICAO-compliant photo: missions abroad require uploading a 630\u00d7810 px image with your face filling 80\u201385% of the frame on a plain white background. Indian missions and VFS checklists abroad still ask many applicants for a printed 2\u00d72 in (51\u00d751 mm) photo, and OCI and Indian visa photos remain 51\u00d751 mm. At a Passport Seva Kendra in India, staff photograph you at the counter, so adults usually bring no photo at all. Always confirm on your own mission or VFS checklist before printing.',
      },
      {
        title: 'Shoot against plain white in a dark top, glasses off',
        body: 'Stand facing soft window light with a plain white wall behind you and wear a dark-coloured top \u2014 white or light clothing blends into the background and is a common rejection. Take glasses off: the ICAO guideline asks for glasses to be removed to avoid reflections. Keep a neutral expression, mouth closed, both eyes open and looking straight at the camera; head coverings are only allowed for religious reasons and must leave the full face visible.',
      },
      {
        title: 'Crop to the exact size in SnapID',
        body: 'Open the shot in SnapID and pick the matching size \u2014 630\u00d7810 px for the upload, or 51\u00d751 mm for a print \u2014 using a built-in template or custom mm/px dimensions. Let it level your eyes, size the face to fill the frame as required, and clean the background to plain white on-device. For the upload, keep the face large (80\u201385%); a small face in a big frame is the classic ICAO rejection.',
      },
      {
        title: 'Export, then re-check before you submit',
        body: 'Export the digital JPEG for upload or a 4\u00d76 print sheet for the printed photo. Before submitting, zoom in once: no shadows on the face or wall, no glare, hair not covering the eyes, and the background evenly white corner to corner. If anything looks off, retake at home rather than risking a rejected application.',
      },
    ],
    checklist: [
      'Right size for your route: 630\u00d7810 px upload, or 51\u00d751 mm print abroad / OCI / visa.',
      'Plain white background, dark clothing, no shadows or patterns.',
      'Glasses off, neutral expression, mouth closed, both eyes open.',
      'Face fills 80\u201385% of the upload frame; head 25\u201335 mm on a 2\u00d72 in print.',
    ],
    faqs: [
      {
        q: 'Is an Indian passport photo 2\u00d72 inches or 35\u00d745 mm?',
        a: 'Both sizes appear, for different routes. The ICAO upload is a 630\u00d7810 px portrait image (the 35\u00d745 mm ratio), missions abroad and OCI/visa applications use a 2\u00d72 in (51\u00d751 mm) print, and paper forms in India have used 35\u00d745 mm. Follow the checklist for the exact place you apply.',
      },
      {
        q: 'Can I wear glasses in an Indian passport photo?',
        a: 'Take them off. The Passport Seva ICAO guideline asks applicants to remove glasses to avoid reflections, and glare over the eyes is grounds for rejection even with clear lenses.',
      },
      {
        q: 'Do I need to bring a photo to a Passport Seva Kendra?',
        a: 'Usually not: at a PSK or Post Office PSK in India your photo is captured at the counter with your fingerprints. Young children and some categories are exceptions, so check your appointment instructions.',
      },
    ],
  },
  {
    slug: 'vietnam-evisa-photo',
    category: 'visas',
    badge: 'Visa • Vietnam e-Visa',
    shortTitle: 'Vietnam e-Visa Photo (4×6 cm)',
    title: 'Vietnam e-Visa Photo: 4×6 cm JPG Under 2 MB',
    excerpt:
      "The evisa.gov.vn rule: a recent 4×6 cm JPG or JPEG under 2 MB, front-facing, no hat, no glasses, formal attire, white background. Shoot and crop it at home.",
    readTime: '3 min read',
    specPill: '4×6 cm • JPG <2 MB',
    specs: [
      { label: 'Size', value: '4 × 6 cm (40 × 60 mm, 2:3 portrait)' },
      { label: 'File', value: 'JPG or JPEG, under 2 MB' },
      { label: 'Background', value: 'Plain white, no shadows' },
      { label: 'Pose', value: 'Front-facing, no hat, no glasses' },
    ],
    steps: [
      {
        title: 'Know the exact rule before you shoot',
        body: 'Vietnam’s official e-visa portal, evisa.gov.vn, asks for a recent 4×6 cm image in JPG or JPEG format with a file size of less than 2 MB, front-facing, with no hat, no glasses, in formal attire, on a white background. Note the shape: 4×6 cm is a 2:3 portrait rectangle — taller and narrower than a 35×45 mm passport photo and not square like a US 2×2 in photo, so do not reuse those crops.',
      },
      {
        title: 'Shoot against a white wall, glasses off',
        body: 'Stand facing soft window light with a plain white wall behind you, far enough from it that you cast no shadow. Take glasses and any hat off — the portal allows neither. Wear neat, formal clothing in a colour that contrasts with white, keep a neutral expression with your mouth closed, and look straight at the camera with both eyes open and your head and shoulders centred.',
      },
      {
        title: 'Crop to 40×60 mm in SnapID and export a JPG',
        body: 'Open the shot in SnapID and set a custom size of 40×60 mm (or a 2:3 pixel size such as 600×900 px — the portal states centimetres, not pixels, so any clean 2:3 file works). Let it level your eyes, centre your head, and clean the background to plain white on-device, then export a single digital JPG. Before uploading, check the file is under 2 MB and really ends in .jpg or .jpeg — an iPhone HEIC file will not do.',
      },
      {
        title: 'Upload the portrait plus your passport data page',
        body: 'The application asks for two images: your portrait and a clear image of your passport data page. Upload the 4×6 portrait in the photo slot, not a crop of the photo printed in your passport. If the portal warns about the photo, fix the usual causes first — glasses, a non-white or shadowed background, the wrong shape, or a file over 2 MB — and upload a fresh shot rather than editing the old one further.',
      },
    ],
    checklist: [
      'Recent photo, 4×6 cm shape (40×60 mm, 2:3 portrait), not square.',
      'JPG or JPEG file under 2 MB — not HEIC or PNG.',
      'Plain white background, no shadows, formal clothing that contrasts with white.',
      'Front-facing, mouth closed, both eyes open, no hat and no glasses.',
    ],
    faqs: [
      {
        q: 'What size is a Vietnam e-visa photo in pixels?',
        a: 'The portal states 4×6 cm and publishes no pixel size. That is a 2:3 portrait shape, so a file such as 600×900 px matches it. What the upload actually checks is the JPG/JPEG format and the under-2 MB file size.',
      },
      {
        q: 'Can I wear glasses in a Vietnam e-visa photo?',
        a: 'No. The official instruction says no glasses, with no exception stated — take prescription glasses off too, since glare over the eyes is a common reason the portal flags a photo.',
      },
      {
        q: 'Can I reuse my passport photo for the Vietnam e-visa?',
        a: 'Only if it already matches: recent, 4×6 cm shape, white background, no glasses, saved as a JPG under 2 MB. A photo cropped from your passport data page, or a square 2×2 in crop, does not match — shoot a fresh one instead.',
      },
    ],
  },
  {
    slug: 'taiwan-passport-photo',
    category: 'passports',
    badge: 'Passport • Taiwan',
    shortTitle: 'Taiwan Passport Photo (35×45 mm)',
    title: 'Taiwan Passport Photo: 35×45 mm, Head 32–36 mm',
    excerpt:
      'BOCA rule: two identical colour photos from the last 6 months, 35×45 mm, head 32–36 mm chin to crown, plain white background, ears visible.',
    readTime: '3 min read',
    specPill: '35×45 mm • White bg',
    specs: [
      { label: 'Print Size', value: '35 × 45 mm (3.5 × 4.5 cm, no border)' },
      { label: 'Head Height', value: '32–36 mm chin to crown (70–80%)' },
      { label: 'Background', value: 'Plain white, no shadows' },
      { label: 'Digital File', value: 'JPG/JPEG, ≥413×531 px, ≤5 MB' },
    ],
    steps: [
      {
        title: 'Know the exact BOCA rule before you shoot',
        body: 'Taiwan’s Bureau of Consular Affairs (BOCA) asks for two identical colour photographs taken within the last six months, 35 mm wide by 45 mm tall excluding any border, with the head measuring 32–36 mm from chin to crown — about 70–80% of the photo height — centred, on a plain white background. It is not the square US 2×2 in crop and not China’s narrower 33×48 mm, so do not reuse those files.',
      },
      {
        title: 'Shoot at eye level, about 1.2 m away, against a real white wall',
        body: 'BOCA specifies the lens at eye level, roughly 1.2 m from your face (at least 1 m), with even lighting and no shadows or reflections — a close-up selfie distorts the head ratio. Face the camera with a neutral expression, mouth closed, both eyes open, hair clear of eyebrows and eyes, and both edges of the face and your ears visible. Glasses are allowed only without glare, tint, or thick frames covering the eyes; coloured contact lenses are not allowed.',
      },
      {
        title: 'Crop to 35×45 mm in SnapID and check the head band',
        body: 'Open the shot in SnapID, set a custom size of 35×45 mm, and scale so chin-to-crown lands inside 32–36 mm with the head centred and the top of the shoulders showing. Keep your true appearance: BOCA does not permit composite, mirrored, or altered photos, so shoot against a real white background, skip beauty filters, and do not flip a selfie. Export a JPG of at least 413×531 px and no more than 5 MB for upload, or a 4×6 print sheet to print on high-quality photo paper and cut to 35×45 mm.',
      },
      {
        title: 'Submit two identical prints — or upload, then still bring one print',
        body: 'Paper applications need two identical prints. If you apply at BOCA or a MOFA branch office through the online appointment system, you may upload the JPG instead, but individual online applicants must still attach one identical colour paper photo, because the printed application sheet is black and white only. If the photo is rejected, BOCA asks for two new current paper photos — fix the head size, shadows, or covered ears and reshoot rather than editing further.',
      },
    ],
    checklist: [
      'Colour photo taken within the last 6 months; two identical prints.',
      '35×45 mm without border; head 32–36 mm chin to crown, centred.',
      'Plain white background, even light, no shadows, reflections, or red-eye.',
      'Neutral expression, mouth closed, ears and both face edges visible; no coloured contacts.',
    ],
    faqs: [
      {
        q: 'Can I wear glasses in a Taiwan passport photo?',
        a: 'Yes, if your eyes are clearly visible with no reflection or glare. Avoid tinted lenses and thick frames, and make sure the frame covers no part of the eyes. Coloured or circle contact lenses are not allowed.',
      },
      {
        q: 'Can I reuse a US 2×2 in or China 33×48 mm photo for Taiwan?',
        a: 'No. Taiwan’s frame is 35×45 mm with a 32–36 mm head band. A square US crop or the narrower, taller China crop puts the head ratio outside that band, so crop fresh from the original shot.',
      },
      {
        q: 'What file does the BOCA online upload need?',
        a: 'JPG or JPEG in RGB colour, at least 413 px wide by 531 px tall, and no larger than 5 MB. Individual online applicants still attach one identical colour paper photo.',
      },
    ],
  },
  {
    slug: 'singapore-passport-photo',
    category: 'passports',
    badge: 'Passport • Singapore',
    shortTitle: 'Singapore Passport Photo (400×514 px)',
    title: 'Singapore Passport Photo: 400×514 px ICA Upload',
    excerpt:
      'ICA e-Services upload must be exactly 400×514 px, taken within the last 3 months on a plain white background; prints are 35×45 mm, matte or semi-matte.',
    readTime: '3 min read',
    specPill: '400×514 px • White bg',
    specs: [
      { label: 'Online Upload', value: '400 × 514 px exactly' },
      { label: 'Print Size', value: '35 × 45 mm, no border' },
      { label: 'Background', value: 'Plain white, no shadows' },
      { label: 'Taken Within', value: 'Last 3 months' },
    ],
    steps: [
      {
        title: 'Know the exact ICA size before you shoot',
        body: 'Singapore’s Immigration & Checkpoints Authority (ICA) requires a photograph of exactly 400 × 514 pixels when you upload through its e-Services — an exact size, not a minimum. A printed photo for a paper application is 35 mm wide by 45 mm tall without a border, on matte or semi-matte paper. Either way it must be a new colour photo taken within the last 3 months, on a plain white background, following ISO and ICAO specifications.',
      },
      {
        title: 'Do not selfie it — have someone take it, or use a remote',
        body: 'ICA says selfies taken with a mobile phone usually do not meet its photo requirements and can delay the application, and recommends asking someone else to take the photograph. Stand against a real white wall in even light, face the camera at eye level with a neutral expression, mouth closed and eyes open, and let a second phone or browser trigger the shutter from about 1.5 m away so the head is not distorted by a close-up wide-angle lens.',
      },
      {
        title: 'Crop and resize to 400×514 px — do not alter the photo',
        body: 'ICA recommends mobile apps designed for passport or identity card photographs, and allows resizing the digital photograph, but says not to alter or enhance it in any other way, including modifying facial features or using photo filters. So shoot against a real white background, skip beauty mode, and in SnapID set a custom size of 400×514 px, centre the head and shoulders, and export without retouching. Final acceptance is ICA’s call.',
      },
      {
        title: 'Upload via e-Services, or print matte for paper forms',
        body: 'For the online route, upload the 400×514 px file through ICA e-Services as JPG, JPEG, HEIC, HEIF or PNG, no larger than 8 MB. For a hardcopy submission, print at 35×45 mm on matte or semi-matte (non-reflective) photo paper. If ICA rejects the photo, fix the cause — shadows, a grey-tinted background, a selfie angle, or a photo older than 3 months — and reshoot rather than editing further.',
      },
    ],
    checklist: [
      'New colour photo taken within the last 3 months.',
      'Online upload exactly 400×514 px; print 35×45 mm without border.',
      'Plain white background, even light, no shadows or grey tint.',
      'No filters or retouching — resize only, true appearance.',
    ],
    faqs: [
      {
        q: 'Can I take a Singapore passport photo with my phone?',
        a: 'Yes, but not as a close-up selfie. ICA recommends apps designed for passport photographs and asking someone else to take the shot, because selfies usually do not meet its requirements and can delay the application.',
      },
      {
        q: 'Is 35×45 mm the same as 400×514 px?',
        a: 'Almost, but not exactly — the proportions differ slightly. Export the exact 400×514 px file for the e-Services upload and a separate 35×45 mm crop for printing, instead of stretching one into the other.',
      },
      {
        q: 'What file does the ICA e-Services upload need?',
        a: 'Exactly 400×514 pixels, as JPG, JPEG, HEIC, HEIF or PNG, no larger than 8 MB, taken within the last 3 months on a plain white background (checked Dec 26, 2026).',
      },
    ],
  },
];

const ZH_CN_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: '护照 • 美国',
    shortTitle: '美国护照照片 (2×2 英寸)',
    title: '在家拍摄合规美国护照照片指南（2×2 英寸 / 51×51 mm）',
    excerpt: '美国国务院官方标准：2×2 英寸、头部高度 1–1⅜ 英寸、白或米白底、不可戴眼镜，支持电子版与 4×6 冲印排版。',
    readTime: '3 分钟阅读',
    specPill: '2×2 in • 300 DPI',
    specs: [
      { label: '冲印尺寸', value: '2 × 2 in (51 × 51 mm)' },
      { label: '电子尺寸', value: '600×600 至 1200×1200 px' },
      { label: '背景', value: '白或米白' },
      { label: '头部高度', value: '1 至 1⅜ in (50%–69%)' },
    ],
    steps: [
      {
        title: '在 SnapID 中选择「美国护照 (2×2 英寸)」',
        body: '打开 SnapID，选择官方美国护照模板。它会自动锁定 1:1 长宽比、300 DPI 目标和白底配置文件。',
      },
      {
        title: '距相机 1.5 m、距墙 20 cm 站立',
        body: '用第二台手机或电脑浏览器里的 SnapID 无线遥控快门拍摄，避免广角自拍畸变和墙面阴影。',
      },
      {
        title: '自动对齐双眼、更换背景并运行合规检查',
        body: 'SnapID 会调平双瞳，将头部高度缩放至画面的 50%–69%，在端侧干净地替换背景，并检查光线与眼镜。',
      },
      {
        title: '导出电子 JPEG 或 4×6 冲印排版',
        body: '保存单张 JPEG 用于在线续办，或导出带裁切标记的 4×6 英寸排版图，到 CVS、Walgreens 或 Walmart 以不到 $0.50 冲印。',
      },
    ],
    checklist: [
      '近 6 个月内拍摄（SnapID 自动追踪你的 6 个月有效期）。',
      '不可戴眼镜——美国国务院规定护照照片禁止佩戴眼镜。',
      '自然表情或自然微笑，双眼睁开，正对前方。',
      '纯白或米白背景，耳朵后方无任何刺眼的硬阴影。',
    ],
    faqs: [
      {
        q: '美国护照照片可以戴眼镜吗？',
        a: '不可以。自 2016 年起，美国护照照片不允许佩戴眼镜，除非附有医生签署的医疗证明。',
      },
      {
        q: '美国护照在线续办对文件有什么要求？',
        a: 'JPEG 格式、1:1 正方形、至少 600×600 像素。（严格的 ≤240 KB 上限适用于 DS-160 签证上传。）SnapID 会自动处理尺寸与压缩。',
      },
      {
        q: "美国护照照片可以自己在家拍吗？",
        a: "可以，前提是符合 2026-12-24 核对的美国国务院规则：近 6 个月内的彩色照、2×2 英寸、头部高度 1–1⅜ 英寸、纯白或米白背景、不可戴眼镜。SnapID 美国模板会按这些要点构图并检查；最终是否接受由美国国务院决定。",
      },
      {
        q: "背景用纯白还是米白？",
        a: "两种都可以，关键是背景纯净、无阴影、无纹理、无杂物。SnapID 美国模板导出纯白底，在规则范围内；要避开的是有图案或有阴影的墙面。",
      },
    ],
  },
  'uk-passport-photo': {
    badge: '护照 • 英国',
    shortTitle: '英国护照照片 (35×45 mm)',
    title: '英国护照照片规格与 GOV.UK 电子照指南（35×45 mm）',
    excerpt: '英国护照署标准：35×45 mm 冲印或 ≥600×750 px 电子照、奶白/浅灰底、自然闭口表情。',
    readTime: '3 分钟阅读',
    specPill: '35×45 mm • 奶白/浅灰',
    specs: [
      { label: '冲印尺寸', value: '35 × 45 mm' },
      { label: '电子版最低', value: '600 × 750 px (≥50 KB)' },
      { label: '背景', value: '奶白 / 浅灰 (#F0EDE8)' },
      { label: '头部高度', value: '29–34 mm' },
    ],
    steps: [
      {
        title: '选择英国护照模板',
        body: '在 SnapID 中选择 United Kingdom Passport，应用 35×45 mm 比例和符合 HMPO 要求的浅灰/奶白背景。',
      },
      {
        title: '在 1.5 m 处拍摄光线均匀的正面肖像',
        body: '面向窗户利用柔和日光，距墙 20 cm 站立，闭口保持中性表情。',
      },
      {
        title: '核对 HMPO 构图与背景',
        body: 'SnapID 将头部高度对齐在 29 至 34 mm 之间，并检查红眼、眩光或不均匀的阴影。',
      },
      {
        title: '导出电子文件或 4×6 冲印排版',
        body: '将高分辨率电子 JPEG 直接上传至 GOV.UK 在线申请；纸质申请时则冲印一张 4×6 排版图。',
      },
    ],
    checklist: [
      '纯色奶白或浅灰背景——避免过曝的纯白把浅色头发冲淡。',
      '中性表情、闭口；不要微笑或皱眉。',
      '非必要不戴眼镜（且绝不能有眩光或有色镜片）。',
      '不得进行电子美颜修图或涂抹消除红眼。',
    ],
    faqs: [
      {
        q: '可以把 SnapID 电子照直接上传到 GOV.UK 吗？',
        a: '可以。GOV.UK 允许你直接从设备上传电子照片，无需照相亭代码。',
      },
      {
        q: '为什么英国偏好浅灰或奶白底？',
        a: 'HM Passport Office 推荐纯色浅灰或奶白底，这样面部轮廓和浅色头发能与背景清晰区分。',
      },
      {
        q: '英国护照照片必须是多久内拍的？',
        a: '近一个月内拍摄——比多数国家 6 个月的窗口严格得多——而且每本新护照都须用新照片，即使容貌没变（GOV.UK，2026-12-26 核查）。不要复用旧护照上的照片。',
      },
      {
        q: '电子照的文件大小与修图规则是什么？',
        a: '至少 600×750 px、50 KB 至 10 MB、彩色、清晰对焦，且未被电脑软件改动。导出时不用美颜滤镜或修图；最终是否接受由 HM Passport Office 决定。',
      },
    ],
  },
  'china-passport-visa-photo': {
    badge: '护照与签证 • 中国',
    shortTitle: '中国护照与签证照 (33×48 mm)',
    title: '中国护照与中国领事 App / COVA 签证照片全攻略（33×48 mm）',
    excerpt: '严格满足 33×48 mm、354×472 至 420×560 px、40–120 KB、纯白底、露双耳与深色上衣要求。',
    readTime: '3 分钟阅读',
    specPill: '33×48 mm • 白底',
    specs: [
      { label: '冲印尺寸', value: '33 × 48 mm' },
      { label: '电子像素', value: '354×472 至 420×560 px' },
      { label: '背景', value: '纯白 (#FFFFFF)' },
      { label: '文件大小', value: '40 KB – 120 KB JPEG' },
    ],
    steps: [
      {
        title: '选择中国护照 / COVA 签证模板',
        body: 'SnapID 配置中国领事馆要求的精确 33×48 mm 比例、纯白背景，以及严格的像素与文件大小范围。',
      },
      {
        title: '穿深色衣服并露出双耳',
        body: '避免白色或浅色上衣贴着白底。把头发别到双耳后，摘下项链和耳环。',
      },
      {
        title: '在 1.5 m 处使用无线遥控拍摄',
        body: '在与眼睛平齐的高度、正面光线均匀的条件下拍摄，避免下巴或鼻子下出现阴影。',
      },
      {
        title: '导出合规 JPEG 或 4×6 冲印排版',
        body: 'SnapID 自动调整 JPEG 以适配 COVA / 中国领事 App 上传；需要纸质照片时，生成 4×6 冲印排版图。',
      },
    ],
    checklist: [
      '双耳和双眉必须清晰可见。',
      '穿深色或对比色衣服——切勿穿白色。',
      '不戴眼镜、不戴帽子、不佩戴可见饰品。',
      'COVA 在线表格要求 JPEG 文件大小严格在 40 KB 至 120 KB 之间。',
    ],
    faqs: [
      {
        q: '为什么中国领事 App 经常拒收照片？',
        a: '大多数被拒原因是白衬衫与背景融为一体、耳朵被遮挡、阴影不均，或文件大小超出 40–120 KB。SnapID 会在本地逐项检查。',
      },
      {
        q: '同一张照片能同时用于中国护照和中国签证吗？',
        a: '可以，两者都使用 33×48 mm 纯白底规格。',
      },
    ],
  },
  'canada-passport-photo': {
    badge: '护照 • 加拿大',
    shortTitle: '加拿大护照与枫叶卡 (50×70 mm)',
    title: '加拿大护照与 PR 枫叶卡照片规格指南（50×70 mm）',
    excerpt: 'IRCC 严格规范：50×70 mm、头顶至下巴 31–36 mm、无阴影白底与中性表情要求。',
    readTime: '3 分钟阅读',
    specPill: '50×70 mm • 头高 31–36 mm',
    specs: [
      { label: '冲印尺寸', value: '50 × 70 mm (2 × 2¾ in)' },
      { label: '头部高度', value: '31–36 mm (头顶至下巴)' },
      { label: '背景', value: '纯白 / 浅色' },
      { label: 'DPI', value: '最低 300 DPI' },
    ],
    steps: [
      {
        title: '选择加拿大护照 / PR (50×70 mm)',
        body: 'SnapID 应用更高的 50×70 mm 画幅，并将头顶至下巴的尺寸映射到精确的 31–36 mm IRCC 窗口。',
      },
      {
        title: '在 1.5 m 处零阴影拍摄',
        body: '加拿大 IRCC 对耳后和下巴下的阴影出了名的严格。距墙 20+ cm、面向明亮窗户站立。',
      },
      {
        title: '核对中性表情与构图',
        body: '查看 SnapID 的合规清单，确认肩膀居中、双眼水平、背景纯白干净。',
      },
      {
        title: '导出电子 PR 上传版或 4×6 冲印排版',
        body: '在线 PR/eTA 门户使用电子 JPEG；纸质护照申请则需确认是否要求照片背面加盖商业摄影师印章。',
      },
    ],
    checklist: [
      '头顶至下巴高度严格为 31–36 mm。',
      '中性面部表情、闭口、不微笑。',
      '光线均匀，面部和背景零阴影。',
      '注意：加拿大纸质护照申请要求照片背面有摄影师姓名/日期印章；IRCC 在线门户可直接接受电子上传。',
    ],
    faqs: [
      {
        q: '加拿大 PR 在线续办可以用家里拍的照片吗？',
        a: '可以，在线 PR 卡和公民身份门户接受符合 IRCC 像素与光线规格的 50×70 mm 电子照片。',
      },
    ],
  },
  'japan-korea-passport-photo': {
    badge: '护照 • 日本与韩国',
    shortTitle: '日本与韩国护照照 (35×45 mm)',
    title: '日本、韩国护照及签证照片规范指南（35×45 mm）',
    excerpt: '详解日韩 35×45 mm 头部占比（32–36 mm）、顶部留白与纯白底色合规要点。',
    readTime: '3 分钟阅读',
    specPill: '35×45 mm • 300 DPI',
    specs: [
      { label: '冲印尺寸', value: '35 × 45 mm' },
      { label: '头部高度', value: '32–36 mm (日本: 34±2 mm)' },
      { label: '背景', value: '纯白 (#FFFFFF)' },
      { label: '顶部留白', value: '头顶上方 4±2 mm' },
    ],
    steps: [
      {
        title: '选择日本或韩国护照模板',
        body: 'SnapID 内置专用模板：日本（头部 34±2 mm、顶部留白 4±2 mm）和韩国（头部 32–36 mm、纯白背景）。',
      },
      {
        title: '拍摄正面肖像，头发不要挡住眼睛',
        body: '确保刘海不遮挡眉毛或眼睛，距相机 1.5 m，双肩正对镜头。',
      },
      {
        title: '应用发丝级背景清理',
        body: '在端侧将不均匀的墙面色调替换为纯白，同时保留自然的发丝边缘。',
      },
      {
        title: '导出电子版或 4×6 / L 版冲印排版',
        body: '保存用于 MyNaPortal / Government24 在线申请，或冲印带裁切标记的 300 DPI 排版图。',
      },
    ],
    checklist: [
      '头部高度 32–36 mm，头发上方留白 2–6 mm。',
      '纯白背景，无图案、无偏色。',
      '不戴彩色隐形眼镜、不戴粗框眼镜、不用美颜滤镜。',
      '近 6 个月内拍摄。',
    ],
    faqs: [
      {
        q: '日本和韩国护照照片尺寸完全一样吗？',
        a: '两者都是 35×45 mm，头部高度也几乎相同（32–36 mm），不过韩国严格要求纯白底，而日本允许纯色浅色背景。',
      },
    ],
  },
  'passport-photo-validity': {
    badge: '护照 • 照片时效',
    shortTitle: '证件照有效期与 6 个月规则',
    title: '证件照有效期多久？各国照片时效规则',
    excerpt: '多数国家要求证件照为近 6 个月内拍摄，英国只认近 1 个月。SnapID 自动追踪 6 个月有效期并提醒你及时换新照。',
    readTime: '4 分钟阅读',
    specPill: '6 个月规则 • 英国: 1 个月',
    specs: [
      { label: '美国护照与签证', value: '近 6 个月内' },
      { label: '英国护照', value: '近 1 个月内' },
      { label: '申根签证', value: '不超过 6 个月' },
      { label: '中国签证与 DV 抽签', value: '近 6 个月内' },
    ],
    steps: [
      {
        title: '照片没有印制的到期日——但有受理窗口',
        body: '没有任何机构会在你的照片上印到期日。取而代之的是，每次申请都会设定一个时效窗口：美国国务院表示，护照照片「必须在近 6 个月内拍摄」，同样的 6 个月规则也适用于美国签证（DS-160）照片。一旦照片超出窗口，就会被直接拒收——这个窗口的作用就相当于到期日。',
      },
      {
        title: '各国窗口逐一来看',
        body: '美国护照和美国签证：近 6 个月内（travel.state.gov）。申根签证：按欧盟签证法典不得超过 6 个月（成员国清单，如捷克外交部，原文正是如此表述）。中国签证：近 6 个月内（中国使领馆及 COVA 申请公布的照片要求）。加拿大护照：近 6 个月内，且摄影师要在冲印照片背面写上日期（canada.ca）。DV 抽签：近 6 个月内——复用上一年度的报名照片将失去资格。英国是最严格的例外：GOV.UK 要求照片「在近 1 个月内拍摄」，且每办一本新护照都必须提供全新照片，即使你的外貌没有变化。',
      },
      {
        title: '不要把照片有效期和护照有效期混为一谈',
        body: '证件和照片走的是两个不同的时钟。16 岁及以上签发的美国护照有效期为 10 年（16 岁以下为 5 年），但续办时提交的照片仍须为近 6 个月内拍摄——你不能复用旧护照上那张十年前的照片。有效的护照永远不会让旧照片变得可接受，新照片也不会延长即将到期的护照。',
      },
      {
        title: '外貌变了就提前重拍',
        body: '6 个月是上限，不是保证。美国国务院提醒：如果照片不能反映你当前的外貌——即使拍摄未超过 6 个月——使领馆也会要求提供新照片。发型大变、新留胡须或体重明显变化，都是在窗口内重拍的理由，儿童的面容变化得更快。',
      },
      {
        title: '让 SnapID 帮你追踪 6 个月窗口',
        body: 'SnapID 自动追踪你的 6 个月有效期：你保存的每张照片都带有其有效窗口，自动的 6 个月有效期提醒会在你提交过期照片之前发出警告。提醒触发时，用你所办证件的官方模板一分钟内重拍——不用跑照相馆，也不用靠文件日期猜测。',
      },
    ],
    checklist: [
      '复用任何已保存照片前，先核对拍摄日期——大多数窗口在 6 个月时关闭。',
      '申请英国护照？窗口是近 1 个月，不是近 6 个月。',
      '绝不要复用去年的 DV 抽签照片——国务院会让复用的报名失去资格。',
      '外貌发生大变化后，即使还在 6 个月窗口内也要提前重拍。',
      'SnapID 自动追踪你的 6 个月有效期，并在到期前提醒。',
    ],
    faqs: [
      {
        q: '证件照会过期吗？',
        a: '照片上没有印制的到期日，但受理窗口起着同样的作用：大多数机构只接受近 6 个月内拍摄的照片，英国只接受近 1 个月内。超出窗口的照片会被拒收，所以把 6 个月当作它的实际有效期。',
      },
      {
        q: '续办时可以复用现护照里的照片吗？',
        a: '几乎从不。美国护照有效期为 10 年，但续办照片必须在近 6 个月内拍摄，所以旧护照里的照片远远太旧。英国更进一步：GOV.UK 要求每本新护照都提供新照片，即使你的外貌没有变化。',
      },
      {
        q: '如果我现在的长相变了，5 个月前的照片还行吗？',
        a: '不一定。美国国务院表示，如果照片不能反映你当前的外貌，使领馆会要求提供新照片——即使照片未满 6 个月。如果你变化明显，就重拍一张。',
      },
      {
        q: 'SnapID 的有效期追踪如何工作？',
        a: 'SnapID 自动追踪你保存照片的 6 个月有效窗口，并在窗口关闭前提醒你，这样你不会误提交过期照片。需要时，在 App 内用你所申请证件的官方模板重拍即可。',
      },
    ],
  },
  'schengen-visa-photo': {
    badge: '签证 • 欧洲申根 29 国',
    shortTitle: '申根签证照片 (35×45 mm)',
    title: '欧洲申根 29 国签证照片官方要求（35×45 mm）',
    excerpt: '适用于法、德、意、西等 29 个申根国：35×45 mm、人脸占比 70%–80%、浅灰或白底。',
    readTime: '3 分钟阅读',
    specPill: '35×45 mm • 人脸占比 70–80%',
    specs: [
      { label: '冲印尺寸', value: '35 × 45 mm' },
      { label: '人脸占比', value: '70%–80% (32–36 mm)' },
      { label: '背景', value: '浅灰 (#E0E0E0) / 白色' },
      { label: '时效', value: '近 6 个月内' },
    ],
    steps: [
      {
        title: '在 SnapID 中选择申根签证 (35×45 mm)',
        body: '一个模板覆盖法国、德国、意大利、西班牙、荷兰、瑞士及全部 29 个申根成员国。',
      },
      {
        title: '在 1.5 m 距离正对拍摄',
        body: '使用无线遥控快门，让头部完全水平、零镜头畸变。',
      },
      {
        title: '检查人脸占比 70%–80%',
        body: 'SnapID 按 ICAO 生物识别指南对齐头顶和下巴，并在端侧切换为浅灰或纯白底。',
      },
      {
        title: '冲印一张含 6–8 张的 4×6 排版',
        body: 'VFS Global 和 TLScontact 中心要求 2 张相同的光面/哑面冲印照片——冲印一张 4×6 排版不到 $0.50，就有备用照片。',
      },
    ],
    checklist: [
      '人脸占垂直高度的 70%–80%（32–36 mm）。',
      '中性表情，双眼睁开直视镜头。',
      '纯色浅灰或米白背景，零阴影。',
      '在优质相纸上以 300 DPI 高分辨率冲印。',
    ],
    faqs: [
      {
        q: 'VFS Global 和 TLScontact 接受家里冲印裁切的 4×6 照片吗？',
        a: '接受，只要是在真正的相纸上以 300 DPI 冲印并干净地裁切至 35×45 mm——绝不能用普通办公复印纸。',
      },
    ],
  },
  'us-visa-ds160-photo': {
    badge: '签证 • 美国 DS-160',
    shortTitle: '美签 DS-160 电子照 (≤240 KB)',
    title: '美国签证 DS-160 / CEAC 电子照一次过审攻略（600×600 px）',
    excerpt: '彻底解决 CEAC 提示压缩或背景报错：1:1 正方形、600–1200 px、sRGB JPEG 且严格 ≤240 KB。',
    readTime: '3 分钟阅读',
    specPill: '600×600 px • ≤240 KB',
    specs: [
      { label: '尺寸', value: '600×600 – 1200×1200 px' },
      { label: '最大文件大小', value: '240 KB (JPEG sRGB)' },
      { label: '背景', value: '纯白 (#FFFFFF)' },
      { label: '眼睛高度', value: '距底部 56%–69%' },
    ],
    steps: [
      {
        title: '在 SnapID 中选择美国签证 DS-160',
        body: 'SnapID 设置 1:1 正方形裁切、眼睛高度带（距底部 56%–69%），以及严格的 ≤240 KB JPEG 导出上限。',
      },
      {
        title: '在均匀日光下不戴眼镜拍摄',
        body: '摘掉所有眼镜，距墙 20 cm 站立，消除会触发 CEAC 拒收的阴影光晕。',
      },
      {
        title: '运行端侧合规检查',
        body: '导出前核对头部比例、纯白背景和眼睛对焦的清晰度。',
      },
      {
        title: '导出 ≤240 KB JPEG + 可选 4×6 冲印',
        body: '将 JPEG 直接上传至 CEAC DS-160 表格，并可选择冲印一张 2×2 英寸备用照片，用于使馆面谈。',
      },
    ],
    checklist: [
      '600×600 至 1200×1200 像素之间的 1:1 正方形 JPEG。',
      '文件大小严格 ≤240 KB——SnapID 自动优化画质。',
      '纯白背景、不戴眼镜、无阴影。',
      '带 1–2 张冲印的 2×2 英寸照片到领事馆面谈作为备用。',
    ],
    faqs: [
      {
        q: '为什么 CEAC 提示「照片未通过质量标准：压缩或背景」？',
        a: '通常是文件超过 240 KB、压缩过度，或有灰色墙面阴影。SnapID 导出干净的 sRGB JPEG，大小控制在略低于 240 KB。',
      },
    ],
  },
  'green-card-dv-lottery-photo': {
    badge: '移民 • 美国绿卡 / DV',
    shortTitle: '美国绿卡与 DV 抽签照',
    title: '美国绿卡（I-485）与 DV 乐透抽签照片防拒签清单',
    excerpt: '严禁复用往年旧照、严禁 AI 磨皮瘦脸，严格符合 600×600 px 与 ≤240 KB 规范。',
    readTime: '3 分钟阅读',
    specPill: '2×2 in • ≤240 KB',
    specs: [
      { label: '尺寸', value: '600 × 600 px (2 × 2 in)' },
      { label: '最大文件大小', value: '240 KB JPEG' },
      { label: '背景', value: '纯白 (#FFFFFF)' },
      { label: '时效', value: '必须为新拍 (< 6 个月)' },
    ],
    steps: [
      {
        title: '选择美国绿卡 / DV 抽签模板',
        body: '应用精确的 600×600 px 正方形尺寸和 50%–69% 头部高度。',
      },
      {
        title: '拍一张全新的照片',
        body: '绝不要复用去年的 DV 报名照片——国务院会自动取消重复照片的资格。',
      },
      {
        title: '保持面部特征 100% 真实',
        body: 'SnapID 从不应用美颜滤镜或瘦脸，保护你的报名不被生物识别拒收。',
      },
      {
        title: '导出电子版 + 6 个月有效期提醒',
        body: '保存你的 ≤240 KB JPEG，让 SnapID 追踪 6 个月有效窗口。',
      },
    ],
    checklist: [
      '绝不复用往届 DV 抽签报名的照片。',
      '恰好 600×600 px、240 KB 以内的 JPEG。',
      '不戴眼镜、不戴帽子、无电子面部修图。',
      '纯白背景，自然的头肩构图。',
    ],
    faqs: [
      {
        q: 'DV 抽签允许更换背景吗？',
        a: '最好先对着纯白或浅色墙面拍摄。SnapID 让你一键在原始背景和干净白底抠图之间切换。',
      },
    ],
  },
  'drivers-license-id-photo': {
    badge: '各类证件 • 自定义尺寸',
    shortTitle: '驾照、考试与自定义尺寸',
    title: '驾照、学生证、考试报名与自定义尺寸证件照（mm / in / px）',
    excerpt: '自由输入宽高与单位（一寸/二寸/小二寸/像素），支持白底、蓝底、红底与 4×6 拼版。',
    readTime: '2 分钟阅读',
    specPill: '自定义 mm / in / px',
    specs: [
      { label: '单位', value: 'mm、英寸或 px' },
      { label: '分辨率', value: '自定义 (默认 300 DPI)' },
      { label: '背景', value: '白色、蓝色、红色、灰色' },
      { label: '输出', value: '电子版 + 4×6 冲印排版' },
    ],
    steps: [
      {
        title: '在 SnapID 中打开自定义尺寸',
        body: '输入你的确切宽度、高度、单位（mm、英寸或像素）和目标 DPI。',
      },
      {
        title: '拍摄或导入任意肖像',
        body: '使用无线遥控快门，或从 iPhone 相册中选择已有的肖像。',
      },
      {
        title: '选择所需的背景颜色',
        body: '在纯白、浅蓝、红色或浅灰之间切换，带发丝级边缘融合。',
      },
      {
        title: '导出单个文件或平铺的 4×6 排版',
        body: 'SnapID 自动将尽可能多的副本平铺到带裁切标记的 4×6 冲印排版上。',
      },
    ],
    checklist: [
      '支持 mm、英寸和精确像素尺寸。',
      '适用于考试（IELTS、TOEFL、CPA）、学生证、工作证和国际驾驶许可证。',
      '支持蓝色、红色、白色和灰色背景。',
      '100% 离线——零上传。',
    ],
    faqs: [
      {
        q: '可以做 1×1 英寸 (25×25 mm) 或一寸中国证件照 (25×35 mm) 吗？',
        a: '可以。内置模板和自定义 mm/in/px 尺寸均受支持，包括红底和蓝底。',
      },
    ],
  },
  'cvs-walgreens-4x6-print': {
    badge: '冲印 • 省下 $16+',
    shortTitle: 'CVS / Walgreens 低价冲印攻略',
    title: '如何在 CVS、Walgreens、Walmart 花不到 $0.50 冲印护照照',
    excerpt: '用 SnapID 导出带外侧裁切十字标的 300 DPI 4×6 排版图，按普通 6 寸照片冲印即可。',
    readTime: '3 分钟阅读',
    specPill: '4×6 in • 1800×1200 px',
    specs: [
      { label: '排版尺寸', value: '4 × 6 英寸 (10 × 15 cm)' },
      { label: '分辨率', value: '1800 × 1200 px @ 300 DPI' },
      { label: '每张张数', value: '2 至 8 张照片' },
      { label: '典型成本', value: '每张 $0.18–$0.42' },
    ],
    steps: [
      {
        title: '在 SnapID 中导出 4×6 冲印排版',
        body: '通过合规检查后，选择启用外侧裁切标记的 4×6 英寸冲印布局，并保存到照片。',
      },
      {
        title: '下单普通「4×6 照片冲印」（而非「护照照片」）',
        body: '打开 CVS、Walgreens 或 Walmart 的 App/自助终端，选择标准 4×6 冲印（Walmart $0.18、Walgreens $0.39、CVS $0.42），上传你保存的排版图。',
      },
      {
        title: '如有提示，关闭自动裁切或无边距缩放',
        body: 'SnapID 的 4×6 布局已按 300 DPI 精确匹配 3:2 比例，保留 1:1 物理尺寸。',
      },
      {
        title: '沿外侧裁切标记干净裁切',
        body: '用裁纸刀或锋利的剪刀沿淡淡的角部标记裁切，得到 2–8 张精确尺寸的合规照片。',
      },
    ],
    checklist: [
      '选择光面或哑面相纸（美国与申根规则均接受）。',
      '始终下单标准 4×6 冲印——而不是 $16.99–$17.99 的店内护照照片服务。',
      '在自助终端确认已禁用「填充 / 自动增强」。',
      '沿外侧十字标仔细裁切，确保最终照片上不留任何标记。',
    ],
    faqs: [
      {
        q: '4×6 冲印能得到精确的 2×2 英寸物理尺寸吗？',
        a: '能。SnapID 以精确 300 DPI 渲染（6×4 英寸为 1800×1200 px），所以每张 2×2 英寸照片为 600×600 px，按 1:1 物理比例冲印。',
      },
    ],
  },
  'digital-vs-print-passport-photo': {
    badge: '冲印 • 选择指南',
    shortTitle: '电子版 vs 4×6 冲印排版',
    title: '网申电子照还是线下 4×6 冲印？一次拍摄同时搞定',
    excerpt: '梳理各渠道对像素/体积与实体冲印的不同要求，一次拍摄在 SnapID 同时导出两种格式。',
    readTime: '2 分钟阅读',
    specPill: '电子版 + 冲印',
    specs: [
      { label: '电子导出', value: 'sRGB JPEG / PNG' },
      { label: '大小上限', value: '自动适配 (如 ≤240 KB)' },
      { label: '冲印导出', value: '4×6 in @ 300 DPI' },
      { label: '裁切引导', value: '外侧角部十字标' },
    ],
    steps: [
      {
        title: '确认你的申请渠道',
        body: '在线续办（美国在线护照、DS-160、GOV.UK、COVA）需要单张电子 JPEG；邮寄或 VFS/使馆现场办理则需要实体冲印照片。',
      },
      {
        title: '在 SnapID 中拍一次',
        body: 'SnapID 保存你的全分辨率本地母版，你永远不必重拍。',
      },
      {
        title: '为在线门户导出电子版',
        body: '自动匹配精确的像素尺寸和文件大小上限，并带干净的 EXIF 元数据。',
      },
      {
        title: '导出 4×6 冲印排版作为备用',
        body: '在照片中保留一张 4×6 排版图，以备办理时工作人员要求实体备用照片。',
      },
    ],
    checklist: [
      '电子版：精确的像素宽高和严格的 KB 上限。',
      '冲印：300 DPI、真正的相纸，绝不用普通打印纸。',
      '两者可在几秒内从同一次 SnapID 拍摄中导出。',
    ],
    faqs: [
      {
        q: '可以用家用喷墨打印机打印护照照片吗？',
        a: '只有在使用光面/哑面相纸并以 100% 比例（不做适页缩放）打印时才可以。为了最佳的耐久性和色彩准确性，推荐零售 4×6 照片冲印（不到 $0.50）。',
      },
    ],
  },
  'wireless-remote-shutter': {
    badge: '拍摄 • 无线遥控',
    shortTitle: '1.5 米单人无线遥控自拍',
    title: '一个人怎么拍出专业证件照？SnapID 局域网无线遥控教程',
    excerpt: '用另一台手机或电脑浏览器扫码，1.5 米外实时取景、点按对焦与 3 秒倒计时快门，告别大鼻子畸变。',
    readTime: '3 分钟阅读',
    specPill: '局域网 Wi-Fi • 无需第二个 App',
    specs: [
      { label: '距离', value: '距相机 1.5 m (5 ft)' },
      { label: '离墙距离', value: '距墙 20–50 cm' },
      { label: '遥控端', value: '任意浏览器 (无需 App)' },
      { label: '倒计时', value: '0 秒 / 3 秒 / 10 秒快门' },
    ],
    steps: [
      {
        title: '将 iPhone 放在距你 1.5 m 的眼平高度',
        body: '用三脚架、书架或一摞书把 iPhone 垫起来，使用更锐利的后置摄像头。',
      },
      {
        title: '在 SnapID 中打开遥控相机并扫描二维码',
        body: '用同一 Wi-Fi 网络上的任意第二台手机、平板或电脑扫描，并在 iPhone 上批准配对。',
      },
      {
        title: '查看实时构图、点按对焦并设置 3 秒定时',
        body: '在浏览器中实时看到自己，核对头肩对齐，点按面部锁定对焦/曝光，再按下 3 秒倒计时，这样你能直视镜头。',
      },
      {
        title: '查看缩略图并进入合规检查',
        body: '照片私密地保留在你的主机 iPhone 上——不会下载到浏览器，也不会发送到任何服务器。',
      },
    ],
    checklist: [
      '在 1.5 m 处使用后置摄像头，获得影棚级的光学几何。',
      '适用于任意 iPhone、Android、iPad 或 Mac/Windows 浏览器。',
      '配对需要主机明确批准，且严格保持在局域网 Wi-Fi 内。',
      '使用 3 秒倒计时，让你的眼睛直视 iPhone 镜头。',
    ],
    faqs: [
      {
        q: '第二台设备需要安装 SnapID 吗？',
        a: '不需要。遥控器直接在 Safari、Chrome 或 Edge 中通过你的局域网 Wi-Fi 运行。',
      },
    ],
  },
  'avoid-passport-photo-rejection': {
    badge: '拍摄 • 避坑指南',
    shortTitle: '证件照被拒的 8 大常见原因',
    title: '护照签证照被拒的 8 大原因与物理光学避坑指南',
    excerpt: '掌握 1.5 米机位、20 cm 离墙与正面窗光三大原则，轻松消除阴阳脸、硬阴影与反光。',
    readTime: '4 分钟阅读',
    specPill: '1.5 米法则 • 离墙 20 cm',
    specs: [
      { label: '相机距离', value: '1.5 m (消除畸变)' },
      { label: '离墙距离', value: '≥20 cm (消除阴影)' },
      { label: '光源', value: '均匀的正面日光' },
      { label: '头部倾斜', value: '±2° 以内 (自动调平)' },
    ],
    steps: [
      {
        title: '修复 1–2：距离 (1.5 m) 与离墙间隙 (20 cm)',
        body: '手臂长度的自拍会放大鼻子、缩小耳朵；紧贴墙面站立会在头后投下生硬的深色轮廓。',
      },
      {
        title: '修复 3–4：侧面阴影与头顶眩光',
        body: '正对明亮的窗户站立，而不是侧对它；并关闭会在眼窝投下阴影的刺眼头顶筒灯。',
      },
      {
        title: '修复 5–6：眼镜、刘海与服装对比',
        body: '摘掉眼镜，将刘海扫离眉毛/眼睛，穿中色或深色衬衫，让肩膀在白底前突出。',
      },
      {
        title: '修复 7–8：表情与杜绝 AI 修图',
        body: '保持放松的中性表情、闭口，绝不应用美颜滤镜——SnapID 在本地检查清晰度、姿态和光线。',
      },
    ],
    checklist: [
      '距相机 1.5 m + 后置镜头 = 零广角畸变。',
      '距墙 20–50 cm = 柔和、无阴影的背景。',
      '正对窗户，让左右脸颊光线均匀。',
      '导出前核对 SnapID 合规清单中的每一个绿色勾。',
    ],
    faqs: [
      {
        q: 'SnapID 能修复脸上强烈的侧光阴影吗？',
        a: '没有软件能在不改变面部结构的情况下诚实地修复一张半边带阴影的脸。SnapID 会检测面部光线不均，并引导你转向光线重拍。',
      },
    ],
  },
  'offline-privacy-background-removal': {
    badge: '隐私 • 端侧离线抠图',
    shortTitle: '不上传云端的发丝级换底',
    title: '端侧发丝级人像换底：为什么证件照绝不该上传云端',
    excerpt: '全程使用 Apple Vision 与 Core Image 本地运行，发丝去溢色且零字节上传云端服务器。',
    readTime: '3 分钟阅读',
    specPill: '0 字节上传',
    specs: [
      { label: '分割', value: 'Apple Vision + Core Image' },
      { label: '边缘质量', value: '导向滤波 + 去溢色' },
      { label: '云端上传', value: '0 字节 (100% 离线)' },
      { label: '账户', value: '无需注册' },
    ],
    steps: [
      {
        title: '为什么生物识别照片的隐私重要',
        body: '高分辨率正面肖像是敏感的生物识别数据。免费网络工具常将上传内容存储在第三方服务器上。',
      },
      {
        title: 'SnapID 如何在本地抠出发丝',
        body: 'SnapID 使用 Apple 的端侧人像分割，配合导向边缘滤波和颜色去溢色，干净地保留细细的发丝。',
      },
      {
        title: '切换官方纯色或原始背景',
        body: '一键在纯白、浅灰、奶白、浅蓝、红色或你的原始背景之间切换。',
      },
      {
        title: '带 6 个月有效期追踪的私密本地存储',
        body: '完成的照片保留在你端侧的私密任务存储中，直到你明确保存到照片或分享。',
      },
    ],
    checklist: [
      '在飞行模式下可用——编辑或导出零需联网。',
      '无需创建账户、无需登录、无需麦克风权限。',
      '一键在干净抠图和原始背景之间切换。',
      '自动 6 个月有效期提醒，让你永不提交过期照片。',
    ],
    faqs: [
      {
        q: 'SnapID 需要 Apple Intelligence 或最新款 iPhone 吗？',
        a: '不需要。SnapID 的端侧 Vision 与 Core Image 管线可在任何运行 iOS 16 或更高版本的 iPhone 或 iPad 上流畅运行。',
      },
    ],
  },
  'home-vs-cvs-passport-photo': {
    badge: '对比 • 成本与体验',
    shortTitle: 'SnapID 在家拍 vs 线下照相馆',
    title: '在家用 SnapID vs 去 CVS / 照相馆拍证件照全方位对比',
    excerpt: '从单次成本（不到 $0.50 vs $16.99 起）、重拍次数、电子版交付与全球 270+ 项规格全面对比。',
    readTime: '3 分钟阅读',
    specPill: '不到 $0.50 vs $16.99 起',
    specs: [
      { label: 'CVS / Walgreens', value: '$16.99–$17.99 (仅 2 张冲印)' },
      { label: 'SnapID + 4×6', value: '不到 $0.50 冲印 + 电子版' },
      { label: '重拍', value: '在家无限次' },
      { label: '全球规格', value: '270+ 项规格 (100+ 国)' },
    ],
    steps: [
      {
        title: '价格：每张排版不到 $0.50 vs 每人 $16.99 起',
        body: '四口之家在药房护照照相亭要花近 $70。用 SnapID 冲印 4×6 排版，总共不到 $2。',
      },
      {
        title: '电子版 + 冲印一并包含',
        body: '许多药房对电子副本额外收费，或只提供美国 2×2 冲印。SnapID 在 270+ 项全球规格中同时导出电子版和 4×6 排版。',
      },
      {
        title: '无限重拍，带实时遥控预览',
        body: '没有匆忙的柜台光线或尴尬的表情——在 1.5 m 处想拍多少张就拍多少，直到每项合规检查都变绿。',
      },
      {
        title: '什么时候店内照相亭仍然有意义',
        body: '如果你需要商业摄影师的实体背面印章，用于加拿大纸质护照申请，那就去照相馆；对于几乎所有其他护照和签证，SnapID + 不到 $0.50 的冲印更快、更便宜。',
      },
    ],
    checklist: [
      '每人在零售冲印上省下 $16 以上。',
      '同时获得合规的电子上传版和 300 DPI 4×6 冲印排版。',
      '270+ 项国际模板（不只是美国 2×2）。',
      '100% 私密的端侧处理。',
    ],
    faqs: [
      {
        q: '在家拍的护照照片合法被接受吗？',
        a: '接受。美国国务院、HM Passport Office（英国）、申根领事馆和大多数国家明确接受在家拍摄的照片，只要符合官方的尺寸、光线和背景规格。',
      },
    ],
  },
  'baby-passport-photo-at-home': {
    badge: '拍摄 • 婴儿与新生儿',
    shortTitle: '在家拍婴儿护照照片',
    title: '在家给婴儿拍护照照片：白床单平躺拍法',
    excerpt: '把宝宝平放在纯白床单上、从正上方俯拍，再裁成官方 2×2 英寸尺寸——不用去照相馆，画面里不能有手和安抚奶嘴。',
    readTime: '3 分钟阅读',
    specPill: '2×2 in • 白床单',
    specs: [
      { label: '冲印尺寸', value: '2 × 2 英寸（51 × 51 mm），与成人相同' },
      { label: '头部高度', value: '1 至 1⅜ 英寸（25–35 mm），下巴到头顶' },
      { label: '背景', value: '纯白或米白床单' },
      { label: '拍摄时间', value: '最近 6 个月内' },
    ],
    steps: [
      {
        title: '铺平纯白床单，拉平每一道褶皱',
        body: '在床上或地板上铺一张纯白或米白床单。美国国务院明确允许把婴儿平放在床单上拍，或用床单盖住安全座椅再拍，因为婴儿没法靠墙站立。床单上的褶皱和阴影是婴儿照片被退回的最常见原因，务必拉平绷紧。',
      },
      {
        title: '挑宝宝状态好的时候，拿掉遮脸的东西',
        body: '在喂奶和小睡之后拍，宝宝最放松也最清醒。摘掉帽子和发带，拿掉安抚奶嘴，手、玩具和你自己的脸都不能入镜——照片里只能有宝宝一个人。',
      },
      {
        title: '在柔和的窗边光下从正上方俯拍',
        body: '把手机举到宝宝脸的正上方，距离约一臂，靠近窗户但避开直射阳光。关掉闪光灯，避免红眼和生硬的阴影。在床单下垫一条卷起的毛巾托住头部，让脸保持朝向镜头。',
      },
      {
        title: '在 SnapID 里裁切检查，导出冲印版或电子版',
        body: '把拍得最好的一张导入 SnapID，选择对应国家的护照模板（例如美国护照 2×2 英寸），它会在端侧校正面部、把头部尺寸调整到 1–1⅜ 英寸并清理背景。导出 4×6 冲印排版或电子版 JPEG；宝宝很少一次配合，重拍多少次都可以。',
      },
    ],
    checklist: [
      '纯白或米白背景，没有褶皱、阴影和图案。',
      '面部完全露出：没有安抚奶嘴、帽子、手或玩具遮挡。',
      '头部居中，下巴到头顶 1–1⅜ 英寸（美国尺寸）。',
      '照片为最近 6 个月内拍摄——婴儿变化快，不要用旧照片。',
    ],
    faqs: [
      {
        q: '婴儿护照照片可以闭着眼睛吗？',
        a: '可以。美国国务院接受婴儿（尤其是新生儿）眼睛半闭甚至完全闭合的照片。能睁眼尽量睁眼，但新生儿睡着的照片不会被自动退回；大一点的孩子则必须双眼睁开。',
      },
      {
        q: '可以抱着宝宝拍护照照片吗？',
        a: '你的脸和手不能出现在照片里。把宝宝平放在白床单上，或放在盖了白床单的安全座椅里，既能保持背景纯净，也能让你不入镜。',
      },
      {
        q: '婴儿护照照片尺寸和成人一样吗？',
        a: '一样。美国婴儿护照照片同样是 2×2 英寸（51×51 mm），头部高度 1 至 1⅜ 英寸。其他国家尺寸不同，裁切前先在 SnapID 里选对模板。',
      },
    ],
  },
  'india-passport-photo-size': {
    badge: '护照 \u2022 印度',
    shortTitle: '印度护照照片尺寸',
    title: '印度护照照片尺寸：630\u00d7810 上传版与 2\u00d72 英寸打印版',
    excerpt: '看申请渠道：ICAO 上传版 630\u00d7810 px、脸部占画面 80\u201385%、纯白底；海外使领馆打印版 2\u00d72 英寸（51\u00d751 mm）；在印度 Passport Seva Kendra 现场拍照、无需自带。',
    readTime: '3 分钟阅读',
    specPill: '630\u00d7810 px \u2022 白底',
    specs: [
      { label: '电子上传', value: '630 \u00d7 810 px，脸部占 80\u201385%' },
      { label: '海外打印 / OCI / 签证', value: '51 \u00d7 51 mm（2 \u00d7 2 英寸），头部 25\u201335 mm' },
      { label: '背景', value: '纯白；穿深色衣服' },
      { label: '印度境内 PSK', value: '柜台现场拍照' },
    ],
    steps: [
      { title: '先确认申请渠道，尺寸跟着渠道走', body: '2025 年 9 月起护照申请要求 ICAO 合规照片：海外使领馆要求上传 630\u00d7810 px、脸部占画面 80\u201385%、纯白底的照片；不少海外使领馆与 VFS 清单仍要求打印版 2\u00d72 英寸（51\u00d751 mm），OCI 与印度签证照片也仍是 51\u00d751 mm。在印度境内 Passport Seva Kendra，工作人员会在柜台拍照，成人一般无需自带照片。打印前务必核对你所申请使领馆或 VFS 的清单。' },
      { title: '纯白墙前穿深色上衣，摘掉眼镜拍', body: '面对柔和的窗光、背靠纯白墙，穿深色上衣——白色或浅色衣服会和背景融在一起，是常见拒因。摘掉眼镜：ICAO 指南要求摘镜以避免反光。表情自然、闭嘴、双眼睁开直视镜头；头巾等遮盖仅限宗教原因，且须露出完整面部。' },
      { title: '在 SnapID 裁到准确尺寸', body: '在 SnapID 打开照片，选对应尺寸——上传版 630\u00d7810 px、打印版 51\u00d751 mm——可用内置模板或自定义 mm/px 尺寸。它会调平双眼、按要求放大脸部，并在端侧把背景清理成纯白。上传版脸要够大（80\u201385%），脸太小是 ICAO 审核最典型的拒因。' },
      { title: '导出后提交前再检查一遍', body: '导出电子版 JPEG 用于上传，或导出 4\u00d76 排版图用于打印。提交前放大看一遍：脸和墙上无阴影、无反光、头发不遮眼、背景四角均匀纯白。有任何不对劲就在家重拍，别拿申请去赌。' },
    ],
    checklist: [
      '尺寸对渠道：上传 630\u00d7810 px，或海外/OCI/签证打印 51\u00d751 mm。',
      '纯白背景、深色衣服、无阴影无图案。',
      '摘掉眼镜，表情自然、闭嘴、双眼睁开。',
      '上传版脸部占 80\u201385%；2\u00d72 英寸打印版头部 25\u201335 mm。',
    ],
    faqs: [
      { q: '印度护照照片是 2\u00d72 英寸还是 35\u00d745 mm？', a: '两种都有，看渠道。ICAO 上传版是 630\u00d7810 px 竖版（即 35\u00d745 mm 比例），海外使领馆与 OCI/签证用 2\u00d72 英寸（51\u00d751 mm）打印版，印度境内纸质表格曾用 35\u00d745 mm。以你申请地点的清单为准。' },
      { q: '印度护照照片可以戴眼镜吗？', a: '请摘掉。Passport Seva 的 ICAO 指南要求摘镜以避免反光，即使是透明镜片，镜面反光遮眼也会被拒。' },
      { q: '去 Passport Seva Kendra 要带照片吗？', a: '一般不用：在印度境内 PSK 或邮局 PSK，照片在柜台连同指纹一起采集。幼儿和部分类别例外，请看你的预约说明。' },
    ],
  },
  'vietnam-evisa-photo': {
    badge: '签证 • 越南电子签',
    shortTitle: '越南电子签照片（4×6 cm）',
    title: '越南电子签照片：4×6 cm、JPG 小于 2 MB',
    excerpt: '官方门户 evisa.gov.vn 的要求一句话说清：近期 4×6 cm 照片、JPG/JPEG 小于 2 MB、正脸、无帽、无眼镜、正装、白底。下面是在家拍好并裁对尺寸的步骤。',
    readTime: '3 分钟阅读',
    specPill: '4×6 cm • JPG <2 MB',
    specs: [
      { label: '尺寸', value: '4 × 6 cm（40 × 60 mm，2:3 竖版）' },
      { label: '文件', value: 'JPG 或 JPEG，小于 2 MB' },
      { label: '背景', value: '纯白，无阴影' },
      { label: '姿势', value: '正脸、无帽、无眼镜' },
    ],
    steps: [
      { title: '先弄清官方要求再拍', body: '越南官方电子签门户 evisa.gov.vn 要求：近期 4×6 cm 照片，JPG 或 JPEG 格式、文件小于 2 MB，正脸、无帽、无眼镜、穿正装、白底。注意形状：4×6 cm 是 2:3 竖版长方形，比 35×45 mm 护照照更瘦长，也不是美国 2×2 英寸的正方形，别直接套用那些裁剪。' },
      { title: '白墙前拍摄，摘掉眼镜', body: '面对柔和的窗光、背靠纯白墙站，离墙远一点免得投下影子。眼镜和帽子都摘掉——门户两样都不允许。穿整洁的正装，颜色与白色拉开对比，表情自然、闭嘴、双眼睁开直视镜头，头和肩膀居中。' },
      { title: '在 SnapID 裁成 40×60 mm 并导出 JPG', body: '在 SnapID 打开照片，自定义尺寸设 40×60 mm（或 2:3 像素尺寸如 600×900 px——门户写的是厘米不是像素，干净的 2:3 文件即可）。让它调平双眼、居中头部，并在端侧把背景清理成纯白，导出单张电子版 JPG。上传前确认文件小于 2 MB、扩展名确实是 .jpg 或 .jpeg，iPhone 的 HEIC 文件不行。' },
      { title: '上传人像照和护照资料页', body: '申请需要两张图：你的人像照和一张清晰的护照资料页图。人像槽位传 4×6 人像照，不要传从护照上裁下来的照片。如果门户对照片报错，先排查常见原因——戴了眼镜、背景非纯白或有阴影、形状不对、文件超过 2 MB——然后重新拍一张上传，而不是在旧图上继续修。' },
    ],
    checklist: [
      '近期照片，4×6 cm 形状（40×60 mm，2:3 竖版），不是正方形。',
      'JPG 或 JPEG 文件小于 2 MB，不是 HEIC 或 PNG。',
      '纯白背景、无阴影，正装颜色与白色有对比。',
      '正脸、闭嘴、双眼睁开、无帽无眼镜。',
    ],
    faqs: [
      { q: '越南电子签照片换算成像素是多大？', a: '门户写的是 4×6 cm，没有公布像素尺寸。这是 2:3 竖版形状，600×900 px 这类文件就符合。上传实际检查的是 JPG/JPEG 格式和小于 2 MB 的文件大小。' },
      { q: '越南电子签照片可以戴眼镜吗？', a: '不可以。官方说明明确写无眼镜、未提例外，近视眼镜也要摘——镜面反光遮眼是门户标记照片不合格的常见原因。' },
      { q: '能用护照照片申请越南电子签吗？', a: '只有本身就符合要求才行：近期、4×6 cm 形状、白底、无眼镜、JPG 小于 2 MB。从护照资料页裁的图、或 2×2 英寸正方形裁剪都不符合，建议重新拍一张。' },
    ],
  },
  'taiwan-passport-photo': {
    badge: '护照 • 台湾',
    shortTitle: '台湾护照照片（35×45 mm）',
    title: '台湾护照照片：35×45 mm，头部 32–36 mm',
    excerpt: '领事事务局（BOCA）要求：近 6 个月内两张相同彩色照片，35×45 mm，头顶至下巴 32–36 mm，纯白底，露出双耳。',
    readTime: '3 分钟阅读',
    specPill: '35×45 mm • 白底',
    specs: [
      { label: '冲印尺寸', value: '35 × 45 mm（3.5 × 4.5 cm，不含边框）' },
      { label: '头部高度', value: '头顶至下巴 32–36 mm（70–80%）' },
      { label: '背景', value: '纯白，无阴影' },
      { label: '电子文件', value: 'JPG/JPEG，≥413×531 px，≤5 MB' },
    ],
    steps: [
      {
        title: '先看清 BOCA 的确切规格再拍',
        body: '台湾外交部领事事务局（BOCA）要求缴交最近 6 个月内拍摄的两张相同彩色照片，宽 35 mm、高 45 mm（不含边框），头顶至下巴 32–36 mm，约占照片高度 70–80%，头部置中，纯白背景。它不是美国的正方形 2×2 英寸，也不是中国大陆较窄的 33×48 mm，这两种裁切都不能直接套用。',
      },
      {
        title: '镜头与眼睛同高、距脸约 1.2 m，靠真实白墙拍',
        body: 'BOCA 规定镜头对齐眼睛高度、距脸约 1.2 m（至少 1 m），光线均匀、无阴影无反光——近距离自拍会把头部比例拍变形。正对镜头、表情自然、闭口、双眼睁开，头发不遮眉眼，脸部两侧轮廓与双耳都要露出。眼镜可以戴，但不能反光、不能是有色镜片、粗框不能遮住眼睛；有色隐形眼镜不允许。',
      },
      {
        title: '在 SnapID 裁成 35×45 mm 并核对头部比例',
        body: '把照片导入 SnapID，自定义尺寸设为 35×45 mm，缩放至头顶至下巴落在 32–36 mm，头部置中并露出肩膀上缘。保持真实容貌：BOCA 不接受合成、左右翻转或修过的照片，所以靠真实白墙拍、不用美颜滤镜、自拍也不要镜像翻转。导出至少 413×531 px、不超过 5 MB 的 JPG 用于上传，或导出 4×6 冲印排版，用高品质相纸冲印后裁成 35×45 mm。',
      },
      {
        title: '缴两张相同纸本——或线上上传后仍附一张纸本',
        body: '纸本申请要两张相同照片。若在 BOCA 或外交部办事处走线上预约系统，可上传 JPG，但个人线上申请仍须附一张相同的彩色纸本照片，因为系统印出的申请表只有黑白。若照片不合格，BOCA 会要求补缴两张新的纸本照片——把头部尺寸、阴影或遮耳问题改好重拍，不要继续修图。',
      },
    ],
    checklist: [
      '近 6 个月内拍摄的彩色照片，两张相同。',
      '35×45 mm 不含边框；头顶至下巴 32–36 mm，置中。',
      '纯白背景、光线均匀，无阴影、反光或红眼。',
      '表情自然、闭口，双耳与脸部两侧露出；不戴有色隐形眼镜。',
    ],
    faqs: [
      {
        q: '台湾护照照片可以戴眼镜吗？',
        a: '可以，但双眼必须清晰可见、无反光。避免有色镜片和粗框，镜框不能遮住眼睛任何部分；有色或放大片隐形眼镜不允许。',
      },
      {
        q: '美国 2×2 英寸或大陆 33×48 mm 照片能用于台湾护照吗？',
        a: '不能。台湾的画幅是 35×45 mm、头部 32–36 mm，正方形美国裁切或较窄较高的大陆裁切都会让头部比例超出范围，请用原图重新裁切。',
      },
      {
        q: 'BOCA 线上上传需要什么文件？',
        a: 'JPG 或 JPEG、RGB 彩色，宽至少 413 px、高至少 531 px，不超过 5 MB。个人线上申请仍须附一张相同的彩色纸本照片。',
      },
    ],
  },
  'singapore-passport-photo': {
    badge: '护照 • 新加坡',
    shortTitle: '新加坡护照照片（400×514 px）',
    title: '新加坡护照照片：ICA 上传须 400×514 px',
    excerpt: 'ICA e-Services 上传须精确 400×514 px、近 3 个月内拍摄、纯白底；纸本冲印 35×45 mm，哑光或半哑光相纸。',
    readTime: '3 分钟阅读',
    specPill: '400×514 px • 白底',
    specs: [
      { label: '在线上传', value: '精确 400 × 514 px' },
      { label: '冲印尺寸', value: '35 × 45 mm，不含边框' },
      { label: '背景', value: '纯白，无阴影' },
      { label: '拍摄时限', value: '近 3 个月内' },
    ],
    steps: [
      {
        title: '先看清 ICA 的确切尺寸再拍',
        body: '新加坡移民与关卡局（ICA）要求通过 e-Services 上传的照片精确为 400 × 514 像素——是固定尺寸，不是最低尺寸。纸本申请的冲印照为宽 35 mm、高 45 mm、不含边框，用哑光或半哑光相纸。两种渠道都须是近 3 个月内拍摄的新彩色照片、纯白背景，符合 ISO 与 ICAO 规格。',
      },
      {
        title: '不要自拍——请人帮拍，或用遥控快门',
        body: 'ICA 明说手机自拍通常不符合其照片要求、可能拖慢申请，建议请别人帮你拍。靠真实白墙站、光线均匀，镜头与眼睛同高，表情自然、闭口、双眼睁开，用第二台手机或浏览器在约 1.5 m 外遥控触发快门，避免近距离广角把头部拍变形。',
      },
      {
        title: '裁切缩放至 400×514 px——不要修图',
        body: 'ICA 建议使用专为护照或身份证照片设计的手机 App，并允许缩放数字照片，但不得以其他方式改动或美化照片，包括修改面部特征或使用滤镜。所以靠真实白墙拍、关掉美颜，在 SnapID 里自定义尺寸设为 400×514 px，头部与肩膀置中，不修图直接导出。最终是否接受由 ICA 决定。',
      },
      {
        title: '经 e-Services 上传，或哑光冲印交纸本',
        body: '在线渠道把 400×514 px 文件经 ICA e-Services 上传，格式 JPG、JPEG、HEIC、HEIF 或 PNG，不超过 8 MB。纸本提交则按 35×45 mm 用哑光或半哑光（不反光）相纸冲印。若 ICA 退回照片，把原因改好重拍——阴影、背景泛灰、自拍角度，或照片超过 3 个月——不要靠继续修图。',
      },
    ],
    checklist: [
      '近 3 个月内拍摄的新彩色照片。',
      '在线上传精确 400×514 px；冲印 35×45 mm 不含边框。',
      '纯白背景、光线均匀，无阴影、无灰调。',
      '不用滤镜不修图——只缩放，保持真实容貌。',
    ],
    faqs: [
      {
        q: '新加坡护照照片可以用手机拍吗？',
        a: '可以，但不要近距离自拍。ICA 建议使用专为护照照片设计的 App 并请别人帮拍，因为自拍通常不符合要求、可能拖慢申请。',
      },
      {
        q: '35×45 mm 和 400×514 px 是一回事吗？',
        a: '接近但不完全相同，两者比例略有差异。e-Services 上传导出精确 400×514 px 文件，冲印另裁 35×45 mm，不要把一个拉伸成另一个。',
      },
      {
        q: 'ICA e-Services 上传需要什么文件？',
        a: '精确 400×514 像素，JPG、JPEG、HEIC、HEIF 或 PNG，不超过 8 MB，近 3 个月内拍摄、纯白背景（2026-12-26 核查）。',
      },
    ],
  },
};

const ZH_TW_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: '護照 • 美國',
    shortTitle: '美國護照照片 (2×2 吋)',
    title: '在家拍攝合規美國護照照片指南（2×2 吋 / 51×51 mm）',
    excerpt: '美國國務院官方標準：2×2 吋、頭高 1–1⅜ 吋、白或米白底、不可戴眼鏡，支援電子檔與 4×6 沖洗排版。',
    readTime: '3 分鐘閱讀',
    specPill: '2×2 吋 • 300 DPI',
    specs: [
      { label: '沖洗尺寸', value: '2 × 2 in (51 × 51 mm)' },
      { label: '電子檔尺寸', value: '600×600 至 1200×1200 px' },
      { label: '背景', value: '白或米白' },
      { label: '頭高', value: '1 至 1⅜ in (50%–69%)' },
    ],
    steps: [
      {
        title: '在 SnapID 選取「美國護照 (2×2 吋)」',
        body: '打開 SnapID，選擇美國護照官方範本，系統會自動鎖定 1:1 長寬比、300 DPI 目標與白色背景設定。',
      },
      {
        title: '站在離相機 1.5 公尺、離牆 20 公分處',
        body: '用第二支手機或筆電瀏覽器操作 SnapID 的無線遙控快門，避免手持自拍的廣角變形與牆面陰影。',
      },
      {
        title: '自動對齊雙眼、換底並執行合規檢查',
        body: 'SnapID 會校正雙眼瞳孔水平、把頭高調整到畫面的 50%–69%，在本機乾淨換掉背景，並檢查光線與眼鏡問題。',
      },
      {
        title: '匯出電子 JPEG 或 4×6 沖洗排版圖',
        body: '線上換發可存單張 JPEG；需要紙本時匯出帶裁切標記的 4×6 吋排版圖，到 CVS、Walgreens 或 Walmart 沖洗，花費不到 $0.50。',
      },
    ],
    checklist: [
      '近 6 個月內拍攝（SnapID 會自動追蹤你的 6 個月效期）。',
      '不可戴眼鏡——美國國務院規定護照照片禁止配戴眼鏡。',
      '表情自然或輕微微笑、雙眼張開，正面直視鏡頭。',
      '純白或米白背景，耳朵後方不得有明顯硬陰影。',
    ],
    faqs: [
      {
        q: '美國護照照片可以戴眼鏡嗎？',
        a: '不行。自 2016 年起，美國護照照片就不允許戴眼鏡，除非附上醫師簽署的醫療證明。',
      },
      {
        q: '美國護照線上換發對檔案大小有什麼要求？',
        a: '須為 JPEG 格式、正方形 1:1 長寬比、至少 600×600 像素。（嚴格的 ≤240 KB 上限是 DS-160 簽證上傳的規定。）SnapID 會自動處理尺寸與壓縮。',
      },
      {
        q: "美國護照照片可以自己在家拍嗎？",
        a: "可以，前提是符合 2026-12-24 核對的美國國務院規則：近 6 個月內的彩色照、2×2 吋、頭高 1–1⅜ 吋、純白或米白背景、不可戴眼鏡。SnapID 美國範本會依這些要點構圖並檢查；最終是否接受由美國國務院決定。",
      },
      {
        q: "背景用純白還是米白？",
        a: "兩種都可以，關鍵是背景純淨、無陰影、無紋理、無雜物。SnapID 美國範本匯出純白底，在規則範圍內；要避開的是有圖案或有陰影的牆面。",
      },
    ],
  },
  'uk-passport-photo': {
    badge: '護照 • 英國',
    shortTitle: '英國護照照片 (35×45 mm)',
    title: '英國護照照片規格與 GOV.UK 電子檔指南（35×45 mm）',
    excerpt: '英國護照署標準：35×45 mm 沖洗或 ≥600×750 px 電子檔、淺灰/米白底、自然閉口表情。',
    readTime: '3 分鐘閱讀',
    specPill: '35×45 mm • 米白/淺灰',
    specs: [
      { label: '沖洗尺寸', value: '35 × 45 mm' },
      { label: '電子檔最小尺寸', value: '600 × 750 px (≥50 KB)' },
      { label: '背景', value: '米白 / 淺灰 (#F0EDE8)' },
      { label: '頭高', value: '29–34 mm' },
    ],
    steps: [
      {
        title: '選擇英國護照範本',
        body: '在 SnapID 選取英國護照，套用 35×45 mm 比例與符合 HMPO 規定的淺灰/米白背景。',
      },
      {
        title: '在 1.5 公尺處拍攝光線均勻的正面照',
        body: '面向窗戶利用柔和日光，站在離牆 20 公分處，嘴巴閉合、保持中性表情。',
      },
      {
        title: '確認 HMPO 取景與背景',
        body: 'SnapID 會把頭高對齊在 29 至 34 mm 之間，並檢查紅眼、反光或陰影不均等問題。',
      },
      {
        title: '匯出電子檔或 4×6 沖洗排版圖',
        body: '線上申請可直接把高解析度電子 JPEG 上傳到 GOV.UK；紙本申請則沖洗 4×6 排版圖。',
      },
    ],
    checklist: [
      '純米白或淺灰背景——避免過曝的死白，以免淺色頭髮與背景糊成一片。',
      '中性表情、嘴巴閉合，不可微笑或皺眉。',
      '非必要不要戴眼鏡（且絕不可有反光或有色鏡片）。',
      '不可用數位美顏修圖，也不可塗抹遮蓋紅眼。',
    ],
    faqs: [
      {
        q: 'SnapID 的電子照可以直接上傳到 GOV.UK 嗎？',
        a: '可以。GOV.UK 允許直接從你的裝置上傳電子照片，不需要相館的照片代碼。',
      },
      {
        q: '英國為什麼偏好淺灰或米白背景？',
        a: '英國護照署（HM Passport Office）建議使用純淺灰或米白背景，讓臉部輪廓與淺色頭髮能和背景清楚區分。',
      },
      {
        q: '英國護照照片必須是多久內拍的？',
        a: '近一個月內拍攝——比多數國家 6 個月的窗口嚴格得多——而且每本新護照都須用新照片，即使容貌沒變（GOV.UK，2026-12-26 核查）。不要複用舊護照上的照片。',
      },
      {
        q: '電子照的檔案大小與修圖規則是什麼？',
        a: '至少 600×750 px、50 KB 至 10 MB、彩色、清晰對焦，且未被電腦軟體改動。匯出時不用美顏濾鏡或修圖；最終是否接受由 HM Passport Office 決定。',
      },
    ],
  },
  'china-passport-visa-photo': {
    badge: '護照與簽證 • 中國',
    shortTitle: '中國護照與簽證照 (33×48 mm)',
    title: '中國護照與 COVA 簽證照片規格全攻略（33×48 mm）',
    excerpt: '嚴格符合 33×48 mm、354–420 × 472–560 px、40–120 KB、純白底、露雙耳與深色上衣規定。',
    readTime: '3 分鐘閱讀',
    specPill: '33×48 mm • 白底',
    specs: [
      { label: '沖洗尺寸', value: '33 × 48 mm' },
      { label: '電子檔像素', value: '354×472 至 420×560 px' },
      { label: '背景', value: '純白 (#FFFFFF)' },
      { label: '檔案大小', value: '40 KB – 120 KB JPEG' },
    ],
    steps: [
      {
        title: '選取中國護照 / COVA 簽證範本',
        body: 'SnapID 會設定精確的 33×48 mm 比例、純白背景，以及中國領事館要求的嚴格像素與檔案大小範圍。',
      },
      {
        title: '穿深色上衣並露出雙耳',
        body: '避免白色或淺色上衣，以免與白底混在一起。把頭髮塞到雙耳後方，並取下項鍊與耳環。',
      },
      {
        title: '在 1.5 公尺處用無線遙控拍攝',
        body: '在與眼睛同高的位置拍攝，正面光線均勻，下巴與鼻子下方不要有陰影。',
      },
      {
        title: '匯出合規 JPEG 或 4×6 沖洗排版圖',
        body: 'SnapID 會自動把 JPEG 調整為可上傳 COVA / 中國領事 App 的尺寸，需要紙本時也能產生 4×6 沖洗排版圖。',
      },
    ],
    checklist: [
      '雙耳與眉毛都必須清楚可見。',
      '穿深色或對比明顯的衣服——絕對不要穿白色。',
      '不可戴眼鏡、帽子，也不可配戴可見的飾品。',
      'COVA 線上表格的 JPEG 檔案大小須嚴格介於 40 KB 與 120 KB 之間。',
    ],
    faqs: [
      {
        q: '為什麼中國領事 App 常常退回照片？',
        a: '最常見的原因是白上衣與背景混在一起、耳朵被遮住、陰影不均，或檔案大小超出 40–120 KB。SnapID 會在本機逐項檢查這些問題。',
      },
      {
        q: '同一張照片可以同時用於中國護照與中國簽證嗎？',
        a: '可以，兩者都使用 33×48 mm 純白背景規格。',
      },
    ],
  },
  'canada-passport-photo': {
    badge: '護照 • 加拿大',
    shortTitle: '加拿大護照與楓葉卡 (50×70 mm)',
    title: '加拿大護照與 PR 照片規格指南（50×70 mm）',
    excerpt: 'IRCC 規範：50×70 mm、頭頂至下巴 31–36 mm、無陰影白底與中性表情。',
    readTime: '3 分鐘閱讀',
    specPill: '50×70 mm • 頭高 31–36 mm',
    specs: [
      { label: '沖洗尺寸', value: '50 × 70 mm (2 × 2¾ in)' },
      { label: '頭高', value: '31–36 mm（頭頂至下巴）' },
      { label: '背景', value: '純白 / 淺色' },
      { label: 'DPI', value: '最低 300 DPI' },
    ],
    steps: [
      {
        title: '選取加拿大護照 / PR (50×70 mm)',
        body: 'SnapID 會套用較高版的 50×70 mm 畫面，並把頭頂至下巴的高度對應到 IRCC 規定的 31–36 mm 精確範圍。',
      },
      {
        title: '在 1.5 公尺處拍攝、完全避免陰影',
        body: '加拿大 IRCC 對耳朵後方與下巴下方的陰影出了名地嚴格。站在離牆 20 公分以上處，面向明亮的窗戶拍攝。',
      },
      {
        title: '確認中性表情與取景',
        body: '用 SnapID 的合規清單確認肩膀置中、雙眼水平、背景為乾淨的白色。',
      },
      {
        title: '匯出 PR 電子檔或 4×6 沖洗排版圖',
        body: '線上 PR/eTA 入口可使用電子 JPEG；若是紙本護照申請，請先確認是否需要在照片背面蓋商業攝影師的戳章。',
      },
    ],
    checklist: [
      '頭頂至下巴高度須嚴格介於 31–36 mm。',
      '中性表情、嘴巴閉合，不可微笑。',
      '光線均勻，臉部與背景都不得有陰影。',
      '注意：加拿大紙本護照申請要求照片背面有攝影師姓名/日期戳章；IRCC 線上入口則可直接上傳電子檔。',
    ],
    faqs: [
      {
        q: '加拿大 PR 線上換發可以用自己在家拍的照片嗎？',
        a: '可以。PR 卡與公民申請的線上入口接受符合 IRCC 像素與光線規格的 50×70 mm 電子照片。',
      },
    ],
  },
  'japan-korea-passport-photo': {
    badge: '護照 • 日本與韓國',
    shortTitle: '日本與韓國護照照 (35×45 mm)',
    title: '日本、韓國護照與簽證照片規範指南（35×45 mm）',
    excerpt: '詳解日韓 35×45 mm 頭部高度（32–36 mm）、頂部留白與純白背景要點。',
    readTime: '3 分鐘閱讀',
    specPill: '35×45 mm • 300 DPI',
    specs: [
      { label: '沖洗尺寸', value: '35 × 45 mm' },
      { label: '頭高', value: '32–36 mm（日本：34±2 mm）' },
      { label: '背景', value: '純白 (#FFFFFF)' },
      { label: '頂部留白', value: '頭部上方 4±2 mm' },
    ],
    steps: [
      {
        title: '選取日本或韓國護照範本',
        body: 'SnapID 內建日本（頭高 34±2 mm、頂部留白 4±2 mm）與韓國（頭高 32–36 mm、純白背景）專用範本。',
      },
      {
        title: '拍攝正面照，頭髮不要遮住眼睛',
        body: '確保瀏海不遮住眉毛或眼睛，在 1.5 公尺距離讓肩膀正對相機。',
      },
      {
        title: '以髮絲級精度清理背景',
        body: '在本機把不均勻的牆面色調換成純白，同時保留自然的髮絲邊緣。',
      },
      {
        title: '匯出電子檔或 4×6 / L 尺寸沖洗排版圖',
        body: '可存檔用於線上 MyNaPortal / Government24 申請，或沖洗帶裁切標記的 300 DPI 排版圖。',
      },
    ],
    checklist: [
      '頭高 32–36 mm，頭髮上方留白 2–6 mm。',
      '純白背景，不得有圖案或偏色。',
      '不可戴有色隱形眼鏡、粗框眼鏡，也不可開美顏濾鏡。',
      '近 6 個月內拍攝。',
    ],
    faqs: [
      {
        q: '日本與韓國的護照照片尺寸相同嗎？',
        a: '兩者都是 35×45 mm，頭高也幾乎相同，為 32–36 mm；差別在於韓國嚴格要求純白背景，日本則允許純淺色背景。',
      },
    ],
  },
  'passport-photo-validity': {
    badge: '護照 • 照片時效',
    shortTitle: '證件照效期與 6 個月規則',
    title: '證件照效期多久？各國照片時效規則',
    excerpt: '多數國家要求證件照為近 6 個月內拍攝，英國只認近 1 個月。SnapID 自動追蹤 6 個月效期並提醒你及時換新照。',
    readTime: '4 分鐘閱讀',
    specPill: '6 個月規則 • 英國：1 個月',
    specs: [
      { label: '美國護照與簽證', value: '近 6 個月內' },
      { label: '英國護照', value: '近 1 個月內' },
      { label: '申根簽證', value: '不得超過 6 個月' },
      { label: '中國簽證與 DV 抽籤', value: '近 6 個月內' },
    ],
    steps: [
      {
        title: '照片沒有印效期——但有受理期限',
        body: '任何主管機關都不會在照片上印到期日。取而代之的是每件申請都有拍攝時限：美國國務院規定護照照片必須是「近 6 個月內拍攝」，同樣的 6 個月規則也適用於美國簽證（DS-160）照片。照片一旦超過這個期限就會直接被退件——這個期限實際上就等同於效期。',
      },
      {
        title: '各國期限一覽',
        body: '美國護照與美國簽證：近 6 個月內（travel.state.gov）。申根簽證：依歐盟簽證法典不得超過 6 個月（各成員國清單，例如捷克外交部，就是這樣逐字寫明的）。中國簽證：近 6 個月內（中國使館與 COVA 申請公布的照片規定）。加拿大護照：近 6 個月內，且攝影師會在沖洗照片背面寫上日期（canada.ca）。DV 抽籤：近 6 個月內——而且重複使用前一年度報名用的照片會喪失資格。英國是最嚴格的例外：GOV.UK 要求照片須為「近 1 個月內拍攝」，且每辦一本新護照都要附新照片，就算外貌完全沒變也一樣。',
      },
      {
        title: '別把照片效期與護照效期搞混',
        body: '證件與照片的時鐘是分開走的。16 歲以上核發的美國護照效期 10 年（16 歲以下為 5 年），但換發時繳交的照片仍須是近 6 個月內拍攝——你不能重複使用舊護照上那張十年前的照片。護照有效，救不了一張過期的照片；照片是新的，也不會延長即將到期的護照。',
      },
      {
        title: '外貌有明顯變化就提早重拍',
        body: '6 個月是上限，不是保證。美國國務院提醒，就算照片未滿 6 個月，只要無法反映你目前的外貌，使領館仍會要求換新照片。大幅改變髮型、開始留鬍子或體重明顯變化，都是在期限內就該重拍的理由，小朋友的臉變化得更快。',
      },
      {
        title: '讓 SnapID 幫你追蹤 6 個月期限',
        body: 'SnapID 會自動追蹤你的 6 個月效期：每張存下的照片都帶有它的受理期限，自動的 6 個月效期提醒會在你繳交過期照片之前先警告你。提醒跳出來時，用對應證件的官方範本花一分鐘重拍即可——不用跑相館，也不用猜檔案日期。',
      },
    ],
    checklist: [
      '重複使用任何存檔照片前，先確認拍攝日期——多數期限在 6 個月就截止。',
      '要辦英國護照？期限是近 1 個月，不是近 6 個月。',
      '絕對不要重複使用去年的 DV 抽籤照片——國務院會讓重複使用的報名喪失資格。',
      '外貌有大變化時，就算還在 6 個月期限內也要提早重拍。',
      'SnapID 會自動追蹤你的 6 個月效期，並在到期前提醒你。',
    ],
    faqs: [
      {
        q: '證件照會過期嗎？',
        a: '照片上沒有印到期日，但受理期限的作用就等同於效期：多數主管機關只接受近 6 個月內拍攝的照片，英國更只接受近 1 個月內。超過期限的照片會被退件，所以請把 6 個月當作它的實際效期。',
      },
      {
        q: '換發護照時，可以重複使用現有護照上的照片嗎？',
        a: '幾乎不行。美國護照效期 10 年，但換發照片必須是近 6 個月內拍攝，所以舊護照上的照片早就太舊了。英國更進一步：GOV.UK 要求每本新護照都要附新照片，就算外貌沒有改變也一樣。',
      },
      {
        q: '照片才拍 5 個月，但我現在長得不一樣了，還可以用嗎？',
        a: '不一定。美國國務院表示，若照片無法反映你目前的外貌，使領館會要求換新照片——即使照片未滿 6 個月也一樣。若外貌已有明顯變化，請重拍。',
      },
      {
        q: 'SnapID 的效期追蹤如何運作？',
        a: 'SnapID 會自動追蹤你存檔照片的 6 個月效期，並在期限屆滿前提醒你，讓你不會不小心繳交過期照片。時間到了，就在 App 內用申請證件的官方範本重拍即可。',
      },
    ],
  },
  'schengen-visa-photo': {
    badge: '簽證 • 歐洲申根 29 國',
    shortTitle: '申根簽證照片 (35×45 mm)',
    title: '歐洲申根 29 國簽證照片官方要求（35×45 mm）',
    excerpt: '適用於法、德、義、西等 29 個申根國：35×45 mm、臉部占比 70%–80%、淺灰或白底。',
    readTime: '3 分鐘閱讀',
    specPill: '35×45 mm • 臉部占比 70–80%',
    specs: [
      { label: '沖洗尺寸', value: '35 × 45 mm' },
      { label: '臉部占比', value: '70%–80% (32–36 mm)' },
      { label: '背景', value: '淺灰 (#E0E0E0) / 白色' },
      { label: '拍攝時限', value: '6 個月內' },
    ],
    steps: [
      {
        title: '在 SnapID 選取申根簽證 (35×45 mm)',
        body: '一個範本就涵蓋法國、德國、義大利、西班牙、荷蘭、瑞士與全部 29 個申根成員國。',
      },
      {
        title: '在 1.5 公尺距離正對鏡頭拍攝',
        body: '使用無線遙控快門，讓頭部完全水平、零鏡頭變形。',
      },
      {
        title: '檢查臉部占比 70%–80%',
        body: 'SnapID 會依 ICAO 生物特徵規範對齊頭頂與下巴位置，並在本機切換為淺灰或純白背景。',
      },
      {
        title: '沖洗一張含 6–8 張照片的 4×6 排版圖',
        body: 'VFS Global 與 TLScontact 中心要求 2 張相同的亮面/霧面照片——沖洗一張 4×6 排版圖，不到 $0.50 就能多備幾張。',
      },
    ],
    checklist: [
      '臉部占垂直高度的 70%–80%（32–36 mm）。',
      '中性表情、雙眼張開，直視鏡頭。',
      '純淺灰或米白背景，完全無陰影。',
      '以 300 DPI 高解析度沖洗在優質相紙上。',
    ],
    faqs: [
      {
        q: 'VFS Global 與 TLScontact 接受在家沖洗裁切的 4×6 照片嗎？',
        a: '接受，前提是沖洗在真正的相紙上、解析度 300 DPI，並乾淨裁切至 35×45 mm——絕對不能用一般辦公室影印紙。',
      },
    ],
  },
  'us-visa-ds160-photo': {
    badge: '簽證 • 美國 DS-160',
    shortTitle: '美簽 DS-160 電子照 (≤240 KB)',
    title: '美國簽證 DS-160 數位照片一次過審攻略（600×600 px）',
    excerpt: '徹底解決 CEAC 驗證失敗：1:1 正方形、600–1200 px、sRGB JPEG 且嚴格 ≤240 KB。',
    readTime: '3 分鐘閱讀',
    specPill: '600×600 px • ≤240 KB',
    specs: [
      { label: '尺寸', value: '600×600 – 1200×1200 px' },
      { label: '檔案大小上限', value: '240 KB (JPEG sRGB)' },
      { label: '背景', value: '純白 (#FFFFFF)' },
      { label: '眼睛高度', value: '自底部起 56%–69%' },
    ],
    steps: [
      {
        title: '在 SnapID 選取美國簽證 DS-160',
        body: 'SnapID 會設定正方形 1:1 裁切、眼睛高度區間（自底部起 56%–69%），以及嚴格的 ≤240 KB JPEG 匯出上限。',
      },
      {
        title: '不戴眼鏡，在均勻日光下拍攝',
        body: '取下所有眼鏡，站在離牆 20 公分處，消除會觸發 CEAC 退件的陰影光暈。',
      },
      {
        title: '執行本機合規檢查',
        body: '匯出前先確認頭部比例、純白背景與眼睛對焦清晰度。',
      },
      {
        title: '匯出 ≤240 KB JPEG + 可選的 4×6 沖洗圖',
        body: '把 JPEG 直接上傳到 CEAC DS-160 表格，也可另外沖洗一張 2×2 吋備用照片，帶去使館面談。',
      },
    ],
    checklist: [
      '正方形 1:1 JPEG，介於 600×600 與 1200×1200 像素之間。',
      '檔案大小嚴格 ≤240 KB——SnapID 會自動最佳化畫質。',
      '純白背景、不戴眼鏡、無陰影。',
      '帶 1–2 張沖洗好的 2×2 吋照片到領事館面談備用。',
    ],
    faqs: [
      {
        q: '為什麼 CEAC 顯示「Photo failed quality standards: compression or background」？',
        a: '通常是檔案超過 240 KB、壓縮過度，或牆面有灰色陰影。SnapID 匯出的乾淨 sRGB JPEG，大小會控制在略低於 240 KB。',
      },
    ],
  },
  'green-card-dv-lottery-photo': {
    badge: '移民 • 美國綠卡 / DV',
    shortTitle: '美國綠卡與 DV 抽籤照',
    title: '美國綠卡（I-485）與 DV 樂透抽籤照片核對清單',
    excerpt: '嚴禁重複使用舊照、嚴禁 AI 過度修圖，完全符合 600×600 px 與 ≤240 KB 規範。',
    readTime: '3 分鐘閱讀',
    specPill: '2×2 吋 • ≤240 KB',
    specs: [
      { label: '尺寸', value: '600 × 600 px (2 × 2 in)' },
      { label: '檔案大小上限', value: '240 KB JPEG' },
      { label: '背景', value: '純白 (#FFFFFF)' },
      { label: '拍攝時限', value: '必須為新拍（< 6 個月）' },
    ],
    steps: [
      {
        title: '選取美國綠卡 / DV 抽籤範本',
        body: '套用精確的 600×600 px 正方形尺寸與 50%–69% 頭高。',
      },
      {
        title: '拍一張全新照片',
        body: '絕對不要重複使用去年的 DV 報名照片——國務院會自動取消重複照片的資格。',
      },
      {
        title: '讓臉部特徵 100% 真實呈現',
        body: 'SnapID 絕不套用美顏濾鏡或瘦臉效果，保護你的報名不被生物特徵審查退件。',
      },
      {
        title: '匯出電子檔 + 6 個月效期提醒',
        body: '存下 ≤240 KB 的 JPEG，並讓 SnapID 追蹤 6 個月效期。',
      },
    ],
    checklist: [
      '絕對不要重複使用先前 DV 抽籤報名用過的照片。',
      'JPEG 須精確為 600×600 px 且小於 240 KB。',
      '不可戴眼鏡、帽子，也不可做數位臉部修圖。',
      '純白背景，頭部與肩膀取景自然。',
    ],
    faqs: [
      {
        q: 'DV 抽籤允許更換背景嗎？',
        a: '最好先在純白或淺色牆面前拍攝。SnapID 讓你一鍵在原始背景與乾淨白底去背之間切換。',
      },
    ],
  },
  'drivers-license-id-photo': {
    badge: '各類證件 • 自訂尺寸',
    shortTitle: '駕照、考試與自訂尺寸',
    title: '駕照、學生證、考試與自訂尺寸證件照（mm / in / px）',
    excerpt: '自由輸入寬高與單位，支援白底、藍底、紅底與 4×6 沖洗排版。',
    readTime: '2 分鐘閱讀',
    specPill: '自訂 mm / 吋 / px',
    specs: [
      { label: '單位', value: 'mm、inch 或 px' },
      { label: '解析度', value: '自訂（預設 300 DPI）' },
      { label: '背景', value: '白色、藍色、紅色、灰色' },
      { label: '輸出', value: '電子檔 + 4×6 沖洗排版圖' },
    ],
    steps: [
      {
        title: '在 SnapID 開啟自訂尺寸',
        body: '輸入精確的寬度、高度、單位（mm、吋或像素）與目標 DPI。',
      },
      {
        title: '拍攝或匯入任何人像照',
        body: '使用無線遙控快門，或從 iPhone 相簿選取現有人像照。',
      },
      {
        title: '選擇規定的背景顏色',
        body: '在純白、淺藍、紅色或淺灰之間切換，並以髮絲級邊緣融合處理。',
      },
      {
        title: '匯出單張檔案或拼好的 4×6 排版圖',
        body: 'SnapID 會自動把能整齊放入的張數拼在 4×6 沖洗排版圖上，並附裁切標記。',
      },
    ],
    checklist: [
      '支援 mm、吋與精確像素尺寸。',
      '適用於考試（IELTS、TOEFL、CPA）、學生證、工作證與國際駕照。',
      '支援藍底、紅底、白底與灰底。',
      '100% 離線——零上傳。',
    ],
    faqs: [
      {
        q: '可以做 1×1 吋 (25×25 mm) 或 1 吋中國證件照 (25×35 mm) 嗎？',
        a: '可以。內建範本與自訂 mm/吋/px 尺寸都支援，也包含紅底與藍底。',
      },
    ],
  },
  'cvs-walgreens-4x6-print': {
    badge: '沖洗 • 省下 $16+',
    shortTitle: 'CVS / Walgreens 低價沖洗攻略',
    title: '如何在 CVS、Walgreens、Walmart 花不到 $0.50 沖洗合規護照照',
    excerpt: '用 SnapID 匯出帶裁切十字標的 300 DPI 4×6 排版圖，以一般 4×6 照片沖洗即可。',
    readTime: '3 分鐘閱讀',
    specPill: '4×6 吋 • 1800×1200 px',
    specs: [
      { label: '排版尺寸', value: '4 × 6 inch (10 × 15 cm)' },
      { label: '解析度', value: '1800 × 1200 px @ 300 DPI' },
      { label: '每張張數', value: '2 至 8 張照片' },
      { label: '一般費用', value: '$0.18–$0.42 / 張' },
    ],
    steps: [
      {
        title: '在 SnapID 匯出 4×6 沖洗排版圖',
        body: '通過合規檢查後，選擇 4×6 吋沖洗版面、開啟外側裁切標記，並存到「照片」App。',
      },
      {
        title: '訂購一般的「4×6 照片沖洗」（不要選「護照照片」）',
        body: '打開 CVS、Walgreens 或 Walmart 的 App/沖洗機台，選擇標準 4×6 沖洗（Walmart $0.18、Walgreens $0.39、CVS $0.42），上傳你存好的排版圖。',
      },
      {
        title: '若系統詢問，關閉自動裁切或無邊縮放',
        body: 'SnapID 的 4×6 版面已符合精確的 3:2 比例與 300 DPI，可保持 1:1 的實際尺寸。',
      },
      {
        title: '沿外側裁切標記乾淨裁下',
        body: '用裁紙刀或鋒利的剪刀沿角落的細標記裁切，就能得到 2–8 張尺寸精確的正式照片。',
      },
    ],
    checklist: [
      '選擇亮面或霧面相紙（美國與申根規定兩者都接受）。',
      '一律訂購標準 4×6 沖洗——不要選店內 $16.99–$17.99 的護照照服務。',
      '確認機台的「填滿 / 自動增強」已關閉。',
      '沿外側十字標小心裁切，讓成品照片上不留任何標記。',
    ],
    faqs: [
      {
        q: '4×6 沖洗出來的照片會是精確的 2×2 吋實體尺寸嗎？',
        a: '會。SnapID 以精確的 300 DPI 產生（6×4 吋為 1800×1200 px），所以每張 2×2 吋照片為 600×600 px，沖洗出來就是 1:1 實際尺寸。',
      },
    ],
  },
  'digital-vs-print-passport-photo': {
    badge: '沖洗 • 選擇指南',
    shortTitle: '電子檔 vs 4×6 沖洗排版',
    title: '線上電子照還是實體 4×6 沖洗？一次拍攝同時完成',
    excerpt: '整理線上申請與紙本送件的規格差異，一次拍攝即可同時匯出兩種格式。',
    readTime: '2 分鐘閱讀',
    specPill: '電子檔 + 沖洗',
    specs: [
      { label: '電子檔匯出', value: 'sRGB JPEG / PNG' },
      { label: '大小上限', value: '自動符合（例如 ≤240 KB）' },
      { label: '沖洗匯出', value: '4×6 in @ 300 DPI' },
      { label: '裁切輔助線', value: '外側角落十字標' },
    ],
    steps: [
      {
        title: '先確認你的申請管道',
        body: '線上換發（美國線上護照、DS-160、GOV.UK、COVA）需要單張電子 JPEG；郵寄送件或前往 VFS/使館則需要實體沖洗照片。',
      },
      {
        title: '在 SnapID 拍一次就好',
        body: 'SnapID 會在本機保存全解析度原始檔，你不需要重拍。',
      },
      {
        title: '為線上入口匯出電子檔',
        body: '自動對應精確的像素尺寸與檔案大小上限，並附乾淨的 EXIF 中繼資料。',
      },
      {
        title: '匯出 4×6 沖洗排版圖備用',
        body: '把一張 4×6 排版圖留在「照片」App 裡，以備承辦人員在約談時要求紙本備份。',
      },
    ],
    checklist: [
      '電子檔：像素寬高精確、KB 上限嚴格。',
      '沖洗：300 DPI、使用真正的相紙，絕對不要用一般列印紙。',
      '兩者都能在同一次 SnapID 拍攝中幾秒內匯出。',
    ],
    faqs: [
      {
        q: '護照照片可以用家用噴墨印表機列印嗎？',
        a: '可以，但必須使用亮面/霧面相紙並以 100% 比例列印（不要用符合頁面縮放）。若要耐久度與色彩準確度最佳，建議用零售通路的 4×6 照片沖洗（不到 $0.50）。',
      },
    ],
  },
  'wireless-remote-shutter': {
    badge: '拍攝 • 無線遙控',
    shortTitle: '1.5 公尺單人無線遙控自拍',
    title: '一個人怎麼拍出專業證件照？SnapID 區網無線遙控教學',
    excerpt: '用另一支手機或電腦瀏覽器掃碼，1.5 公尺外即時預覽、點按對焦與 3 秒倒數快門。',
    readTime: '3 分鐘閱讀',
    specPill: '區網 Wi-Fi • 無需第 2 個 App',
    specs: [
      { label: '距離', value: '離相機 1.5 m (5 ft)' },
      { label: '離牆距離', value: '離牆 20–50 cm' },
      { label: '遙控端', value: '任何瀏覽器（無需 App）' },
      { label: '倒數', value: '0s / 3s / 10s 快門' },
    ],
    steps: [
      {
        title: '把 iPhone 放在 1.5 公尺外、與眼睛同高處',
        body: '把 iPhone 架在三腳架、書架或一疊書上，使用畫質較好的後鏡頭。',
      },
      {
        title: '在 SnapID 開啟遙控相機並掃描 QR code',
        body: '用同一 Wi-Fi 網路上的第二支手機、平板或筆電掃描。在你的 iPhone 上核准配對。',
      },
      {
        title: '查看即時畫面、點按對焦並設定 3 秒計時',
        body: '在瀏覽器裡即時看到自己，確認頭部與肩膀對齊，點按臉部鎖定對焦/曝光，再按下 3 秒倒數，讓你能直視鏡頭。',
      },
      {
        title: '檢視縮圖並進入合規檢查',
        body: '照片私密地留在你的主機 iPhone 上——不會下載到瀏覽器，也不會傳送到任何伺服器。',
      },
    ],
    checklist: [
      '在 1.5 公尺處使用後鏡頭，得到相館等級的光學幾何效果。',
      '適用於任何 iPhone、Android、iPad 或 Mac/Windows 瀏覽器。',
      '配對需要主機明確核准，且嚴格只在區網 Wi-Fi 內進行。',
      '使用 3 秒倒數，讓你的眼睛直視 iPhone 鏡頭。',
    ],
    faqs: [
      {
        q: '第二台裝置需要安裝 SnapID 嗎？',
        a: '不需要。遙控器直接在你區網 Wi-Fi 上的 Safari、Chrome 或 Edge 瀏覽器裡運作。',
      },
    ],
  },
  'avoid-passport-photo-rejection': {
    badge: '拍攝 • 避坑指南',
    shortTitle: '證件照被退件的 8 大原因',
    title: '護照簽證照被退件的 8 大原因與光學避坑指南',
    excerpt: '掌握 1.5 公尺距離、20 公分離牆與正面窗光，徹底消除陰影與廣角變形。',
    readTime: '4 分鐘閱讀',
    specPill: '1.5 公尺規則 • 離牆 20 公分',
    specs: [
      { label: '相機距離', value: '1.5 m（消除變形）' },
      { label: '離牆距離', value: '≥20 cm（消除陰影）' },
      { label: '光源', value: '均勻的正面日光' },
      { label: '頭部傾斜', value: '±2° 以內（自動校正水平）' },
    ],
    steps: [
      {
        title: '修正 1–2：距離 (1.5 公尺) 與離牆間距 (20 公分)',
        body: '手臂長度的自拍會放大鼻子、縮小耳朵；緊貼牆站則會在頭後投下生硬的深色輪廓。',
      },
      {
        title: '修正 3–4：側面陰影與頭頂眩光',
        body: '正對明亮的窗戶站，不要側對窗戶，並關掉會在眼窩投下陰影的刺眼頭頂嵌燈。',
      },
      {
        title: '修正 5–6：眼鏡、瀏海與衣服對比',
        body: '取下眼鏡、把瀏海撥離眉毛/眼睛，並穿中色或深色上衣，讓肩膀在白色背景前清楚突出。',
      },
      {
        title: '修正 7–8：表情與不用 AI 修圖',
        body: '保持放鬆的中性表情、嘴巴閉合，絕不套用美顏濾鏡——SnapID 會在本機檢查清晰度、姿勢與光線。',
      },
    ],
    checklist: [
      '離相機 1.5 公尺 + 後鏡頭 = 零廣角變形。',
      '離牆 20–50 公分 = 柔和、無陰影的背景。',
      '正對窗戶，讓左右臉頰受光均勻。',
      '匯出前確認 SnapID 合規清單裡的每個綠色勾選都亮起。',
    ],
    faqs: [
      {
        q: 'SnapID 能修好臉上強烈的側光陰影嗎？',
        a: '沒有軟體能在不改變臉部結構的情況下，誠實地修好一張半邊陰影的臉。SnapID 會偵測臉部光線不均，並引導你轉向光源重拍。',
      },
    ],
  },
  'offline-privacy-background-removal': {
    badge: '隱私 • 本機離線去背',
    shortTitle: '不上傳雲端的髮絲級去背',
    title: '本機髮絲級人像去背換底：為何證件照絕不該上傳雲端',
    excerpt: '全程使用 Apple Vision 與 Core Image 本機運算，零位元組上傳雲端。',
    readTime: '3 分鐘閱讀',
    specPill: '上傳 0 位元組',
    specs: [
      { label: '人像分割', value: 'Apple Vision + Core Image' },
      { label: '邊緣品質', value: '導向濾波 + 去溢色' },
      { label: '雲端上傳', value: '0 位元組（100% 離線）' },
      { label: '帳號', value: '無需' },
    ],
    steps: [
      {
        title: '為什麼生物特徵照片的隱私很重要',
        body: '高解析度正面人像照是敏感的生物特徵資料。免費網路工具常把上傳的照片存在第三方伺服器上。',
      },
      {
        title: 'SnapID 如何在本機去背髮絲',
        body: 'SnapID 使用 Apple 本機的人像分割，搭配導向式邊緣濾波與色彩去溢色，乾淨保留細髮絲。',
      },
      {
        title: '切換官方純色或原始背景',
        body: '一鍵在純白、淺灰、米白、淺藍、紅色或你的原始背景之間切換。',
      },
      {
        title: '本機私密保管庫與 6 個月效期追蹤',
        body: '完成的照片會留在你裝置上的私密任務存放區，直到你明確存到「照片」App 或分享出去。',
      },
    ],
    checklist: [
      '在飛航模式下也能用——編輯或匯出完全不需要網路。',
      '不需建立帳號、不需登入、不需麥克風權限。',
      '一鍵在乾淨去背與原始背景之間切換。',
      '自動 6 個月效期提醒，讓你永遠不會繳交過期照片。',
    ],
    faqs: [
      {
        q: 'SnapID 需要 Apple Intelligence 或最新款 iPhone 嗎？',
        a: '不需要。SnapID 的本機 Vision 與 Core Image 流程，在任何搭載 iOS 16 或更新版本的 iPhone 或 iPad 上都能順暢運作。',
      },
    ],
  },
  'home-vs-cvs-passport-photo': {
    badge: '比較 • 成本與體驗',
    shortTitle: 'SnapID 在家拍 vs 相館',
    title: '在家用 SnapID vs 去 CVS / 相館拍證件照全方位比較',
    excerpt: '從費用（不到 $0.50 vs $16.99 起）、重拍自由度、電子檔交付與全球 270+ 項規格完整比較。',
    readTime: '3 分鐘閱讀',
    specPill: '不到 $0.50 vs $16.99+',
    specs: [
      { label: 'CVS / Walgreens', value: '$16.99–$17.99（僅 2 張沖洗照片）' },
      { label: 'SnapID + 4×6', value: '不到 $0.50 沖洗 + 電子檔' },
      { label: '重拍', value: '在家無限次' },
      { label: '全球規格', value: '270+ 項規格（100+ 國家）' },
    ],
    steps: [
      {
        title: '價格：每張不到 $0.50 vs 每人 $16.99 起',
        body: '一家四口去藥局拍護照照要花將近 $70。用 SnapID 沖洗 4×6 排版圖，總共不到 $2。',
      },
      {
        title: '電子檔 + 沖洗一次到位',
        body: '許多藥局的電子檔要另外收費，或只提供美國 2×2 沖洗照片。SnapID 可同時匯出電子檔與 4×6 排版圖，涵蓋全球 270+ 項規格。',
      },
      {
        title: '用即時遙控預覽無限重拍',
        body: '不用忍受櫃檯趕時間的光線或尷尬表情——在 1.5 公尺處想拍幾張就拍幾張，直到每項合規檢查都變綠。',
      },
      {
        title: '店內相館仍有意義的情況',
        body: '若你辦理加拿大紙本護照申請、需要商業攝影師的實體背面戳章，請去相館；其他幾乎所有護照與簽證，SnapID + 不到 $0.50 的沖洗都更快、更便宜。',
      },
    ],
    checklist: [
      '每人省下 $16 以上的零售沖洗費。',
      '同時取得合規電子上傳檔與 300 DPI 的 4×6 沖洗排版圖。',
      '270+ 項國際範本（不只美國 2×2）。',
      '100% 私密的本機處理。',
    ],
    faqs: [
      {
        q: '自己在家拍的護照照片在法律上被接受嗎？',
        a: '接受。美國國務院、英國護照署（HM Passport Office）、申根領事館與多數國家都明確接受在家拍攝的照片，前提是符合官方的尺寸、光線與背景規格。',
      },
    ],
  },
  'baby-passport-photo-at-home': {
    badge: '拍攝 • 嬰兒與新生兒',
    shortTitle: '在家拍嬰兒護照照片',
    title: '在家幫嬰兒拍護照照片：白床單平躺拍法',
    excerpt: '把寶寶平放在純白床單上、從正上方俯拍，再裁成官方 2×2 吋尺寸——不用去照相館，畫面裡不能有手和安撫奶嘴。',
    readTime: '3 分鐘閱讀',
    specPill: '2×2 in • 白床單',
    specs: [
      { label: '沖印尺寸', value: '2 × 2 吋（51 × 51 mm），與成人相同' },
      { label: '頭部高度', value: '1 至 1⅜ 吋（25–35 mm），下巴到頭頂' },
      { label: '背景', value: '純白或米白床單' },
      { label: '拍攝時間', value: '最近 6 個月內' },
    ],
    steps: [
      {
        title: '鋪平純白床單，拉平每一道皺褶',
        body: '在床上或地板上鋪一張純白或米白床單。美國國務院明確允許把嬰兒平放在床單上拍，或用床單蓋住安全座椅再拍，因為嬰兒沒辦法靠牆站立。床單上的皺褶和陰影是嬰兒照片被退回的最常見原因，務必拉平繃緊。',
      },
      {
        title: '挑寶寶狀態好的時候，拿掉遮臉的東西',
        body: '在餵奶和小睡之後拍，寶寶最放鬆也最清醒。摘掉帽子和髮帶，拿掉安撫奶嘴，手、玩具和你自己的臉都不能入鏡——照片裡只能有寶寶一個人。',
      },
      {
        title: '在柔和的窗邊光下從正上方俯拍',
        body: '把手機舉到寶寶臉的正上方，距離約一臂，靠近窗戶但避開直射陽光。關掉閃光燈，避免紅眼和生硬的陰影。在床單下墊一條捲起的毛巾托住頭部，讓臉保持朝向鏡頭。',
      },
      {
        title: '在 SnapID 裡裁切檢查，匯出沖印版或電子版',
        body: '把拍得最好的一張匯入 SnapID，選擇對應國家的護照模板（例如美國護照 2×2 吋），它會在裝置端校正面部、把頭部尺寸調整到 1–1⅜ 吋並清理背景。匯出 4×6 沖印排版或電子版 JPEG；寶寶很少一次配合，重拍多少次都可以。',
      },
    ],
    checklist: [
      '純白或米白背景，沒有皺褶、陰影和圖案。',
      '面部完全露出：沒有安撫奶嘴、帽子、手或玩具遮擋。',
      '頭部置中，下巴到頭頂 1–1⅜ 吋（美國尺寸）。',
      '照片為最近 6 個月內拍攝——嬰兒變化快，不要用舊照片。',
    ],
    faqs: [
      {
        q: '嬰兒護照照片可以閉著眼睛嗎？',
        a: '可以。美國國務院接受嬰兒（尤其是新生兒）眼睛半閉甚至完全閉合的照片。能睜眼盡量睜眼，但新生兒睡著的照片不會被自動退回；大一點的孩子則必須雙眼睜開。',
      },
      {
        q: '可以抱著寶寶拍護照照片嗎？',
        a: '你的臉和手不能出現在照片裡。把寶寶平放在白床單上，或放在蓋了白床單的安全座椅裡，既能保持背景純淨，也能讓你不入鏡。',
      },
      {
        q: '嬰兒護照照片尺寸和成人一樣嗎？',
        a: '一樣。美國嬰兒護照照片同樣是 2×2 吋（51×51 mm），頭部高度 1 至 1⅜ 吋。其他國家尺寸不同，裁切前先在 SnapID 裡選對模板。',
      },
    ],
  },
  'india-passport-photo-size': {
    badge: '護照 \u2022 印度',
    shortTitle: '印度護照照片尺寸',
    title: '印度護照照片尺寸：630\u00d7810 上傳版與 2\u00d72 英吋列印版',
    excerpt: '看申請管道：ICAO 上傳版 630\u00d7810 px、臉部占畫面 80\u201385%、純白底；海外使領館列印版 2\u00d72 英吋（51\u00d751 mm）；在印度 Passport Seva Kendra 現場拍照、無需自備。',
    readTime: '3 分鐘閱讀',
    specPill: '630\u00d7810 px \u2022 白底',
    specs: [
      { label: '電子上傳', value: '630 \u00d7 810 px，臉部占 80\u201385%' },
      { label: '海外列印 / OCI / 簽證', value: '51 \u00d7 51 mm（2 \u00d7 2 英吋），頭部 25\u201335 mm' },
      { label: '背景', value: '純白；穿深色衣服' },
      { label: '印度境內 PSK', value: '櫃檯現場拍照' },
    ],
    steps: [
      { title: '先確認申請管道，尺寸跟著管道走', body: '2025 年 9 月起護照申請要求 ICAO 合規照片：海外使領館要求上傳 630\u00d7810 px、臉部占畫面 80\u201385%、純白底的照片；不少海外使領館與 VFS 清單仍要求列印版 2\u00d72 英吋（51\u00d751 mm），OCI 與印度簽證照片也仍是 51\u00d751 mm。在印度境內 Passport Seva Kendra，工作人員會在櫃檯拍照，成人一般無需自備照片。列印前務必核對你所申請使領館或 VFS 的清單。' },
      { title: '純白牆前穿深色上衣，摘掉眼鏡拍', body: '面對柔和的窗光、背靠純白牆，穿深色上衣——白色或淺色衣服會和背景融在一起，是常見退件原因。摘掉眼鏡：ICAO 指南要求摘鏡以避免反光。表情自然、閉嘴、雙眼睜開直視鏡頭；頭巾等遮蓋僅限宗教原因，且須露出完整臉部。' },
      { title: '在 SnapID 裁到準確尺寸', body: '在 SnapID 打開照片，選對應尺寸——上傳版 630\u00d7810 px、列印版 51\u00d751 mm——可用內建範本或自訂 mm/px 尺寸。它會調平雙眼、依要求放大臉部，並在裝置端把背景清理成純白。上傳版臉要夠大（80\u201385%），臉太小是 ICAO 審核最典型的退件原因。' },
      { title: '匯出後送出前再檢查一遍', body: '匯出電子版 JPEG 用於上傳，或匯出 4\u00d76 排版圖用於列印。送出前放大看一遍：臉和牆上無陰影、無反光、頭髮不遮眼、背景四角均勻純白。有任何不對勁就在家重拍，別拿申請去賭。' },
    ],
    checklist: [
      '尺寸對管道：上傳 630\u00d7810 px，或海外/OCI/簽證列印 51\u00d751 mm。',
      '純白背景、深色衣服、無陰影無圖案。',
      '摘掉眼鏡，表情自然、閉嘴、雙眼睜開。',
      '上傳版臉部占 80\u201385%；2\u00d72 英吋列印版頭部 25\u201335 mm。',
    ],
    faqs: [
      { q: '印度護照照片是 2\u00d72 英吋還是 35\u00d745 mm？', a: '兩種都有，看管道。ICAO 上傳版是 630\u00d7810 px 直式（即 35\u00d745 mm 比例），海外使領館與 OCI/簽證用 2\u00d72 英吋（51\u00d751 mm）列印版，印度境內紙本表格曾用 35\u00d745 mm。以你申請地點的清單為準。' },
      { q: '印度護照照片可以戴眼鏡嗎？', a: '請摘掉。Passport Seva 的 ICAO 指南要求摘鏡以避免反光，即使是透明鏡片，鏡面反光遮眼也會被退。' },
      { q: '去 Passport Seva Kendra 要帶照片嗎？', a: '一般不用：在印度境內 PSK 或郵局 PSK，照片在櫃檯連同指紋一起採集。幼兒和部分類別例外，請看你的預約說明。' },
    ],
  },
  'vietnam-evisa-photo': {
    badge: '簽證 • 越南電子簽',
    shortTitle: '越南電子簽照片（4×6 cm）',
    title: '越南電子簽照片：4×6 cm、JPG 小於 2 MB',
    excerpt: '官方入口 evisa.gov.vn 的要求一句話說清：近期 4×6 cm 照片、JPG/JPEG 小於 2 MB、正臉、無帽、無眼鏡、正裝、白底。以下是在家拍好並裁對尺寸的步驟。',
    readTime: '3 分鐘閱讀',
    specPill: '4×6 cm • JPG <2 MB',
    specs: [
      { label: '尺寸', value: '4 × 6 cm（40 × 60 mm，2:3 直式）' },
      { label: '檔案', value: 'JPG 或 JPEG，小於 2 MB' },
      { label: '背景', value: '純白，無陰影' },
      { label: '姿勢', value: '正臉、無帽、無眼鏡' },
    ],
    steps: [
      { title: '先弄清官方要求再拍', body: '越南官方電子簽入口 evisa.gov.vn 要求：近期 4×6 cm 照片，JPG 或 JPEG 格式、檔案小於 2 MB，正臉、無帽、無眼鏡、穿正裝、白底。注意形狀：4×6 cm 是 2:3 直式長方形，比 35×45 mm 護照照更瘦長，也不是美國 2×2 吋的正方形，別直接套用那些裁切。' },
      { title: '白牆前拍攝，摘掉眼鏡', body: '面對柔和的窗光、背靠純白牆站，離牆遠一點免得投下影子。眼鏡和帽子都摘掉——入口兩樣都不允許。穿整潔的正裝，顏色與白色拉開對比，表情自然、閉嘴、雙眼睜開直視鏡頭，頭和肩膀置中。' },
      { title: '在 SnapID 裁成 40×60 mm 並匯出 JPG', body: '在 SnapID 開啟照片，自訂尺寸設 40×60 mm（或 2:3 像素尺寸如 600×900 px——入口寫的是公分不是像素，乾淨的 2:3 檔案即可）。讓它調平雙眼、置中頭部，並在裝置端把背景清理成純白，匯出單張電子版 JPG。上傳前確認檔案小於 2 MB、副檔名確實是 .jpg 或 .jpeg，iPhone 的 HEIC 檔案不行。' },
      { title: '上傳人像照和護照資料頁', body: '申請需要兩張圖：你的人像照和一張清晰的護照資料頁圖。人像欄位傳 4×6 人像照，不要傳從護照上裁下來的照片。如果入口對照片報錯，先排查常見原因——戴了眼鏡、背景非純白或有陰影、形狀不對、檔案超過 2 MB——然後重新拍一張上傳，而不是在舊圖上繼續修。' },
    ],
    checklist: [
      '近期照片，4×6 cm 形狀（40×60 mm，2:3 直式），不是正方形。',
      'JPG 或 JPEG 檔案小於 2 MB，不是 HEIC 或 PNG。',
      '純白背景、無陰影，正裝顏色與白色有對比。',
      '正臉、閉嘴、雙眼睜開、無帽無眼鏡。',
    ],
    faqs: [
      { q: '越南電子簽照片換算成像素是多大？', a: '入口寫的是 4×6 cm，沒有公布像素尺寸。這是 2:3 直式形狀，600×900 px 這類檔案就符合。上傳實際檢查的是 JPG/JPEG 格式和小於 2 MB 的檔案大小。' },
      { q: '越南電子簽照片可以戴眼鏡嗎？', a: '不可以。官方說明明確寫無眼鏡、未提例外，近視眼鏡也要摘——鏡面反光遮眼是入口標記照片不合格的常見原因。' },
      { q: '能用護照照片申請越南電子簽嗎？', a: '只有本身就符合要求才行：近期、4×6 cm 形狀、白底、無眼鏡、JPG 小於 2 MB。從護照資料頁裁的圖、或 2×2 吋正方形裁切都不符合，建議重新拍一張。' },
    ],
  },
  'taiwan-passport-photo': {
    badge: '護照 • 台灣',
    shortTitle: '台灣護照照片（2 吋大頭照）',
    title: '台灣護照照片：直 4.5×橫 3.5 公分，頭部 3.2–3.6 公分',
    excerpt: '領事事務局（BOCA）規格：近 6 個月內兩張相同彩色照片，直 4.5×橫 3.5 公分，頭頂至下巴 3.2–3.6 公分，純白底，露出雙耳。',
    readTime: '3 分鐘閱讀',
    specPill: '35×45 mm • 白底',
    specs: [
      { label: '沖印尺寸', value: '直 4.5 × 橫 3.5 公分（不含邊框）' },
      { label: '頭部高度', value: '頭頂至下巴 3.2–3.6 公分（70–80%）' },
      { label: '背景', value: '純白，無陰影' },
      { label: '電子檔案', value: 'JPG/JPEG，≥413×531 px，≤5 MB' },
    ],
    steps: [
      {
        title: '先看清 BOCA 的確切規格再拍',
        body: '外交部領事事務局（BOCA）要求繳交最近 6 個月內拍攝的兩張相同彩色照片，直 4.5 公分、橫 3.5 公分（不含邊框），頭頂至下巴 3.2–3.6 公分，約占照片高度 70–80%，頭部置中，純白背景。台灣習慣稱它 2 吋大頭照，但官方寫的是公分數；它不是美國的正方形 2×2 吋，也不是中國大陸較窄的 33×48 mm，這兩種裁切都不能直接套用。',
      },
      {
        title: '鏡頭與眼睛同高、距臉約 1.2 m，靠真實白牆拍',
        body: 'BOCA 規定鏡頭對齊眼睛高度、距臉約 1.2 m（至少 1 m），光線均勻、無陰影無反光——近距離自拍會把頭部比例拍變形。正對鏡頭、表情自然、閉口、雙眼睜開，頭髮不遮眉眼，臉部兩側輪廓與雙耳都要露出。眼鏡可以戴，但不能反光、不能是有色鏡片、粗框不能遮住眼睛；有色隱形眼鏡不允許。',
      },
      {
        title: '在 SnapID 裁成 35×45 mm 並核對頭部比例',
        body: '把照片匯入 SnapID，自訂尺寸設為 35×45 mm，縮放至頭頂至下巴落在 32–36 mm，頭部置中並露出肩膀上緣。保持真實容貌：BOCA 不接受合成、左右翻轉或修過的照片，所以靠真實白牆拍、不用美顏濾鏡、自拍也不要鏡像翻轉。匯出至少 413×531 px、不超過 5 MB 的 JPG 用於上傳，或匯出 4×6 沖印排版，用高品質相紙沖印後裁成 35×45 mm。',
      },
      {
        title: '繳兩張相同紙本——或線上上傳後仍附一張紙本',
        body: '紙本申請要兩張相同照片。若在 BOCA 或外交部辦事處走線上預約系統，可上傳 JPG，但個人線上申請仍須附一張相同的彩色紙本照片，因為系統印出的申請表只有黑白。若照片不合格，BOCA 會要求補繳兩張新的紙本照片——把頭部尺寸、陰影或遮耳問題改好重拍，不要繼續修圖。',
      },
    ],
    checklist: [
      '近 6 個月內拍攝的彩色照片，兩張相同。',
      '直 4.5×橫 3.5 公分不含邊框；頭頂至下巴 3.2–3.6 公分，置中。',
      '純白背景、光線均勻，無陰影、反光或紅眼。',
      '表情自然、閉口，雙耳與臉部兩側露出；不戴有色隱形眼鏡。',
    ],
    faqs: [
      {
        q: '台灣護照照片可以戴眼鏡嗎？',
        a: '可以，但雙眼必須清晰可見、無反光。避免有色鏡片和粗框，鏡框不能遮住眼睛任何部分；有色或放大片隱形眼鏡不允許。',
      },
      {
        q: '美國 2×2 吋或大陸 33×48 mm 照片能用於台灣護照嗎？',
        a: '不能。台灣的畫幅是 35×45 mm、頭部 32–36 mm，正方形美國裁切或較窄較高的大陸裁切都會讓頭部比例超出範圍，請用原圖重新裁切。',
      },
      {
        q: 'BOCA 線上上傳需要什麼檔案？',
        a: 'JPG 或 JPEG、RGB 彩色，寬至少 413 px、高至少 531 px，不超過 5 MB。個人線上申請仍須附一張相同的彩色紙本照片。',
      },
    ],
  },
  'singapore-passport-photo': {
    badge: '護照 • 新加坡',
    shortTitle: '新加坡護照照片（400×514 px）',
    title: '新加坡護照照片：ICA 上傳須 400×514 px',
    excerpt: 'ICA e-Services 上傳須精確 400×514 px、近 3 個月內拍攝、純白底；紙本沖印 35×45 mm，霧面或半霧面相紙。',
    readTime: '3 分鐘閱讀',
    specPill: '400×514 px • 白底',
    specs: [
      { label: '線上上傳', value: '精確 400 × 514 px' },
      { label: '沖印尺寸', value: '35 × 45 mm，不含邊框' },
      { label: '背景', value: '純白，無陰影' },
      { label: '拍攝時限', value: '近 3 個月內' },
    ],
    steps: [
      {
        title: '先看清 ICA 的確切尺寸再拍',
        body: '新加坡移民與關卡局（ICA）要求透過 e-Services 上傳的照片精確為 400 × 514 像素——是固定尺寸，不是最低尺寸。紙本申請的沖印照為寬 35 mm、高 45 mm、不含邊框，用霧面或半霧面相紙。兩種管道都須是近 3 個月內拍攝的新彩色照片、純白背景，符合 ISO 與 ICAO 規格。',
      },
      {
        title: '不要自拍——請人幫拍，或用遙控快門',
        body: 'ICA 明說手機自拍通常不符合其照片要求、可能拖慢申請，建議請別人幫你拍。靠真實白牆站、光線均勻，鏡頭與眼睛同高，表情自然、閉口、雙眼睜開，用第二台手機或瀏覽器在約 1.5 m 外遙控觸發快門，避免近距離廣角把頭部拍變形。',
      },
      {
        title: '裁切縮放至 400×514 px——不要修圖',
        body: 'ICA 建議使用專為護照或身分證照片設計的手機 App，並允許縮放數位照片，但不得以其他方式改動或美化照片，包括修改面部特徵或使用濾鏡。所以靠真實白牆拍、關掉美顏，在 SnapID 裡自訂尺寸設為 400×514 px，頭部與肩膀置中，不修圖直接匯出。最終是否接受由 ICA 決定。',
      },
      {
        title: '經 e-Services 上傳，或霧面沖印交紙本',
        body: '線上管道把 400×514 px 檔案經 ICA e-Services 上傳，格式 JPG、JPEG、HEIC、HEIF 或 PNG，不超過 8 MB。紙本提交則按 35×45 mm 用霧面或半霧面（不反光）相紙沖印。若 ICA 退回照片，把原因改好重拍——陰影、背景泛灰、自拍角度，或照片超過 3 個月——不要靠繼續修圖。',
      },
    ],
    checklist: [
      '近 3 個月內拍攝的新彩色照片。',
      '線上上傳精確 400×514 px；沖印 35×45 mm 不含邊框。',
      '純白背景、光線均勻，無陰影、無灰調。',
      '不用濾鏡不修圖——只縮放，保持真實容貌。',
    ],
    faqs: [
      {
        q: '新加坡護照照片可以用手機拍嗎？',
        a: '可以，但不要近距離自拍。ICA 建議使用專為護照照片設計的 App 並請別人幫拍，因為自拍通常不符合要求、可能拖慢申請。',
      },
      {
        q: '35×45 mm 和 400×514 px 是一回事嗎？',
        a: '接近但不完全相同，兩者比例略有差異。e-Services 上傳匯出精確 400×514 px 檔案，沖印另裁 35×45 mm，不要把一個拉伸成另一個。',
      },
      {
        q: 'ICA e-Services 上傳需要什麼檔案？',
        a: '精確 400×514 像素，JPG、JPEG、HEIC、HEIF 或 PNG，不超過 8 MB，近 3 個月內拍攝、純白背景（2026-12-26 核查）。',
      },
    ],
  },
};

const JA_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: 'パスポート • アメリカ',
    shortTitle: '米国パスポート写真 (2×2インチ)',
    title: '自宅で撮るアメリカパスポート写真ガイド（2×2インチ）',
    excerpt: '米国務省公式規格：2×2インチ、白またはオフホワイト背景、眼鏡不可。電子申請と4×6プリントに対応。',
    readTime: '3分で読めます',
    specPill: '2×2インチ • 300 DPI',
    specs: [
      { label: '印刷サイズ', value: '2 × 2 in (51 × 51 mm)' },
      { label: 'デジタルサイズ', value: '600×600～1200×1200 px' },
      { label: '背景', value: '白またはオフホワイト' },
      { label: '頭部の高さ', value: '1～1⅜ in (50%–69%)' },
    ],
    steps: [
      {
        title: 'SnapIDで「米国パスポート (2×2インチ)」を選ぶ',
        body: 'SnapIDを開いて米国パスポートの公式テンプレートを選択します。1:1のアスペクト比、300 DPI、白色背景が自動で設定されます。',
      },
      {
        title: 'カメラから1.5 m、壁から20 cm離れて立つ',
        body: 'もう1台のスマホやPCブラウザでSnapIDのワイヤレスリモコンシャッターを使えば、自撮りの広角歪みや壁の影を避けられます。',
      },
      {
        title: '目の位置を自動調整し、背景を差し替えて適合チェック',
        body: 'SnapIDが両目の水平を整え、頭部の高さを画面の50%–69%に合わせ、背景を端末内で綺麗に白へ差し替えます。明るさや眼鏡の有無もチェックします。',
      },
      {
        title: 'デジタルJPEGまたは4×6プリントシートで書き出す',
        body: 'オンライン更新用にJPEGを1枚保存するか、切り取りガイド付きの4×6インチシートを書き出して、CVS、Walgreens、Walmartで$0.50未満で印刷できます。',
      },
    ],
    checklist: [
      '過去6か月以内に撮影した写真であること（SnapIDが6か月の有効期限を自動で追跡します）。',
      '眼鏡は不可 — 米国務省のルールでパスポート写真での眼鏡着用は禁止されています。',
      '両目を開け、正面を向いた自然な表情または自然な笑顔であること。',
      '耳の後ろに強い影のない、無地の白またはオフホワイトの背景であること。',
    ],
    faqs: [
      {
        q: '米国パスポート写真で眼鏡をかけてもいいですか？',
        a: 'いいえ。2016年以降、米国パスポート写真では眼鏡は認められていません。署名入りの医師の証明書がある場合のみ例外です。',
      },
      {
        q: 'オンラインで米国パスポートを更新する場合のファイル要件は？',
        a: 'JPEG形式、正方形1:1、600×600ピクセル以上です。（厳しい≤240 KBの上限はDS-160ビザのアップロードに適用されます。）SnapIDがサイズ調整と圧縮を自動で行います。',
      },
      {
        q: "アメリカのパスポート写真は自宅で自分で撮れますか？",
        a: "はい。2026年12月24日に確認した米国務省の規格を満たせば可能です。6か月以内のカラー写真、2×2インチ、頭部1〜1⅜インチ、無地の白またはオフホワイト背景、眼鏡不可。SnapIDの米国テンプレートが構図とチェックを行いますが、最終判断は米国務省です。",
      },
      {
        q: "背景は白とオフホワイト、どちらが正しいですか？",
        a: "どちらも認められます。大切なのは影・模様・物がない無地であることです。SnapIDの米国テンプレートは無地の白で書き出すため規格内です。柄や影のある壁を避けてください。",
      },
    ],
  },
  'uk-passport-photo': {
    badge: 'パスポート • イギリス',
    shortTitle: '英国パスポート写真 (35×45mm)',
    title: '英国パスポート写真の規格ガイド（35×45mm）',
    excerpt: 'HM Passport Officeの規格：35×45mm印刷または600×750px以上のデジタル写真、クリーム色または薄いグレーの背景、口を閉じた無表情で撮影します。',
    readTime: '3分で読めます',
    specPill: '35×45mm • クリーム/グレー',
    specs: [
      { label: '印刷サイズ', value: '35 × 45 mm' },
      { label: 'デジタル最小', value: '600 × 750 px (≥50 KB)' },
      { label: '背景', value: 'クリーム / 薄いグレー (#F0EDE8)' },
      { label: '頭部の高さ', value: '29–34 mm' },
    ],
    steps: [
      {
        title: '英国パスポートのテンプレートを選ぶ',
        body: 'SnapIDで英国パスポートを選択すると、35×45 mmの比率とHMPO適合の薄いグレー／クリーム色の背景が適用されます。',
      },
      {
        title: '1.5 m離れて、明るさが均一な正面写真を撮る',
        body: '柔らかい昼光が入る窓に顔を向け、壁から20 cm離れて立ち、口を閉じて無表情を保ちます。',
      },
      {
        title: 'HMPOの構図と背景を確認する',
        body: 'SnapIDが頭部の高さを29～34 mmに合わせ、赤目、反射、影のムラがないかチェックします。',
      },
      {
        title: 'デジタルファイルまたは4×6プリントシートで書き出す',
        body: '高解像度のデジタルJPEGをGOV.UKのオンライン申請にそのままアップロードするか、紙の申請では4×6シートを印刷します。',
      },
    ],
    checklist: [
      '無地のクリーム色または薄いグレーの背景 — 明るい髪が白飛びして溶け込まないよう、真っ白すぎる背景は避けましょう。',
      '口を閉じた無表情であること。笑顔やしかめ面は不可です。',
      '眼鏡は必要不可欠な場合のみ可（反射や色付きレンズは不可）。',
      'デジタルでの美肌補正や赤目の塗りつぶしは不可です。',
    ],
    faqs: [
      {
        q: 'SnapIDのデジタル写真をGOV.UKに直接アップロードできますか？',
        a: 'はい。GOV.UKでは写真ブースのコードがなくても、お使いの端末からデジタル写真を直接アップロードできます。',
      },
      {
        q: 'なぜ英国では薄いグレーやクリーム色が推奨されるのですか？',
        a: 'HM Passport Officeは、顔の輪郭や明るい髪が背景からはっきり分かれるよう、無地の薄いグレーまたはクリーム色を推奨しています。',
      },
      {
        q: '英国の旅券写真はいつ撮ったものが必要ですか？',
        a: '直近1か月以内に撮ったものです。多くの国の6か月よりずっと厳しく、容姿が変わっていなくても新しいパスポートごとに新しい写真が必要です（GOV.UK、2026-12-26確認）。旧パスポートの写真は再利用しないでください。',
      },
      {
        q: 'デジタル写真のファイルサイズと加工のルールは？',
        a: '最低600×750 px、50 KBから10 MB、カラーで鮮明にピントが合い、コンピューターソフトで加工されていないことです。美肌フィルターやレタッチなしで書き出してください。最終判断はHM Passport Officeが行います。',
      },
    ],
  },
  'china-passport-visa-photo': {
    badge: 'パスポート・ビザ • 中国',
    shortTitle: '中国パスポート・ビザ写真 (33×48mm)',
    title: '中国パスポート・ビザ写真の規格ガイド（33×48mm）',
    excerpt: 'NIAとCOVAの厳しい要件：33×48mm印刷、354×472～420×560pxのデジタル写真、真っ白な背景、両耳が見える服装と濃い色の服が必要です。',
    readTime: '3分で読めます',
    specPill: '33×48mm • 白背景',
    specs: [
      { label: '印刷サイズ', value: '33 × 48 mm' },
      { label: 'デジタルピクセル', value: '354×472～420×560 px' },
      { label: '背景', value: '真っ白 (#FFFFFF)' },
      { label: 'ファイルサイズ', value: '40 KB – 120 KB JPEG' },
    ],
    steps: [
      {
        title: '中国パスポート／COVAビザのテンプレートを選ぶ',
        body: 'SnapIDが中国の領事館で求められる33×48 mmの比率、真っ白な背景、厳格なピクセル数とファイルサイズの範囲を正確に設定します。',
      },
      {
        title: '濃い色の服を着て、両耳を見せる',
        body: '白背景に白や淡い色のトップスは避けましょう。髪は両耳の後ろにまとめ、ネックレスやイヤリングは外します。',
      },
      {
        title: '1.5 mでワイヤレスリモコン撮影を使う',
        body: '目の高さで、正面から均一に光が当たるように撮影し、顎の下や鼻の下に影が出ないようにします。',
      },
      {
        title: '適合JPEGまたは4×6プリントシートで書き出す',
        body: 'SnapIDがCOVA／中国領事アプリのアップロード用にJPEGのサイズを自動調整し、紙の提出が必要な場合は4×6プリントシートも作成します。',
      },
    ],
    checklist: [
      '両耳と両眉がはっきり見えること。',
      '濃い色またはコントラストのある服を着ること — 白は不可です。',
      '眼鏡、帽子、目立つアクセサリーは不可です。',
      'COVAのオンライン申請ではJPEGのファイルサイズを40 KB～120 KBの範囲内に厳密に収めること。',
    ],
    faqs: [
      {
        q: '中国領事アプリで写真が却下されやすいのはなぜですか？',
        a: '多くは白いシャツが背景に溶け込む、耳が隠れる、影にムラがある、ファイルサイズが40–120 KBの範囲外といった理由です。SnapIDはこれらすべてを端末内でチェックします。',
      },
      {
        q: '中国パスポートと中国ビザで同じ写真を使えますか？',
        a: 'はい。どちらも33×48 mm、真っ白な背景という同じ規格です。',
      },
    ],
  },
  'canada-passport-photo': {
    badge: 'パスポート • カナダ',
    shortTitle: 'カナダパスポート写真 (50×70mm)',
    title: 'カナダパスポート・PR写真の規格ガイド（50×70mm）',
    excerpt: 'IRCCの寸法：50×70mm（2×2¾インチ）、頭頂から顎まで31–36mm、無地の白または明るい背景、厳格な無表情が必要です。',
    readTime: '3分で読めます',
    specPill: '50×70mm • 頭部31–36mm',
    specs: [
      { label: '印刷サイズ', value: '50 × 70 mm (2 × 2¾ in)' },
      { label: '頭部の高さ', value: '31–36 mm (頭頂から顎まで)' },
      { label: '背景', value: '無地の白 / 明るい色' },
      { label: 'DPI', value: '300 DPI以上' },
    ],
    steps: [
      {
        title: 'カナダパスポート／PR (50×70mm) を選ぶ',
        body: 'SnapIDが縦長の50×70 mmフレームを適用し、頭頂から顎までの長さをIRCCの31–36 mmの範囲に正確に合わせます。',
      },
      {
        title: '1.5 mで影ゼロで撮影する',
        body: 'カナダIRCCは耳の後ろや顎の下の影に特に厳しいことで知られています。明るい窓に向かい、壁から20 cm以上離れて立ちます。',
      },
      {
        title: '無表情と構図を確認する',
        body: 'SnapIDの適合チェックリストで、肩が中央にあるか、目が水平か、背景が綺麗な白かを確認します。',
      },
      {
        title: 'デジタルPRアップロード用または4×6プリントシートで書き出す',
        body: 'オンラインのPR／eTAポータルにはデジタルJPEGを使い、紙のパスポート申請では裏面にプロカメラマンのスタンプが必要かどうか確認します。',
      },
    ],
    checklist: [
      '頭頂から顎までの高さは厳密に31–36 mmであること。',
      '無表情で口を閉じ、笑顔は不可です。',
      '顔にも背景にも影のない、均一な明るさであること。',
      '注意：紙のカナダパスポート申請では裏面に撮影者の名前と日付のスタンプが必要です。オンラインのIRCCポータルではデジタルアップロードをそのまま受け付けます。',
    ],
    faqs: [
      {
        q: 'カナダPRのオンライン更新に自宅で撮った写真を使えますか？',
        a: 'はい。オンラインのPRカードや市民権ポータルでは、IRCCのピクセル数と明るさの規格を満たす50×70 mmのデジタル写真を受け付けています。',
      },
    ],
  },
  'japan-korea-passport-photo': {
    badge: 'パスポート • 日本・韓国',
    shortTitle: '日本・韓国パスポート (35×45mm)',
    title: '日本・韓国パスポート証明写真の公式規格（35×45mm）',
    excerpt: '頭頂から顎まで34±2mm、上部余白4±2mm、無地白背景。マイナポータル電子申請やプリントに対応。',
    readTime: '3分で読めます',
    specPill: '35×45mm • 300 DPI',
    specs: [
      { label: '印刷サイズ', value: '35 × 45 mm' },
      { label: '頭部の高さ', value: '32–36 mm (日本: 34±2 mm)' },
      { label: '背景', value: '無地の白 (#FFFFFF)' },
      { label: '上部余白', value: '頭の上 4±2 mm' },
    ],
    steps: [
      {
        title: '日本または韓国のパスポートテンプレートを選ぶ',
        body: 'SnapIDには日本用（頭部34±2 mm、上部余白4±2 mm）と韓国用（頭部32–36 mm、真っ白な背景）の専用テンプレートがあります。',
      },
      {
        title: '髪が目にかからないよう正面写真を撮る',
        body: '前髪で眉や目が隠れないようにし、1.5 mの距離で肩をカメラに対してまっすぐにします。',
      },
      {
        title: '髪の毛レベルで背景を綺麗にする',
        body: '自然な髪の輪郭を保ちながら、ムラのある壁の色を端末内で真っ白に差し替えます。',
      },
      {
        title: 'デジタルまたは4×6／L判プリントシートで書き出す',
        body: 'マイナポータル／Government24のオンライン申請用に保存するか、切り取りガイド付きの300 DPIシートを印刷します。',
      },
    ],
    checklist: [
      '頭部の高さ32–36 mm、髪の上に2–6 mmの余白があること。',
      '模様や色かぶりのない、無地の白い背景であること。',
      'カラーコンタクト、太いフレームの眼鏡、美肌フィルターは不可です。',
      '過去6か月以内に撮影した写真であること。',
    ],
    faqs: [
      {
        q: '日本と韓国のパスポート写真の寸法は同じですか？',
        a: 'どちらも35×45 mmで、頭部の高さ32–36 mmとほぼ同じです。ただし韓国は真っ白な背景を厳密に求める一方、日本は無地の明るい背景も認めています。',
      },
    ],
  },
  'passport-photo-validity': {
    badge: 'パスポート • 写真の有効期限',
    shortTitle: '証明写真の有効期限（6か月ルール）',
    title: '証明写真の有効期限は？各国の6か月ルール',
    excerpt: '多くの国では証明写真は6か月以内に撮影したものが必要で、英国は1か月以内です。SnapIDは6か月の有効期限を自動で追跡し、期限前にリマインドします。',
    readTime: '4分で読めます',
    specPill: '6か月ルール • 英国: 1か月',
    specs: [
      { label: '米国パスポート・ビザ', value: '過去6か月以内' },
      { label: '英国パスポート', value: '過去1か月以内' },
      { label: 'シェンゲンビザ', value: '6か月以内' },
      { label: '中国ビザ・DV抽選', value: '過去6か月以内' },
    ],
    steps: [
      {
        title: '写真に有効期限は印字されない — でも受付期間がある',
        body: 'どの機関も写真に有効期限を印字しません。代わりに申請ごとに撮影時期の期間が決まっています。米国務省はパスポート写真について「過去6か月以内に撮影したもの」が必要と定めており、同じ6か月ルールが米国のビザ（DS-160）写真にも適用されます。その期間を過ぎた写真はそのまま却下されるため、この期間が実質的な有効期限として働きます。',
      },
      {
        title: '国ごとの期間を確認する',
        body: '米国パスポートと米国ビザ：過去6か月以内（travel.state.gov）。シェンゲンビザ：EUビザコードに基づき6か月以内（チェコ外務省など加盟国のチェックリストにその文言で明記）。中国ビザ：過去6か月以内（中国大使館とCOVA申請で公開されている写真要件）。カナダパスポート：過去6か月以内で、撮影者がプリントの裏面に日付を記入します（canada.ca）。DV抽選：過去6か月以内 — 前年の応募写真を再利用すると応募資格を失います。英国は特に厳しく、GOV.UKでは「過去1か月以内に撮影した」写真が必要で、見た目が変わっていなくても新しいパスポートごとに毎回新しい写真が求められます。',
      },
      {
        title: '写真の有効期間とパスポートの有効期間は別物',
        body: '書類と写真では時計が別々に進みます。16歳以上で発行された米国パスポートは10年間有効（16歳未満は5年）ですが、更新時に提出する写真は過去6か月以内のものでなければならず、古いパスポートに印刷された10年前の写真は再利用できません。有効なパスポートがあっても古い写真が認められることはなく、新しい写真で期限切れ間近のパスポートが延びることもありません。',
      },
      {
        title: '見た目が変わったら早めに撮り直す',
        body: '6か月は上限であって保証ではありません。米国務省は、6か月以内であっても写真が現在の見た目を反映していない場合、大使館や領事館が新しい写真を求めると注意しています。大幅な髪型の変化、新しいひげ、大幅な体重変化は期間内でも撮り直す理由になりますし、子どもの顔はさらに早く変わります。',
      },
      {
        title: 'SnapIDに6か月の期間管理を任せる',
        body: 'SnapIDは6か月の有効期限を自動で追跡します。保存した写真ごとに有効期間が記録され、6か月の有効期限リマインダーが期限切れの写真を提出する前に知らせます。リマインダーが来たら、申請する書類の公式テンプレートで1分で撮り直せます。スタジオに行く必要も、ファイルの日付から推測する必要もありません。',
      },
    ],
    checklist: [
      '保存済みの写真を再利用する前に撮影日を確認しましょう — ほとんどの期間は6か月で閉じます。',
      '英国パスポートを申請する場合、期間は過去6か月ではなく過去1か月です。',
      '昨年のDV抽選の写真は絶対に再利用しないでください — 国務省により再利用した応募は資格を失います。',
      '期間内でも見た目が大きく変わったら早めに撮り直しましょう。',
      'SnapIDが6か月の有効期限を自動で追跡し、期限が切れる前にリマインドします。',
    ],
    faqs: [
      {
        q: '証明写真に有効期限はありますか？',
        a: '印字された有効期限はありませんが、受付期間が実質的に同じ役割を果たします。ほとんどの機関は過去6か月以内に撮影した写真のみを受け付け、英国は過去1か月以内のみです。期間を過ぎた写真は却下されるため、6か月を実質的な有効期限と考えてください。',
      },
      {
        q: '更新時に今のパスポートの写真を再利用できますか？',
        a: 'ほぼできません。米国パスポートは10年間有効ですが、更新用の写真は過去6か月以内に撮影したものでなければならないため、古いパスポートの写真は古すぎます。英国はさらに厳しく、GOV.UKでは見た目が変わっていなくても新しいパスポートごとに新しい写真が必要です。',
      },
      {
        q: '見た目が変わっていたら、5か月前の写真でも大丈夫ですか？',
        a: '必ずしも大丈夫ではありません。米国務省は、写真が現在の見た目を反映していない場合、6か月以内であっても大使館や領事館が新しい写真を求めるとしています。大きく変わった場合は撮り直してください。',
      },
      {
        q: 'SnapIDの有効期限トラッキングはどう働きますか？',
        a: 'SnapIDは保存した写真の6か月の有効期間を自動で追跡し、期間が切れる前にリマインドするので、うっかり古い写真を提出することがありません。時期が来たら、申請する書類の公式テンプレートでアプリ内から撮り直せます。',
      },
    ],
  },
  'schengen-visa-photo': {
    badge: 'ビザ • 欧州シェンゲン',
    shortTitle: 'シェンゲンビザ写真 (35×45mm)',
    title: '欧州シェンゲンビザ証明写真の公式ルール（35×45mm）',
    excerpt: 'フランス・ドイツ・イタリア・スペインなど29カ国共通のICAO規格を解説。',
    readTime: '3分で読めます',
    specPill: '35×45mm • 顔70–80%',
    specs: [
      { label: '印刷サイズ', value: '35 × 45 mm' },
      { label: '顔の割合', value: '70%–80% (32–36 mm)' },
      { label: '背景', value: '薄いグレー (#E0E0E0) / 白' },
      { label: '撮影時期', value: '6か月以内' },
    ],
    steps: [
      {
        title: 'SnapIDでシェンゲンビザ (35×45mm) を選ぶ',
        body: '1つのテンプレートでフランス、ドイツ、イタリア、スペイン、オランダ、スイスなど全29のシェンゲン加盟国に対応します。',
      },
      {
        title: '1.5 mの距離で真正面から撮影する',
        body: 'ワイヤレスリモコンシャッターを使えば、頭が完全に水平になり、レンズの歪みがゼロになります。',
      },
      {
        title: '顔の割合70%–80%を確認する',
        body: 'SnapIDが頭頂と顎の位置をICAOの生体認証ガイドラインに合わせ、端末内で薄いグレーまたは真っ白な背景に切り替えます。',
      },
      {
        title: '4×6シートに6–8枚印刷する',
        body: 'VFS GlobalやTLScontactのセンターでは同じ写真が2枚必要です（光沢またはマット）。4×6シートを印刷すれば$0.50未満で予備も用意できます。',
      },
    ],
    checklist: [
      '顔が縦の高さの70%–80%を占めること（32–36 mm）。',
      '無表情で、目を開けてレンズをまっすぐ見ること。',
      '影のない、無地の薄いグレーまたはオフホワイトの背景であること。',
      '高品質の写真用紙に300 DPIで高解像度印刷すること。',
    ],
    faqs: [
      {
        q: 'VFS GlobalやTLScontactは自宅で印刷した4×6シートを切り取った写真を受け付けますか？',
        a: 'はい。本物の写真用紙に300 DPIで印刷し、35×45 mmに綺麗に切り取ってあれば受け付けます — 普通のコピー用紙は不可です。',
      },
    ],
  },
  'us-visa-ds160-photo': {
    badge: 'ビザ • 米国 DS-160 / DS-260',
    shortTitle: '米国ビザ DS-160写真 (≤240 KB)',
    title: '米国ビザDS-160写真ガイド（600×600px・≤240 KB）',
    excerpt: 'CEACの厳しいDS-160写真バリデーターを一回で通過：1:1正方形、600×600～1200×1200px、240 KB未満のsRGB JPEG、真っ白な背景が必要です。',
    readTime: '3分で読めます',
    specPill: '600×600 px • ≤240 KB',
    specs: [
      { label: '寸法', value: '600×600 – 1200×1200 px' },
      { label: '最大ファイルサイズ', value: '240 KB (JPEG sRGB)' },
      { label: '背景', value: '真っ白 (#FFFFFF)' },
      { label: '目の高さ', value: '下から56%–69%' },
    ],
    steps: [
      {
        title: 'SnapIDで米国ビザDS-160を選ぶ',
        body: 'SnapIDが正方形1:1の切り抜き、目の高さの範囲（下から56%–69%）、厳格な≤240 KBのJPEG書き出し上限を設定します。',
      },
      {
        title: '眼鏡を外し、均一な昼光で撮影する',
        body: '眼鏡はすべて外し、壁から20 cm離れて立ち、CEACで却下の原因になる影の輪を取り除きます。',
      },
      {
        title: '端末内で適合チェックを実行する',
        body: '書き出す前に、頭部の割合、真っ白な背景、目へのシャープなピントを確認します。',
      },
      {
        title: '≤240 KBのJPEG＋任意で4×6プリントを書き出す',
        body: 'JPEGをCEACのDS-160フォームに直接アップロードし、必要に応じて大使館面接用の予備として2×2インチの印刷も用意します。',
      },
    ],
    checklist: [
      '600×600～1200×1200ピクセルの正方形1:1 JPEGであること。',
      'ファイルサイズは厳密に≤240 KB — SnapIDが画質を自動で最適化します。',
      '真っ白な背景で、眼鏡なし、影なしであること。',
      '領事館面接の予備として2×2インチの印刷を1–2枚持参すること。',
    ],
    faqs: [
      {
        q: 'CEACで「Photo failed quality standards: compression or background」と表示されたのはなぜですか？',
        a: '通常はファイルが240 KBを超えていた、圧縮しすぎていた、またはグレーの壁の影があったことが原因です。SnapIDは240 KBを少し下回るサイズで綺麗なsRGB JPEGを書き出します。',
      },
    ],
  },
  'green-card-dv-lottery-photo': {
    badge: '移民 • USCIS / DV',
    shortTitle: 'グリーンカード・DV抽選写真',
    title: '米国グリーンカード（I-485）・DV抽選写真チェックリスト',
    excerpt: 'DV抽選の自動失格を避ける：6か月以内の新しい写真、600×600px、≤240 KB、顔へのデジタル加工は一切なしで提出します。',
    readTime: '3分で読めます',
    specPill: '2×2インチ • ≤240 KB',
    specs: [
      { label: '寸法', value: '600 × 600 px (2 × 2 in)' },
      { label: '最大ファイルサイズ', value: '240 KB JPEG' },
      { label: '背景', value: '無地の白 (#FFFFFF)' },
      { label: '撮影時期', value: '新しいもの (< 6か月)' },
    ],
    steps: [
      {
        title: '米国グリーンカード／DV抽選テンプレートを選ぶ',
        body: '正確な600×600 pxの正方形寸法と50%–69%の頭部の高さが適用されます。',
      },
      {
        title: 'まったく新しい写真を撮る',
        body: '昨年のDV応募写真は絶対に再利用しないでください — 国務省は重複した写真を自動で失格にします。',
      },
      {
        title: '顔の特徴を100%そのまま保つ',
        body: 'SnapIDは美肌フィルターや顔を細くする加工を一切行わないため、生体認証での却下から応募を守ります。',
      },
      {
        title: 'デジタル書き出し＋6か月有効期限リマインダー',
        body: '≤240 KBのJPEGを保存し、SnapIDに6か月の有効期間を追跡させます。',
      },
    ],
    checklist: [
      '過去のDV抽選応募の写真は絶対に再利用しないこと。',
      '正確に600×600 px、240 KB未満のJPEGであること。',
      '眼鏡、帽子、顔へのデジタル補正は不可です。',
      '自然な頭と肩の構図で、無地の白い背景であること。',
    ],
    faqs: [
      {
        q: 'DV抽選では背景の差し替えは認められますか？',
        a: 'まずは無地の白または明るい壁の前で撮影するのが一番確実です。SnapIDではワンタップで元の背景と綺麗な白い切り抜きを切り替えられます。',
      },
    ],
  },
  'drivers-license-id-photo': {
    badge: '身分証 • カスタム寸法',
    shortTitle: '運転免許証・カスタムIDサイズ',
    title: '運転免許証・カスタム証明写真のサイズ設定ガイド',
    excerpt: '1×1インチ、25×35mm、30×40mm、または社員証や試験ポータル用の特定ピクセル数が必要ですか？SnapIDで任意の寸法とDPIを設定できます。',
    readTime: '2分で読めます',
    specPill: 'カスタム mm / インチ / px',
    specs: [
      { label: '単位', value: 'mm、インチ、または px' },
      { label: '解像度', value: 'カスタム (デフォルト 300 DPI)' },
      { label: '背景', value: '白、青、赤、グレー' },
      { label: '出力', value: 'デジタル + 4×6プリントシート' },
    ],
    steps: [
      {
        title: 'SnapIDでカスタムサイズを開く',
        body: '正確な幅、高さ、単位（mm、インチ、ピクセル）と目標DPIを入力します。',
      },
      {
        title: '撮影するか、既存のポートレートを取り込む',
        body: 'ワイヤレスリモコンシャッターを使うか、iPhoneのライブラリから既存のポートレートを選びます。',
      },
      {
        title: '必要な背景色を選ぶ',
        body: '髪の毛レベルの境界ブレンドで、真っ白、薄い青、赤、薄いグレーに切り替えます。',
      },
      {
        title: '単体ファイルまたはタイル状の4×6シートで書き出す',
        body: 'SnapIDが切り取りガイド付きで、4×6プリントシートに収まるだけのコピーを自動で並べます。',
      },
    ],
    checklist: [
      'mm、インチ、正確なピクセル寸法に対応しています。',
      '試験（IELTS、TOEFL、CPA）、学生証、社員証、国際運転免許証にも使えます。',
      '青、赤、白、グレーの背景に対応しています。',
      '100%オフライン — アップロードはゼロです。',
    ],
    faqs: [
      {
        q: '1×1インチ（25×25 mm）や1インチの中国ID写真（25×35 mm）は作れますか？',
        a: 'はい。組み込みテンプレートとカスタムのmm／インチ／px寸法の両方に対応し、赤と青の背景も選べます。',
      },
    ],
  },
  'cvs-walgreens-4x6-print': {
    badge: '印刷 • $16以上節約',
    shortTitle: '$0.50未満でCVS・Walgreens印刷',
    title: '$0.50未満でパスポート写真を印刷する方法',
    excerpt: '薬局のパスポート写真に$16.99–$17.99払うのはもう終わり。SnapIDで切り取りガイド付き300 DPIの4×6シートを書き出し、通常の4×6プリントを注文しましょう。',
    readTime: '3分で読めます',
    specPill: '4×6インチ • 1800×1200 px',
    specs: [
      { label: 'シートサイズ', value: '4 × 6インチ (10 × 15 cm)' },
      { label: '解像度', value: '1800 × 1200 px @ 300 DPI' },
      { label: '1シートあたりの枚数', value: '2～8枚' },
      { label: '一般的な費用', value: '1シート $0.18–$0.42' },
    ],
    steps: [
      {
        title: 'SnapIDで4×6プリントシートを書き出す',
        body: '適合チェックに合格したら、外側の切り取りガイドを有効にして4×6インチの印刷レイアウトを選び、写真アプリに保存します。',
      },
      {
        title: '通常の「4×6写真プリント」を注文する（「パスポート写真」ではない）',
        body: 'CVS、Walgreens、Walmartのアプリやキオスクを開き、通常の4×6プリント（Walmartで$0.18、Walgreensで$0.39、CVSで$0.42）を選んで保存したシートをアップロードします。',
      },
      {
        title: '自動切り抜きや縁なしズームが出たらオフにする',
        body: 'SnapIDの4×6レイアウトは300 DPIで正確な3:2の比率にすでになっているため、1:1の物理寸法が保たれます。',
      },
      {
        title: '外側の切り取りガイドに沿って綺麗に切る',
        body: 'ペーパートリマーや鋭いはさみで角の控えめなガイドに沿って切ると、正確なサイズの公式プリントが2–8枚得られます。',
      },
    ],
    checklist: [
      '光沢またはマットの写真用紙を選びましょう（どちらも米国とシェンゲンのルールで認められています）。',
      '必ず通常の4×6プリントを注文すること — 店内の$16.99–$17.99のパスポート写真サービスではありません。',
      'キオスクで「Fill / 自動補正」が無効になっているか確認すること。',
      '外側の十字ガイドに沿って丁寧に切り、最終的な写真にガイドが残らないようにすること。',
    ],
    faqs: [
      {
        q: '4×6プリントで正確に2×2インチの物理サイズになりますか？',
        a: 'はい。SnapIDは正確な300 DPI（6×4インチで1800×1200 px）で描画するため、2×2インチの各タイルは600×600 pxとなり、1:1の物理スケールで印刷されます。',
      },
    ],
  },
  'digital-vs-print-passport-photo': {
    badge: '印刷 • 判断ガイド',
    shortTitle: 'デジタル vs 4×6プリントシート',
    title: 'デジタルか印刷か：パスポート写真はどちらが必要？',
    excerpt: 'オンラインポータルには正確なピクセル数とKB上限が必要で、対面の更新には300 DPIの物理プリントが必要です。SnapIDは1回の撮影で両方を書き出します。',
    readTime: '2分で読めます',
    specPill: 'デジタル + プリント',
    specs: [
      { label: 'デジタル書き出し', value: 'sRGB JPEG / PNG' },
      { label: 'サイズ上限', value: '自動調整 (例: ≤240 KB)' },
      { label: 'プリント書き出し', value: '4×6インチ @ 300 DPI' },
      { label: '切り取りガイド', value: '外側の角の十字ガイド' },
    ],
    steps: [
      {
        title: '申請方法を確認する',
        body: 'オンライン更新（米国のオンラインパスポート、DS-160、GOV.UK、COVA）にはデジタルJPEGが1枚必要です。郵送やVFS／大使館への訪問には物理プリントが必要です。',
      },
      {
        title: 'SnapIDで1回撮影する',
        body: 'SnapIDがフル解像度のローカルマスターを保存するので、撮り直す必要はありません。',
      },
      {
        title: 'オンラインポータル用にデジタルで書き出す',
        body: '綺麗なEXIFメタデータ付きで、正確なピクセル寸法とファイルサイズ上限に自動で合わせます。',
      },
      {
        title: '予備として4×6プリントシートも書き出す',
        body: '面接時に担当官から物理的な予備を求められた場合に備え、4×6シートを写真アプリに残しておきます。',
      },
    ],
    checklist: [
      'デジタル：正確なピクセル幅／高さと厳格なKB上限。',
      'プリント：本物の写真用紙に300 DPI、普通のプリンター用紙は不可。',
      'どちらも同じSnapIDセッションから数秒で書き出せます。',
    ],
    faqs: [
      {
        q: '自宅のインクジェットプリンターでパスポート写真を印刷できますか？',
        a: '光沢／マットの写真用紙を使い、100%スケール（ページに合わせる拡大縮小なし）でのみ可能です。耐久性と色の正確さのためには、小売店の4×6写真プリント（$0.50未満）がおすすめです。',
      },
    ],
  },
  'wireless-remote-shutter': {
    badge: '撮影 • リモコン',
    shortTitle: '1.5m ワイヤレスリモコン撮影',
    title: '一人で綺麗に撮る：Wi-Fiワイヤレスリモコン撮影ガイド',
    excerpt: '別のスマホやPCのブラウザからリアルタイム確認・ピント合わせ・3秒タイマー撮影が可能。',
    readTime: '3分で読めます',
    specPill: 'ローカルWi-Fi • 2台目のアプリ不要',
    specs: [
      { label: '距離', value: 'カメラから1.5 m (5 ft)' },
      { label: '壁との間隔', value: '壁から20–50 cm' },
      { label: 'リモコン側', value: '任意のブラウザ (アプリ不要)' },
      { label: 'カウントダウン', value: '0秒 / 3秒 / 10秒シャッター' },
    ],
    steps: [
      {
        title: 'iPhoneを目の高さで1.5 m離して置く',
        body: 'よりシャープな背面カメラを使い、三脚、本棚、本の積み重ねの上にiPhoneを置きます。',
      },
      {
        title: 'SnapIDでリモートカメラを開き、QRコードを読み取る',
        body: '同じWi-Fiネットワーク上の2台目のスマホ、タブレット、PCで読み取ります。iPhone側でペアリングを承認します。',
      },
      {
        title: 'ライブで構図を確認し、タップでピントを合わせ、3秒タイマーを設定する',
        body: 'ブラウザで自分の姿をライブで見て、頭と肩の位置を確認し、顔をタップしてピントと露出を固定し、3秒カウントダウンを押してレンズをまっすぐ見ます。',
      },
      {
        title: 'サムネイルを確認して適合チェックへ進む',
        body: '写真はホストのiPhone内に非公開で残ります — ブラウザにダウンロードされたり、サーバーに送信されたりすることはありません。',
      },
    ],
    checklist: [
      '1.5 mで背面カメラを使うため、スタジオ品質の光学形状が得られます。',
      'iPhone、Android、iPad、Mac／Windowsのブラウザで動作します。',
      'ペアリングにはホストの明示的な承認が必要で、ローカルWi-Fi内でのみ完結します。',
      '3秒カウントダウンを使い、目がiPhoneのレンズをまっすぐ見るようにしましょう。',
    ],
    faqs: [
      {
        q: '2台目の端末にSnapIDをインストールする必要がありますか？',
        a: 'いいえ。リモコンコントローラーはローカルWi-Fi経由でSafari、Chrome、Edgeの中で直接動作します。',
      },
    ],
  },
  'avoid-passport-photo-rejection': {
    badge: '撮影 • 光学ガイド',
    shortTitle: '写真が却下される8つの理由',
    title: 'パスポート写真が却下される8つの理由と直し方',
    excerpt: '1.5mの距離ルール、20cmの壁との間隔、正面の窓光をマスターして、影、反射、頭の傾き、広角歪みを避けましょう。',
    readTime: '4分で読めます',
    specPill: '1.5mルール • 壁から20cm',
    specs: [
      { label: 'カメラ距離', value: '1.5 m (歪みを解消)' },
      { label: '壁との距離', value: '≥20 cm (影を解消)' },
      { label: '光源', value: '均一な正面の昼光' },
      { label: '頭の傾き', value: '±2°以内 (自動水平調整)' },
    ],
    steps: [
      {
        title: '対策1–2：距離（1.5 m）と壁との間隔（20 cm）',
        body: '腕の長さでの自撮りは鼻を大きく、耳を小さく見せます。壁にぴったり立って撮影すると頭の後ろに硬い暗い輪郭ができます。',
      },
      {
        title: '対策3–4：横からの影と頭上の反射',
        body: '窓に対して横向きではなく、明るい窓に真正面から向き、目のくぼみに影を作る強い天井のダウンライトは消します。',
      },
      {
        title: '対策5–6：眼鏡、前髪、服のコントラスト',
        body: '眼鏡を外し、前髪は眉や目にかからないように整え、白い背景に対して肩が目立つよう中間色または濃い色のシャツを着ます。',
      },
      {
        title: '対策7–8：表情とAI補正なし',
        body: '口を閉じたリラックスした無表情を保ち、美肌フィルターは絶対に使わないでください — SnapIDがシャープさ、姿勢、明るさを端末内でチェックします。',
      },
    ],
    checklist: [
      'カメラから1.5 m＋背面レンズ＝広角歪みゼロ。',
      '壁から20–50 cm＝柔らかく影のない背景。',
      '窓に真正面から向き、左右の頬に均一に光を当てましょう。',
      '書き出す前にSnapIDの適合チェックリストですべての緑チェックを確認すること。',
    ],
    faqs: [
      {
        q: '顔の強い横光の影をSnapIDで直せますか？',
        a: '顔の構造を変えずに半分影になった顔を正直に直せるソフトはありません。SnapIDは顔の明るさのムラを検出し、光の方を向いて撮り直すよう案内します。',
      },
    ],
  },
  'offline-privacy-background-removal': {
    badge: 'プライバシー • 端末内処理',
    shortTitle: 'クラウド送信ゼロの背景変更',
    title: '顔写真をクラウドに送らない：端末内での自然な背景透過',
    excerpt: 'Apple VisionとCore Imageにより、髪の毛の境界も美しく100%オフラインで背景を変更。',
    readTime: '3分で読めます',
    specPill: 'アップロード0バイト',
    specs: [
      { label: 'セグメンテーション', value: 'Apple Vision + Core Image' },
      { label: '境界の品質', value: 'ガイド付きフィルター + 色のにじみ除去' },
      { label: 'クラウドアップロード', value: '0バイト (100%オフライン)' },
      { label: 'アカウント', value: '不要' },
    ],
    steps: [
      {
        title: '生体認証写真のプライバシーが大切な理由',
        body: '高解像度の正面ポートレートは機密性の高い生体情報です。無料のWebツールはアップロードした画像を第三者のサーバーに保存することがよくあります。',
      },
      {
        title: 'SnapIDが端末内で髪の毛まで切り抜く仕組み',
        body: 'SnapIDはAppleの端末内人物セグメンテーションにガイド付き境界フィルターと色のにじみ除去を組み合わせ、細い髪の毛まで綺麗に保ちます。',
      },
      {
        title: '公式の単色または元の背景に切り替える',
        body: 'ワンタップで真っ白、薄いグレー、クリーム色、薄い青、赤、または元の背景に切り替えられます。',
      },
      {
        title: '6か月有効期限トラッキング付きのプライベートな端末内保管',
        body: '完成した写真は、写真アプリに保存するか共有するまで、端末内のプライベートなタスク保存領域に残ります。',
      },
    ],
    checklist: [
      '機内モードでも動作 — 編集も書き出しもインターネットは不要です。',
      'アカウント作成不要、ログイン不要、マイク許可も不要です。',
      '綺麗な切り抜きと元の背景をワンタップで切り替えられます。',
      '6か月の有効期限を自動でリマインドするので、古い写真を提出することがありません。',
    ],
    faqs: [
      {
        q: 'SnapIDにはApple Intelligenceや最新のiPhoneが必要ですか？',
        a: 'いいえ。SnapIDの端末内VisionとCore Imageのパイプラインは、iOS 16以降のすべてのiPhoneやiPadでスムーズに動作します。',
      },
    ],
  },
  'home-vs-cvs-passport-photo': {
    badge: '比較 • 費用と品質',
    shortTitle: 'SnapID vs CVS / Walgreens：費用比較',
    title: 'SnapIDで自宅撮影 vs CVS・Walgreensのパスポート写真',
    excerpt: '自宅でSnapIDを使って撮る場合と、店内で$16.99–$17.99払う場合で、費用、撮り直し、デジタルファイル、プライバシーを比較します。',
    readTime: '3分で読めます',
    specPill: '$0.50未満 vs $16.99以上',
    specs: [
      { label: 'CVS / Walgreens', value: '$16.99–$17.99 (プリント2枚のみ)' },
      { label: 'SnapID + 4×6', value: '$0.50未満のプリント + デジタル' },
      { label: '撮り直し', value: '自宅で無制限' },
      { label: '世界の規格', value: '270+規格 (100+か国)' },
    ],
    steps: [
      {
        title: '価格：1シート$0.50未満 vs 1人$16.99以上',
        body: '4人家族の場合、薬局のパスポート写真ブースでは70ドル近くかかります。SnapIDから4×6シートを印刷すれば合計で$2未満です。',
      },
      {
        title: 'デジタル＋プリントがセットで含まれる',
        body: '多くの薬局ではデジタルコピーに追加料金がかかるか、米国の2×2プリントしか提供しません。SnapIDは270+の世界の規格でデジタルと4×6シートの両方を書き出します。',
      },
      {
        title: 'ライブリモコンプレビューで無制限に撮り直し',
        body: 'カウンターの慌ただしい照明やぎこちない表情とは無縁です。すべての適合チェックが緑になるまで、1.5 mで何枚でも撮影できます。',
      },
      {
        title: '店内ブースが今でも向いている場合',
        body: '紙のカナダパスポート申請でプロカメラマンの物理的な裏面スタンプが必要な場合はスタジオへ。それ以外のほぼすべてのパスポートやビザでは、SnapID＋$0.50未満のプリントの方が速くて安いです。',
      },
    ],
    checklist: [
      '小売印刷で1人あたり$16以上節約できます。',
      '適合したデジタルアップロードと300 DPIの4×6プリントシートの両方が得られます。',
      '270+の国際テンプレート（米国の2×2だけではありません）。',
      '100%プライベートな端末内処理です。',
    ],
    faqs: [
      {
        q: '自宅で撮ったパスポート写真は法的に認められますか？',
        a: 'はい。米国務省、HM Passport Office（英国）、シェンゲン領事館、そしてほとんどの国では、公式のサイズ、明るさ、背景の規格を満たしていれば自宅で撮った写真を明示的に認めています。',
      },
    ],
  },
  'baby-passport-photo-at-home': {
    badge: '撮影 • 赤ちゃん・新生児',
    shortTitle: '自宅で赤ちゃんのパスポート写真',
    title: '赤ちゃんのパスポート写真を自宅で：白いシーツに寝かせる撮り方',
    excerpt: '赤ちゃんを真っ白なシーツに寝かせ、真上から撮影して公式の2×2インチに切り抜く方法。写真館不要、手やおしゃぶりは写さないのがポイントです。',
    readTime: '3分で読めます',
    specPill: '2×2 in • 白いシーツ',
    specs: [
      { label: 'プリントサイズ', value: '2 × 2インチ（51 × 51 mm）、大人と同じ' },
      { label: '頭の高さ', value: '1〜1⅜インチ（25–35 mm）、あごから頭頂まで' },
      { label: '背景', value: '無地の白またはオフホワイトのシーツ' },
      { label: '撮影時期', value: '直近6か月以内' },
    ],
    steps: [
      {
        title: '白いシーツを敷き、しわをすべて伸ばす',
        body: 'ベッドや床に無地の白またはオフホワイトのシーツを敷きます。米国国務省は、赤ちゃんは壁の前に立てないため、シーツに寝かせたり、チャイルドシートにシーツをかけたりして撮ることを認めています。シーツのしわや影は差し戻しの最大の原因なので、ピンと張ってください。',
      },
      {
        title: '機嫌のいいタイミングを選び、顔を隠すものを外す',
        body: '授乳と昼寝のあとが、赤ちゃんが落ち着いて目覚めている狙い目です。帽子やヘアバンド、おしゃぶりを外し、手・おもちゃ・自分の顔が写らないようにします。写真に写っていいのは赤ちゃんだけです。',
      },
      {
        title: '柔らかい窓の光で、真上から撮影する',
        body: 'スマホを赤ちゃんの顔の真上、腕の長さほど離して構え、直射日光を避けて窓の近くで撮ります。フラッシュは切って赤目と強い影を防ぎましょう。シーツの下に丸めたタオルを入れると頭が安定し、顔がカメラを向きやすくなります。',
      },
      {
        title: 'SnapIDで切り抜き・チェックして書き出す',
        body: '一番よく撮れた1枚をSnapIDで開き、申請国のパスポートテンプレート（例：米国パスポート2×2インチ）を選びます。顔の傾き補正、頭のサイズ調整（1〜1⅜インチ）、背景の整理を端末内で行えます。4×6プリントシートかデジタルJPEGを書き出せます。赤ちゃんが一度で協力してくれることは少ないので、何度でも撮り直してください。',
      },
    ],
    checklist: [
      '無地の白またはオフホワイト背景で、しわ・影・柄がない。',
      '顔全体が見える：おしゃぶり、帽子、手、おもちゃで隠れていない。',
      '頭が中央にあり、あごから頭頂まで1〜1⅜インチ（米国サイズ）。',
      '直近6か月以内に撮影——赤ちゃんはすぐ変わるので古い写真は使わない。',
    ],
    faqs: [
      {
        q: '赤ちゃんのパスポート写真は目を閉じていてもいいですか？',
        a: '乳児の場合、米国国務省は目が半分閉じていたり、完全に閉じていたりしても受け付けます（特に新生児）。開いているに越したことはありませんが、眠った新生児の写真が自動的に差し戻されることはありません。もう少し大きい子どもは両目を開ける必要があります。',
      },
      {
        q: '赤ちゃんを抱っこしてパスポート写真を撮ってもいいですか？',
        a: 'あなたの顔や手が写ってはいけません。白いシーツに寝かせるか、白いシーツをかけたチャイルドシートに座らせると、背景が無地になり、あなたも写り込みません。',
      },
      {
        q: '赤ちゃんのパスポート写真のサイズは大人と違いますか？',
        a: '同じです。米国の赤ちゃん用パスポート写真も2×2インチ（51×51 mm）で、頭の高さは1〜1⅜インチです。国によってサイズが異なるので、切り抜く前にSnapIDで合うテンプレートを選んでください。',
      },
    ],
  },
  'india-passport-photo-size': {
    badge: 'パスポート \u2022 インド',
    shortTitle: 'インドのパスポート写真サイズ',
    title: 'インドのパスポート写真サイズ：630\u00d7810 アップロードと2\u00d72インチ印刷',
    excerpt: '申請先で変わります：ICAOアップロードは630\u00d7810 px・顔が画面の80\u201385%・白背景、在外公館の印刷は2\u00d72インチ（51\u00d751 mm）、インド国内のPassport Seva Kendraでは窓口撮影で持参不要です。',
    readTime: '3分で読めます',
    specPill: '630\u00d7810 px \u2022 白背景',
    specs: [
      { label: 'デジタル提出', value: '630 \u00d7 810 px、顔は画面の80\u201385%' },
      { label: '在外印刷 / OCI / ビザ', value: '51 \u00d7 51 mm（2 \u00d7 2インチ）、頭部25\u201335 mm' },
      { label: '背景', value: '無地の白；濃い色の服' },
      { label: 'インド国内PSK', value: '窓口で撮影' },
    ],
    steps: [
      { title: 'まず申請先を確認——サイズは申請先で決まります', body: '2025年9月からパスポート申請にはICAO準拠写真が必要です：在外公館では630\u00d7810 px、顔が画面の80\u201385%、白背景の画像アップロードが求められます。一方、多くの在外公館やVFSのチェックリストでは印刷写真2\u00d72インチ（51\u00d751 mm）も求められ、OCIとインドビザの写真は51\u00d751 mmのままです。インド国内のPassport Seva Kendraでは窓口で撮影するため、大人は通常写真の持参が不要です。印刷前に申請先のチェックリストを必ず確認してください。' },
      { title: '白い壁の前で濃い色の服、眼鏡を外して撮影', body: '柔らかい窓の光に向かい、白い壁を背にして、濃い色のトップスを着てください。白や淡い服は背景に溶け込み、よくある却下理由です。眼鏡は外してください：ICAOガイドラインは反射を避けるため眼鏡を外すよう求めています。自然な表情、口を閉じ、両目を開けてカメラをまっすぐ見ます。頭の覆いは宗教上の理由のみ認められ、顔全体が見える必要があります。' },
      { title: 'SnapIDで正確なサイズに切り抜く', body: 'SnapIDで写真を開き、合うサイズ——アップロード用630\u00d7810 px、印刷用51\u00d751 mm——を内蔵テンプレートかカスタムmm/px寸法で選んでください。目の水平、顔の大きさ、背景の白への整えを端末上で行います。アップロードでは顔を大きく（80\u201385%）保ってください。顔が小さい写真はICAO審査の典型的な却下理由です。' },
      { title: '書き出したら提出前に最終確認', body: 'アップロード用JPEGか、印刷用4\u00d76レイアウトを書き出します。提出前に拡大して確認：顔や壁に影がない、反射がない、髪が目にかかっていない、背景が四隅まで均一に白い。少しでも気になれば、申請を賭けずに自宅で撮り直してください。' },
    ],
    checklist: [
      '申請先に合うサイズ：アップロード630\u00d7810 px、または在外/OCI/ビザ印刷51\u00d751 mm。',
      '無地の白背景、濃い色の服、影や模様なし。',
      '眼鏡を外し、自然な表情、口を閉じ、両目を開ける。',
      'アップロードは顔が80\u201385%；2\u00d72インチ印刷は頭部25\u201335 mm。',
    ],
    faqs: [
      { q: 'インドのパスポート写真は2\u00d72インチですか、35\u00d745 mmですか？', a: '申請先により両方あります。ICAOアップロードは630\u00d7810 pxの縦画像（35\u00d745 mm比率）、在外公館とOCI/ビザは2\u00d72インチ（51\u00d751 mm）印刷、インド国内の紙フォームでは35\u00d745 mmが使われてきました。申請先のチェックリストに従ってください。' },
      { q: 'インドのパスポート写真で眼鏡はかけられますか？', a: '外してください。Passport SevaのICAOガイドラインは反射を避けるため眼鏡を外すよう求めており、透明レンズでも目の上の反射は却下理由になります。' },
      { q: 'Passport Seva Kendraに写真を持参する必要がありますか？', a: '通常は不要です：インド国内のPSKや郵便局PSKでは、指紋と一緒に窓口で写真を撮影します。乳幼児など一部の区分は例外のため、予約案内を確認してください。' },
    ],
  },
  'vietnam-evisa-photo': {
    badge: 'ビザ • ベトナム eビザ',
    shortTitle: 'ベトナム eビザ写真（4×6 cm）',
    title: 'ベトナム eビザ写真：4×6 cm、JPG 2 MB未満',
    excerpt: '公式ポータル evisa.gov.vn の条件は一文です：最近の 4×6 cm 写真、JPG/JPEG で 2 MB未満、正面、帽子なし、眼鏡なし、正装、白背景。自宅で撮影して正しく切り取る手順を紹介します。',
    readTime: '3分で読めます',
    specPill: '4×6 cm • JPG <2 MB',
    specs: [
      { label: 'サイズ', value: '4 × 6 cm（40 × 60 mm、2:3 縦）' },
      { label: 'ファイル', value: 'JPG または JPEG、2 MB未満' },
      { label: '背景', value: '無地の白、影なし' },
      { label: '姿勢', value: '正面、帽子なし、眼鏡なし' },
    ],
    steps: [
      { title: '撮る前に公式条件を確認', body: 'ベトナム公式 eビザポータル evisa.gov.vn は、最近の 4×6 cm 画像を JPG または JPEG 形式・2 MB未満で、正面・帽子なし・眼鏡なし・正装・白背景で求めています。形に注意：4×6 cm は 2:3 の縦長で、35×45 mm のパスポート写真より細長く、アメリカの 2×2 インチ正方形とも違うので、それらの切り取りを流用しないでください。' },
      { title: '白い壁の前で、眼鏡を外して撮影', body: '柔らかい窓の光に向かい、白い壁を背にして、影が落ちないよう壁から少し離れて立ちます。眼鏡も帽子も外してください——ポータルはどちらも認めていません。白とコントラストのあるきちんとした服装で、口を閉じて自然な表情、両目を開けてカメラをまっすぐ見て、頭と肩を中央に置きます。' },
      { title: 'SnapID で 40×60 mm に切り取り JPG で書き出し', body: 'SnapID で写真を開き、カスタムサイズ 40×60 mm（または 600×900 px のような 2:3 のピクセルサイズ——ポータルはピクセルではなくセンチメートル表記なので、きれいな 2:3 ファイルで十分です）を設定します。目の水平と頭の中央合わせ、背景の白への整えを端末内で行い、デジタル JPG を1枚書き出します。アップロード前に 2 MB未満で拡張子が .jpg か .jpeg か確認してください。iPhone の HEIC は使えません。' },
      { title: '顔写真とパスポートのデータページをアップロード', body: '申請には2枚の画像が必要です：顔写真と、パスポートのデータページの鮮明な画像です。写真欄には 4×6 の顔写真を入れ、パスポートに印刷された写真の切り取りは使わないでください。ポータルが写真に警告を出したら、眼鏡、白くない・影のある背景、形の違い、2 MB超えといった定番の原因を直し、古い画像を加工し続けるより撮り直してアップロードしましょう。' },
    ],
    checklist: [
      '最近の写真、4×6 cm の形（40×60 mm、2:3 縦）、正方形ではない。',
      'JPG または JPEG で 2 MB未満——HEIC や PNG は不可。',
      '無地の白背景、影なし、白と対照的な正装。',
      '正面、口を閉じ、両目を開け、帽子も眼鏡もなし。',
    ],
    faqs: [
      { q: 'ベトナム eビザ写真はピクセルで何サイズですか？', a: 'ポータルは 4×6 cm と表記し、ピクセルサイズは公表していません。2:3 の縦長なので 600×900 px のようなファイルが合います。アップロードで実際に確認されるのは JPG/JPEG 形式と 2 MB未満というファイルサイズです。' },
      { q: 'ベトナム eビザ写真で眼鏡はかけられますか？', a: 'かけられません。公式案内は眼鏡なしと明記し例外も示していないので、度付き眼鏡も外してください。レンズの反射で目が隠れるのは、ポータルが写真を弾く定番の理由です。' },
      { q: 'パスポート写真をベトナム eビザに流用できますか？', a: '条件をすでに満たす場合のみです：最近の撮影、4×6 cm の形、白背景、眼鏡なし、2 MB未満の JPG。パスポートのデータページから切り取った画像や 2×2 インチ正方形は合いません。新しく撮り直しましょう。' },
    ],
  },
  'taiwan-passport-photo': {
    badge: 'パスポート • 台湾',
    shortTitle: '台湾パスポート写真（35×45 mm）',
    title: '台湾パスポート写真：35×45 mm、頭部 32–36 mm',
    excerpt: '領事事務局（BOCA）の規定：6か月以内に撮影した同じカラー写真2枚、35×45 mm、頭頂からあごまで32–36 mm、白背景、両耳が見えること。',
    readTime: '3分で読めます',
    specPill: '35×45 mm • 白背景',
    specs: [
      { label: 'プリントサイズ', value: '35 × 45 mm（3.5 × 4.5 cm、枠なし）' },
      { label: '頭部の高さ', value: '頭頂からあごまで32–36 mm（70–80%）' },
      { label: '背景', value: '無地の白、影なし' },
      { label: 'デジタルファイル', value: 'JPG/JPEG、413×531 px以上、5 MB以下' },
    ],
    steps: [
      {
        title: '撮影前にBOCAの正確な規定を確認する',
        body: '台湾外交部領事事務局（BOCA）は、6か月以内に撮影した同じカラー写真2枚を求めます。サイズは枠を除く幅35 mm×高さ45 mm、頭頂からあごまでは32–36 mm（写真の高さの約70–80%）、頭は中央、白背景です。米国の正方形2×2インチでも、中国本土の細長い33×48 mmでもないため、それらの切り取りは流用できません。',
      },
      {
        title: '目の高さ、顔から約1.2 m、白い壁の前で撮影する',
        body: 'BOCAはレンズを目の高さに合わせ、顔から約1.2 m（最低1 m）、均一な光で影や反射がないことを指定しています。近距離の自撮りは頭の比率を歪めます。カメラを正面から見て、自然な表情で口を閉じ、両目を開け、髪が眉や目にかからず、顔の両端と両耳が見えるようにします。眼鏡は反射・色付きレンズ・目を覆う太いフレームがなければ可、カラーコンタクトは不可です。',
      },
      {
        title: 'SnapIDで35×45 mmに切り取り、頭部の比率を確認する',
        body: '写真をSnapIDで開き、カスタムサイズ35×45 mmに設定して、頭頂からあごまでが32–36 mmに収まり、頭が中央で肩の上部が見えるよう調整します。実物どおりの容貌を保ってください。BOCAは合成・左右反転・加工した写真を認めていないため、本物の白い壁の前で撮り、美顔フィルターは使わず、自撮りを反転させないでください。アップロード用に413×531 px以上・5 MB以下のJPGを書き出すか、4×6プリントシートを高品質な写真用紙に印刷して35×45 mmに切ります。',
      },
      {
        title: '同じプリント2枚を提出——オンラインでも紙1枚は必要',
        body: '紙の申請には同じ写真2枚が必要です。BOCAまたは外交部の出先機関でオンライン予約システムを使う場合はJPGをアップロードできますが、個人のオンライン申請では、印刷される申請書が白黒のため、同じカラー写真1枚の添付が依然として必要です。不合格の場合は新しい紙の写真2枚を求められます。頭のサイズ、影、耳の隠れを直して撮り直し、加工を重ねないでください。',
      },
    ],
    checklist: [
      '6か月以内に撮影したカラー写真、同じものを2枚。',
      '枠なし35×45 mm、頭頂からあごまで32–36 mm、中央配置。',
      '無地の白背景、均一な光、影・反射・赤目なし。',
      '自然な表情、口を閉じ、両耳と顔の両端が見える。カラーコンタクト不可。',
    ],
    faqs: [
      {
        q: '台湾のパスポート写真で眼鏡はかけられますか？',
        a: 'はい。両目がはっきり見え、反射やまぶしさがなければ可能です。色付きレンズと太いフレームは避け、フレームが目の一部も覆わないようにしてください。カラーコンタクトは認められていません。',
      },
      {
        q: '米国の2×2インチや中国の33×48 mm写真を台湾に流用できますか？',
        a: 'できません。台湾の枠は35×45 mmで頭部は32–36 mmです。正方形の米国サイズや細長い中国サイズでは頭の比率が範囲外になるため、元の写真から切り取り直してください。',
      },
      {
        q: 'BOCAのオンラインアップロードにはどんなファイルが必要ですか？',
        a: 'RGBカラーのJPGまたはJPEG、幅413 px以上・高さ531 px以上、5 MB以下です。個人のオンライン申請でも同じカラー写真1枚の添付が必要です。',
      },
    ],
  },
  'singapore-passport-photo': {
    badge: 'パスポート • シンガポール',
    shortTitle: 'シンガポール旅券写真（400×514 px）',
    title: 'シンガポール旅券写真：ICA提出は400×514 px',
    excerpt: 'ICA e-Servicesへの提出は正確に400×514 px、3か月以内撮影、白背景。印刷は35×45 mm、マットまたは半マット紙。',
    readTime: '3分で読める',
    specPill: '400×514 px • 白背景',
    specs: [
      { label: 'オンライン提出', value: '正確に 400 × 514 px' },
      { label: '印刷サイズ', value: '35 × 45 mm、枠なし' },
      { label: '背景', value: '無地の白、影なし' },
      { label: '撮影時期', value: '直近3か月以内' },
    ],
    steps: [
      {
        title: '撮る前にICAの正確なサイズを確認',
        body: 'シンガポールの移民・検問局（ICA）は、e-Servicesで提出する写真を正確に400 × 514ピクセルと定めています。最低サイズではなく固定サイズです。紙申請用の印刷写真は幅35 mm・高さ45 mm、枠なし、マットまたは半マットの写真用紙。どちらも直近3か月以内に撮った新しいカラー写真で、白背景、ISOとICAOの仕様に沿う必要があります。',
      },
      {
        title: '自撮りは避け、誰かに撮ってもらうかリモートで',
        body: 'ICAは、スマホの自撮りは通常要件を満たさず申請が遅れるおそれがあるとして、ほかの人に撮ってもらうことを勧めています。実際の白い壁の前に立ち、均一な光の中で目線の高さにレンズを合わせ、自然な表情で口を閉じ両目を開けて、約1.5 m離れた2台目のスマホやブラウザからシャッターを切れば、近距離広角の歪みを避けられます。',
      },
      {
        title: '400×514 pxに切り抜き・縮小するだけ、加工しない',
        body: 'ICAはパスポートや身分証写真専用のスマホアプリの使用を勧め、デジタル写真のサイズ変更は認めていますが、顔立ちの変更やフィルターなど、それ以外の加工・美化は禁止しています。実際の白背景で撮り、美肌モードを切り、SnapIDでカスタムサイズ400×514 pxに設定して頭と肩を中央に置き、無加工で書き出してください。最終判断はICAが行います。',
      },
      {
        title: 'e-Servicesで提出、紙ならマット紙で印刷',
        body: 'オンラインでは400×514 pxのファイルをICA e-Servicesから提出します。形式はJPG、JPEG、HEIC、HEIF、PNGのいずれか、8 MB以下。紙で提出する場合は35×45 mmをマットまたは半マット（非反射）の写真用紙に印刷します。ICAに差し戻されたら、影、灰色がかった背景、自撮りの角度、3か月超えなど原因を直して撮り直してください。加工で直そうとしないことが大切です。',
      },
    ],
    checklist: [
      '直近3か月以内に撮った新しいカラー写真。',
      'オンライン提出は正確に400×514 px、印刷は枠なし35×45 mm。',
      '無地の白背景、均一な光、影や灰色の色かぶりなし。',
      'フィルター・レタッチなし、サイズ変更のみで素の姿。',
    ],
    faqs: [
      {
        q: 'シンガポールの旅券写真はスマホで撮れますか？',
        a: '撮れますが、近距離の自撮りは避けてください。ICAはパスポート写真専用アプリの使用と、ほかの人に撮ってもらうことを勧めています。自撮りは通常要件を満たさず、申請が遅れるおそれがあります。',
      },
      {
        q: '35×45 mmと400×514 pxは同じですか？',
        a: 'ほぼ同じですが比率がわずかに違います。e-Services提出用には正確に400×514 pxを書き出し、印刷用には35×45 mmを別に切り抜いてください。一方を引き伸ばして他方にしないでください。',
      },
      {
        q: 'ICA e-Services提出に必要なファイルは？',
        a: '正確に400×514ピクセル、JPG、JPEG、HEIC、HEIF、PNGのいずれか、8 MB以下、直近3か月以内撮影、白背景です（2026-12-26確認）。',
      },
    ],
  },
};

const KO_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: '여권 • 미국',
    shortTitle: '미국 여권 사진 (2×2 인치)',
    title: '집에서 찍는 미국 여권 사진 규격 가이드 (2×2 인치)',
    excerpt: '미국 국무부 공식 규격: 2×2 인치, 흰색 또는 미백색 배경, 안경 금지. 온라인 제출 및 4×6 인화 지원.',
    readTime: '3분 소요',
    specPill: '2×2 인치 • 300 DPI',
    specs: [
      { label: '인화 크기', value: '2 × 2 in (51 × 51 mm)' },
      { label: '디지털 크기', value: '600×600 ~ 1200×1200 px' },
      { label: '배경', value: '흰색 또는 미백색' },
      { label: '머리 길이', value: '1 ~ 1⅜ in (50%–69%)' },
    ],
    steps: [
      {
        title: 'SnapID에서 \'미국 여권 (2×2 인치)\' 선택하기',
        body: 'SnapID를 열고 공식 미국 여권 템플릿을 선택하세요. 1:1 비율, 300 DPI, 흰색 배경이 자동으로 설정됩니다.',
      },
      {
        title: '카메라에서 1.5 m, 벽에서 20 cm 떨어져 서기',
        body: '두 번째 휴대폰이나 노트북 브라우저로 SnapID 무선 원격 셔터를 사용하면 광각 셀카 왜곡과 벽 그림자를 피할 수 있습니다.',
      },
      {
        title: '눈 자동 정렬, 배경 교체, 규정 검사 실행하기',
        body: 'SnapID가 양쪽 눈동자의 수평을 맞추고 머리 길이를 화면의 50%–69%로 조정하며, 배경을 기기 안에서 깔끔하게 교체하고 조명과 안경 착용 여부까지 확인합니다.',
      },
      {
        title: '디지털 JPEG 또는 4×6 인화 시트로 내보내기',
        body: '온라인 갱신용으로는 JPEG 파일 하나로 저장하고, 인화가 필요하면 재단 표시가 있는 4×6 인치 시트로 내보내 CVS, Walgreens, Walmart에서 $0.50 미만으로 출력하세요.',
      },
    ],
    checklist: [
      '최근 6개월 이내에 촬영한 사진이어야 합니다 (SnapID가 6개월 만료일을 자동으로 추적합니다).',
      '안경 착용 금지 — 미국 국무부 규정에 따라 여권 사진에는 안경을 쓸 수 없습니다.',
      '양쪽 눈을 뜨고 정면을 바라본 무표정 또는 자연스러운 미소.',
      '귀 뒤에 짙은 그림자가 없는 순백색 또는 미백색 배경.',
    ],
    faqs: [
      {
        q: '미국 여권 사진에 안경을 써도 되나요?',
        a: '아니요. 2016년부터 미국 여권 사진에는 안경 착용이 허용되지 않으며, 서명된 의료 소견서가 있는 경우에만 예외가 인정됩니다.',
      },
      {
        q: '미국 여권 온라인 갱신에 필요한 파일 크기는 어떻게 되나요?',
        a: 'JPEG 형식, 1:1 정사각형 비율, 최소 600×600 픽셀입니다. (엄격한 ≤240 KB 제한은 DS-160 비자 업로드에 적용됩니다.) SnapID가 크기와 압축을 자동으로 맞춰줍니다.',
      },
      {
        q: "미국 여권 사진을 집에서 직접 찍을 수 있나요?",
        a: "네. 2026년 12월 24일에 확인한 미국 국무부 규정을 지키면 됩니다. 최근 6개월 이내 컬러 사진, 2×2인치, 머리 길이 1~1⅜인치, 단색 흰색 또는 미백색 배경, 안경 금지. SnapID 미국 템플릿이 구도와 검사를 돕지만 최종 판단은 국무부가 합니다.",
      },
      {
        q: "배경은 흰색과 미백색 중 무엇이 맞나요?",
        a: "둘 다 허용됩니다. 그림자, 무늬, 물건 없이 단색인 것이 중요합니다. SnapID 미국 템플릿은 단색 흰색으로 내보내므로 규정에 맞습니다. 무늬나 그림자가 있는 벽은 피하세요.",
      },
    ],
  },
  'uk-passport-photo': {
    badge: '여권 • 영국',
    shortTitle: '영국 여권 사진 (35×45 mm)',
    title: '영국 여권 사진 규격 총정리 (35×45 mm)',
    excerpt: 'HM Passport Office 규격: 35×45 mm 인화 또는 최소 600×750 px 디지털 파일, 크림색이나 연한 회색 배경, 입을 다문 무표정.',
    readTime: '3분 소요',
    specPill: '35×45 mm • 크림/회색',
    specs: [
      { label: '인화 크기', value: '35 × 45 mm' },
      { label: '디지털 최소 크기', value: '600 × 750 px (≥50 KB)' },
      { label: '배경', value: '크림 / 연한 회색 (#F0EDE8)' },
      { label: '머리 길이', value: '29–34 mm' },
    ],
    steps: [
      {
        title: '영국 여권 템플릿 선택하기',
        body: 'SnapID에서 영국 여권을 선택하면 35×45 mm 비율과 HMPO 규정에 맞는 연한 회색/크림색 배경이 적용됩니다.',
      },
      {
        title: '고른 조명으로 1.5 m 거리에서 정면 촬영하기',
        body: '부드러운 자연광이 들어오는 창가를 마주 보고, 벽에서 20 cm 떨어져 서서 입을 다물고 무표정을 유지하세요.',
      },
      {
        title: 'HMPO 구도와 배경 확인하기',
        body: 'SnapID가 머리 길이를 29~34 mm 사이로 맞추고 적목 현상, 빛 반사, 고르지 않은 그림자가 있는지 검사합니다.',
      },
      {
        title: '디지털 파일 또는 4×6 인화 시트로 내보내기',
        body: '고해상도 디지털 JPEG를 GOV.UK 온라인 신청에 바로 업로드하거나, 종이 신청 시에는 4×6 시트로 인화하세요.',
      },
    ],
    checklist: [
      '무늬 없는 크림색 또는 연한 회색 배경 — 밝은 머리카락이 묻힐 정도로 과하게 밝은 흰색은 피하세요.',
      '입을 다문 무표정, 웃거나 찡그린 표정은 안 됩니다.',
      '꼭 필요한 경우가 아니면 안경은 벗고, 착용 시에도 빛 반사나 색 렌즈는 절대 안 됩니다.',
      '디지털 뷰티 보정이나 적목 현상을 덧칠하는 수정은 금지입니다.',
    ],
    faqs: [
      {
        q: 'SnapID 디지털 사진을 GOV.UK에 바로 업로드할 수 있나요?',
        a: '네. GOV.UK에서는 사진 부스 코드 없이도 기기에서 디지털 사진을 바로 업로드할 수 있습니다.',
      },
      {
        q: '영국은 왜 연한 회색이나 크림색 배경을 권장하나요?',
        a: 'HM Passport Office는 얼굴 윤곽과 밝은 머리카락이 배경과 또렷하게 구분되도록 무늬 없는 연한 회색이나 크림색을 권장합니다.',
      },
      {
        q: '영국 여권 사진은 언제 찍은 것이어야 하나요?',
        a: '최근 1개월 이내에 찍은 사진이어야 합니다. 대부분의 나라가 허용하는 6개월보다 훨씬 엄격하고, 외모가 변하지 않았어도 새 여권마다 새 사진이 필요합니다(GOV.UK, 2026-12-26 확인). 옛 여권의 사진을 재사용하지 마세요.',
      },
      {
        q: '디지털 사진의 파일 크기와 보정 규칙은 무엇인가요?',
        a: '최소 600×750 px, 50 KB에서 10 MB 사이, 컬러이고 선명하게 초점이 맞아야 하며, 컴퓨터 소프트웨어로 수정되지 않아야 합니다. 뷰티 필터나 보정 없이 내보내세요. 최종 수락 여부는 HM Passport Office가 결정합니다.',
      },
    ],
  },
  'china-passport-visa-photo': {
    badge: '여권 및 비자 • 중국',
    shortTitle: '중국 여권·비자 사진 (33×48 mm)',
    title: '중국 여권·비자 사진 규격 (33×48 mm)',
    excerpt: 'NIA와 COVA의 엄격한 기준: 33×48 mm 인화, 354×472~420×560 px 디지털 파일, 순백색 배경, 양쪽 귀 노출과 어두운 옷차림.',
    readTime: '3분 소요',
    specPill: '33×48 mm • 흰색',
    specs: [
      { label: '인화 크기', value: '33 × 48 mm' },
      { label: '디지털 픽셀', value: '354×472 ~ 420×560 px' },
      { label: '배경', value: '순백색 (#FFFFFF)' },
      { label: '파일 크기', value: '40 KB – 120 KB JPEG' },
    ],
    steps: [
      {
        title: '중국 여권 / COVA 비자 템플릿 선택하기',
        body: 'SnapID가 중국 영사관에서 요구하는 정확한 33×48 mm 비율, 순백색 배경, 엄격한 픽셀·파일 크기 범위를 설정합니다.',
      },
      {
        title: '어두운 옷을 입고 양쪽 귀 드러내기',
        body: '흰색 배경에 흰색이나 옅은 색 상의는 피하세요. 머리카락을 양쪽 귀 뒤로 넘기고 목걸이나 귀걸이는 빼세요.',
      },
      {
        title: '1.5 m 거리에서 무선 원격 촬영하기',
        body: '눈높이에서 고른 정면 조명으로 촬영해 턱이나 코 아래에 그림자가 생기지 않게 하세요.',
      },
      {
        title: '규정에 맞는 JPEG 또는 4×6 인화 시트로 내보내기',
        body: 'SnapID가 COVA / 중국 영사 앱 업로드용으로 JPEG 크기를 자동 조정하고, 종이 사진이 필요하면 4×6 인화 시트도 만들어줍니다.',
      },
    ],
    checklist: [
      '양쪽 귀와 눈썹이 모두 또렷하게 보여야 합니다.',
      '어둡거나 대비되는 색의 옷을 입으세요 — 흰색은 절대 안 됩니다.',
      '안경, 모자, 눈에 보이는 장신구는 안 됩니다.',
      'COVA 온라인 양식용 JPEG 파일 크기는 반드시 40 KB에서 120 KB 사이여야 합니다.',
    ],
    faqs: [
      {
        q: '중국 영사 앱에서 사진이 자주 반려되는 이유는 뭔가요?',
        a: '흰 셔츠가 배경에 묻히거나, 귀가 가려졌거나, 그림자가 고르지 않거나, 파일 크기가 40–120 KB 범위를 벗어나는 경우가 대부분입니다. SnapID는 이 모든 항목을 기기 안에서 검사합니다.',
      },
      {
        q: '같은 사진을 중국 여권과 중국 비자에 모두 쓸 수 있나요?',
        a: '네, 둘 다 33×48 mm 순백색 배경 규격을 사용합니다.',
      },
    ],
  },
  'canada-passport-photo': {
    badge: '여권 • 캐나다',
    shortTitle: '캐나다 여권 사진 (50×70 mm)',
    title: '캐나다 여권·PR 사진 규격 (50×70 mm)',
    excerpt: 'IRCC 기준: 50×70 mm(2×2¾ 인치), 정수리부터 턱까지 31–36 mm, 무늬 없는 흰색이나 밝은 배경, 엄격한 무표정.',
    readTime: '3분 소요',
    specPill: '50×70 mm • 머리 31–36 mm',
    specs: [
      { label: '인화 크기', value: '50 × 70 mm (2 × 2¾ in)' },
      { label: '머리 길이', value: '31–36 mm (정수리부터 턱까지)' },
      { label: '배경', value: '무늬 없는 흰색 / 밝은색' },
      { label: 'DPI', value: '최소 300 DPI' },
    ],
    steps: [
      {
        title: '캐나다 여권 / PR (50×70 mm) 선택하기',
        body: 'SnapID가 더 긴 50×70 mm 프레임을 적용하고 정수리부터 턱까지의 길이를 IRCC 기준인 31–36 mm 범위에 정확히 맞춥니다.',
      },
      {
        title: '그림자 없이 1.5 m 거리에서 촬영하기',
        body: '캐나다 IRCC는 귀 뒤와 턱 아래 그림자에 특히 엄격하기로 유명합니다. 밝은 창을 마주 보고 벽에서 20 cm 이상 떨어져 서세요.',
      },
      {
        title: '무표정과 구도 확인하기',
        body: 'SnapID 규정 검사 목록으로 어깨가 중앙에 있는지, 눈 수평이 맞는지, 흰 배경이 깨끗한지 확인하세요.',
      },
      {
        title: '디지털 PR 업로드용 또는 4×6 인화 시트로 내보내기',
        body: '온라인 PR/eTA 포털에는 디지털 JPEG를 쓰고, 종이 여권 신청 시에는 사진 뒷면에 상업 사진관 도장이 필요한지 확인하세요.',
      },
    ],
    checklist: [
      '정수리부터 턱까지의 길이는 반드시 31–36 mm여야 합니다.',
      '무표정에 입을 다물고, 웃는 표정은 안 됩니다.',
      '고른 조명으로 얼굴과 배경 어디에도 그림자가 없어야 합니다.',
      '참고: 캐나다 종이 여권 신청은 사진 뒷면에 촬영자 이름·날짜 도장이 필요하지만, 온라인 IRCC 포털은 디지털 업로드를 바로 받습니다.',
    ],
    faqs: [
      {
        q: '캐나다 PR 온라인 갱신에 집에서 찍은 사진을 써도 되나요?',
        a: '네. 온라인 PR 카드와 시민권 포털은 IRCC 픽셀·조명 규격을 충족하는 50×70 mm 디지털 사진을 받습니다.',
      },
    ],
  },
  'japan-korea-passport-photo': {
    badge: '여권 • 한국·일본',
    shortTitle: '한국·일본 여권 사진 (35×45mm)',
    title: '한국·일본 여권 및 비자 사진 공식 규격 (35×45mm)',
    excerpt: '가로 35mm × 세로 45mm, 머리 길이 32~36mm, 순백색 배경. 정부24 온라인 신청 및 인화 완벽 대응.',
    readTime: '3분 소요',
    specPill: '35×45 mm • 300 DPI',
    specs: [
      { label: '인화 크기', value: '35 × 45 mm' },
      { label: '머리 길이', value: '32–36 mm (일본: 34±2 mm)' },
      { label: '배경', value: '순백색 (#FFFFFF)' },
      { label: '위쪽 여백', value: '머리 위 4±2 mm' },
    ],
    steps: [
      {
        title: '일본 또는 한국 여권 템플릿 선택하기',
        body: 'SnapID에는 일본 전용 템플릿(머리 길이 34±2 mm, 위쪽 여백 4±2 mm)과 한국 전용 템플릿(머리 길이 32–36 mm, 순백색 배경)이 따로 준비되어 있습니다.',
      },
      {
        title: '머리카락이 눈을 가리지 않게 정면 촬영하기',
        body: '앞머리가 눈썹이나 눈을 가리지 않게 하고, 1.5 m 거리에서 어깨를 카메라와 나란히 맞추세요.',
      },
      {
        title: '머리카락 경계까지 살리는 배경 정리 적용하기',
        body: '자연스러운 머리카락 경계는 그대로 두고, 고르지 않은 벽 색감만 기기 안에서 순백색으로 교체합니다.',
      },
      {
        title: '디지털 파일 또는 4×6 / L판 인화 시트로 내보내기',
        body: '온라인 MyNaPortal / 정부24 신청용으로 저장하거나, 재단 표시가 있는 300 DPI 시트로 인화하세요.',
      },
    ],
    checklist: [
      '머리 길이 32–36 mm, 머리카락 위 여백 2–6 mm.',
      '무늬나 색 번짐이 없는 순백색 배경.',
      '컬러 렌즈, 굵은 안경테, 뷰티 필터는 안 됩니다.',
      '최근 6개월 이내에 촬영한 사진.',
    ],
    faqs: [
      {
        q: '일본과 한국 여권 사진 크기가 완전히 같나요?',
        a: '둘 다 35×45 mm에 머리 길이 32–36 mm로 거의 같지만, 한국은 순백색 배경을 엄격히 요구하는 반면 일본은 무늬 없는 밝은 배경도 허용합니다.',
      },
    ],
  },
  'passport-photo-validity': {
    badge: '여권 • 사진 유효 기간',
    shortTitle: '증명사진 유효 기간 (6개월 규칙)',
    title: '증명사진 유효 기간은? 나라별 6개월 규칙',
    excerpt: '대부분의 나라는 최근 6개월 이내에 찍은 사진을 요구하고, 영국은 1개월 이내만 인정합니다. SnapID는 6개월 유효 기간을 자동으로 추적해 만료 전에 알려줍니다.',
    readTime: '4분 소요',
    specPill: '6개월 규칙 • 영국: 1개월',
    specs: [
      { label: '미국 여권 및 비자', value: '최근 6개월 이내' },
      { label: '영국 여권', value: '최근 1개월 이내' },
      { label: '솅겐 비자', value: '6개월 이내 촬영' },
      { label: '중국 비자 및 DV 로터리', value: '최근 6개월 이내' },
    ],
    steps: [
      {
        title: '사진에 유효 기간은 없지만, 인정되는 기간은 있습니다',
        body: '어떤 기관도 사진에 유효 기간을 찍어주지 않습니다. 대신 신청마다 촬영 시기 기준이 있습니다. 미국 국무부는 여권 사진이 \'최근 6개월 이내에 촬영한 것\'이어야 한다고 정하고 있고, 미국 비자(DS-160) 사진에도 같은 6개월 규칙이 적용됩니다. 이 기간을 넘긴 사진은 그냥 반려됩니다 — 사실상 유효 기간처럼 작동하는 셈입니다.',
      },
      {
        title: '나라별 인정 기간 정리',
        body: '미국 여권과 미국 비자: 최근 6개월 이내(travel.state.gov). 솅겐 비자: EU 비자 규정에 따라 6개월을 넘기지 않은 사진(체코 외교부 등 회원국 체크리스트에 그대로 명시). 중국 비자: 최근 6개월 이내(중국 대사관과 COVA 신청서에 게시된 사진 요건). 캐나다 여권: 최근 6개월 이내이며, 촬영자가 인화본 뒷면에 날짜를 적습니다(canada.ca). DV 로터리: 최근 6개월 이내 — 이전 연도 신청에 쓴 사진을 재사용하면 자격을 잃습니다. 영국은 가장 엄격한 예외로, GOV.UK는 \'최근 1개월 이내\'에 찍은 사진을 요구하고, 외모가 변하지 않았어도 새 여권을 만들 때마다 새 사진을 내야 합니다.',
      },
      {
        title: '사진 유효 기간과 여권 유효 기간은 다릅니다',
        body: '서류와 사진은 서로 다른 시계로 움직입니다. 16세 이상 미국 여권은 10년(16세 미만은 5년) 유효하지만, 갱신 때 내는 사진은 여전히 최근 6개월 이내 촬영분이어야 합니다 — 기존 여권에 인쇄된 10년 전 사진을 재사용할 수는 없습니다. 유효한 여권이 오래된 사진을 인정받게 해주지도 않고, 새 사진이 만료되는 여권의 기간을 늘려주지도 않습니다.',
      },
      {
        title: '외모가 변했다면 기간 안이라도 새로 찍으세요',
        body: '6개월은 상한선이지 보장 기간이 아닙니다. 미국 국무부는 사진이 현재 외모를 반영하지 못하면 6개월이 지나지 않았더라도 영사관에서 새 사진을 요구할 수 있다고 안내합니다. 큰 헤어스타일 변화, 새로 기른 수염, 눈에 띄는 체중 변화는 기간 안이라도 다시 찍어야 할 이유이며, 아이들 얼굴은 그보다 더 빨리 변합니다.',
      },
      {
        title: 'SnapID가 6개월 기간을 대신 챙겨줍니다',
        body: 'SnapID는 6개월 만료일을 자동으로 추적합니다. 저장한 사진마다 유효 기간이 함께 기록되고, 6개월 유효 기간 자동 알림이 오래된 사진을 제출하기 전에 미리 알려줍니다. 알림이 오면 해당 서류의 공식 템플릿으로 1분 만에 다시 찍으면 됩니다 — 사진관에 갈 필요도, 파일 날짜를 뒤질 필요도 없습니다.',
      },
    ],
    checklist: [
      '저장된 사진을 재사용하기 전에 촬영 날짜부터 확인하세요 — 대부분의 기간은 6개월에서 닫힙니다.',
      '영국 여권을 신청하시나요? 기준은 최근 6개월이 아니라 최근 1개월입니다.',
      '작년 DV 로터리 사진을 절대 재사용하지 마세요 — 국무부가 재사용 신청을 자격 없음으로 처리합니다.',
      '큰 외모 변화가 있었다면 6개월 기간 안이라도 일찍 다시 찍으세요.',
      'SnapID가 6개월 만료일을 자동으로 추적하고, 기간이 끝나기 전에 알림을 보냅니다.',
    ],
    faqs: [
      {
        q: '증명사진에도 유효 기간이 있나요?',
        a: '사진에 찍힌 유효 기간은 없지만, 인정 기간이 사실상 그 역할을 합니다. 대부분의 기관은 최근 6개월 이내에 찍은 사진만 받고, 영국은 최근 1개월 이내만 인정합니다. 기간을 넘긴 사진은 반려되니, 6개월을 실질적인 유효 기간으로 보세요.',
      },
      {
        q: '갱신할 때 지금 여권에 있는 사진을 재사용할 수 있나요?',
        a: '거의 불가능합니다. 미국 여권은 10년 유효하지만 갱신 사진은 최근 6개월 이내 촬영분이어야 하므로, 기존 여권의 사진은 너무 오래된 것입니다. 영국은 더 나아가 GOV.UK가 외모가 변하지 않았어도 새 여권마다 새 사진을 요구합니다.',
      },
      {
        q: '5개월 된 사진인데 지금 모습과 다르면 괜찮을까요?',
        a: '꼭 그렇지는 않습니다. 미국 국무부는 사진이 현재 외모를 반영하지 않으면 6개월이 안 된 사진이라도 대사관·영사관이 새 사진을 요구할 수 있다고 합니다. 눈에 띄게 변했다면 다시 찍으세요.',
      },
      {
        q: 'SnapID의 만료 추적은 어떻게 작동하나요?',
        a: 'SnapID는 저장한 사진의 6개월 유효 기간을 자동으로 추적하고 기간이 끝나기 전에 알려주므로, 실수로 오래된 사진을 제출할 일이 없습니다. 때가 되면 신청하려는 서류의 공식 템플릿으로 앱에서 바로 다시 찍으면 됩니다.',
      },
    ],
  },
  'schengen-visa-photo': {
    badge: '비자 • 유럽 솅겐',
    shortTitle: '솅겐 비자 사진 (35×45mm)',
    title: '유럽 솅겐 비자 사진 규정 총정리 (35×45mm)',
    excerpt: '프랑스·독일·이탈리아·스페인 등 29개국 공통 ICAO 규격과 70~80% 얼굴 비율 안내.',
    readTime: '3분 소요',
    specPill: '35×45 mm • 얼굴 70–80%',
    specs: [
      { label: '인화 크기', value: '35 × 45 mm' },
      { label: '얼굴 비율', value: '70%–80% (32–36 mm)' },
      { label: '배경', value: '연한 회색 (#E0E0E0) / 흰색' },
      { label: '촬영 시기', value: '6개월 이내' },
    ],
    steps: [
      {
        title: 'SnapID에서 솅겐 비자 (35×45 mm) 선택하기',
        body: '템플릿 하나로 프랑스, 독일, 이탈리아, 스페인, 네덜란드, 스위스를 비롯한 솅겐 회원국 29개국 전체에 대응합니다.',
      },
      {
        title: '1.5 m 거리에서 정면으로 촬영하기',
        body: '무선 원격 셔터를 쓰면 머리가 완전히 수평을 이루고 렌즈 왜곡 없이 찍을 수 있습니다.',
      },
      {
        title: '얼굴 비율 70%–80% 확인하기',
        body: 'SnapID가 정수리와 턱을 ICAO 생체 인식 기준에 맞춰 정렬하고, 배경을 기기 안에서 연한 회색이나 순백색으로 바꿔줍니다.',
      },
      {
        title: '4×6 시트에 6–8장 담아 인화하기',
        body: 'VFS Global과 TLScontact 센터는 동일한 광택/무광 인화본 2장을 요구합니다 — 4×6 시트로 인화하면 $0.50 미만으로 여분까지 준비할 수 있습니다.',
      },
    ],
    checklist: [
      '얼굴이 세로 높이의 70%–80%를 차지해야 합니다 (32–36 mm).',
      '무표정으로 양쪽 눈을 뜨고 렌즈를 똑바로 바라보세요.',
      '그림자가 전혀 없는 무늬 없는 연한 회색 또는 미백색 배경.',
      '좋은 인화지에 300 DPI 고해상도로 출력하세요.',
    ],
    faqs: [
      {
        q: 'VFS Global과 TLScontact에서 집에서 인화해 자른 4×6 사진을 받나요?',
        a: '네, 실제 인화지에 300 DPI로 출력하고 35×45 mm로 깔끔하게 재단한 사진이면 됩니다 — 일반 사무용 복사지는 절대 안 됩니다.',
      },
    ],
  },
  'us-visa-ds160-photo': {
    badge: '비자 • 미국 DS-160 / DS-260',
    shortTitle: '미국 비자 DS-160 사진 (≤240 KB)',
    title: '미국 비자 DS-160 사진 가이드 (600×600 px, ≤240 KB)',
    excerpt: '까다로운 CEAC DS-160 사진 검증을 한 번에 통과하세요: 1:1 정사각형, 600×600~1200×1200 px, 240 KB 이하 sRGB JPEG, 순백색 배경.',
    readTime: '3분 소요',
    specPill: '600×600 px • ≤240 KB',
    specs: [
      { label: '크기', value: '600×600 – 1200×1200 px' },
      { label: '최대 파일 크기', value: '240 KB (JPEG sRGB)' },
      { label: '배경', value: '순백색 (#FFFFFF)' },
      { label: '눈 높이', value: '아래에서 56%–69%' },
    ],
    steps: [
      {
        title: 'SnapID에서 미국 비자 DS-160 선택하기',
        body: 'SnapID가 1:1 정사각형 자르기, 눈 높이 범위(아래에서 56%–69%), 엄격한 ≤240 KB JPEG 내보내기 상한을 설정합니다.',
      },
      {
        title: '안경을 벗고 고른 자연광에서 촬영하기',
        body: '안경은 모두 벗고 벽에서 20 cm 떨어져 서세요. CEAC 반려 사유가 되는 그림자 번짐을 없앨 수 있습니다.',
      },
      {
        title: '기기 안에서 규정 검사 실행하기',
        body: '내보내기 전에 머리 비율, 순백색 배경, 눈에 초점이 또렷한지 확인하세요.',
      },
      {
        title: '≤240 KB JPEG 내보내기 + 선택 사항으로 4×6 인화',
        body: 'JPEG를 CEAC DS-160 양식에 바로 업로드하고, 원하면 대사관 인터뷰 대비용으로 2×2 인치 인화본도 준비하세요.',
      },
    ],
    checklist: [
      '600×600에서 1200×1200 픽셀 사이의 1:1 정사각형 JPEG.',
      '파일 크기는 반드시 ≤240 KB — SnapID가 화질을 자동으로 최적화합니다.',
      '순백색 배경, 안경 금지, 그림자 없음.',
      '영사관 인터뷰에 대비해 2×2 인치 인화본 1–2장을 여분으로 가져가세요.',
    ],
    faqs: [
      {
        q: 'CEAC에서 \'Photo failed quality standards: compression or background\'라고 뜨는 이유는 뭔가요?',
        a: '보통 파일이 240 KB를 넘었거나, 과하게 압축됐거나, 회색 벽 그림자가 남아 있기 때문입니다. SnapID는 240 KB 바로 아래로 맞춘 깨끗한 sRGB JPEG를 내보냅니다.',
      },
    ],
  },
  'green-card-dv-lottery-photo': {
    badge: '이민 • USCIS / DV',
    shortTitle: '영주권·DV 로터리 사진',
    title: '미국 영주권(I-485)·DV 로터리 사진 체크리스트',
    excerpt: 'DV 로터리 자동 실격을 피하세요: 6개월 이내 새 사진, 600×600 px, ≤240 KB, 얼굴 디지털 보정 금지.',
    readTime: '3분 소요',
    specPill: '2×2 인치 • ≤240 KB',
    specs: [
      { label: '크기', value: '600 × 600 px (2 × 2 in)' },
      { label: '최대 파일 크기', value: '240 KB JPEG' },
      { label: '배경', value: '순백색 (#FFFFFF)' },
      { label: '촬영 시기', value: '새로 촬영 (< 6개월)' },
    ],
    steps: [
      {
        title: '미국 영주권 / DV 로터리 템플릿 선택하기',
        body: '정확한 600×600 px 정사각형 크기와 머리 길이 50%–69%가 적용됩니다.',
      },
      {
        title: '완전히 새로운 사진 찍기',
        body: '작년 DV 신청 사진을 절대 재사용하지 마세요 — 국무부는 중복 사진을 자동으로 실격 처리합니다.',
      },
      {
        title: '얼굴 특징은 100% 그대로 유지하기',
        body: 'SnapID는 뷰티 필터나 얼굴 축소 보정을 절대 적용하지 않아, 생체 인식 반려로부터 신청을 지켜줍니다.',
      },
      {
        title: '디지털 파일 내보내기 + 6개월 만료 알림',
        body: '≤240 KB JPEG를 저장하고, SnapID가 6개월 유효 기간을 추적하게 하세요.',
      },
    ],
    checklist: [
      '이전 DV 로터리 신청에 쓴 사진을 절대 재사용하지 마세요.',
      '정확히 600×600 px, 240 KB 이하 JPEG.',
      '안경, 모자, 디지털 얼굴 보정 금지.',
      '자연스러운 머리와 어깨 구도의 순백색 배경.',
    ],
    faqs: [
      {
        q: 'DV 로터리에서 배경 교체가 허용되나요?',
        a: '처음부터 무늬 없는 흰색이나 밝은 벽 앞에서 찍는 것이 가장 좋습니다. SnapID에서는 한 번의 탭으로 원래 배경과 깨끗한 흰색 컷아웃을 오갈 수 있습니다.',
      },
    ],
  },
  'drivers-license-id-photo': {
    badge: '신분증 • 맞춤 크기',
    shortTitle: '운전면허증·맞춤 신분증 크기',
    title: '운전면허증·맞춤 신분증 사진 크기 설정하기',
    excerpt: '1×1 인치, 25×35 mm, 30×40 mm나 사원증·시험 포털용 특정 픽셀 크기가 필요하신가요? SnapID에서 원하는 크기와 DPI를 직접 설정하세요.',
    readTime: '2분 소요',
    specPill: '맞춤 mm / in / px',
    specs: [
      { label: '단위', value: 'mm, 인치, 또는 px' },
      { label: '해상도', value: '사용자 지정 (기본 300 DPI)' },
      { label: '배경', value: '흰색, 파란색, 빨간색, 회색' },
      { label: '출력', value: '디지털 + 4×6 인화 시트' },
    ],
    steps: [
      {
        title: 'SnapID에서 맞춤 크기 열기',
        body: '정확한 너비와 높이, 단위(mm, 인치, 픽셀), 목표 DPI를 입력하세요.',
      },
      {
        title: '촬영하거나 기존 인물 사진 가져오기',
        body: '무선 원격 셔터로 찍거나 iPhone 사진 보관함에 있는 인물 사진을 고르세요.',
      },
      {
        title: '필요한 배경색 선택하기',
        body: '머리카락 경계까지 자연스럽게 섞어 순백색, 연한 파란색, 빨간색, 연한 회색으로 바꿀 수 있습니다.',
      },
      {
        title: '파일 하나로 또는 4×6 시트로 내보내기',
        body: 'SnapID가 재단 표시와 함께 4×6 인화 시트에 들어가는 만큼 자동으로 배열해줍니다.',
      },
    ],
    checklist: [
      'mm, 인치, 정확한 픽셀 크기를 모두 지원합니다.',
      '시험(IELTS, TOEFL, CPA), 학생증, 사원증, 국제운전면허증 사진에 쓸 수 있습니다.',
      '파란색, 빨간색, 흰색, 회색 배경을 지원합니다.',
      '100% 오프라인 — 업로드가 전혀 없습니다.',
    ],
    faqs: [
      {
        q: '1×1 인치(25×25 mm)나 중국 신분증용 1인치 사진(25×35 mm)도 만들 수 있나요?',
        a: '네. 내장 템플릿과 mm/in/px 맞춤 크기를 모두 지원하며, 빨간색과 파란색 배경도 가능합니다.',
      },
    ],
  },
  'cvs-walgreens-4x6-print': {
    badge: '인화 • $16 이상 절약',
    shortTitle: 'CVS·Walgreens에서 $0.50 미만으로 인화',
    title: '여권 사진 인화, $0.50 미만으로 끝내기',
    excerpt: '약국 여권 사진에 $16.99–$17.99를 내지 마세요. SnapID에서 재단 표시가 있는 300 DPI 4×6 시트를 내보내 일반 4×6 인화로 주문하세요.',
    readTime: '3분 소요',
    specPill: '4×6 인치 • 1800×1200 px',
    specs: [
      { label: '용지 크기', value: '4 × 6 인치 (10 × 15 cm)' },
      { label: '해상도', value: '1800 × 1200 px @ 300 DPI' },
      { label: '장당 매수', value: '사진 2~8장' },
      { label: '일반적인 비용', value: '장당 $0.18–$0.42' },
    ],
    steps: [
      {
        title: 'SnapID에서 4×6 인화 시트 내보내기',
        body: '규정 검사를 통과한 뒤 바깥 재단 표시를 켠 4×6 인치 인화 레이아웃을 선택해 사진 앱에 저장하세요.',
      },
      {
        title: '일반 \'4×6 사진 인화\'로 주문하기 (\'여권 사진\' 말고)',
        body: 'CVS, Walgreens, Walmart 앱이나 키오스크에서 일반 4×6 인화(Walmart $0.18, Walgreens $0.39, CVS $0.42)를 선택하고 저장한 시트를 업로드하세요.',
      },
      {
        title: '자동 자르기나 테두리 없는 확대가 뜨면 끄기',
        body: 'SnapID의 4×6 레이아웃은 이미 300 DPI에서 정확한 3:2 비율이라 실제 크기가 1:1로 유지됩니다.',
      },
      {
        title: '바깥 재단 표시를 따라 깔끔하게 자르기',
        body: '종이 재단기나 날카로운 가위로 은은한 모서리 표시를 따라 자르면 정확한 크기의 공식 사진 2–8장이 완성됩니다.',
      },
    ],
    checklist: [
      '광택 또는 무광 인화지를 선택하세요 (미국과 솅겐 규정 모두 인정합니다).',
      '항상 일반 4×6 인화로 주문하세요 — 매장의 $16.99–$17.99 여권 사진 서비스가 아닙니다.',
      '키오스크에서 \'채우기 / 자동 보정\'이 꺼져 있는지 확인하세요.',
      '최종 사진에 표시가 남지 않도록 바깥 십자 표시를 따라 조심히 자르세요.',
    ],
    faqs: [
      {
        q: '4×6 인화에서도 정확히 2×2 인치 실제 크기가 나오나요?',
        a: '네. SnapID는 정확한 300 DPI(6×4 인치 기준 1800×1200 px)로 렌더링하므로, 2×2 인치 타일 하나하나가 600×600 px로 실제 크기와 1:1로 인화됩니다.',
      },
    ],
  },
  'digital-vs-print-passport-photo': {
    badge: '인화 • 선택 가이드',
    shortTitle: '디지털 vs 4×6 인화 시트',
    title: '디지털 vs 인화 여권 사진: 어떤 게 필요할까?',
    excerpt: '온라인 포털은 정확한 픽셀과 KB 제한을, 대면 갱신은 300 DPI 실물 인화를 요구합니다. SnapID는 한 번 촬영으로 둘 다 내보냅니다.',
    readTime: '2분 소요',
    specPill: '디지털 + 인화',
    specs: [
      { label: '디지털 내보내기', value: 'sRGB JPEG / PNG' },
      { label: '용량 제한', value: '자동 맞춤 (예: ≤240 KB)' },
      { label: '인화 내보내기', value: '4×6 인치 @ 300 DPI' },
      { label: '재단 가이드', value: '바깥 모서리 십자 표시' },
    ],
    steps: [
      {
        title: '신청 경로부터 확인하기',
        body: '온라인 갱신(미국 온라인 여권, DS-160, GOV.UK, COVA)은 디지털 JPEG 파일 하나가 필요합니다. 우편 접수나 VFS/대사관 방문은 실물 인화본이 필요합니다.',
      },
      {
        title: 'SnapID에서 한 번만 촬영하기',
        body: 'SnapID가 원본 해상도 마스터를 기기에 저장하므로 다시 찍을 필요가 없습니다.',
      },
      {
        title: '온라인 포털용으로 디지털 내보내기',
        body: '깔끔한 EXIF 메타데이터와 함께 정확한 픽셀 크기와 파일 크기 상한에 자동으로 맞춰줍니다.',
      },
      {
        title: '예비용으로 4×6 인화 시트 내보내기',
        body: '접수 자리에서 담당자가 실물 여분 사본을 요구할 경우에 대비해 4×6 시트를 사진 앱에 보관해두세요.',
      },
    ],
    checklist: [
      '디지털: 정확한 픽셀 너비·높이와 엄격한 KB 상한.',
      '인화: 일반 프린터 용지가 아닌 실제 인화지에 300 DPI로.',
      '둘 다 같은 SnapID 촬영에서 몇 초 만에 내보낼 수 있습니다.',
    ],
    faqs: [
      {
        q: '집 잉크젯 프린터로 여권 사진을 인화해도 되나요?',
        a: '광택/무광 인화지를 쓰고 100% 배율(페이지에 맞춤 확대·축소 없이)로 인쇄할 때만 가능합니다. 내구성과 색 정확도를 생각하면 소매점 4×6 사진 인화($0.50 미만)가 더 좋습니다.',
      },
    ],
  },
  'wireless-remote-shutter': {
    badge: '촬영 • 무선 셔터',
    shortTitle: '1.5m 혼자 찍는 원격 셔터',
    title: '혼자서도 스튜디오처럼: Wi-Fi 무선 원격 카메라 가이드',
    excerpt: '별도 앱 설치 없이 다른 기기 브라우저로 QR 스캔해 1.5m 거리에서 실시간 확인 및 촬영.',
    readTime: '3분 소요',
    specPill: '로컬 Wi-Fi • 두 번째 앱 불필요',
    specs: [
      { label: '거리', value: '카메라에서 1.5 m (5 ft)' },
      { label: '벽과의 간격', value: '벽에서 20–50 cm' },
      { label: '원격 기기', value: '모든 브라우저 (앱 불필요)' },
      { label: '카운트다운', value: '0초 / 3초 / 10초 셔터' },
    ],
    steps: [
      {
        title: 'iPhone을 눈높이에 맞춰 1.5 m 거리에 두기',
        body: '더 선명한 후면 카메라를 쓰도록 삼각대, 책장, 책 더미 위에 iPhone을 올려두세요.',
      },
      {
        title: 'SnapID에서 원격 카메라를 열고 QR 코드 스캔하기',
        body: '같은 Wi-Fi 네트워크에 있는 두 번째 휴대폰, 태블릿, 노트북으로 스캔하세요. iPhone에서 페어링을 승인하면 됩니다.',
      },
      {
        title: '실시간 구도를 확인하고, 탭해 초점을 맞춘 뒤 3초 타이머 설정하기',
        body: '브라우저에서 실시간으로 모습을 확인하고 머리와 어깨 정렬을 점검한 뒤, 얼굴을 탭해 초점·노출을 고정하고 3초 카운트다운을 눌러 렌즈를 똑바로 바라보세요.',
      },
      {
        title: '미리보기를 확인하고 규정 검사로 넘어가기',
        body: '사진은 호스트 iPhone에만 비공개로 남습니다 — 브라우저에 다운로드되거나 어떤 서버로도 전송되지 않습니다.',
      },
    ],
    checklist: [
      '후면 카메라와 1.5 m 거리로 스튜디오급 광학 구도를 만듭니다.',
      'iPhone, Android, iPad, Mac/Windows 브라우저 어디서든 작동합니다.',
      '페어링에는 호스트의 명시적 승인이 필요하고, 로컬 Wi-Fi 안에서만 엄격히 이루어집니다.',
      '3초 카운트다운을 쓰면 눈이 iPhone 렌즈를 똑바로 바라보게 됩니다.',
    ],
    faqs: [
      {
        q: '두 번째 기기에도 SnapID를 설치해야 하나요?',
        a: '아니요. 원격 컨트롤러는 로컬 Wi-Fi를 통해 Safari, Chrome, Edge 브라우저 안에서 바로 실행됩니다.',
      },
    ],
  },
  'avoid-passport-photo-rejection': {
    badge: '촬영 • 광학 가이드',
    shortTitle: '사진이 반려되는 8가지 이유',
    title: '여권 사진이 반려되는 8가지 이유와 해결법',
    excerpt: '1.5 m 거리 규칙, 벽에서 20 cm 간격, 정면 창가 조명을 익혀 그림자와 반사, 기울어진 머리와 광각 왜곡을 피하세요.',
    readTime: '4분 소요',
    specPill: '1.5 m 규칙 • 벽에서 20 cm',
    specs: [
      { label: '카메라 거리', value: '1.5 m (왜곡 방지)' },
      { label: '벽과의 거리', value: '≥20 cm (그림자 방지)' },
      { label: '광원', value: '고른 정면 자연광' },
      { label: '머리 기울기', value: '±2° 이내 (자동 수평)' },
    ],
    steps: [
      {
        title: '해결 1–2: 거리(1.5 m)와 벽 간격(20 cm)',
        body: '팔 길이 셀카는 코를 키우고 귀를 작게 만들고, 벽에 딱 붙어 서면 머리 뒤에 짙고 어두운 윤곽 그림자가 생깁니다.',
      },
      {
        title: '해결 3–4: 측면 그림자와 천장 조명 반사',
        body: '밝은 창을 옆이 아닌 정면으로 마주 보고 서고, 눈가에 그림자를 만드는 강한 천장 다운라이트는 끄세요.',
      },
      {
        title: '해결 5–6: 안경, 앞머리, 옷 색상 대비',
        body: '안경은 벗고, 앞머리는 눈썹과 눈을 가리지 않게 넘기고, 흰 배경에서 어깨가 또렷하게 드러나도록 중간 톤이나 어두운 셔츠를 입으세요.',
      },
      {
        title: '해결 7–8: 표정과 AI 보정 금지',
        body: '입을 다문 편안한 무표정을 유지하고 뷰티 필터는 절대 쓰지 마세요 — SnapID가 선명도, 자세, 조명을 기기 안에서 검사합니다.',
      },
    ],
    checklist: [
      '카메라에서 1.5 m + 후면 렌즈 = 광각 왜곡 제로.',
      '벽에서 20–50 cm = 부드럽고 그림자 없는 배경.',
      '창을 정면으로 마주 보면 양쪽 볼에 고른 조명이 들어옵니다.',
      '내보내기 전에 SnapID 규정 체크리스트의 초록 체크를 모두 확인하세요.',
    ],
    faqs: [
      {
        q: '얼굴에 강한 측면 조명 그림자가 있으면 SnapID가 고쳐줄 수 있나요?',
        a: '어떤 소프트웨어도 얼굴 구조를 바꾸지 않고는 반쪽 그림자가 진 얼굴을 솔직하게 고칠 수 없습니다. SnapID는 고르지 않은 얼굴 조명을 감지하고, 빛 쪽으로 돌아서서 다시 찍도록 안내합니다.',
      },
    ],
  },
  'offline-privacy-background-removal': {
    badge: '개인정보 • 온디바이스',
    shortTitle: '업로드 없는 배경 교체',
    title: '클라우드 업로드 0바이트: 온디바이스 정밀 배경 교체',
    excerpt: 'Apple Vision과 Core Image로 기기 내에서만 처리해 민감한 얼굴 사진 유출을 원천 차단합니다.',
    readTime: '3분 소요',
    specPill: '업로드 0바이트',
    specs: [
      { label: '인물 분리', value: 'Apple Vision + Core Image' },
      { label: '가장자리 품질', value: '가이디드 필터 + 색상 번짐 제거' },
      { label: '클라우드 업로드', value: '0바이트 (100% 오프라인)' },
      { label: '계정', value: '필요 없음' },
    ],
    steps: [
      {
        title: '생체 정보 사진의 개인정보가 중요한 이유',
        body: '고해상도 정면 인물 사진은 민감한 생체 정보입니다. 무료 웹 도구는 업로드된 사진을 제3자 서버에 저장하는 경우가 많습니다.',
      },
      {
        title: 'SnapID가 기기 안에서 머리카락까지 잘라내는 방식',
        body: 'SnapID는 Apple의 온디바이스 인물 분리에 가이디드 가장자리 필터와 색상 번짐 제거를 더해 가는 머리카락까지 깔끔하게 살려냅니다.',
      },
      {
        title: '공식 단색 배경이나 원래 배경으로 전환하기',
        body: '한 번의 탭으로 순백색, 연한 회색, 크림색, 연한 파란색, 빨간색, 또는 원래 배경 사이를 오갈 수 있습니다.',
      },
      {
        title: '6개월 만료 추적이 있는 비공개 로컬 보관함',
        body: '완성된 사진은 사진 앱에 저장하거나 공유하겠다고 직접 선택하기 전까지 기기 안의 비공개 작업 저장소에만 남습니다.',
      },
    ],
    checklist: [
      '비행기 모드에서도 작동 — 편집과 내보내기에 인터넷이 전혀 필요 없습니다.',
      '계정 생성도, 로그인도, 마이크 권한도 필요 없습니다.',
      '한 번의 탭으로 깨끗한 컷아웃과 원래 배경을 오갈 수 있습니다.',
      '6개월 유효 기간 자동 알림으로 오래된 사진을 제출할 일이 없습니다.',
    ],
    faqs: [
      {
        q: 'SnapID를 쓰려면 Apple Intelligence나 최신 iPhone이 필요한가요?',
        a: '아니요. SnapID의 온디바이스 Vision과 Core Image 파이프라인은 iOS 16 이상을 쓰는 모든 iPhone과 iPad에서 부드럽게 돌아갑니다.',
      },
    ],
  },
  'home-vs-cvs-passport-photo': {
    badge: '비교 • 비용과 품질',
    shortTitle: 'SnapID vs CVS / Walgreens: 비용 비교',
    title: '집에서 SnapID vs CVS·Walgreens 여권 사진',
    excerpt: '집에서 SnapID로 찍는 것과 매장에서 $16.99–$17.99를 내는 것의 비용, 재촬영, 디지털 파일, 개인정보 보호를 비교합니다.',
    readTime: '3분 소요',
    specPill: '$0.50 미만 vs $16.99+',
    specs: [
      { label: 'CVS / Walgreens', value: '$16.99–$17.99 (인화 2장만)' },
      { label: 'SnapID + 4×6', value: '$0.50 미만 인화 + 디지털' },
      { label: '재촬영', value: '집에서 무제한' },
      { label: '전 세계 규격', value: '270+개 규격 (100+개국)' },
    ],
    steps: [
      {
        title: '가격: 장당 $0.50 미만 vs 1인당 $16.99 이상',
        body: '4인 가족이라면 약국 여권 사진 부스 비용이 거의 $70에 달합니다. SnapID에서 4×6 시트를 인화하면 총 $2 미만으로 끝납니다.',
      },
      {
        title: '디지털 + 인화를 함께 제공',
        body: '많은 약국은 디지털 사본에 추가 요금을 받거나 미국 2×2 인화본만 제공합니다. SnapID는 전 세계 270+ 규격에 대해 디지털과 4×6 시트를 모두 내보냅니다.',
      },
      {
        title: '실시간 원격 미리보기로 무제한 재촬영',
        body: '서두르는 카운터 조명이나 어색한 표정 걱정 없이, 1.5 m 거리에서 모든 규정 검사가 초록색이 될 때까지 원하는 만큼 찍을 수 있습니다.',
      },
      {
        title: '그래도 매장 부스가 나은 경우',
        body: '캐나다 종이 여권 신청처럼 상업 사진관의 실물 뒷면 도장이 필요하면 스튜디오에 가세요. 그 외 거의 모든 여권과 비자에서는 SnapID + $0.50 미만 인화가 더 빠르고 저렴합니다.',
      },
    ],
    checklist: [
      '1인당 소매 인화비 $16 이상을 아끼세요.',
      '규정에 맞는 디지털 업로드 파일과 300 DPI 4×6 인화 시트를 함께 받으세요.',
      '270+ 국제 템플릿 (미국 2×2만이 아닙니다).',
      '100% 비공개 온디바이스 처리.',
    ],
    faqs: [
      {
        q: '집에서 찍은 여권 사진도 법적으로 인정되나요?',
        a: '네. 미국 국무부, HM Passport Office(영국), 솅겐 영사관과 대부분의 나라가 공식 크기·조명·배경 규격을 충족하는 한 집에서 찍은 사진을 명시적으로 인정합니다.',
      },
    ],
  },
  'baby-passport-photo-at-home': {
    badge: '촬영 • 아기·신생아',
    shortTitle: '집에서 아기 여권사진 찍기',
    title: '집에서 아기 여권사진 찍기: 흰 시트에 눕혀 찍는 방법',
    excerpt: '아기를 새하얀 시트에 눕히고 바로 위에서 촬영한 뒤 공식 2×2인치 크기로 자르는 방법. 사진관 없이, 손이나 공갈젖꼭지는 화면에 넣지 않는 것이 핵심입니다.',
    readTime: '3분 읽기',
    specPill: '2×2 in • 흰 시트',
    specs: [
      { label: '인쇄 크기', value: '2 × 2인치(51 × 51 mm), 성인과 동일' },
      { label: '머리 높이', value: '1~1⅜인치(25–35 mm), 턱부터 정수리까지' },
      { label: '배경', value: '무늬 없는 흰색 또는 오프화이트 시트' },
      { label: '촬영 시기', value: '최근 6개월 이내' },
    ],
    steps: [
      {
        title: '흰 시트를 깔고 주름을 모두 펴기',
        body: '침대나 바닥에 무늬 없는 흰색 또는 오프화이트 시트를 깝니다. 미국 국무부는 아기가 벽 앞에 설 수 없으므로 시트에 눕히거나 카시트에 시트를 덮어 찍는 것을 허용합니다. 시트의 주름과 그림자는 반려의 가장 큰 원인이니 팽팽하게 당겨 주세요.',
      },
      {
        title: '컨디션 좋은 때를 골라 얼굴을 가리는 것 치우기',
        body: '수유와 낮잠 직후가 아기가 차분하고 깨어 있는 최적의 시간입니다. 모자와 머리띠, 공갈젖꼭지를 빼고 손·장난감·내 얼굴이 화면에 들어가지 않게 하세요. 사진 속에는 아기만 있어야 합니다.',
      },
      {
        title: '부드러운 창가 빛에서 바로 위에서 촬영하기',
        body: '휴대폰을 아기 얼굴 바로 위, 팔 길이 정도 떨어뜨려 들고 직사광선을 피해 창가에서 찍습니다. 플래시는 꺼서 적목과 강한 그림자를 막으세요. 시트 아래에 돌돌 만 수건을 넣으면 머리가 안정되어 얼굴이 카메라를 향하기 쉽습니다.',
      },
      {
        title: 'SnapID에서 자르고 확인한 뒤 내보내기',
        body: '가장 잘 나온 사진을 SnapID에서 열고 신청 국가의 여권 템플릿(예: 미국 여권 2×2인치)을 선택하세요. 얼굴 기울기 보정, 머리 크기 조정(1~1⅜인치), 배경 정리를 기기 안에서 처리합니다. 4×6 인쇄 시트나 디지털 JPEG로 내보낼 수 있습니다. 아기가 한 번에 협조하는 경우는 드무니 몇 번이고 다시 찍으세요.',
      },
    ],
    checklist: [
      '무늬 없는 흰색 또는 오프화이트 배경, 주름·그림자·무늬 없음.',
      '얼굴 전체가 보임: 공갈젖꼭지, 모자, 손, 장난감으로 가려지지 않음.',
      '머리가 중앙에 있고 턱부터 정수리까지 1~1⅜인치(미국 크기).',
      '최근 6개월 이내 촬영 — 아기는 금방 변하니 오래된 사진은 쓰지 않기.',
    ],
    faqs: [
      {
        q: '아기 여권사진은 눈을 감고 있어도 되나요?',
        a: '영아의 경우 미국 국무부는 눈이 반쯤 감겼거나 완전히 감긴 사진도 받아줍니다(특히 신생아). 눈을 뜨고 있으면 더 좋지만, 잠든 신생아 사진이 자동으로 반려되지는 않습니다. 더 큰 아이는 두 눈을 모두 떠야 합니다.',
      },
      {
        q: '아기를 안고 여권사진을 찍어도 되나요?',
        a: '내 얼굴과 손이 사진에 나오면 안 됩니다. 흰 시트에 눕히거나 흰 시트를 덮은 카시트에 앉히면 배경이 깔끔해지고 나도 화면에 들어가지 않습니다.',
      },
      {
        q: '아기 여권사진 크기는 성인과 다른가요?',
        a: '같습니다. 미국 아기 여권사진도 2×2인치(51×51 mm)이며 머리 높이는 1~1⅜인치입니다. 나라마다 크기가 다르니 자르기 전에 SnapID에서 맞는 템플릿을 고르세요.',
      },
    ],
  },
  'india-passport-photo-size': {
    badge: '여권 \u2022 인도',
    shortTitle: '인도 여권 사진 크기',
    title: '인도 여권 사진 크기: 630\u00d7810 업로드와 2\u00d72인치 인쇄',
    excerpt: '신청 경로에 따라 다릅니다: ICAO 업로드는 630\u00d7810 px, 얼굴이 화면의 80\u201385%, 흰 배경; 해외 공관 인쇄본은 2\u00d72인치(51\u00d751 mm); 인도 내 Passport Seva Kendra에서는 창구 촬영이라 가져갈 필요가 없습니다.',
    readTime: '3분 읽기',
    specPill: '630\u00d7810 px \u2022 흰 배경',
    specs: [
      { label: '디지털 업로드', value: '630 \u00d7 810 px, 얼굴 80\u201385%' },
      { label: '해외 인쇄 / OCI / 비자', value: '51 \u00d7 51 mm(2 \u00d7 2인치), 머리 25\u201335 mm' },
      { label: '배경', value: '순백색; 어두운 옷 착용' },
      { label: '인도 내 PSK', value: '창구에서 촬영' },
    ],
    steps: [
      { title: '먼저 신청 경로 확인 — 크기는 경로가 정합니다', body: '2025년 9월부터 여권 신청에는 ICAO 규격 사진이 필요합니다: 해외 공관은 630\u00d7810 px, 얼굴이 화면의 80\u201385%, 흰 배경 이미지 업로드를 요구합니다. 많은 해외 공관과 VFS 체크리스트는 인쇄본 2\u00d72인치(51\u00d751 mm)도 요구하며, OCI와 인도 비자 사진은 51\u00d751 mm 그대로입니다. 인도 내 Passport Seva Kendra에서는 창구에서 촬영하므로 성인은 보통 사진을 가져가지 않습니다. 인쇄 전에 신청 공관이나 VFS 체크리스트를 꼭 확인하세요.' },
      { title: '흰 벽 앞에서 어두운 옷, 안경 벗고 촬영', body: '부드러운 창빛을 마주하고 흰 벽을 등진 채 어두운 상의를 입으세요. 흰색이나 밝은 옷은 배경과 섞여 흔한 반려 사유가 됩니다. 안경은 벗으세요: ICAO 가이드라인은 반사를 피하기 위해 안경을 벗도록 요구합니다. 자연스러운 표정, 입 다물고, 두 눈을 뜨고 카메라를 정면으로 보세요. 머리 가리개는 종교적 사유만 허용되며 얼굴 전체가 보여야 합니다.' },
      { title: 'SnapID에서 정확한 크기로 자르기', body: 'SnapID에서 사진을 열고 맞는 크기 — 업로드용 630\u00d7810 px, 인쇄용 51\u00d751 mm — 를 내장 템플릿이나 사용자 지정 mm/px 치수로 선택하세요. 눈 수평, 얼굴 크기, 배경 흰색 정리를 기기 안에서 처리합니다. 업로드용은 얼굴을 크게(80\u201385%) 유지하세요. 얼굴이 작은 사진이 ICAO 심사의 대표적인 반려 사유입니다.' },
      { title: '내보낸 뒤 제출 전 마지막 확인', body: '업로드용 JPEG나 인쇄용 4\u00d76 레이아웃을 내보내세요. 제출 전에 확대해 확인하세요: 얼굴과 벽에 그림자 없음, 반사 없음, 머리카락이 눈을 가리지 않음, 배경 네 모서리까지 균일한 흰색. 조금이라도 걸리면 신청을 걸지 말고 집에서 다시 찍으세요.' },
    ],
    checklist: [
      '경로에 맞는 크기: 업로드 630\u00d7810 px, 또는 해외/OCI/비자 인쇄 51\u00d751 mm.',
      '순백 배경, 어두운 옷, 그림자와 무늬 없음.',
      '안경 벗고, 자연스러운 표정, 입 다물고, 두 눈 뜨기.',
      '업로드는 얼굴 80\u201385%; 2\u00d72인치 인쇄는 머리 25\u201335 mm.',
    ],
    faqs: [
      { q: '인도 여권 사진은 2\u00d72인치인가요, 35\u00d745 mm인가요?', a: '경로에 따라 둘 다 있습니다. ICAO 업로드는 630\u00d7810 px 세로 이미지(35\u00d745 mm 비율), 해외 공관과 OCI/비자는 2\u00d72인치(51\u00d751 mm) 인쇄본, 인도 내 종이 양식은 35\u00d745 mm를 써 왔습니다. 신청 장소의 체크리스트를 따르세요.' },
      { q: '인도 여권 사진에 안경을 써도 되나요?', a: '벗으세요. Passport Seva ICAO 가이드라인은 반사를 피하기 위해 안경을 벗도록 요구하며, 투명 렌즈라도 눈 위 반사는 반려 사유가 됩니다.' },
      { q: 'Passport Seva Kendra에 사진을 가져가야 하나요?', a: '보통은 아닙니다: 인도 내 PSK나 우체국 PSK에서는 지문과 함께 창구에서 사진을 촬영합니다. 영유아 등 일부 범주는 예외이니 예약 안내를 확인하세요.' },
    ],
  },
  'vietnam-evisa-photo': {
    badge: '비자 • 베트남 전자비자',
    shortTitle: '베트남 전자비자 사진(4×6 cm)',
    title: '베트남 전자비자 사진: 4×6 cm, JPG 2 MB 미만',
    excerpt: '공식 포털 evisa.gov.vn의 조건은 한 문장입니다: 최근 4×6 cm 사진, JPG/JPEG 2 MB 미만, 정면, 모자 없음, 안경 없음, 정장, 흰 배경. 집에서 찍고 정확히 자르는 방법을 소개합니다.',
    readTime: '3분 읽기',
    specPill: '4×6 cm • JPG <2 MB',
    specs: [
      { label: '크기', value: '4 × 6 cm(40 × 60 mm, 2:3 세로)' },
      { label: '파일', value: 'JPG 또는 JPEG, 2 MB 미만' },
      { label: '배경', value: '민무늬 흰색, 그림자 없음' },
      { label: '자세', value: '정면, 모자 없음, 안경 없음' },
    ],
    steps: [
      { title: '찍기 전에 공식 조건 확인', body: '베트남 공식 전자비자 포털 evisa.gov.vn은 최근 4×6 cm 이미지를 JPG 또는 JPEG 형식, 2 MB 미만으로, 정면·모자 없음·안경 없음·정장·흰 배경 조건으로 요구합니다. 모양에 주의하세요: 4×6 cm는 2:3 세로 직사각형으로 35×45 mm 여권사진보다 길쭉하고 미국 2×2인치 정사각형과도 다르니, 그 자르기들을 재사용하지 마세요.' },
      { title: '흰 벽 앞에서 안경 벗고 촬영', body: '부드러운 창빛을 마주하고 흰 벽을 등진 채, 그림자가 지지 않도록 벽에서 조금 떨어져 서세요. 안경과 모자는 모두 벗으세요 — 포털은 둘 다 허용하지 않습니다. 흰색과 대비되는 단정한 정장을 입고, 입을 다문 자연스러운 표정으로 두 눈을 뜨고 카메라를 똑바로 보며 머리와 어깨를 중앙에 두세요.' },
      { title: 'SnapID에서 40×60 mm로 자르고 JPG 내보내기', body: 'SnapID에서 사진을 열고 사용자 지정 크기 40×60 mm(또는 600×900 px 같은 2:3 픽셀 크기 — 포털은 픽셀이 아닌 센티미터로 표기하므로 깔끔한 2:3 파일이면 됩니다)를 설정하세요. 눈 수평 맞추기, 머리 중앙 정렬, 배경을 흰색으로 정리하는 작업을 기기 안에서 처리하고 디지털 JPG 한 장을 내보내세요. 업로드 전에 2 MB 미만인지, 확장자가 .jpg나 .jpeg인지 확인하세요. 아이폰 HEIC는 안 됩니다.' },
      { title: '얼굴 사진과 여권 정보면 업로드', body: '신청에는 두 장의 이미지가 필요합니다: 얼굴 사진과 선명한 여권 정보면 이미지입니다. 사진 칸에는 4×6 얼굴 사진을 넣고, 여권에 인쇄된 사진을 잘라낸 이미지는 쓰지 마세요. 포털이 사진에 경고를 표시하면 안경, 흰색이 아니거나 그림자 진 배경, 잘못된 모양, 2 MB 초과 같은 흔한 원인부터 고치고, 옛 이미지를 계속 수정하기보다 새로 찍어 올리세요.' },
    ],
    checklist: [
      '최근 사진, 4×6 cm 모양(40×60 mm, 2:3 세로), 정사각형 아님.',
      'JPG 또는 JPEG 파일 2 MB 미만 — HEIC나 PNG 불가.',
      '민무늬 흰 배경, 그림자 없음, 흰색과 대비되는 정장.',
      '정면, 입 다물고, 두 눈 뜨고, 모자와 안경 없음.',
    ],
    faqs: [
      { q: '베트남 전자비자 사진은 픽셀로 얼마인가요?', a: '포털은 4×6 cm로 표기하고 픽셀 크기는 공개하지 않습니다. 2:3 세로 모양이므로 600×900 px 같은 파일이 맞습니다. 업로드에서 실제로 확인하는 것은 JPG/JPEG 형식과 2 MB 미만 파일 크기입니다.' },
      { q: '베트남 전자비자 사진에 안경을 써도 되나요?', a: '안 됩니다. 공식 안내에 안경 없음이라고 명시되어 있고 예외도 없으니 도수 안경도 벗으세요. 렌즈 반사로 눈이 가려지는 것이 포털이 사진을 반려하는 흔한 이유입니다.' },
      { q: '여권사진을 베트남 전자비자에 재사용해도 되나요?', a: '이미 조건을 만족할 때만 가능합니다: 최근 촬영, 4×6 cm 모양, 흰 배경, 안경 없음, 2 MB 미만 JPG. 여권 정보면에서 잘라낸 이미지나 2×2인치 정사각형은 맞지 않으니 새로 찍으세요.' },
    ],
  },
  'taiwan-passport-photo': {
    badge: '여권 • 대만',
    shortTitle: '대만 여권 사진(35×45 mm)',
    title: '대만 여권 사진: 35×45 mm, 머리 32–36 mm',
    excerpt: '영사사무국(BOCA) 규정: 최근 6개월 이내 촬영한 동일한 컬러 사진 2매, 35×45 mm, 정수리부터 턱까지 32–36 mm, 흰 배경, 양쪽 귀 노출.',
    readTime: '3분 읽기',
    specPill: '35×45 mm • 흰 배경',
    specs: [
      { label: '인화 크기', value: '35 × 45 mm(3.5 × 4.5 cm, 테두리 제외)' },
      { label: '머리 높이', value: '정수리부터 턱까지 32–36 mm(70–80%)' },
      { label: '배경', value: '민무늬 흰색, 그림자 없음' },
      { label: '디지털 파일', value: 'JPG/JPEG, 413×531 px 이상, 5 MB 이하' },
    ],
    steps: [
      {
        title: '찍기 전에 BOCA의 정확한 규정을 확인하세요',
        body: '대만 외교부 영사사무국(BOCA)은 최근 6개월 이내에 촬영한 동일한 컬러 사진 2매를 요구합니다. 크기는 테두리를 제외한 가로 35 mm × 세로 45 mm, 정수리부터 턱까지 32–36 mm(사진 높이의 약 70–80%), 머리는 중앙, 배경은 흰색입니다. 미국의 정사각형 2×2인치도, 중국 본토의 좁고 긴 33×48 mm도 아니므로 그 크롭을 재사용하면 안 됩니다.',
      },
      {
        title: '눈높이에서 얼굴과 약 1.2 m 거리, 실제 흰 벽 앞에서 찍으세요',
        body: 'BOCA는 렌즈를 눈높이에 맞추고 얼굴에서 약 1.2 m(최소 1 m) 떨어져, 그림자나 반사 없이 고른 조명으로 찍도록 규정합니다. 가까운 셀카는 머리 비율을 왜곡합니다. 카메라를 정면으로 보고 자연스러운 표정으로 입을 다물고 양쪽 눈을 뜨며, 머리카락이 눈썹과 눈을 가리지 않고 얼굴 양쪽 윤곽과 양쪽 귀가 보여야 합니다. 안경은 반사·색 렌즈·눈을 가리는 두꺼운 테가 없을 때만 가능하고, 컬러 렌즈는 허용되지 않습니다.',
      },
      {
        title: 'SnapID에서 35×45 mm로 자르고 머리 비율을 확인하세요',
        body: '사진을 SnapID에서 열어 사용자 지정 크기를 35×45 mm로 설정하고, 정수리부터 턱까지가 32–36 mm 안에 들어오며 머리가 중앙에 있고 어깨 윗부분이 보이도록 조정하세요. 실제 모습 그대로 유지하세요. BOCA는 합성·좌우 반전·수정한 사진을 허용하지 않으므로 실제 흰 벽 앞에서 찍고, 뷰티 필터를 쓰지 말고, 셀카를 뒤집지 마세요. 업로드용으로 413×531 px 이상, 5 MB 이하 JPG를 내보내거나, 4×6 인화 시트를 고품질 사진 용지에 인쇄해 35×45 mm로 자르세요.',
      },
      {
        title: '동일한 인화 사진 2매 제출 — 온라인이어도 종이 1매 필요',
        body: '종이 신청에는 동일한 사진 2매가 필요합니다. BOCA나 외교부 지부에서 온라인 예약 시스템을 이용하면 JPG를 업로드할 수 있지만, 개인 온라인 신청자는 출력되는 신청서가 흑백이라 동일한 컬러 사진 1매를 여전히 첨부해야 합니다. 사진이 반려되면 새로운 종이 사진 2매를 요구합니다. 머리 크기, 그림자, 가려진 귀를 고쳐 다시 찍고, 추가 수정으로 해결하려 하지 마세요.',
      },
    ],
    checklist: [
      '최근 6개월 이내 촬영한 컬러 사진, 동일한 것 2매.',
      '테두리 없는 35×45 mm, 정수리부터 턱까지 32–36 mm, 중앙 배치.',
      '민무늬 흰 배경, 고른 조명, 그림자·반사·적목 없음.',
      '자연스러운 표정, 입 다물기, 양쪽 귀와 얼굴 윤곽 노출, 컬러 렌즈 금지.',
    ],
    faqs: [
      {
        q: '대만 여권 사진에 안경을 써도 되나요?',
        a: '네. 양쪽 눈이 선명하게 보이고 반사나 눈부심이 없으면 됩니다. 색 렌즈와 두꺼운 테는 피하고, 테가 눈의 일부도 가리지 않아야 합니다. 컬러·서클 렌즈는 허용되지 않습니다.',
      },
      {
        q: '미국 2×2인치나 중국 33×48 mm 사진을 대만에 재사용할 수 있나요?',
        a: '안 됩니다. 대만의 틀은 35×45 mm에 머리 32–36 mm입니다. 정사각형 미국 크롭이나 좁고 긴 중국 크롭은 머리 비율이 범위를 벗어나므로 원본에서 새로 자르세요.',
      },
      {
        q: 'BOCA 온라인 업로드에는 어떤 파일이 필요한가요?',
        a: 'RGB 컬러 JPG 또는 JPEG, 가로 413 px 이상, 세로 531 px 이상, 5 MB 이하입니다. 개인 온라인 신청자도 동일한 컬러 사진 1매를 첨부해야 합니다.',
      },
    ],
  },
  'singapore-passport-photo': {
    badge: '여권 • 싱가포르',
    shortTitle: '싱가포르 여권 사진 (400×514 px)',
    title: '싱가포르 여권 사진: ICA 업로드 400×514 px',
    excerpt: 'ICA e-Services 업로드는 정확히 400×514 px, 최근 3개월 이내 촬영, 흰 배경. 인쇄는 35×45 mm, 무광 또는 반무광 용지.',
    readTime: '3분 읽기',
    specPill: '400×514 px • 흰 배경',
    specs: [
      { label: '온라인 업로드', value: '정확히 400 × 514 px' },
      { label: '인쇄 크기', value: '35 × 45 mm, 테두리 없음' },
      { label: '배경', value: '순백색, 그림자 없음' },
      { label: '촬영 시기', value: '최근 3개월 이내' },
    ],
    steps: [
      {
        title: '찍기 전에 ICA의 정확한 크기를 확인하세요',
        body: '싱가포르 이민국(ICA)은 e-Services로 업로드하는 사진을 정확히 400 × 514픽셀로 규정합니다. 최소 크기가 아니라 고정 크기입니다. 종이 신청용 인쇄 사진은 너비 35 mm, 높이 45 mm, 테두리 없이 무광 또는 반무광 인화지에 출력합니다. 어느 쪽이든 최근 3개월 이내에 찍은 새 컬러 사진이어야 하고, 흰 배경에 ISO와 ICAO 규격을 따라야 합니다.',
      },
      {
        title: '셀카는 피하고, 다른 사람이 찍거나 리모트로',
        body: 'ICA는 휴대전화 셀카가 보통 사진 요건을 충족하지 못해 신청이 지연될 수 있다며, 다른 사람에게 찍어 달라고 하는 것을 권장합니다. 실제 흰 벽 앞에 서서 고른 빛 아래 눈높이에 렌즈를 맞추고, 자연스러운 표정으로 입을 다물고 두 눈을 뜬 채, 약 1.5 m 떨어진 두 번째 휴대전화나 브라우저로 셔터를 누르면 근거리 광각 왜곡을 피할 수 있습니다.',
      },
      {
        title: '400×514 px로 자르고 크기만 조정, 보정은 금지',
        body: 'ICA는 여권이나 신분증 사진 전용 휴대전화 앱 사용을 권장하고 디지털 사진의 크기 조정은 허용하지만, 얼굴 특징 변경이나 필터 사용 등 그 밖의 수정·미화는 금지합니다. 실제 흰 배경에서 찍고 뷰티 모드를 끈 뒤, SnapID에서 사용자 지정 크기를 400×514 px로 설정해 머리와 어깨를 가운데 두고 보정 없이 내보내세요. 최종 수락 여부는 ICA가 결정합니다.',
      },
      {
        title: 'e-Services로 업로드하거나 무광으로 인쇄',
        body: '온라인으로는 400×514 px 파일을 ICA e-Services로 업로드합니다. 형식은 JPG, JPEG, HEIC, HEIF, PNG 중 하나, 8 MB 이하입니다. 종이로 제출할 때는 35×45 mm를 무광 또는 반무광(반사 없는) 인화지에 인쇄하세요. ICA가 반려하면 그림자, 회색빛 배경, 셀카 각도, 3개월 초과 등 원인을 고쳐 다시 찍어야 하며, 보정으로 해결하려 하면 안 됩니다.',
      },
    ],
    checklist: [
      '최근 3개월 이내에 찍은 새 컬러 사진.',
      '온라인 업로드는 정확히 400×514 px, 인쇄는 테두리 없는 35×45 mm.',
      '순백색 배경, 고른 빛, 그림자나 회색 기운 없음.',
      '필터·보정 없이 크기 조정만, 실제 모습 그대로.',
    ],
    faqs: [
      {
        q: '싱가포르 여권 사진을 휴대전화로 찍어도 되나요?',
        a: '됩니다. 다만 근거리 셀카는 피하세요. ICA는 여권 사진 전용 앱 사용과 다른 사람에게 찍어 달라고 하는 것을 권장합니다. 셀카는 보통 요건을 충족하지 못해 신청이 지연될 수 있습니다.',
      },
      {
        q: '35×45 mm와 400×514 px는 같은가요?',
        a: '거의 같지만 비율이 조금 다릅니다. e-Services 업로드용으로는 정확히 400×514 px 파일을 내보내고, 인쇄용으로는 35×45 mm를 따로 자르세요. 하나를 늘려 다른 하나로 만들지 마세요.',
      },
      {
        q: 'ICA e-Services 업로드에는 어떤 파일이 필요한가요?',
        a: '정확히 400×514픽셀, JPG, JPEG, HEIC, HEIF, PNG 중 하나, 8 MB 이하, 최근 3개월 이내 촬영, 흰 배경입니다(2026-12-26 확인).',
      },
    ],
  },
};

const ES_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: 'Pasaporte • Estados Unidos',
    shortTitle: 'Foto de pasaporte de EE. UU. (2×2 in)',
    title: 'Foto de pasaporte de EE. UU. en casa (2×2 in)',
    excerpt: 'Reglas exactas del Departamento de Estado de EE. UU.: 2×2 pulgadas (51×51 mm), cabeza de 1–1⅜ in, fondo blanco o blanco roto, JPEG o hoja 4×6.',
    readTime: '3 min de lectura',
    specPill: '2×2 in • 300 DPI',
    specs: [
      { label: 'Tamaño impreso', value: '2 × 2 in (51 × 51 mm)' },
      { label: 'Tamaño digital', value: '600×600 a 1200×1200 px' },
      { label: 'Fondo', value: 'Blanco o blanco roto' },
      { label: 'Altura de la cabeza', value: '1 a 1⅜ in (50%–69%)' },
    ],
    steps: [
      {
        title: 'Elige «US Passport (2×2 in)» en SnapID',
        body: 'Abre SnapID y elige la plantilla oficial de pasaporte de EE. UU. Fija automáticamente la proporción 1:1, el objetivo de 300 DPI y el fondo blanco.',
      },
      {
        title: 'Colócate a 1.5 m de la cámara y a 20 cm de la pared',
        body: 'Usa el disparador remoto inalámbrico de SnapID desde otro teléfono o el navegador de tu computadora para evitar la distorsión de los selfis y las sombras en la pared.',
      },
      {
        title: 'Alinea los ojos, cambia el fondo y pasa la verificación',
        body: 'SnapID nivela ambas pupilas, ajusta la altura de la cabeza al 50%–69% del encuadre, reemplaza el fondo limpiamente en el dispositivo y revisa la luz y las gafas.',
      },
      {
        title: 'Exporta el JPEG digital o la hoja de impresión 4×6',
        body: 'Guarda un solo JPEG para la renovación en línea o exporta una hoja de 4×6 pulgadas con marcas de corte para imprimir en CVS, Walgreens o Walmart por menos de $0.50.',
      },
    ],
    checklist: [
      'Tomada en los últimos 6 meses (SnapID sigue automáticamente tu fecha de vencimiento de 6 meses).',
      'Sin gafas: las normas del Departamento de Estado de EE. UU. prohíben las gafas en las fotos de pasaporte.',
      'Expresión neutra o sonrisa natural, con ambos ojos abiertos y mirando de frente.',
      'Fondo blanco liso o blanco roto, sin sombras marcadas detrás de las orejas.',
    ],
    faqs: [
      {
        q: '¿Puedo usar gafas en la foto de pasaporte de EE. UU.?',
        a: 'No. Las gafas no están permitidas en las fotos de pasaporte de EE. UU. desde 2016, salvo con una declaración médica firmada.',
      },
      {
        q: '¿Qué tamaño de archivo se exige para renovar el pasaporte de EE. UU. en línea?',
        a: 'Formato JPEG, proporción cuadrada 1:1, al menos 600×600 píxeles. (El límite estricto de ≤240 KB se aplica a las subidas para la visa DS-160.) SnapID ajusta el tamaño y la compresión automáticamente.',
      },
      {
        q: "¿Puedo hacerme la foto de pasaporte de EE. UU. en casa?",
        a: "Sí, si cumple las reglas del Departamento de Estado revisadas el 24 dic 2026: color, últimos 6 meses, 2×2 pulgadas, cabeza de 1–1⅜ in, fondo blanco o blanco roto liso y sin gafas. La plantilla de EE. UU. de SnapID encuadra y comprueba esos puntos; la aceptación final la decide el Departamento de Estado.",
      },
      {
        q: "¿Fondo blanco o blanco roto: cuál es correcto?",
        a: "Ambos se aceptan si el fondo es liso, sin sombras, textura ni objetos. La plantilla de EE. UU. de SnapID exporta blanco liso, dentro de la regla; evita paredes con dibujos o sombras.",
      },
    ],
  },
  'uk-passport-photo': {
    badge: 'Pasaporte • Reino Unido',
    shortTitle: 'Foto de pasaporte del Reino Unido (35×45 mm)',
    title: 'Foto de pasaporte del Reino Unido (35×45 mm)',
    excerpt: 'Especificaciones de HM Passport Office: 35×45 mm impreso o digital mínimo 600×750 px, fondo crema o gris claro, expresión neutra.',
    readTime: '3 min de lectura',
    specPill: '35×45 mm • Crema/Gris',
    specs: [
      { label: 'Tamaño impreso', value: '35 × 45 mm' },
      { label: 'Digital mínimo', value: '600 × 750 px (≥50 KB)' },
      { label: 'Fondo', value: 'Crema / Gris claro (#F0EDE8)' },
      { label: 'Altura de la cabeza', value: '29–34 mm' },
    ],
    steps: [
      {
        title: 'Elige la plantilla de pasaporte del Reino Unido',
        body: 'Selecciona United Kingdom Passport en SnapID para aplicar la proporción de 35×45 mm y el fondo gris claro o crema conforme a HMPO.',
      },
      {
        title: 'Saca un retrato de frente con luz uniforme a 1.5 m',
        body: 'Ponte frente a una ventana con luz diurna suave, sepárate 20 cm de la pared y mantén la boca cerrada con expresión neutra.',
      },
      {
        title: 'Verifica el encuadre y el fondo según HMPO',
        body: 'SnapID ajusta la altura de la cabeza entre 29 y 34 mm y comprueba si hay ojos rojos, brillos o sombras desiguales.',
      },
      {
        title: 'Exporta el archivo digital o la hoja de impresión 4×6',
        body: 'Sube el JPEG digital en alta resolución directamente a las solicitudes en línea de GOV.UK o imprime una hoja 4×6 si haces el trámite en papel.',
      },
    ],
    checklist: [
      'Fondo crema liso o gris claro: evita un blanco demasiado brillante si aclara en exceso el cabello claro.',
      'Expresión neutra con la boca cerrada; sin sonreír ni fruncir el ceño.',
      'Sin gafas salvo que sean imprescindibles (y nunca con brillos ni cristales tintados).',
      'Sin retoques digitales de belleza ni corrección pintada de ojos rojos.',
    ],
    faqs: [
      {
        q: '¿Puedo subir una foto digital de SnapID directamente a GOV.UK?',
        a: 'Sí. GOV.UK te permite subir una foto digital directamente desde tu dispositivo, sin necesidad de un código de cabina fotográfica.',
      },
      {
        q: '¿Por qué el Reino Unido prefiere el gris claro o el crema?',
        a: 'HM Passport Office recomienda el gris claro liso o el crema para que los bordes del rostro y el cabello claro se separen claramente del fondo.',
      },
      {
        q: '¿De cuándo debe ser la foto de pasaporte del Reino Unido?',
        a: 'Tomada en el último mes, mucho más estricto que los 6 meses que permiten la mayoría de países, y necesitas una foto nueva para cada pasaporte nuevo aunque tu aspecto no haya cambiado (GOV.UK, comprobado el 26 dic 2026). No reutilices la foto del pasaporte anterior.',
      },
      {
        q: '¿Qué reglas de tamaño y edición rigen la foto digital?',
        a: 'Al menos 600×750 px, entre 50 KB y 10 MB, en color, nítida y enfocada, y sin alterar con software. Exporta sin filtros de belleza ni retoques; la aceptación final es decisión de HM Passport Office.',
      },
    ],
  },
  'china-passport-visa-photo': {
    badge: 'Pasaporte y visa • China',
    shortTitle: 'Pasaporte y visa de China (33×48 mm)',
    title: 'Foto para pasaporte y visa de China (33×48 mm)',
    excerpt: 'Requisitos estrictos de NIA y COVA: 33×48 mm, digital de 354×472 a 420×560 px, fondo blanco puro, orejas visibles y ropa oscura.',
    readTime: '3 min de lectura',
    specPill: '33×48 mm • Blanco',
    specs: [
      { label: 'Tamaño impreso', value: '33 × 48 mm' },
      { label: 'Píxeles digitales', value: '354×472 a 420×560 px' },
      { label: 'Fondo', value: 'Blanco puro (#FFFFFF)' },
      { label: 'Tamaño de archivo', value: '40 KB – 120 KB JPEG' },
    ],
    steps: [
      {
        title: 'Elige la plantilla China Passport / COVA Visa',
        body: 'SnapID configura la proporción exacta de 33×48 mm, el fondo blanco puro y los estrictos límites de píxeles y tamaño de archivo que exigen los consulados chinos.',
      },
      {
        title: 'Ponte ropa oscura y deja ver ambas orejas',
        body: 'Evita prendas blancas o claras sobre un fondo blanco. Recoge el cabello detrás de ambas orejas y quítate collares y pendientes.',
      },
      {
        title: 'Usa la captura remota inalámbrica a 1.5 m',
        body: 'Fotografía a la altura de los ojos con luz frontal uniforme, para que no queden sombras bajo el mentón ni la nariz.',
      },
      {
        title: 'Exporta el JPEG válido o la hoja de impresión 4×6',
        body: 'SnapID ajusta automáticamente el JPEG para subirlo a COVA o a la China Consular App y genera una hoja de impresión 4×6 cuando necesitas copias en papel.',
      },
    ],
    checklist: [
      'Ambas orejas y las cejas deben verse con claridad.',
      'Ponte ropa oscura o de contraste, nunca blanca.',
      'Sin gafas, sombreros ni joyas visibles.',
      'Tamaño del archivo JPEG estrictamente entre 40 KB y 120 KB para los formularios en línea de COVA.',
    ],
    faqs: [
      {
        q: '¿Por qué la China Consular App rechaza tantas fotos?',
        a: 'La mayoría de rechazos se deben a camisas blancas que se confunden con el fondo, orejas tapadas, sombras desiguales o tamaños de archivo fuera del rango de 40–120 KB. SnapID comprueba todo eso en local.',
      },
      {
        q: '¿Sirve la misma foto para el pasaporte de China y para la visa de China?',
        a: 'Sí, ambos usan la especificación de 33×48 mm con fondo blanco puro.',
      },
    ],
  },
  'canada-passport-photo': {
    badge: 'Pasaporte • Canadá',
    shortTitle: 'Foto de pasaporte de Canadá (50×70 mm)',
    title: 'Foto de pasaporte y PR de Canadá (50×70 mm)',
    excerpt: 'Medidas de IRCC: 50×70 mm (2×2¾ in), de coronilla a mentón 31–36 mm, fondo blanco claro liso y expresión neutra estricta.',
    readTime: '3 min de lectura',
    specPill: '50×70 mm • Cabeza 31–36 mm',
    specs: [
      { label: 'Tamaño impreso', value: '50 × 70 mm (2 × 2¾ in)' },
      { label: 'Altura de la cabeza', value: '31–36 mm (coronilla a mentón)' },
      { label: 'Fondo', value: 'Blanco liso / claro' },
      { label: 'Resolución', value: '300 DPI mínimo' },
    ],
    steps: [
      {
        title: 'Selecciona Canada Passport / PR (50×70 mm)',
        body: 'SnapID aplica el marco más alto de 50×70 mm y ajusta tu medida de coronilla a mentón al rango exacto de 31–36 mm de IRCC.',
      },
      {
        title: 'Fotografía sin ninguna sombra a 1.5 m',
        body: 'IRCC de Canadá es famoso por su rigor con las sombras detrás de las orejas y bajo el mentón. Sepárate más de 20 cm de la pared, frente a una ventana luminosa.',
      },
      {
        title: 'Verifica la expresión neutra y el encuadre',
        body: 'Revisa la lista de verificación de SnapID para confirmar hombros centrados, ojos nivelados y fondo blanco limpio.',
      },
      {
        title: 'Exporta la subida digital para PR o la hoja 4×6',
        body: 'Usa el JPEG digital para los portales en línea de PR o eTA, o comprueba si tu solicitud de pasaporte en papel exige el sello de un fotógrafo comercial en el reverso.',
      },
    ],
    checklist: [
      'Altura de coronilla a mentón estrictamente de 31–36 mm.',
      'Expresión facial neutra, boca cerrada, sin sonreír.',
      'Iluminación uniforme, sin sombras en el rostro ni en el fondo.',
      'Nota: las solicitudes de pasaporte canadiense en papel exigen el sello con nombre y fecha del fotógrafo en el reverso; los portales en línea de IRCC aceptan subidas digitales directamente.',
    ],
    faqs: [
      {
        q: '¿Puedo usar una foto hecha en casa para renovar la PR de Canadá en línea?',
        a: 'Sí, los portales en línea de tarjeta PR y de ciudadanía aceptan fotos digitales de 50×70 mm que cumplan las especificaciones de píxeles e iluminación de IRCC.',
      },
    ],
  },
  'japan-korea-passport-photo': {
    badge: 'Pasaporte • Japón y Corea',
    shortTitle: 'Foto de pasaporte de Japón y Corea (35×45 mm)',
    title: 'Foto de pasaporte de Japón y Corea (35×45 mm)',
    excerpt: 'Reglas de 35×45 mm para pasaportes y visas de Japón y Corea: cabeza de 32–36 mm, fondo blanco liso o claro y foto de hace menos de 6 meses.',
    readTime: '3 min de lectura',
    specPill: '35×45 mm • 300 DPI',
    specs: [
      { label: 'Tamaño impreso', value: '35 × 45 mm' },
      { label: 'Altura de la cabeza', value: '32–36 mm (Japón: 34±2 mm)' },
      { label: 'Fondo', value: 'Blanco liso (#FFFFFF)' },
      { label: 'Margen superior', value: '4±2 mm sobre la cabeza' },
    ],
    steps: [
      {
        title: 'Elige la plantilla de pasaporte de Japón o Corea del Sur',
        body: 'SnapID incluye plantillas específicas para Japón (cabeza de 34±2 mm, margen superior de 4±2 mm) y Corea del Sur (cabeza de 32–36 mm, fondo blanco puro).',
      },
      {
        title: 'Saca un retrato de frente con el cabello apartado de los ojos',
        body: 'Asegúrate de que el flequillo no tape las cejas ni los ojos y mantén los hombros rectos hacia la cámara, a 1.5 m de distancia.',
      },
      {
        title: 'Aplica la limpieza de fondo a nivel del cabello',
        body: 'Reemplaza los tonos desiguales de la pared por blanco puro en el dispositivo, conservando los bordes naturales del cabello.',
      },
      {
        title: 'Exporta en digital o en hoja 4×6 / tamaño L',
        body: 'Guárdala para las solicitudes en línea de MyNaPortal o Government24, o imprime una hoja a 300 DPI con marcas de corte.',
      },
    ],
    checklist: [
      'Altura de la cabeza de 32–36 mm, con un margen de 2–6 mm sobre el cabello.',
      'Fondo blanco liso, sin patrones ni dominantes de color.',
      'Sin lentes de contacto de colores, monturas gruesas ni filtros de belleza.',
      'Tomada en los últimos 6 meses.',
    ],
    faqs: [
      {
        q: '¿Son idénticas las medidas de la foto de pasaporte de Japón y de Corea del Sur?',
        a: 'Ambas son de 35×45 mm, con una altura de cabeza casi idéntica de 32–36 mm, aunque Corea del Sur exige estrictamente blanco puro y Japón permite fondos lisos claros.',
      },
    ],
  },
  'passport-photo-validity': {
    badge: 'Pasaporte • Validez y caducidad',
    shortTitle: 'Validez y caducidad de la foto de pasaporte',
    title: '¿Cuánto dura la validez de una foto de pasaporte?',
    excerpt: 'La mayoría deben ser de los últimos 6 meses; el Reino Unido solo acepta el último mes. SnapID controla el plazo de 6 meses por ti.',
    readTime: '4 min de lectura',
    specPill: 'Regla de 6 meses • Reino Unido: 1 mes',
    specs: [
      { label: 'Pasaporte y visa de EE. UU.', value: 'En los últimos 6 meses' },
      { label: 'Pasaporte del Reino Unido', value: 'En el último mes' },
      { label: 'Visa Schengen', value: 'No más de 6 meses' },
      { label: 'Visa de China y Lotería DV', value: 'En los últimos 6 meses' },
    ],
    steps: [
      {
        title: 'Una foto no tiene fecha de caducidad, pero sí un plazo de aceptación',
        body: 'Ninguna autoridad imprime una fecha de caducidad en tu foto. En su lugar, cada solicitud fija un plazo de antigüedad: el Departamento de Estado de EE. UU. dice que tu foto de pasaporte «needs to have been taken within the last 6 months», y la misma regla de 6 meses se aplica a las fotos para la visa de EE. UU. (DS-160). Cuando tu foto supera ese plazo, simplemente la rechazan: el plazo funciona como una fecha de caducidad.',
      },
      {
        title: 'Los plazos, país por país',
        body: 'Pasaporte y visa de EE. UU.: en los últimos 6 meses (travel.state.gov). Visa Schengen: no más de 6 meses según el Código de Visas de la UE (las listas de los Estados miembros, como la del Ministerio de Asuntos Exteriores checo, lo dicen palabra por palabra). Visa de China: en los últimos 6 meses (requisitos de foto publicados por las embajadas chinas y la solicitud COVA). Pasaporte de Canadá: en los últimos 6 meses, y el fotógrafo escribe la fecha en el reverso de la copia impresa (canada.ca). Lotería DV: en los últimos 6 meses, y reutilizar la foto de la participación del año anterior te hace inelegible. El Reino Unido es la excepción estricta: GOV.UK exige una foto «taken in the last month», además de una foto completamente nueva para cada pasaporte nuevo, aunque tu aspecto no haya cambiado.',
      },
      {
        title: 'No confundas la validez de la foto con la del pasaporte',
        body: 'El documento y la foto siguen relojes distintos. Un pasaporte de EE. UU. emitido a los 16 años o más es válido durante 10 años (5 años si tienes menos de 16), pero la foto que presentas con una renovación debe seguir siendo de los últimos 6 meses: no puedes reutilizar la foto de hace una década impresa en tu pasaporte antiguo. Un pasaporte válido nunca hace aceptable una foto antigua, y una foto nueva nunca prolonga un pasaporte a punto de caducar.',
      },
      {
        title: 'Repite la foto antes si tu aspecto ha cambiado',
        body: 'Seis meses es el límite máximo, no una garantía. El Departamento de Estado de EE. UU. advierte de que, si una foto no refleja tu aspecto actual, aunque no tenga más de 6 meses, la embajada o el consulado pedirá una nueva. Cambios importantes de peinado, barba nueva o una variación notable de peso son motivos para repetirla dentro del plazo, y los rostros de los niños cambian aún más rápido.',
      },
      {
        title: 'Deja que SnapID controle el plazo de 6 meses por ti',
        body: 'SnapID sigue automáticamente tu fecha de vencimiento de 6 meses: cada foto que guardas lleva su plazo de validez, y el recordatorio automático de validez de 6 meses te avisa antes de que presentes una foto caducada. Cuando salte el recordatorio, repite la foto en un minuto con la plantilla oficial de tu documento: sin ir a un estudio y sin adivinar por las fechas de los archivos.',
      },
    ],
    checklist: [
      'Comprueba la fecha en que se tomó antes de reutilizar cualquier foto guardada: la mayoría de plazos se cierran a los 6 meses.',
      '¿Solicitas un pasaporte del Reino Unido? El plazo es el último mes, no los últimos 6 meses.',
      'Nunca reutilices la foto de la Lotería DV del año pasado: el Departamento de Estado declara inelegibles las participaciones reutilizadas.',
      'Repite la foto antes tras un cambio importante de aspecto, aunque estés dentro del plazo de 6 meses.',
      'SnapID sigue automáticamente tu fecha de vencimiento de 6 meses, con un recordatorio antes de que caduque.',
    ],
    faqs: [
      {
        q: '¿Caducan las fotos de pasaporte?',
        a: 'No hay una fecha de caducidad impresa, pero los plazos de aceptación actúan como si la hubiera: la mayoría de autoridades solo aceptan fotos tomadas en los últimos 6 meses, y el Reino Unido solo en el último mes. Una foto más antigua que el plazo se rechaza, así que trata los 6 meses como su caducidad práctica.',
      },
      {
        q: '¿Puedo reutilizar la foto de mi pasaporte actual al renovarlo?',
        a: 'Casi nunca. Un pasaporte de EE. UU. es válido durante 10 años, pero la foto de renovación debe haberse tomado en los últimos 6 meses, así que la foto de tu pasaporte antiguo es demasiado vieja. El Reino Unido va más lejos: GOV.UK exige una foto nueva para cada pasaporte nuevo, aunque tu aspecto no haya cambiado.',
      },
      {
        q: '¿Sigue valiendo una foto de hace 5 meses si ahora tengo otro aspecto?',
        a: 'No necesariamente. El Departamento de Estado de EE. UU. dice que, si tu foto no refleja tu aspecto actual, la embajada o el consulado pedirá una nueva, aunque la foto tenga menos de 6 meses. Si has cambiado de forma notable, repítela.',
      },
      {
        q: '¿Cómo funciona el seguimiento de caducidad de SnapID?',
        a: 'SnapID sigue automáticamente el plazo de validez de 6 meses de tu foto guardada y te lo recuerda antes de que caduque, para que nunca presentes una foto anticuada por error. Cuando llegue el momento, repite la foto en la app con la plantilla oficial del documento que vas a solicitar.',
      },
    ],
  },
  'schengen-visa-photo': {
    badge: 'Visa • Europa (29 países)',
    shortTitle: 'Foto para visa Schengen (35×45 mm)',
    title: 'Requisitos de foto para visa Schengen: 29 países',
    excerpt: 'Foto de 35×45 mm conforme a ICAO para Francia, Alemania, Italia, España y todos los países Schengen: rostro 70%–80%, fondo gris claro o blanco.',
    readTime: '3 min de lectura',
    specPill: '35×45 mm • Rostro 70–80%',
    specs: [
      { label: 'Tamaño impreso', value: '35 × 45 mm' },
      { label: 'Cobertura del rostro', value: '70%–80% (32–36 mm)' },
      { label: 'Fondo', value: 'Gris claro (#E0E0E0) / Blanco' },
      { label: 'Antigüedad', value: 'Dentro de los 6 meses' },
    ],
    steps: [
      {
        title: 'Selecciona Visa Schengen (35×45 mm) en SnapID',
        body: 'Una sola plantilla cubre Francia, Alemania, Italia, España, Países Bajos, Suiza y los 29 Estados miembros de Schengen.',
      },
      {
        title: 'Fotografía de frente a 1.5 m de distancia',
        body: 'Usa el disparador remoto inalámbrico para que tu cabeza quede completamente nivelada y sin distorsión de lente.',
      },
      {
        title: 'Comprueba la proporción del rostro del 70%–80%',
        body: 'SnapID alinea la parte superior de la cabeza y el mentón según las directrices biométricas de ICAO y cambia a gris claro o blanco puro en el dispositivo.',
      },
      {
        title: 'Imprime una hoja 4×6 con 6–8 copias',
        body: 'Los centros de VFS Global y TLScontact exigen 2 copias idénticas en brillo o mate: imprimir una hoja 4×6 te da repuestos por menos de $0.50.',
      },
    ],
    checklist: [
      'El rostro cubre el 70%–80% de la altura vertical (32–36 mm).',
      'Expresión neutra, ojos abiertos y mirando directamente al objetivo.',
      'Fondo gris claro liso o blanco roto, sin sombras.',
      'Impresión en alta resolución a 300 DPI en papel fotográfico de calidad.',
    ],
    faqs: [
      {
        q: '¿Aceptan VFS Global y TLScontact fotos impresas en casa y recortadas de una hoja 4×6?',
        a: 'Sí, siempre que estén impresas en papel fotográfico de verdad a 300 DPI y recortadas limpiamente a 35×45 mm, nunca en papel normal de oficina.',
      },
    ],
  },
  'us-visa-ds160-photo': {
    badge: 'Visa • EE. UU. DS-160 / DS-260',
    shortTitle: 'Foto para visa DS-160 de EE. UU. (≤240 KB)',
    title: 'Guía de foto DS-160 para visa de EE. UU. (≤240 KB)',
    excerpt: 'Supera el validador de fotos CEAC del DS-160 a la primera: cuadrada 1:1, de 600×600 a 1200×1200 px, JPEG sRGB de menos de 240 KB, blanco puro.',
    readTime: '3 min de lectura',
    specPill: '600×600 px • ≤240 KB',
    specs: [
      { label: 'Dimensiones', value: '600×600 – 1200×1200 px' },
      { label: 'Tamaño máximo de archivo', value: '240 KB (JPEG sRGB)' },
      { label: 'Fondo', value: 'Blanco puro (#FFFFFF)' },
      { label: 'Altura de los ojos', value: '56%–69% desde abajo' },
    ],
    steps: [
      {
        title: 'Selecciona US Visa DS-160 en SnapID',
        body: 'SnapID ajusta el recorte cuadrado 1:1, la franja de altura de los ojos (56%–69% desde abajo) y el límite estricto de exportación JPEG de ≤240 KB.',
      },
      {
        title: 'Fotografía sin gafas y con luz diurna uniforme',
        body: 'Quítate todas las gafas y sepárate 20 cm de la pared para eliminar los halos de sombra que provocan el rechazo de CEAC.',
      },
      {
        title: 'Ejecuta la verificación en el dispositivo',
        body: 'Verifica la proporción de la cabeza, el fondo blanco puro y el enfoque nítido de los ojos antes de exportar.',
      },
      {
        title: 'Exporta el JPEG de ≤240 KB y, si quieres, una impresión 4×6',
        body: 'Sube el JPEG directamente al formulario CEAC DS-160 y, opcionalmente, imprime una copia de reserva de 2×2 in para tu entrevista en la embajada.',
      },
    ],
    checklist: [
      'JPEG cuadrado 1:1, entre 600×600 y 1200×1200 píxeles.',
      'Tamaño de archivo estrictamente ≤240 KB: SnapID optimiza la calidad automáticamente.',
      'Fondo blanco puro, sin gafas y sin sombras.',
      'Lleva 1–2 copias impresas de 2×2 in a la entrevista consular como respaldo.',
    ],
    faqs: [
      {
        q: '¿Por qué CEAC dijo «Photo failed quality standards: compression or background»?',
        a: 'Normalmente el archivo superaba los 240 KB, estaba demasiado comprimido o tenía sombras grises de la pared. SnapID exporta JPEG sRGB limpios con un tamaño justo por debajo de 240 KB.',
      },
    ],
  },
  'green-card-dv-lottery-photo': {
    badge: 'Inmigración • USCIS / DV',
    shortTitle: 'Foto para Green Card y Lotería DV',
    title: 'Foto para Green Card y Lotería DV: checklist',
    excerpt: 'Evita la descalificación automática de la Lotería DV: foto nueva de menos de 6 meses, 600×600 px, ≤240 KB, sin retoques digitales en el rostro.',
    readTime: '3 min de lectura',
    specPill: '2×2 in • ≤240 KB',
    specs: [
      { label: 'Dimensiones', value: '600 × 600 px (2 × 2 in)' },
      { label: 'Tamaño máximo de archivo', value: '240 KB JPEG' },
      { label: 'Fondo', value: 'Blanco liso (#FFFFFF)' },
      { label: 'Antigüedad', value: 'Debe ser nueva (< 6 meses)' },
    ],
    steps: [
      {
        title: 'Elige la plantilla US Green Card / DV Lottery',
        body: 'Aplica las dimensiones cuadradas exactas de 600×600 px y una altura de cabeza del 50%–69%.',
      },
      {
        title: 'Saca una foto completamente nueva',
        body: 'Nunca reutilices la foto de la participación DV del año pasado: el Departamento de Estado descalifica automáticamente las fotos duplicadas.',
      },
      {
        title: 'Mantén los rasgos faciales 100% auténticos',
        body: 'SnapID nunca aplica filtros de belleza ni adelgazamiento del rostro, y protege tu participación frente al rechazo biométrico.',
      },
      {
        title: 'Exporta en digital y activa el recordatorio de 6 meses',
        body: 'Guarda tu JPEG de ≤240 KB y deja que SnapID controle el plazo de validez de 6 meses.',
      },
    ],
    checklist: [
      'Nunca reutilices una foto de una participación anterior en la Lotería DV.',
      'JPEG de exactamente 600×600 px y menos de 240 KB.',
      'Sin gafas, sombreros ni retoques faciales digitales.',
      'Fondo blanco liso, con un encuadre natural de cabeza y hombros.',
    ],
    faqs: [
      {
        q: '¿Permite la Lotería DV reemplazar el fondo?',
        a: 'Siempre es mejor fotografiar primero frente a una pared blanca lisa o clara. SnapID te permite alternar entre el fondo original y el recorte blanco limpio con un toque.',
      },
    ],
  },
  'drivers-license-id-photo': {
    badge: 'Documentos • Medidas personalizadas',
    shortTitle: 'Licencia de conducir y medidas personalizadas',
    title: 'Medidas de foto para licencia y documentos',
    excerpt: '¿Necesitas 1×1 pulgada, 25×35 mm, 30×40 mm o un tamaño en píxeles concreto? Define cualquier medida personalizada y DPI en SnapID.',
    readTime: '2 min de lectura',
    specPill: 'Personalizado mm / in / px',
    specs: [
      { label: 'Unidades', value: 'mm, pulgada o px' },
      { label: 'Resolución', value: 'Personalizada (300 DPI por defecto)' },
      { label: 'Fondos', value: 'Blanco, Azul, Rojo, Gris' },
      { label: 'Salida', value: 'Digital + Hoja de impresión 4×6' },
    ],
    steps: [
      {
        title: 'Abre Tamaño personalizado en SnapID',
        body: 'Introduce el ancho y el alto exactos, la unidad (mm, pulgadas o píxeles) y los DPI objetivo.',
      },
      {
        title: 'Fotografía o importa cualquier retrato',
        body: 'Usa el disparador remoto inalámbrico o elige un retrato que ya tengas en la biblioteca de tu iPhone.',
      },
      {
        title: 'Elige el color de fondo exigido',
        body: 'Cambia entre blanco puro, azul claro, rojo o gris claro, con una fusión de bordes a nivel del cabello.',
      },
      {
        title: 'Exporta un solo archivo o una hoja 4×6 con copias',
        body: 'SnapID coloca automáticamente tantas copias como quepan limpiamente en una hoja de impresión 4×6, con marcas de corte.',
      },
    ],
    checklist: [
      'Admite dimensiones en mm, pulgadas y píxeles exactos.',
      'Sirve para exámenes (IELTS, TOEFL, CPA), carnés de estudiante, credenciales de trabajo y permisos internacionales de conducir.',
      'Admite fondos azules, rojos, blancos y grises.',
      '100% sin conexión: cero subidas.',
    ],
    faqs: [
      {
        q: '¿Puedo hacer una foto de 1×1 pulgada (25×25 mm) o una foto de documento china de 1 pulgada (25×35 mm)?',
        a: 'Sí. Se admiten tanto las plantillas integradas como las dimensiones personalizadas en mm/in/px, incluidos los fondos rojos y azules.',
      },
    ],
  },
  'cvs-walgreens-4x6-print': {
    badge: 'Impresión • Ahorra $16+',
    shortTitle: 'Imprime por menos de $0.50 en CVS y Walgreens',
    title: 'Imprime fotos de pasaporte por menos de $0.50',
    excerpt: 'Deja de pagar $16.99–$17.99 en la farmacia. Exporta en SnapID una hoja 4×6 a 300 DPI con marcas de corte y pide una impresión 4×6 normal.',
    readTime: '3 min de lectura',
    specPill: '4×6 in • 1800×1200 px',
    specs: [
      { label: 'Tamaño de hoja', value: '4 × 6 pulgada (10 × 15 cm)' },
      { label: 'Resolución', value: '1800 × 1200 px @ 300 DPI' },
      { label: 'Copias / hoja', value: '2 a 8 fotos' },
      { label: 'Costo típico', value: '$0.18–$0.42 por hoja' },
    ],
    steps: [
      {
        title: 'Exporta una hoja de impresión 4×6 en SnapID',
        body: 'Tras superar la verificación, elige el diseño de impresión de 4×6 pulgadas con las marcas de corte exteriores activadas y guárdalo en Fotos.',
      },
      {
        title: 'Pide una «impresión fotográfica 4×6» normal (no «Foto de pasaporte»)',
        body: 'Abre la app o el quiosco de CVS, Walgreens o Walmart, elige la impresión estándar 4×6 ($0.18 en Walmart, $0.39 en Walgreens, $0.42 en CVS) y sube la hoja guardada.',
      },
      {
        title: 'Desactiva el recorte automático o el zoom sin bordes si te lo piden',
        body: 'El diseño 4×6 de SnapID ya coincide con la proporción exacta 3:2 a 300 DPI, conservando las dimensiones físicas 1:1.',
      },
      {
        title: 'Recorta limpiamente por las marcas exteriores',
        body: 'Usa una guillotina o unas tijeras afiladas siguiendo las discretas marcas de las esquinas para obtener de 2 a 8 copias oficiales del tamaño exacto.',
      },
    ],
    checklist: [
      'Elige papel fotográfico brillante o mate (ambos se aceptan según las normas de EE. UU. y Schengen).',
      'Pide siempre una impresión estándar 4×6, no el servicio de pasaporte en tienda de $16.99–$17.99.',
      'Comprueba que «Rellenar / Mejora automática» esté desactivado en el quiosco.',
      'Recorta con cuidado por las cruces exteriores para que no quede ninguna marca en la foto final.',
    ],
    faqs: [
      {
        q: '¿Tendrá una impresión 4×6 el tamaño físico exacto de 2×2 pulgadas?',
        a: 'Sí. SnapID renderiza a 300 DPI exactos (1800×1200 px para 6×4 in), así que cada copia de 2×2 in mide 600×600 px y se imprime a escala física 1:1.',
      },
    ],
  },
  'digital-vs-print-passport-photo': {
    badge: 'Impresión • Guía para decidir',
    shortTitle: 'Digital frente a hoja impresa 4×6',
    title: 'Foto digital o impresa: ¿cuál necesitas?',
    excerpt: 'Los portales en línea exigen píxeles y KB exactos; en persona necesitas impresiones a 300 DPI. SnapID exporta ambas desde una sola toma.',
    readTime: '2 min de lectura',
    specPill: 'Digital + Impresión',
    specs: [
      { label: 'Exportación digital', value: 'sRGB JPEG / PNG' },
      { label: 'Límite de tamaño', value: 'Ajuste automático (p. ej. ≤240 KB)' },
      { label: 'Exportación impresa', value: '4×6 in @ 300 DPI' },
      { label: 'Guías de corte', value: 'Cruces en las esquinas exteriores' },
    ],
    steps: [
      {
        title: 'Revisa el canal de tu solicitud',
        body: 'Las renovaciones en línea (pasaporte en línea de EE. UU., DS-160, GOV.UK, COVA) exigen un solo JPEG digital. Los envíos por correo o las visitas a VFS o a la embajada exigen copias impresas.',
      },
      {
        title: 'Fotografía una sola vez en SnapID',
        body: 'SnapID guarda tu original local en máxima resolución para que nunca tengas que repetir la foto.',
      },
      {
        title: 'Exporta en digital para los portales en línea',
        body: 'Ajusta automáticamente las dimensiones exactas en píxeles y los límites de tamaño de archivo, con metadatos EXIF limpios.',
      },
      {
        title: 'Exporta la hoja de impresión 4×6 como respaldo',
        body: 'Guarda una hoja 4×6 en Fotos por si un funcionario te pide copias físicas de respaldo en la cita.',
      },
    ],
    checklist: [
      'Digital: ancho y alto exactos en píxeles y límite estricto en KB.',
      'Impresión: 300 DPI en papel fotográfico de verdad, nunca en papel normal de impresora.',
      'Ambas se pueden exportar desde la misma sesión de SnapID en segundos.',
    ],
    faqs: [
      {
        q: '¿Puedo imprimir una foto de pasaporte en una impresora de tinta doméstica?',
        a: 'Solo si usas papel fotográfico brillante o mate a escala del 100% (sin ajuste a la página). Para mayor durabilidad y precisión de color, se recomienda una impresión fotográfica comercial 4×6 (por menos de $0.50).',
      },
    ],
  },
  'wireless-remote-shutter': {
    badge: 'Fotografía • Cámara remota',
    shortTitle: 'Sacar la foto solo con disparador remoto',
    title: 'Saca tu foto de pasaporte solo: disparador remoto',
    excerpt: 'Los selfis deforman la nariz y fallan en proporción. Usa la cámara remota por Wi-Fi local de SnapID para fotografiarte solo a 1.5 m.',
    readTime: '3 min de lectura',
    specPill: 'Wi-Fi local • Sin otra app',
    specs: [
      { label: 'Distancia', value: '1.5 m (5 ft) de la cámara' },
      { label: 'Separación de la pared', value: '20–50 cm de la pared' },
      { label: 'Extremo remoto', value: 'Cualquier navegador (sin app)' },
      { label: 'Cuenta atrás', value: 'Disparador 0s / 3s / 10s' },
    ],
    steps: [
      {
        title: 'Coloca tu iPhone a la altura de los ojos, a 1.5 m',
        body: 'Apoya tu iPhone en un trípode, una estantería o una pila de libros, usando la cámara trasera, que es más nítida.',
      },
      {
        title: 'Abre Cámara remota en SnapID y escanea el código QR',
        body: 'Escanea con cualquier segundo teléfono, tableta o computadora en la misma red Wi-Fi. Aprueba el emparejamiento en tu iPhone.',
      },
      {
        title: 'Revisa el encuadre en vivo, toca para enfocar y pon el temporizador de 3s',
        body: 'Mírate en vivo en el navegador, verifica la alineación de cabeza y hombros, toca tu rostro para fijar el enfoque y la exposición y activa la cuenta atrás de 3s para mirar directamente al objetivo.',
      },
      {
        title: 'Revisa la miniatura y pasa a la verificación',
        body: 'Las fotos permanecen privadas en tu iPhone anfitrión: nada se descarga al navegador ni se envía a ningún servidor.',
      },
    ],
    checklist: [
      'Usa la cámara trasera a 1.5 m para una geometría óptica de nivel de estudio.',
      'Funciona con cualquier navegador de iPhone, Android, iPad o Mac/Windows.',
      'El emparejamiento requiere la aprobación explícita del anfitrión y se mantiene estrictamente en la Wi-Fi local.',
      'Usa la cuenta atrás de 3s para que tus ojos miren directamente al objetivo del iPhone.',
    ],
    faqs: [
      {
        q: '¿Necesita el segundo dispositivo instalar SnapID?',
        a: 'No. El mando remoto funciona directamente dentro de Safari, Chrome o Edge a través de tu Wi-Fi local.',
      },
    ],
  },
  'avoid-passport-photo-rejection': {
    badge: 'Fotografía • Guía óptica',
    shortTitle: '8 motivos por los que rechazan la foto',
    title: '8 motivos de rechazo en fotos de pasaporte',
    excerpt: 'Domina la regla de 1.5 m, los 20 cm de separación de la pared y la luz frontal de ventana para evitar sombras, brillos, cabeza inclinada y distorsión.',
    readTime: '4 min de lectura',
    specPill: 'Regla de 1.5 m • Pared a 20 cm',
    specs: [
      { label: 'Distancia de la cámara', value: '1.5 m (elimina la distorsión)' },
      { label: 'Distancia a la pared', value: '≥20 cm (elimina las sombras)' },
      { label: 'Fuente de luz', value: 'Luz diurna frontal uniforme' },
      { label: 'Inclinación de la cabeza', value: 'Dentro de ±2° (nivelación automática)' },
    ],
    steps: [
      {
        title: 'Soluciones 1–2: distancia (1.5 m) y separación de la pared (20 cm)',
        body: 'Los selfis a brazo extendido agrandan la nariz y encogen las orejas; pegarte a la pared proyecta un contorno oscuro y duro detrás de la cabeza.',
      },
      {
        title: 'Soluciones 3–4: sombras laterales y brillos desde arriba',
        body: 'Ponte directamente frente a una ventana luminosa en lugar de hacerlo de lado, y apaga las luces cenitales fuertes que proyectan sombras en las cuencas de los ojos.',
      },
      {
        title: 'Soluciones 5–6: gafas, flequillo y contraste de la ropa',
        body: 'Quítate las gafas, aparta el flequillo de las cejas y los ojos y ponte una camisa de tono medio u oscuro para que los hombros destaquen sobre un fondo blanco.',
      },
      {
        title: 'Soluciones 7–8: expresión y nada de retoques con IA',
        body: 'Mantén una expresión neutra y relajada, con la boca cerrada, y nunca apliques filtros de belleza: SnapID comprueba la nitidez, la postura y la luz en local.',
      },
    ],
    checklist: [
      '1.5 m de la cámara + lente trasera = cero distorsión de gran angular.',
      '20–50 cm de la pared = fondo suave y sin sombras.',
      'Mira directamente a la ventana para una luz uniforme en ambas mejillas.',
      'Verifica cada marca verde de la lista de verificación de SnapID antes de exportar.',
    ],
    faqs: [
      {
        q: '¿Puede SnapID corregir sombras fuertes de luz lateral en mi rostro?',
        a: 'Ningún software puede corregir honestamente un rostro medio en sombra sin alterar la estructura facial. SnapID detecta la iluminación facial desigual y te guía para girarte hacia la luz y repetir la foto.',
      },
    ],
  },
  'offline-privacy-background-removal': {
    badge: 'Privacidad • IA en el dispositivo',
    shortTitle: 'Recorte preciso sin subir nada a la nube',
    title: 'Recorte de fondo preciso, 100% en el dispositivo',
    excerpt: 'La mayoría de sitios suben tu retrato biométrico a la nube. SnapID hace la segmentación y la limpieza de bordes 100% en local.',
    readTime: '3 min de lectura',
    specPill: '0 bytes subidos',
    specs: [
      { label: 'Segmentación', value: 'Apple Vision + Core Image' },
      { label: 'Calidad de borde', value: 'Filtro guiado + limpieza de halos' },
      { label: 'Subida a la nube', value: '0 bytes (100% sin conexión)' },
      { label: 'Cuenta', value: 'No se requiere' },
    ],
    steps: [
      {
        title: 'Por qué importa la privacidad de las fotos biométricas',
        body: 'Los retratos frontales en alta resolución son datos biométricos sensibles. Las herramientas web gratuitas suelen guardar las subidas en servidores de terceros.',
      },
      {
        title: 'Cómo recorta SnapID el cabello en local',
        body: 'SnapID usa la segmentación de personas en el dispositivo de Apple, con filtrado de bordes guiado y limpieza de halos de color, para conservar limpiamente los cabellos más finos.',
      },
      {
        title: 'Cambia a colores lisos oficiales o al fondo original',
        body: 'Alterna entre blanco puro, gris claro, crema, azul claro, rojo o tu fondo original con un toque.',
      },
      {
        title: 'Bóveda local privada con seguimiento de vencimiento de 6 meses',
        body: 'Las fotos terminadas permanecen en tu almacén privado de tareas en el dispositivo hasta que las guardes explícitamente en Fotos o las compartas.',
      },
    ],
    checklist: [
      'Funciona en modo avión: no necesitas internet para editar ni exportar.',
      'Sin crear una cuenta, sin iniciar sesión y sin permiso de micrófono.',
      'Alternancia con un toque entre el recorte limpio y el fondo original.',
      'Recordatorio automático de validez de 6 meses para que nunca presentes una foto caducada.',
    ],
    faqs: [
      {
        q: '¿Necesita SnapID Apple Intelligence o el iPhone más reciente?',
        a: 'No. El sistema de Vision y Core Image en el dispositivo de SnapID funciona sin problemas en cualquier iPhone o iPad con iOS 16 o posterior.',
      },
    ],
  },
  'home-vs-cvs-passport-photo': {
    badge: 'Comparativa • Costo y calidad',
    shortTitle: 'SnapID frente a CVS / Walgreens: costo comparado',
    title: 'SnapID en casa frente a CVS y Walgreens',
    excerpt: 'Compara costo, repeticiones, archivos digitales y privacidad entre sacar la foto en casa con SnapID y pagar $16.99–$17.99 en la tienda.',
    readTime: '3 min de lectura',
    specPill: 'Menos de $0.50 frente a $16.99+',
    specs: [
      { label: 'CVS / Walgreens', value: '$16.99–$17.99 (solo 2 copias)' },
      { label: 'SnapID + 4×6', value: 'Menos de $0.50 impresión + digital' },
      { label: 'Repeticiones', value: 'Ilimitadas en casa' },
      { label: 'Especificaciones globales', value: '270+ especificaciones (100+ países)' },
    ],
    steps: [
      {
        title: 'Precio: menos de $0.50 por hoja frente a $16.99+ por persona',
        body: 'Para una familia de cuatro, las cabinas de pasaporte de la farmacia cuestan casi $70. Imprimir hojas 4×6 desde SnapID cuesta menos de $2 en total.',
      },
      {
        title: 'Digital e impresión incluidos a la vez',
        body: 'Muchas farmacias cobran extra por una copia digital o solo entregan impresiones de 2×2 de EE. UU. SnapID exporta tanto el digital como hojas 4×6 en 270+ especificaciones globales.',
      },
      {
        title: 'Repeticiones ilimitadas con vista previa remota en vivo',
        body: 'Sin prisas en el mostrador ni expresiones forzadas: haz todas las fotos que quieras a 1.5 m hasta que cada verificación esté en verde.',
      },
      {
        title: 'Cuándo sigue teniendo sentido una cabina en tienda',
        body: 'Si necesitas el sello físico en el reverso de un fotógrafo comercial para una solicitud de pasaporte canadiense en papel, visita un estudio; para casi todos los demás pasaportes y visas, SnapID más una impresión de menos de $0.50 es más rápido y más barato.',
      },
    ],
    checklist: [
      'Ahorra $16+ por persona en impresión comercial.',
      'Obtén tanto subidas digitales válidas como hojas de impresión 4×6 a 300 DPI.',
      '270+ plantillas internacionales (no solo el 2×2 de EE. UU.).',
      'Procesamiento 100% privado en el dispositivo.',
    ],
    faqs: [
      {
        q: '¿Se aceptan legalmente las fotos de pasaporte hechas en casa?',
        a: 'Sí. El Departamento de Estado de EE. UU., HM Passport Office (Reino Unido), los consulados Schengen y la mayoría de países aceptan expresamente las fotos hechas en casa siempre que cumplan las especificaciones oficiales de tamaño, iluminación y fondo.',
      },
    ],
  },
  'baby-passport-photo-at-home': {
    badge: 'Foto • Bebés y recién nacidos',
    shortTitle: 'Foto de pasaporte de bebé en casa',
    title: 'Foto de pasaporte de bebé en casa: sábana blanca',
    excerpt: 'Tumba a tu bebé sobre una sábana blanca lisa, fotografía desde arriba y recorta a 2×2 pulgadas, sin estudio y sin manos ni chupete en el encuadre.',
    readTime: '3 min de lectura',
    specPill: '2×2 in • Sábana blanca',
    specs: [
      { label: 'Tamaño de impresión', value: '2 × 2 pulgadas (51 × 51 mm), igual que adultos' },
      { label: 'Altura de la cabeza', value: '1 a 1⅜ pulgadas (25–35 mm), de la barbilla a la coronilla' },
      { label: 'Fondo', value: 'Sábana blanca o blanquecina lisa' },
      { label: 'Antigüedad', value: 'Últimos 6 meses' },
    ],
    steps: [
      {
        title: 'Extiende una sábana blanca y alisa todas las arrugas',
        body: 'Coloca una sábana blanca o blanquecina lisa sobre la cama o el suelo. El Departamento de Estado de EE. UU. permite expresamente tumbar al bebé sobre una sábana, o cubrir con una la silla del coche, porque los bebés no pueden mantenerse de pie contra una pared. Las arrugas y sombras en la sábana son la causa más común de rechazo, así que ténsala bien.',
      },
      {
        title: 'Elige un momento tranquilo y retira lo que tape la cara',
        body: 'Fotografía justo después de comer y dormir una siesta, cuando el bebé está relajado y despierto. Quita gorros y diademas, retira el chupete y mantén fuera del encuadre las manos, los juguetes y tu propia cara: el bebé debe ser la única persona en la foto.',
      },
      {
        title: 'Fotografía desde justo encima con luz suave de ventana',
        body: 'Coloca el teléfono justo encima de la cara del bebé, a un brazo de distancia, cerca de una ventana pero sin sol directo. Apaga el flash para evitar ojos rojos y sombras duras. Una toalla enrollada bajo la sábana puede sujetar la cabeza para que mire a la cámara.',
      },
      {
        title: 'Recorta y comprueba en SnapID, y exporta para imprimir o en digital',
        body: 'Abre la mejor foto en SnapID, elige la plantilla de pasaporte de tu país (por ejemplo, pasaporte de EE. UU. 2×2 pulgadas) y deja que nivele la cara, ajuste la cabeza a 1–1⅜ pulgadas y limpie el fondo en el propio dispositivo. Exporta una hoja 4×6 para imprimir o un JPEG digital, y repite las veces que haga falta: los bebés rara vez cooperan a la primera.',
      },
    ],
    checklist: [
      'Fondo blanco o blanquecino liso, sin arrugas, sombras ni estampados.',
      'Cara totalmente visible: sin chupete, gorro, manos ni juguetes tapándola.',
      'Cabeza centrada y de 1 a 1⅜ pulgadas de la barbilla a la coronilla (tamaño de EE. UU.).',
      'Foto de los últimos 6 meses: los bebés cambian rápido, no reutilices una antigua.',
    ],
    faqs: [
      {
        q: '¿Puede un bebé salir con los ojos cerrados en la foto del pasaporte?',
        a: 'En el caso de los lactantes, el Departamento de Estado de EE. UU. acepta ojos parcial o incluso totalmente cerrados, sobre todo en recién nacidos. Intenta que los tenga abiertos, pero una foto de un recién nacido dormido no se rechaza automáticamente. Los niños mayores deben tener ambos ojos abiertos.',
      },
      {
        q: '¿Puedo sujetar a mi bebé en brazos para la foto del pasaporte?',
        a: 'Tu cara y tus manos no deben aparecer en la foto. Tumbar al bebé sobre una sábana blanca, o sentarlo en una silla de coche cubierta con una sábana blanca, mantiene el fondo liso y te deja fuera del encuadre.',
      },
      {
        q: '¿El tamaño de la foto de pasaporte de un bebé es distinto al de un adulto?',
        a: 'No. La foto de pasaporte de un bebé en EE. UU. mide las mismas 2×2 pulgadas (51×51 mm), con la cabeza de 1 a 1⅜ pulgadas. Otros países usan tamaños propios: elige la plantilla correspondiente en SnapID antes de recortar.',
      },
    ],
  },
  'india-passport-photo-size': {
    badge: 'Pasaporte \u2022 India',
    shortTitle: 'Tama\u00f1o de foto para pasaporte de India',
    title: "Foto de pasaporte de India: 630×810 o 2×2 in",
    excerpt: "Según dónde solicites: subida ICAO 630×810 px, cara al 80–85% sobre fondo blanco; impresión 2×2 in (51×51 mm) en misiones; sin foto en un Passport Seva Kendra.",
    readTime: '3 min de lectura',
    specPill: '630\u00d7810 px \u2022 Fondo blanco',
    specs: [
      { label: 'Subida digital', value: '630 \u00d7 810 px, cara 80\u201385% del encuadre' },
      { label: 'Impresi\u00f3n exterior / OCI / visado', value: '51 \u00d7 51 mm (2 \u00d7 2 in), cabeza 25\u201335 mm' },
      { label: 'Fondo', value: 'Blanco liso; ropa oscura' },
      { label: 'En un PSK en India', value: 'Foto tomada en ventanilla' },
    ],
    steps: [
      { title: 'Confirma primero tu v\u00eda: el tama\u00f1o depende de ella', body: 'Desde septiembre de 2025, las solicitudes de pasaporte exigen una foto conforme a ICAO: las misiones en el extranjero piden subir una imagen de 630\u00d7810 px con la cara ocupando el 80\u201385% del encuadre sobre fondo blanco liso. Muchas misiones y listas de VFS en el extranjero siguen pidiendo una foto impresa de 2\u00d72 in (51\u00d751 mm), y las fotos de OCI y visado indio siguen siendo de 51\u00d751 mm. En un Passport Seva Kendra en India te fotograf\u00edan en ventanilla, as\u00ed que los adultos normalmente no llevan foto. Confirma siempre en la lista de tu misi\u00f3n o de VFS antes de imprimir.' },
      { title: 'Foto ante pared blanca, ropa oscura y sin gafas', body: 'Ponte frente a luz suave de ventana, con una pared blanca detr\u00e1s y una prenda oscura: la ropa blanca o clara se funde con el fondo y es un rechazo frecuente. Qu\u00edtate las gafas: la gu\u00eda ICAO pide retirarlas para evitar reflejos. Expresi\u00f3n neutra, boca cerrada, ambos ojos abiertos mirando a la c\u00e1mara; las coberturas de cabeza solo se permiten por motivos religiosos y deben dejar ver toda la cara.' },
      { title: 'Recorta al tama\u00f1o exacto en SnapID', body: 'Abre la foto en SnapID y elige el tama\u00f1o adecuado \u2014 630\u00d7810 px para la subida o 51\u00d751 mm para imprimir \u2014 con una plantilla integrada o dimensiones personalizadas en mm/px. Nivelar\u00e1 los ojos, ajustar\u00e1 el tama\u00f1o de la cara y limpiar\u00e1 el fondo a blanco en el propio dispositivo. Para la subida, mant\u00e9n la cara grande (80\u201385%): una cara peque\u00f1a es el rechazo ICAO cl\u00e1sico.' },
      { title: 'Exporta y revisa antes de enviar', body: 'Exporta el JPEG digital para subir o una hoja 4\u00d76 para imprimir. Antes de enviar, ampl\u00eda una vez: sin sombras en la cara ni en la pared, sin reflejos, el pelo sin tapar los ojos y el fondo blanco uniforme de esquina a esquina. Si algo falla, repite la foto en casa en vez de arriesgar la solicitud.' },
    ],
    checklist: [
      'Tama\u00f1o seg\u00fan tu v\u00eda: subida 630\u00d7810 px, o impresi\u00f3n 51\u00d751 mm en el extranjero / OCI / visado.',
      'Fondo blanco liso, ropa oscura, sin sombras ni motivos.',
      'Sin gafas, expresi\u00f3n neutra, boca cerrada, ambos ojos abiertos.',
      'La cara ocupa el 80\u201385% en la subida; cabeza de 25\u201335 mm en la impresi\u00f3n 2\u00d72 in.',
    ],
    faqs: [
      { q: '\u00bfLa foto de pasaporte de India es de 2\u00d72 in o de 35\u00d745 mm?', a: 'Aparecen ambos tama\u00f1os seg\u00fan la v\u00eda. La subida ICAO es una imagen vertical de 630\u00d7810 px (proporci\u00f3n 35\u00d745 mm), las misiones en el extranjero y OCI/visado usan impresi\u00f3n de 2\u00d72 in (51\u00d751 mm), y los formularios en papel en India han usado 35\u00d745 mm. Sigue la lista del lugar exacto donde solicites.' },
      { q: '\u00bfPuedo llevar gafas en la foto de pasaporte de India?', a: 'Qu\u00edtelas. La gu\u00eda ICAO de Passport Seva pide retirar las gafas para evitar reflejos, y el brillo sobre los ojos es motivo de rechazo incluso con cristales transparentes.' },
      { q: '\u00bfTengo que llevar foto a un Passport Seva Kendra?', a: 'Normalmente no: en un PSK o Post Office PSK en India la foto se toma en ventanilla junto con tus huellas. Los ni\u00f1os peque\u00f1os y algunas categor\u00edas son excepci\u00f3n; revisa las instrucciones de tu cita.' },
    ],
  },
  'vietnam-evisa-photo': {
    badge: 'Visado • e-Visa de Vietnam',
    shortTitle: 'Foto e-Visa Vietnam (4×6 cm)',
    title: 'Foto para la e-Visa de Vietnam: 4×6 cm, JPG <2 MB',
    excerpt: "Regla de evisa.gov.vn: foto reciente 4×6 cm en JPG/JPEG de menos de 2 MB, de frente, sin sombrero ni gafas, ropa formal, fondo blanco. Hazla en casa.",
    readTime: '3 min de lectura',
    specPill: '4×6 cm • JPG <2 MB',
    specs: [
      { label: 'Tamaño', value: '4 × 6 cm (40 × 60 mm, vertical 2:3)' },
      { label: 'Archivo', value: 'JPG o JPEG, menos de 2 MB' },
      { label: 'Fondo', value: 'Blanco liso, sin sombras' },
      { label: 'Pose', value: 'De frente, sin sombrero ni gafas' },
    ],
    steps: [
      { title: 'Conoce la regla exacta antes de disparar', body: 'El portal oficial de la e-Visa de Vietnam, evisa.gov.vn, pide una imagen reciente de 4×6 cm en formato JPG o JPEG, de menos de 2 MB, de frente, sin sombrero, sin gafas, con ropa formal y fondo blanco. Ojo con la forma: 4×6 cm es un rectángulo vertical 2:3, más alto y estrecho que una foto de pasaporte de 35×45 mm y no cuadrado como la de 2×2 in de EE. UU., así que no reutilices esos recortes.' },
      { title: 'Dispara contra una pared blanca, sin gafas', body: 'Ponte de cara a una luz suave de ventana, con una pared blanca lisa detrás y lo bastante lejos de ella para no proyectar sombra. Quítate las gafas y cualquier sombrero: el portal no permite ninguno de los dos. Viste ropa formal y pulcra en un color que contraste con el blanco, expresión neutra con la boca cerrada, mirada directa a la cámara con ambos ojos abiertos y cabeza y hombros centrados.' },
      { title: 'Recorta a 40×60 mm en SnapID y exporta un JPG', body: 'Abre la foto en SnapID y fija un tamaño personalizado de 40×60 mm (o un tamaño 2:3 en píxeles como 600×900 px: el portal indica centímetros, no píxeles, así que cualquier archivo 2:3 limpio sirve). Deja que nivele tus ojos, centre tu cabeza y limpie el fondo a blanco liso en el dispositivo, y exporta un JPG digital. Antes de subirlo, comprueba que pesa menos de 2 MB y que termina en .jpg o .jpeg: un HEIC de iPhone no sirve.' },
      { title: 'Sube el retrato y la página de datos del pasaporte', body: 'La solicitud pide dos imágenes: tu retrato y una imagen nítida de la página de datos de tu pasaporte. Sube el retrato 4×6 en el hueco de la foto, no un recorte de la foto impresa en tu pasaporte. Si el portal avisa sobre la foto, corrige primero las causas habituales — gafas, fondo no blanco o con sombras, forma equivocada o archivo de más de 2 MB — y sube una foto nueva en vez de seguir editando la antigua.' },
    ],
    checklist: [
      'Foto reciente, forma 4×6 cm (40×60 mm, vertical 2:3), no cuadrada.',
      'Archivo JPG o JPEG de menos de 2 MB, no HEIC ni PNG.',
      'Fondo blanco liso, sin sombras, ropa formal que contraste con el blanco.',
      'De frente, boca cerrada, ambos ojos abiertos, sin sombrero ni gafas.',
    ],
    faqs: [
      { q: '¿Qué tamaño en píxeles tiene la foto de la e-Visa de Vietnam?', a: 'El portal indica 4×6 cm y no publica tamaño en píxeles. Es una forma vertical 2:3, así que un archivo como 600×900 px encaja. Lo que la subida comprueba de verdad es el formato JPG/JPEG y que pese menos de 2 MB.' },
      { q: '¿Puedo llevar gafas en la foto de la e-Visa de Vietnam?', a: 'No. La instrucción oficial dice sin gafas y no menciona excepciones: quítate también las graduadas, porque el brillo sobre los ojos es un motivo frecuente de aviso del portal.' },
      { q: '¿Puedo reutilizar mi foto de pasaporte para la e-Visa de Vietnam?', a: 'Solo si ya cumple todo: reciente, forma 4×6 cm, fondo blanco, sin gafas y JPG de menos de 2 MB. Un recorte de la página de datos o un recorte cuadrado de 2×2 in no encaja: haz una foto nueva.' },
    ],
  },
  'taiwan-passport-photo': {
    badge: 'Pasaporte • Taiwán',
    shortTitle: 'Foto pasaporte Taiwán (35×45 mm)',
    title: 'Foto para pasaporte de Taiwán: 35×45 mm, cabeza 32–36 mm',
    excerpt: 'Regla de la BOCA: dos fotos en color idénticas de los últimos 6 meses, 35×45 mm, cabeza de 32–36 mm de la barbilla a la coronilla, fondo blanco, orejas visibles.',
    readTime: '3 min de lectura',
    specPill: '35×45 mm • Fondo blanco',
    specs: [
      { label: 'Tamaño impreso', value: '35 × 45 mm (3,5 × 4,5 cm, sin borde)' },
      { label: 'Altura de la cabeza', value: '32–36 mm barbilla a coronilla (70–80%)' },
      { label: 'Fondo', value: 'Blanco liso, sin sombras' },
      { label: 'Archivo digital', value: 'JPG/JPEG, ≥413×531 px, ≤5 MB' },
    ],
    steps: [
      {
        title: 'Conoce la regla exacta de la BOCA antes de disparar',
        body: 'La Oficina de Asuntos Consulares de Taiwán (BOCA) pide dos fotografías en color idénticas tomadas en los últimos seis meses, de 35 mm de ancho por 45 mm de alto sin contar el borde, con la cabeza midiendo 32–36 mm de la barbilla a la coronilla —alrededor del 70–80% de la altura— centrada y sobre fondo blanco liso. No es el recorte cuadrado de 2×2 in de EE. UU. ni el más estrecho de 33×48 mm de China continental, así que no reutilices esos archivos.',
      },
      {
        title: 'Fotografía a la altura de los ojos, a unos 1,2 m, ante una pared blanca real',
        body: 'La BOCA especifica el objetivo a la altura de los ojos, a unos 1,2 m de la cara (mínimo 1 m), con luz uniforme y sin sombras ni reflejos: un selfi de cerca deforma la proporción de la cabeza. Mira a la cámara con expresión neutra, boca cerrada, ojos abiertos, pelo sin tapar cejas ni ojos, y ambos lados de la cara y las orejas visibles. Las gafas solo valen sin reflejos, sin cristales tintados y sin monturas gruesas que tapen los ojos; las lentillas de colores no están permitidas.',
      },
      {
        title: 'Recorta a 35×45 mm en SnapID y comprueba la franja de la cabeza',
        body: 'Abre la foto en SnapID, ajusta un tamaño personalizado de 35×45 mm y escala para que de la barbilla a la coronilla quede entre 32 y 36 mm, con la cabeza centrada y la parte superior de los hombros visible. Mantén tu aspecto real: la BOCA no permite fotos compuestas, espejadas ni alteradas, así que dispara ante una pared blanca real, sin filtros de belleza y sin voltear el selfi. Exporta un JPG de al menos 413×531 px y máximo 5 MB para subirlo, o una hoja 4×6 para imprimir en papel fotográfico de alta calidad y recortar a 35×45 mm.',
      },
      {
        title: 'Entrega dos copias idénticas, o sube el archivo y lleva una copia',
        body: 'La solicitud en papel necesita dos copias idénticas. Si solicitas en la BOCA o en una oficina del MOFA con el sistema de cita en línea, puedes subir el JPG, pero los solicitantes individuales en línea deben adjuntar igualmente una foto en color idéntica en papel, porque la hoja impresa sale solo en blanco y negro. Si la foto se rechaza, la BOCA pide dos fotos nuevas en papel: corrige el tamaño de la cabeza, las sombras o las orejas tapadas y repite la foto en vez de editar más.',
      },
    ],
    checklist: [
      'Foto en color de los últimos 6 meses; dos copias idénticas.',
      '35×45 mm sin borde; cabeza de 32–36 mm barbilla a coronilla, centrada.',
      'Fondo blanco liso, luz uniforme, sin sombras, reflejos ni ojos rojos.',
      'Expresión neutra, boca cerrada, orejas y ambos lados de la cara visibles; sin lentillas de colores.',
    ],
    faqs: [
      {
        q: '¿Puedo llevar gafas en la foto del pasaporte de Taiwán?',
        a: 'Sí, si los ojos se ven con claridad y sin reflejos. Evita cristales tintados y monturas gruesas, y asegúrate de que la montura no tape ninguna parte de los ojos. Las lentillas de colores no están permitidas.',
      },
      {
        q: '¿Puedo reutilizar una foto de 2×2 in de EE. UU. o de 33×48 mm de China?',
        a: 'No. El formato de Taiwán es 35×45 mm con la cabeza entre 32 y 36 mm. Un recorte cuadrado estadounidense o el chino, más estrecho y alto, deja la proporción fuera de la franja: recorta de nuevo desde la foto original.',
      },
      {
        q: '¿Qué archivo necesita la subida en línea de la BOCA?',
        a: 'JPG o JPEG en color RGB, al menos 413 px de ancho por 531 px de alto y no más de 5 MB. Los solicitantes individuales en línea adjuntan además una foto en color idéntica en papel.',
      },
    ],
  },
  'singapore-passport-photo': {
    badge: 'Pasaporte • Singapur',
    shortTitle: 'Foto pasaporte Singapur (400×514 px)',
    title: 'Foto de pasaporte de Singapur: 400×514 px ICA',
    excerpt: 'La subida a ICA e-Services debe ser exactamente 400×514 px, de los últimos 3 meses y fondo blanco; impresa, 35×45 mm mate o semimate.',
    readTime: '3 min de lectura',
    specPill: '400×514 px • Fondo blanco',
    specs: [
      { label: 'Subida en línea', value: 'Exactamente 400 × 514 px' },
      { label: 'Tamaño impreso', value: '35 × 45 mm, sin borde' },
      { label: 'Fondo', value: 'Blanco liso, sin sombras' },
      { label: 'Antigüedad', value: 'Últimos 3 meses' },
    ],
    steps: [
      {
        title: 'Conoce el tamaño exacto de ICA antes de disparar',
        body: 'La Autoridad de Inmigración y Puntos de Control de Singapur (ICA) exige una fotografía de exactamente 400 × 514 píxeles al subirla por sus e-Services: un tamaño exacto, no un mínimo. La foto impresa para una solicitud en papel mide 35 mm de ancho por 45 mm de alto, sin borde, en papel mate o semimate. En ambos casos debe ser una foto en color nueva, de los últimos 3 meses, sobre fondo blanco liso y según las especificaciones ISO e ICAO.',
      },
      {
        title: 'Nada de selfies: que te la hagan o usa un remoto',
        body: 'ICA advierte que las selfies con el móvil normalmente no cumplen sus requisitos y pueden retrasar la solicitud, y recomienda pedir a otra persona que haga la foto. Colócate ante una pared blanca real con luz uniforme, mira a la cámara a la altura de los ojos con expresión neutra, boca cerrada y ojos abiertos, y dispara desde unos 1,5 m con un segundo teléfono o el navegador para evitar la distorsión del gran angular cercano.',
      },
      {
        title: 'Recorta y redimensiona a 400×514 px, sin alterar',
        body: 'ICA recomienda aplicaciones móviles diseñadas para fotos de pasaporte o documento de identidad y permite redimensionar la foto digital, pero prohíbe alterarla o mejorarla de cualquier otra forma, incluidos modificar rasgos faciales o usar filtros. Dispara ante un fondo blanco real, apaga el modo belleza y en SnapID fija un tamaño personalizado de 400×514 px, centra cabeza y hombros y exporta sin retoques. La aceptación final es decisión de ICA.',
      },
      {
        title: 'Sube por e-Services o imprime en mate para papel',
        body: 'En la vía en línea, sube el archivo de 400×514 px por ICA e-Services en JPG, JPEG, HEIC, HEIF o PNG, sin superar 8 MB. Para entregar en papel, imprime a 35×45 mm en papel fotográfico mate o semimate (sin reflejos). Si ICA rechaza la foto, corrige la causa —sombras, fondo grisáceo, ángulo de selfie o más de 3 meses— y repite la foto en lugar de seguir editando.',
      },
    ],
    checklist: [
      'Foto en color nueva, de los últimos 3 meses.',
      'Subida en línea exactamente 400×514 px; impresa 35×45 mm sin borde.',
      'Fondo blanco liso, luz uniforme, sin sombras ni tono gris.',
      'Sin filtros ni retoques: solo redimensionar, aspecto real.',
    ],
    faqs: [
      {
        q: '¿Puedo hacer la foto de pasaporte de Singapur con el móvil?',
        a: 'Sí, pero no como selfie cercana. ICA recomienda aplicaciones diseñadas para fotos de pasaporte y pedir a otra persona que haga la foto, porque las selfies normalmente no cumplen los requisitos y pueden retrasar la solicitud.',
      },
      {
        q: '¿35×45 mm es lo mismo que 400×514 px?',
        a: 'Casi, pero no exactamente: las proporciones difieren ligeramente. Exporta el archivo exacto de 400×514 px para subirlo a e-Services y un recorte aparte de 35×45 mm para imprimir, sin estirar uno hasta convertirlo en el otro.',
      },
      {
        q: '¿Qué archivo necesita la subida a ICA e-Services?',
        a: 'Exactamente 400×514 píxeles, en JPG, JPEG, HEIC, HEIF o PNG, sin superar 8 MB, tomada en los últimos 3 meses sobre fondo blanco liso (comprobado el 26 dic 2026).',
      },
    ],
  },
};

const DE_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: 'Reisepass • USA',
    shortTitle: 'US-Passfoto (2×2 Zoll)',
    title: 'US-Passfoto zu Hause machen (2×2 Zoll)',
    excerpt: 'US Department of State Regeln: 2×2 Zoll (51×51 mm), Kopfhöhe 1–1⅜ Zoll, weißer oder cremeweißer Hintergrund, JPEG oder 4×6 Druckbogen.',
    readTime: '3 Min. Lesezeit',
    specPill: '2×2 in • 300 DPI',
    specs: [
      { label: 'Ausdruckgröße', value: '2 × 2 in (51 × 51 mm)' },
      { label: 'Digitale Größe', value: '600×600 bis 1200×1200 px' },
      { label: 'Hintergrund', value: 'Weiß oder Cremeweiß' },
      { label: 'Kopfhöhe', value: '1 bis 1⅜ in (50%–69%)' },
    ],
    steps: [
      {
        title: '„US Passport (2×2 in)“ in SnapID auswählen',
        body: 'Öffne SnapID und wähle die offizielle Vorlage für den US-Pass. Sie fixiert automatisch das Seitenverhältnis 1:1, das Ziel von 300 DPI und das Profil für weißen Hintergrund.',
      },
      {
        title: 'Stelle dich 1.5 m vor die Kamera und 20 cm vor die Wand',
        body: 'Nutze den kabellosen Fernauslöser von SnapID auf einem zweiten Handy oder im Laptop-Browser, um Weitwinkel-Verzerrung und Wandschatten zu vermeiden.',
      },
      {
        title: 'Augen ausrichten, Hintergrund ersetzen und Regeln prüfen',
        body: 'SnapID richtet beide Pupillen waagerecht aus, skaliert die Kopfhöhe auf 50%–69% des Bildes, ersetzt den Hintergrund sauber auf dem Gerät und prüft Licht und Brille.',
      },
      {
        title: 'Als digitales JPEG oder 4×6 Druckbogen exportieren',
        body: 'Speichere ein einzelnes JPEG für die Online-Verlängerung oder exportiere einen 4×6 Zoll Bogen mit Schnittmarken zum Ausdrucken bei CVS, Walgreens oder Walmart für unter $0.50.',
      },
    ],
    checklist: [
      'In den letzten 6 Monaten aufgenommen (SnapID verfolgt dein 6-Monats-Ablaufdatum automatisch).',
      'Keine Brille – die Regeln des US State Department verbieten Brillen auf Passfotos.',
      'Neutraler Ausdruck oder natürliches Lächeln, beide Augen offen, Blick geradeaus.',
      'Reinweißer oder cremeweißer Hintergrund ohne harte Schatten hinter den Ohren.',
    ],
    faqs: [
      {
        q: 'Darf ich auf einem US-Passfoto eine Brille tragen?',
        a: 'Nein. Brillen sind auf US-Passfotos seit 2016 nicht mehr erlaubt, außer mit unterschriebener ärztlicher Bescheinigung.',
      },
      {
        q: 'Welche Dateigröße brauche ich für die Online-Verlängerung des US-Passes?',
        a: 'JPEG-Format, quadratisches Seitenverhältnis 1:1, mindestens 600×600 Pixel. (Die strenge Grenze von ≤240 KB gilt für DS-160 Visum-Uploads.) SnapID übernimmt Größe und Komprimierung automatisch.',
      },
      {
        q: "Kann ich mein US-Passfoto zu Hause selbst machen?",
        a: "Ja, wenn es die am 24.12.2026 geprüften Regeln des US Department of State erfüllt: Farbe, letzte 6 Monate, 2×2 Zoll, Kopfhöhe 1–1⅜ Zoll, reinweißer oder cremeweißer Hintergrund, keine Brille. Die SnapID-US-Vorlage rahmt und prüft diese Punkte; die endgültige Annahme entscheidet das Department of State.",
      },
      {
        q: "Weißer oder cremeweißer Hintergrund — was stimmt?",
        a: "Beides ist erlaubt, solange der Hintergrund einfarbig ist, ohne Schatten, Struktur oder Gegenstände. Die SnapID-US-Vorlage exportiert Reinweiß und liegt damit in der Regel; vermeide gemusterte oder beschattete Wände.",
      },
    ],
  },
  'uk-passport-photo': {
    badge: 'Reisepass • Großbritannien',
    shortTitle: 'UK-Passfoto (35×45 mm)',
    title: 'UK-Passfoto Anforderungen (35×45 mm)',
    excerpt: 'HM Passport Office Vorgaben: 35×45 mm Ausdruck oder mind. 600×750 px digital, cremefarbener oder hellgrauer Hintergrund.',
    readTime: '3 Min. Lesezeit',
    specPill: '35×45 mm • Creme/Grau',
    specs: [
      { label: 'Ausdruckgröße', value: '35 × 45 mm' },
      { label: 'Digital mind.', value: '600 × 750 px (≥50 KB)' },
      { label: 'Hintergrund', value: 'Creme / Hellgrau (#F0EDE8)' },
      { label: 'Kopfhöhe', value: '29–34 mm' },
    ],
    steps: [
      {
        title: 'Vorlage für UK-Pass auswählen',
        body: 'Wähle in SnapID „United Kingdom Passport“, um das Format 35×45 mm und den HMPO-konformen hellgrauen/cremefarbenen Hintergrund anzuwenden.',
      },
      {
        title: 'Gleichmäßig beleuchtetes Frontporträt aus 1.5 m aufnehmen',
        body: 'Stelle dich mit weichem Tageslicht vor ein Fenster, halte 20 cm Abstand zur Wand und bleibe mit geschlossenem Mund und neutralem Ausdruck.',
      },
      {
        title: 'HMPO-Ausschnitt und Hintergrund prüfen',
        body: 'SnapID richtet die Kopfhöhe auf 29 bis 34 mm aus und prüft auf rote Augen, Blendung oder ungleichmäßige Schatten.',
      },
      {
        title: 'Digitale Datei oder 4×6 Druckbogen exportieren',
        body: 'Lade das hochauflösende digitale JPEG direkt bei GOV.UK für Online-Anträge hoch oder drucke einen 4×6 Bogen für Papieranträge.',
      },
    ],
    checklist: [
      'Hintergrund in Creme oder Hellgrau – vermeide überstrahltes Weiß, wenn es helles Haar ausbleicht.',
      'Neutraler Ausdruck mit geschlossenem Mund; nicht lächeln oder Stirn runzeln.',
      'Keine Brille, außer sie ist unverzichtbar (und niemals mit Blendung oder getönten Gläsern).',
      'Keine digitale Beauty-Retusche und kein Übermalen roter Augen.',
    ],
    faqs: [
      {
        q: 'Kann ich ein digitales SnapID-Foto direkt bei GOV.UK hochladen?',
        a: 'Ja. Bei GOV.UK kannst du ein digitales Foto direkt von deinem Gerät hochladen, ohne Code aus der Fotokabine.',
      },
      {
        q: 'Warum bevorzugt UK Hellgrau oder Creme?',
        a: 'Das HM Passport Office empfiehlt einfarbiges Hellgrau oder Creme, damit sich Gesichtskanten und helles Haar klar vom Hintergrund abheben.',
      },
      {
        q: 'Wie aktuell muss ein britisches Passfoto sein?',
        a: 'Innerhalb des letzten Monats aufgenommen – deutlich strenger als die 6 Monate der meisten Länder – und für jeden neuen Reisepass ist ein neues Foto nötig, auch wenn sich Ihr Aussehen nicht verändert hat (GOV.UK, geprüft am 26.12.2026). Verwenden Sie das Foto aus dem alten Pass nicht wieder.',
      },
      {
        q: 'Welche Regeln gelten für Dateigröße und Bearbeitung?',
        a: 'Mindestens 600×750 px, zwischen 50 KB und 10 MB, in Farbe, klar und scharf und nicht mit Software verändert. Exportieren Sie ohne Beauty-Filter oder Retusche; die endgültige Annahme entscheidet das HM Passport Office.',
      },
    ],
  },
  'china-passport-visa-photo': {
    badge: 'Reisepass & Visum • China',
    shortTitle: 'China Pass & Visum (33×48 mm)',
    title: 'China Pass- & Visumfoto (33×48 mm)',
    excerpt: 'Strenge NIA- & COVA-Vorgaben: 33×48 mm, digital 354×472 bis 420×560 px, reinweißer Hintergrund, Ohren sichtbar, dunkle Kleidung.',
    readTime: '3 Min. Lesezeit',
    specPill: '33×48 mm • Weiß',
    specs: [
      { label: 'Ausdruckgröße', value: '33 × 48 mm' },
      { label: 'Digitale Pixel', value: '354×472 bis 420×560 px' },
      { label: 'Hintergrund', value: 'Reinweiß (#FFFFFF)' },
      { label: 'Dateigröße', value: '40 KB – 120 KB JPEG' },
    ],
    steps: [
      {
        title: 'Vorlage China Pass / COVA Visum auswählen',
        body: 'SnapID stellt das exakte Format 33×48 mm, reinweißen Hintergrund und die strengen Pixel- und Dateigrößen ein, die chinesische Konsulate verlangen.',
      },
      {
        title: 'Dunkle Kleidung tragen und beide Ohren zeigen',
        body: 'Vermeide weiße oder helle Oberteile vor weißem Hintergrund. Stecke die Haare hinter beide Ohren und nimm Halsketten und Ohrringe ab.',
      },
      {
        title: 'Kabellose Fernaufnahme aus 1.5 m nutzen',
        body: 'Fotografiere auf Augenhöhe mit gleichmäßigem Licht von vorne, damit keine Schatten unter Kinn oder Nase entstehen.',
      },
      {
        title: 'Konformes JPEG oder 4×6 Druckbogen exportieren',
        body: 'SnapID passt das JPEG automatisch für Uploads in COVA / China Consular App an und erstellt einen 4×6 Druckbogen, wenn Papierkopien nötig sind.',
      },
    ],
    checklist: [
      'Beide Ohren und Augenbrauen müssen klar sichtbar sein.',
      'Trage dunkle oder kontrastreiche Kleidung – niemals Weiß.',
      'Keine Brille, keine Hüte, kein sichtbarer Schmuck.',
      'JPEG-Dateigröße strikt zwischen 40 KB und 120 KB für COVA-Onlineformulare.',
    ],
    faqs: [
      {
        q: 'Warum lehnt die China Consular App Fotos so oft ab?',
        a: 'Die meisten Ablehnungen kommen von weißen Hemden, die mit dem Hintergrund verschmelzen, verdeckten Ohren, ungleichmäßigen Schatten oder Dateigrößen außerhalb von 40–120 KB. SnapID prüft all das lokal.',
      },
      {
        q: 'Gilt dasselbe Foto für China Pass und China Visum?',
        a: 'Ja, beide nutzen die Vorgabe 33×48 mm mit reinweißem Hintergrund.',
      },
    ],
  },
  'canada-passport-photo': {
    badge: 'Reisepass • Kanada',
    shortTitle: 'Kanada Passfoto (50×70 mm)',
    title: 'Kanada Pass- & PR-Foto (50×70 mm)',
    excerpt: 'IRCC-Maße: 50×70 mm (2×2¾ Zoll), Scheitel bis Kinn 31–36 mm, weißer/heller Hintergrund, neutraler Gesichtsausdruck.',
    readTime: '3 Min. Lesezeit',
    specPill: '50×70 mm • Kopf 31–36 mm',
    specs: [
      { label: 'Ausdruckgröße', value: '50 × 70 mm (2 × 2¾ in)' },
      { label: 'Kopfhöhe', value: '31–36 mm (Scheitel bis Kinn)' },
      { label: 'Hintergrund', value: 'Reinweiß / hell' },
      { label: 'DPI', value: 'Mindestens 300 DPI' },
    ],
    steps: [
      {
        title: 'Kanada Pass / PR (50×70 mm) auswählen',
        body: 'SnapID wendet das höhere Format 50×70 mm an und bringt dein Maß von Scheitel bis Kinn exakt in das IRCC-Fenster von 31–36 mm.',
      },
      {
        title: 'Ohne Schatten aus 1.5 m fotografieren',
        body: 'Das kanadische IRCC ist berühmt streng bei Schatten hinter den Ohren und unter dem Kinn. Stelle dich 20+ cm vor die Wand und schaue zu einem hellen Fenster.',
      },
      {
        title: 'Neutralen Ausdruck und Ausschnitt prüfen',
        body: 'Prüfe die Konformitätsliste in SnapID, um zentrierte Schultern, waagerechte Augen und sauberen weißen Hintergrund zu bestätigen.',
      },
      {
        title: 'Digitalen PR-Upload oder 4×6 Druckbogen exportieren',
        body: 'Nutze das digitale JPEG für Online-Portale für PR/eTA oder prüfe, ob dein Papierantrag für den Pass einen Stempel eines gewerblichen Fotografen auf der Rückseite verlangt.',
      },
    ],
    checklist: [
      'Höhe von Scheitel bis Kinn strikt 31–36 mm.',
      'Neutraler Gesichtsausdruck, Mund geschlossen, nicht lächeln.',
      'Gleichmäßiges Licht ohne Schatten auf Gesicht oder Hintergrund.',
      'Hinweis: Papieranträge für den kanadischen Pass verlangen Name und Datum des Fotografen als Stempel auf der Rückseite; Online-Portale des IRCC akzeptieren digitale Uploads direkt.',
    ],
    faqs: [
      {
        q: 'Kann ich ein Foto von zu Hause für die Online-Verlängerung der kanadischen PR nutzen?',
        a: 'Ja, Online-Portale für PR-Karte und Staatsbürgerschaft akzeptieren digitale Fotos im Format 50×70 mm, die die IRCC-Vorgaben für Pixel und Licht erfüllen.',
      },
    ],
  },
  'japan-korea-passport-photo': {
    badge: 'Reisepass • Japan & Korea',
    shortTitle: 'Japan & Korea Passfoto (35×45 mm)',
    title: 'Japan & Korea Passfoto Regeln (35×45 mm)',
    excerpt: 'Genaue 35×45 mm Regeln für Japan & Korea: Kopfhöhe 32–36 mm, weißer/heller Hintergrund, Foto max. 6 Monate alt.',
    readTime: '3 Min. Lesezeit',
    specPill: '35×45 mm • 300 DPI',
    specs: [
      { label: 'Ausdruckgröße', value: '35 × 45 mm' },
      { label: 'Kopfhöhe', value: '32–36 mm (Japan: 34±2 mm)' },
      { label: 'Hintergrund', value: 'Reinweiß (#FFFFFF)' },
      { label: 'Rand oben', value: '4±2 mm über dem Kopf' },
    ],
    steps: [
      {
        title: 'Vorlage für Japan oder Südkorea Pass auswählen',
        body: 'SnapID enthält eigene Vorlagen für Japan (Kopf 34±2 mm, Rand oben 4±2 mm) und Südkorea (Kopf 32–36 mm, reinweißer Hintergrund).',
      },
      {
        title: 'Frontporträt aufnehmen, Haare aus den Augen',
        body: 'Achte darauf, dass der Pony Augenbrauen und Augen nicht verdeckt, und halte die Schultern gerade zur Kamera aus 1.5 m Abstand.',
      },
      {
        title: 'Hintergrund auf Haarebene bereinigen',
        body: 'Ersetze ungleichmäßige Wandtöne auf dem Gerät durch Reinweiß und erhalte dabei die natürlichen Haarkanten.',
      },
      {
        title: 'Digital oder als 4×6 / L-Format Druckbogen exportieren',
        body: 'Speichere für Online-Anträge bei MyNaPortal / Government24 oder drucke einen Bogen mit 300 DPI und Beschnittmarken.',
      },
    ],
    checklist: [
      'Kopfhöhe 32–36 mm mit 2–6 mm Rand über den Haaren.',
      'Reinweißer Hintergrund ohne Muster oder Farbstich.',
      'Keine farbigen Kontaktlinsen, keine dicken Fassungen, keine Beauty-Filter.',
      'In den letzten 6 Monaten aufgenommen.',
    ],
    faqs: [
      {
        q: 'Sind die Passfoto-Maße für Japan und Südkorea identisch?',
        a: 'Beide sind 35×45 mm mit fast identischer Kopfhöhe von 32–36 mm, wobei Südkorea strikt Reinweiß verlangt, während Japan einfarbige helle Hintergründe erlaubt.',
      },
    ],
  },
  'passport-photo-validity': {
    badge: 'Reisepass • Gültigkeit & Ablauf',
    shortTitle: 'Passfoto Gültigkeit & Ablauf',
    title: 'Wie lange ist ein Passfoto gültig?',
    excerpt: 'Die meisten Passfotos müssen aus den letzten 6 Monaten stammen – UK nur aus dem letzten Monat. SnapID überwacht die Frist für dich.',
    readTime: '4 Min. Lesezeit',
    specPill: '6-Monats-Regel • UK: 1 Monat',
    specs: [
      { label: 'US-Pass & Visum', value: 'Innerhalb der letzten 6 Monate' },
      { label: 'UK-Pass', value: 'Innerhalb des letzten Monats' },
      { label: 'Schengen-Visum', value: 'Nicht älter als 6 Monate' },
      { label: 'China-Visum & DV-Lotterie', value: 'Innerhalb der letzten 6 Monate' },
    ],
    steps: [
      {
        title: 'Ein Foto hat kein Ablaufdatum – aber ein Annahmefenster',
        body: 'Keine Behörde druckt ein Ablaufdatum auf dein Foto. Stattdessen legt jeder Antrag ein Aktualitätsfenster fest: Das US Department of State sagt, dein Passfoto „needs to have been taken within the last 6 months“, und dieselbe 6-Monats-Regel gilt für Fotos für US-Visa (DS-160). Sobald dein Foto älter als das Fenster ist, wird es einfach abgelehnt – das Fenster wirkt wie ein Ablaufdatum.',
      },
      {
        title: 'Die Fenster, Land für Land',
        body: 'US-Pass und US-Visum: innerhalb der letzten 6 Monate (travel.state.gov). Schengen-Visum: nicht älter als 6 Monate nach dem EU Visa Code (Checklisten der Mitgliedstaaten, z. B. des Czech MFA, sagen dies wortwörtlich). China-Visum: innerhalb der letzten 6 Monate (Fotoanforderungen, veröffentlicht von chinesischen Botschaften und im COVA-Antrag). Kanada Pass: innerhalb der letzten 6 Monate, und der Fotograf schreibt das Datum auf die Rückseite des Ausdrucks (canada.ca). DV Lottery: innerhalb der letzten 6 Monate – und die Wiederverwendung des Fotos aus dem Antrag des Vorjahres macht dich nicht teilnahmeberechtigt. UK ist der strenge Ausnahmefall: GOV.UK verlangt ein Foto „taken in the last month“ plus ein brandneues Foto für jeden neuen Pass, auch wenn sich dein Aussehen nicht verändert hat.',
      },
      {
        title: 'Verwechsle Foto-Gültigkeit nicht mit Pass-Gültigkeit',
        body: 'Dokument und Foto laufen nach unterschiedlichen Uhren. Ein US-Pass, ausgestellt ab 16 Jahren, ist 10 Jahre gültig (5 Jahre unter 16), aber das Foto, das du mit einer Verlängerung einreichst, muss trotzdem aus den letzten 6 Monaten stammen – du kannst das zehn Jahre alte Foto aus deinem alten Pass nicht wiederverwenden. Ein gültiger Pass macht ein altes Foto niemals akzeptabel, und ein frisches Foto verlängert einen ablaufenden Pass niemals.',
      },
      {
        title: 'Mache früh ein neues Foto, wenn sich dein Aussehen geändert hat',
        body: 'Sechs Monate sind die äußere Grenze, keine Garantie. Das US Department of State warnt: Wenn ein Foto dein aktuelles Aussehen nicht widerspiegelt – auch wenn es nicht älter als 6 Monate ist – wird die Botschaft oder das Konsulat ein neues verlangen. Große Frisuränderungen, neue Gesichtsbehaarung oder deutliche Gewichtsveränderung sind alles Gründe, innerhalb des Fensters neu zu fotografieren, und Gesichter von Kindern verändern sich noch schneller.',
      },
      {
        title: 'Lass SnapID das 6-Monats-Fenster für dich verfolgen',
        body: 'SnapID verfolgt dein 6-Monats-Ablaufdatum automatisch: Jedes gespeicherte Foto trägt sein Gültigkeitsfenster, und die automatische Erinnerung an die 6-Monats-Gültigkeit warnt dich, bevor du ein veraltetes Foto einreichst. Wenn die Erinnerung kommt, mache in einer Minute ein neues Foto mit der offiziellen Vorlage für dein Dokument – kein Studiobesuch, kein Raten anhand von Dateidaten.',
      },
    ],
    checklist: [
      'Prüfe das Aufnahmedatum, bevor du ein gespeichertes Foto wiederverwendest – die meisten Fenster schließen nach 6 Monaten.',
      'Beantragst du einen UK-Pass? Das Fenster ist der letzte Monat, nicht die letzten 6 Monate.',
      'Verwende niemals das DV Lottery Foto vom Vorjahr wieder – das State Department erklärt wiederverwendete Teilnahmen für nicht berechtigt.',
      'Mache nach einer großen Veränderung deines Aussehens früh ein neues Foto, auch innerhalb des 6-Monats-Fensters.',
      'SnapID verfolgt dein 6-Monats-Ablaufdatum automatisch, mit einer Erinnerung, bevor es abläuft.',
    ],
    faqs: [
      {
        q: 'Läuft ein Passfoto ab?',
        a: 'Es gibt kein aufgedrucktes Ablaufdatum, aber Annahmefenster wirken wie eines: Die meisten Behörden akzeptieren nur Fotos aus den letzten 6 Monaten, UK nur aus dem letzten Monat. Ein Foto, das älter als das Fenster ist, wird abgelehnt – behandle 6 Monate also als sein praktisches Ablaufdatum.',
      },
      {
        q: 'Kann ich das Foto in meinem aktuellen Pass bei der Verlängerung wiederverwenden?',
        a: 'Fast nie. Ein US-Pass ist 10 Jahre gültig, aber das Foto für die Verlängerung muss in den letzten 6 Monaten aufgenommen worden sein, also ist das Foto in deinem alten Pass viel zu alt. UK geht noch weiter: GOV.UK verlangt ein neues Foto für jeden neuen Pass, auch wenn sich dein Aussehen nicht verändert hat.',
      },
      {
        q: 'Ist ein 5 Monate altes Foto noch OK, wenn ich jetzt anders aussehe?',
        a: 'Nicht unbedingt. Das US Department of State sagt: Wenn dein Foto dein aktuelles Aussehen nicht widerspiegelt, wird die Botschaft oder das Konsulat ein neues Foto verlangen – auch wenn das Foto unter 6 Monate alt ist. Wenn du dich deutlich verändert hast, mache ein neues.',
      },
      {
        q: 'Wie funktioniert die Ablaufverfolgung von SnapID?',
        a: 'SnapID verfolgt das 6-Monats-Gültigkeitsfenster deines gespeicherten Fotos automatisch und erinnert dich, bevor das Fenster abläuft, damit du nie versehentlich ein veraltetes Foto einreichst. Wenn es Zeit ist, mache das Foto in der App mit der offiziellen Vorlage für das Dokument, das du beantragst, neu.',
      },
    ],
  },
  'schengen-visa-photo': {
    badge: 'Visum • Europa (29 Länder)',
    shortTitle: 'Schengen-Visum Foto (35×45 mm)',
    title: 'Schengen-Visum Foto: Regeln für 29 Länder',
    excerpt: 'ICAO-konforme 35×45 mm Regeln für alle Schengen-Staaten: Gesicht 70%–80%, hellgrauer/weißer Hintergrund.',
    readTime: '3 Min. Lesezeit',
    specPill: '35×45 mm • 70–80% Gesicht',
    specs: [
      { label: 'Ausdruckgröße', value: '35 × 45 mm' },
      { label: 'Gesichtsanteil', value: '70%–80% (32–36 mm)' },
      { label: 'Hintergrund', value: 'Hellgrau (#E0E0E0) / Weiß' },
      { label: 'Aktualität', value: 'Innerhalb von 6 Monaten' },
    ],
    steps: [
      {
        title: 'Schengen-Visum (35×45 mm) in SnapID auswählen',
        body: 'Eine Vorlage deckt Frankreich, Deutschland, Italien, Spanien, die Niederlande, die Schweiz und alle 29 Schengen-Mitgliedstaaten ab.',
      },
      {
        title: 'Geradeaus aus 1.5 m Abstand fotografieren',
        body: 'Nutze den kabellosen Fernauslöser, damit dein Kopf völlig gerade ist und keine Linsenverzerrung entsteht.',
      },
      {
        title: 'Gesichtsanteil von 70%–80% prüfen',
        body: 'SnapID richtet Oberkopf und Kinn nach den biometrischen ICAO-Richtlinien aus und wechselt auf dem Gerät zu Hellgrau oder Reinweiß.',
      },
      {
        title: 'Einen 4×6 Bogen mit 6–8 Kopien drucken',
        body: 'Zentren von VFS Global und TLScontact verlangen 2 identische Ausdrucke in glänzend/matt – ein 4×6 Bogen gibt dir Ersatz für unter $0.50.',
      },
    ],
    checklist: [
      'Das Gesicht bedeckt 70%–80% der vertikalen Höhe (32–36 mm).',
      'Neutraler Ausdruck, Augen offen und direkt in die Linse schauen.',
      'Einfarbiger hellgrauer oder cremeweißer Hintergrund ohne Schatten.',
      'Hochauflösender Ausdruck mit 300 DPI auf hochwertigem Fotopapier.',
    ],
    faqs: [
      {
        q: 'Akzeptieren VFS Global und TLScontact zu Hause gedruckte, zugeschnittene 4×6 Fotos?',
        a: 'Ja, solange sie auf echtem Fotopapier mit 300 DPI gedruckt und sauber auf 35×45 mm zugeschnitten sind – niemals auf normalem Bürokopierpapier.',
      },
    ],
  },
  'us-visa-ds160-photo': {
    badge: 'Visum • USA DS-160 / DS-260',
    shortTitle: 'US-Visum DS-160 Foto (≤240 KB)',
    title: 'US-Visum DS-160 Foto (600×600 px, ≤240 KB)',
    excerpt: 'CEAC DS-160 Prüfung beim ersten Versuch bestehen: 1:1 quadratisch, 600×600 bis 1200×1200 px, sRGB JPEG unter 240 KB, reinweiß.',
    readTime: '3 Min. Lesezeit',
    specPill: '600×600 px • ≤240 KB',
    specs: [
      { label: 'Abmessungen', value: '600×600 – 1200×1200 px' },
      { label: 'Max. Dateigröße', value: '240 KB (JPEG sRGB)' },
      { label: 'Hintergrund', value: 'Reinweiß (#FFFFFF)' },
      { label: 'Augenhöhe', value: '56%–69% von unten' },
    ],
    steps: [
      {
        title: 'US-Visum DS-160 in SnapID auswählen',
        body: 'SnapID stellt den quadratischen Zuschnitt 1:1, das Band für die Augenhöhe (56%–69% von unten) und die strenge Exportgrenze von ≤240 KB für JPEG ein.',
      },
      {
        title: 'Ohne Brille bei gleichmäßigem Tageslicht fotografieren',
        body: 'Nimm jede Brille ab und stelle dich 20 cm vor die Wand, um Schattenhöfe zu vermeiden, die eine CEAC-Ablehnung auslösen.',
      },
      {
        title: 'Konformitätsprüfung auf dem Gerät laufen lassen',
        body: 'Prüfe vor dem Export Kopfproportion, reinweißen Hintergrund und scharfen Augenfokus.',
      },
      {
        title: 'JPEG mit ≤240 KB + optionalen 4×6 Ausdruck exportieren',
        body: 'Lade das JPEG direkt in das CEAC DS-160 Formular hoch und drucke optional eine Sicherungskopie im Format 2×2 in für dein Botschaftsinterview.',
      },
    ],
    checklist: [
      'Quadratisches JPEG im Verhältnis 1:1 zwischen 600×600 und 1200×1200 Pixeln.',
      'Dateigröße strikt ≤240 KB – SnapID optimiert die Qualität automatisch.',
      'Reinweißer Hintergrund, keine Brille, keine Schatten.',
      'Bringe 1–2 gedruckte Kopien im Format 2×2 in als Sicherung zum Konsulatsinterview mit.',
    ],
    faqs: [
      {
        q: 'Warum sagte CEAC „Photo failed quality standards: compression or background“?',
        a: 'Meist war die Datei größer als 240 KB, zu stark komprimiert oder hatte graue Wandschatten. SnapID exportiert saubere sRGB-JPEGs mit einer Größe knapp unter 240 KB.',
      },
    ],
  },
  'green-card-dv-lottery-photo': {
    badge: 'Einwanderung • USCIS / DV',
    shortTitle: 'Green Card & DV-Lotterie Foto',
    title: 'US Green Card & DV-Lotterie Foto Checkliste',
    excerpt: 'Automatische DV-Lotterie-Disqualifikation vermeiden: Foto unter 6 Monate alt, 600×600 px, ≤240 KB, keine digitale Gesichtsänderung.',
    readTime: '3 Min. Lesezeit',
    specPill: '2×2 in • ≤240 KB',
    specs: [
      { label: 'Abmessungen', value: '600 × 600 px (2 × 2 in)' },
      { label: 'Max. Dateigröße', value: '240 KB JPEG' },
      { label: 'Hintergrund', value: 'Reinweiß (#FFFFFF)' },
      { label: 'Aktualität', value: 'Muss neu sein (< 6 Monate)' },
    ],
    steps: [
      {
        title: 'Vorlage US Green Card / DV Lottery auswählen',
        body: 'Wendet die exakten quadratischen Maße 600×600 px und eine Kopfhöhe von 50%–69% an.',
      },
      {
        title: 'Ein brandneues Foto aufnehmen',
        body: 'Verwende niemals das DV-Teilnahmefoto vom Vorjahr wieder – das State Department disqualifiziert doppelte Fotos automatisch.',
      },
      {
        title: 'Gesichtsmerkmale zu 100% authentisch lassen',
        body: 'SnapID wendet niemals Beauty-Filter oder Gesichtsverschmälerung an und schützt deine Teilnahme vor biometrischer Ablehnung.',
      },
      {
        title: 'Digital exportieren + Erinnerung an 6-Monats-Ablauf',
        body: 'Speichere dein JPEG mit ≤240 KB und lass SnapID das 6-Monats-Gültigkeitsfenster verfolgen.',
      },
    ],
    checklist: [
      'Verwende niemals ein Foto aus einer früheren DV Lottery Teilnahme wieder.',
      'Exakt 600×600 px JPEG unter 240 KB.',
      'Keine Brille, keine Hüte, keine digitale Gesichtsretusche.',
      'Reinweißer Hintergrund mit natürlichem Kopf-und-Schultern-Ausschnitt.',
    ],
    faqs: [
      {
        q: 'Erlaubt die DV Lottery das Ersetzen des Hintergrunds?',
        a: 'Am besten fotografierst du zuerst vor einer einfarbig weißen oder hellen Wand. Mit SnapID kannst du per Fingertipp zwischen Originalhintergrund und sauberer weißer Freistellung wechseln.',
      },
    ],
  },
  'drivers-license-id-photo': {
    badge: 'Ausweise • Eigene Formate',
    shortTitle: 'Führerschein & eigene ID-Formate',
    title: 'Führerschein & eigene ID-Fotoformate',
    excerpt: 'Brauchst du 1×1 Zoll, 25×35 mm, 30×40 mm oder ein Pixelmaß für Ausweis oder Prüfung? Stelle jedes Format und DPI in SnapID ein.',
    readTime: '2 Min. Lesezeit',
    specPill: 'Eigene mm / in / px',
    specs: [
      { label: 'Einheiten', value: 'mm, Zoll oder px' },
      { label: 'Auflösung', value: 'Individuell (Standard 300 DPI)' },
      { label: 'Hintergründe', value: 'Weiß, Blau, Rot, Grau' },
      { label: 'Ausgabe', value: 'Digital + 4×6 Druckbogen' },
    ],
    steps: [
      {
        title: 'Eigenes Format in SnapID öffnen',
        body: 'Gib deine exakte Breite, Höhe, Einheit (mm, Zoll oder Pixel) und Ziel-DPI ein.',
      },
      {
        title: 'Beliebiges Porträt aufnehmen oder importieren',
        body: 'Nutze den kabellosen Fernauslöser oder wähle ein vorhandenes Porträt aus deiner iPhone-Mediathek.',
      },
      {
        title: 'Benötigte Hintergrundfarbe wählen',
        body: 'Wechsle zwischen Reinweiß, Hellblau, Rot oder Hellgrau mit Kantenmischung auf Haarebene.',
      },
      {
        title: 'Einzeldatei oder gekachelten 4×6 Bogen exportieren',
        body: 'SnapID kachelt automatisch so viele Kopien, wie sauber auf einen 4×6 Druckbogen mit Beschnittmarken passen.',
      },
    ],
    checklist: [
      'Unterstützt mm, Zoll und exakte Pixelmaße.',
      'Funktioniert für Prüfungen (IELTS, TOEFL, CPA), Studentenausweise, Arbeitsausweise und internationale Führerscheine.',
      'Unterstützt blaue, rote, weiße und graue Hintergründe.',
      '100% offline – null Uploads.',
    ],
    faqs: [
      {
        q: 'Kann ich ein Foto mit 1×1 Zoll (25×25 mm) oder ein chinesisches 1-Zoll-ID-Foto (25×35 mm) machen?',
        a: 'Ja. Sowohl integrierte Vorlagen als auch eigene Maße in mm/in/px werden unterstützt, inklusive roter und blauer Hintergründe.',
      },
    ],
  },
  'cvs-walgreens-4x6-print': {
    badge: 'Drucken • $16+ sparen',
    shortTitle: 'Passfoto für unter $0.50 drucken',
    title: 'Passfotos für unter $0.50 drucken',
    excerpt: 'Spare dir $16.99–$17.99 für Passfotos in der Drogerie. Exportiere einen 4×6 Bogen mit 300 DPI und Schnittmarken aus SnapID.',
    readTime: '3 Min. Lesezeit',
    specPill: '4×6 in • 1800×1200 px',
    specs: [
      { label: 'Bogengröße', value: '4 × 6 Zoll (10 × 15 cm)' },
      { label: 'Auflösung', value: '1800 × 1200 px @ 300 DPI' },
      { label: 'Fotos / Bogen', value: '2 bis 8 Fotos' },
      { label: 'Typische Kosten', value: '$0.18–$0.42 pro Bogen' },
    ],
    steps: [
      {
        title: 'Einen 4×6 Druckbogen in SnapID exportieren',
        body: 'Wähle nach bestandener Konformitätsprüfung das Drucklayout 4×6 Zoll mit aktivierten äußeren Schnittmarken und speichere es in Fotos.',
      },
      {
        title: 'Einen normalen „4×6 photo print“ bestellen (nicht „Passport Photo“)',
        body: 'Öffne die App oder den Kiosk von CVS, Walgreens oder Walmart, wähle den Standard-4×6-Ausdruck ($0.18 bei Walmart, $0.39 bei Walgreens, $0.42 bei CVS) und lade deinen gespeicherten Bogen hoch.',
      },
      {
        title: 'Auto-Zuschnitt oder randlosen Zoom auf Aufforderung ausschalten',
        body: 'Das 4×6 Layout von SnapID entspricht bereits den exakten Proportionen 3:2 bei 300 DPI und erhält die physischen Maße im Verhältnis 1:1.',
      },
      {
        title: 'Sauber entlang der äußeren Beschnittmarken zuschneiden',
        body: 'Nutze einen Papierschneider oder eine scharfe Schere entlang der dezenten Eckmarken, um 2–8 offizielle Ausdrucke in exakter Größe zu erhalten.',
      },
    ],
    checklist: [
      'Wähle glänzendes oder mattes Fotopapier (beide werden von US- & Schengen-Regeln akzeptiert).',
      'Bestelle immer einen Standard-4×6-Ausdruck – nicht den Passfoto-Service im Laden für $16.99–$17.99.',
      'Prüfe, ob „Fill / Auto-enhance“ am Kiosk deaktiviert ist.',
      'Schneide sorgfältig entlang der äußeren Fadenkreuze zu, damit keine Marke auf dem finalen Foto bleibt.',
    ],
    faqs: [
      {
        q: 'Hat ein 4×6 Ausdruck die exakte physische Größe von 2×2 Zoll?',
        a: 'Ja. SnapID rendert mit exakten 300 DPI (1800×1200 px für 6×4 in), sodass jede Kachel mit 2×2 in genau 600×600 px misst und im physischen Maßstab 1:1 druckt.',
      },
    ],
  },
  'digital-vs-print-passport-photo': {
    badge: 'Drucken • Entscheidungshilfe',
    shortTitle: 'Digital vs. 4×6 Druckbogen',
    title: 'Passfoto digital oder gedruckt?',
    excerpt: 'Online-Portale brauchen exakte Pixel- und KB-Grenzen, vor Ort brauchst du Ausdrucke mit 300 DPI. SnapID exportiert beides aus einer Aufnahme.',
    readTime: '2 Min. Lesezeit',
    specPill: 'Digital + Druck',
    specs: [
      { label: 'Digitaler Export', value: 'sRGB JPEG / PNG' },
      { label: 'Größenlimit', value: 'Automatisch angepasst (z. B. ≤240 KB)' },
      { label: 'Druck-Export', value: '4×6 in @ 300 DPI' },
      { label: 'Schnittmarken', value: 'Fadenkreuze an den Außenecken' },
    ],
    steps: [
      {
        title: 'Prüfe deinen Antragsweg',
        body: 'Online-Verlängerungen (US Online-Pass, DS-160, GOV.UK, COVA) verlangen ein einzelnes digitales JPEG. Postalische Anträge oder Besuche bei VFS/Botschaft verlangen physische Ausdrucke.',
      },
      {
        title: 'Einmal in SnapID fotografieren',
        body: 'SnapID speichert dein lokales Original in voller Auflösung, sodass du nie neu fotografieren musst.',
      },
      {
        title: 'Digital für Online-Portale exportieren',
        body: 'Passt automatisch exakte Pixelmaße und Dateigrößen-Obergrenzen mit sauberen EXIF-Metadaten an.',
      },
      {
        title: '4×6 Druckbogen als Sicherung exportieren',
        body: 'Bewahre einen 4×6 Bogen in Fotos auf, falls ein Beamter beim Termin physische Sicherungskopien verlangt.',
      },
    ],
    checklist: [
      'Digital: exakte Pixelbreite/-höhe und strenge KB-Grenze.',
      'Druck: 300 DPI auf echtem Fotopapier, niemals auf normalem Druckerpapier.',
      'Beides lässt sich in Sekunden aus derselben SnapID-Sitzung exportieren.',
    ],
    faqs: [
      {
        q: 'Kann ich ein Passfoto auf einem Tintenstrahldrucker zu Hause drucken?',
        a: 'Nur wenn du glänzendes/mattes Fotopapier im Maßstab 100% nutzt (keine Skalierung auf Seitengröße). Für beste Haltbarkeit und Farbgenauigkeit wird ein 4×6 Fotoausdruck aus dem Handel (unter $0.50) empfohlen.',
      },
    ],
  },
  'wireless-remote-shutter': {
    badge: 'Aufnahme • Fernkamera',
    shortTitle: 'Allein fotografieren mit Fernauslöser',
    title: 'Passfoto allein machen: Fernauslöser',
    excerpt: 'Selfies aus Armlänge verzerren die Nase und fallen durch die Prüfung. Nutze SnapIDs lokale Wi-Fi-Fernkamera für Aufnahmen aus 1.5 m.',
    readTime: '3 Min. Lesezeit',
    specPill: 'Lokales Wi-Fi • Keine 2. App',
    specs: [
      { label: 'Abstand', value: '1.5 m (5 ft) von der Kamera' },
      { label: 'Wandabstand', value: '20–50 cm von der Wand' },
      { label: 'Fernsteuerung', value: 'Jeder Browser (keine App)' },
      { label: 'Countdown', value: 'Auslöser 0s / 3s / 10s' },
    ],
    steps: [
      {
        title: 'Stelle dein iPhone auf Augenhöhe 1.5 m entfernt auf',
        body: 'Stelle dein iPhone auf ein Stativ, ein Bücherregal oder einen Bücherstapel und nutze die schärfere Rückkamera.',
      },
      {
        title: 'Fernkamera in SnapID öffnen und QR-Code scannen',
        body: 'Scanne mit einem beliebigen zweiten Handy, Tablet oder Laptop im selben Wi-Fi-Netzwerk. Bestätige die Kopplung auf deinem iPhone.',
      },
      {
        title: 'Live-Ausschnitt prüfen, zum Fokussieren tippen und 3s-Timer stellen',
        body: 'Sieh dich live im Browser, prüfe die Ausrichtung von Kopf und Schultern, tippe auf dein Gesicht, um Fokus/Belichtung zu fixieren, und starte den 3s-Countdown, damit du gerade in die Linse schauen kannst.',
      },
      {
        title: 'Vorschau prüfen und zur Konformitätsprüfung weitergehen',
        body: 'Fotos bleiben privat auf deinem Host-iPhone – nichts wird in den Browser heruntergeladen oder an einen Server gesendet.',
      },
    ],
    checklist: [
      'Nutzt die Rückkamera aus 1.5 m für optische Geometrie in Studioqualität.',
      'Funktioniert mit jedem Browser auf iPhone, Android, iPad oder Mac/Windows.',
      'Die Kopplung erfordert eine ausdrückliche Genehmigung des Hosts und bleibt strikt im lokalen Wi-Fi.',
      'Nutze den 3s-Countdown, damit deine Augen direkt in die iPhone-Linse schauen.',
    ],
    faqs: [
      {
        q: 'Muss das zweite Gerät SnapID installieren?',
        a: 'Nein. Die Fernsteuerung läuft direkt in Safari, Chrome oder Edge über dein lokales Wi-Fi.',
      },
    ],
  },
  'avoid-passport-photo-rejection': {
    badge: 'Aufnahme • Ablehnung vermeiden',
    shortTitle: '8 Gründe für Ablehnung',
    title: '8 Gründe für abgelehnte Passfotos & Lösungen',
    excerpt: 'Beherrsche 1.5 m Abstand, 20 cm Wandabstand und Fensterlicht von vorne – gegen Schatten, Blendung, schiefen Kopf und Verzerrung.',
    readTime: '4 Min. Lesezeit',
    specPill: '1.5 m Regel • 20 cm Wand',
    specs: [
      { label: 'Kameraabstand', value: '1.5 m (vermeidet Verzerrung)' },
      { label: 'Wandabstand', value: '≥20 cm (vermeidet Schatten)' },
      { label: 'Lichtquelle', value: 'Gleichmäßiges Tageslicht von vorne' },
      { label: 'Kopfneigung', value: 'Innerhalb von ±2° (automatisch ausgerichtet)' },
    ],
    steps: [
      {
        title: 'Lösung 1–2: Abstand (1.5 m) & Wandabstand (20 cm)',
        body: 'Selfies aus Armlänge vergrößern die Nase und verkleinern die Ohren; flach an der Wand zu stehen wirft einen harten dunklen Umriss hinter deinen Kopf.',
      },
      {
        title: 'Lösung 3–4: Seitenschatten & Blendung von oben',
        body: 'Stelle dich direkt vor ein helles Fenster statt seitlich dazu und schalte harte Deckenstrahler aus, die Schatten in den Augenhöhlen werfen.',
      },
      {
        title: 'Lösung 5–6: Brille, Pony & Kleidungskontrast',
        body: 'Nimm die Brille ab, streiche den Pony von Augenbrauen/Augen weg und trage ein mittleres oder dunkles Hemd, damit sich deine Schultern vom weißen Hintergrund abheben.',
      },
      {
        title: 'Lösung 7–8: Ausdruck & keine KI-Retusche',
        body: 'Behalte einen entspannten neutralen Ausdruck mit geschlossenem Mund und wende niemals Beauty-Filter an – SnapID prüft Schärfe, Pose und Licht lokal.',
      },
    ],
    checklist: [
      '1.5 m von der Kamera + Rücklinse = null Weitwinkel-Verzerrung.',
      '20–50 cm von der Wand = weicher, schattenfreier Hintergrund.',
      'Schaue direkt zum Fenster für gleichmäßiges Licht auf linker/rechter Wange.',
      'Prüfe vor dem Export jedes grüne Häkchen in der Konformitäts-Checkliste von SnapID.',
    ],
    faqs: [
      {
        q: 'Kann SnapID starke Schatten durch Seitenlicht auf meinem Gesicht beheben?',
        a: 'Keine Software kann ein halb verschattetes Gesicht ehrlich beheben, ohne die Gesichtsstruktur zu verändern. SnapID erkennt ungleichmäßige Gesichtsbeleuchtung und leitet dich an, dich zum Licht zu drehen und neu zu fotografieren.',
      },
    ],
  },
  'offline-privacy-background-removal': {
    badge: 'Datenschutz • On-Device-KI',
    shortTitle: 'Offline Freistellung & Datenschutz',
    title: 'Feine Haare freistellen, 100% offline',
    excerpt: 'Die meisten Passfoto-Seiten laden dein biometrisches Porträt auf Cloud-Server. SnapID verarbeitet alles 100% lokal auf dem Gerät.',
    readTime: '3 Min. Lesezeit',
    specPill: '0 Bytes hochgeladen',
    specs: [
      { label: 'Segmentierung', value: 'Apple Vision + Core Image' },
      { label: 'Kantenqualität', value: 'Geführter Filter + Farbsaum-Korrektur' },
      { label: 'Cloud-Upload', value: '0 Bytes (100% offline)' },
      { label: 'Konto', value: 'Nicht erforderlich' },
    ],
    steps: [
      {
        title: 'Warum Datenschutz bei biometrischen Fotos zählt',
        body: 'Hochauflösende Frontporträts sind sensible biometrische Daten. Kostenlose Web-Tools speichern Uploads oft auf Servern von Drittanbietern.',
      },
      {
        title: 'Wie SnapID Haare lokal freistellt',
        body: 'SnapID nutzt die Personensegmentierung von Apple auf dem Gerät mit geführter Kantenfilterung und Farbsaum-Korrektur, um feine Haarsträhnen sauber zu erhalten.',
      },
      {
        title: 'Offizielle Volltonfarben oder Originalhintergrund wechseln',
        body: 'Wechsle per Fingertipp zwischen Reinweiß, Hellgrau, Creme, Hellblau, Rot oder deinem Originalhintergrund.',
      },
      {
        title: 'Privater lokaler Tresor mit Verfolgung des 6-Monats-Ablaufs',
        body: 'Fertige Fotos bleiben in deinem privaten Aufgaben-Speicher auf dem Gerät, bis du sie ausdrücklich in Fotos speicherst oder teilst.',
      },
    ],
    checklist: [
      'Funktioniert im Flugmodus – kein Internet für Bearbeitung oder Export nötig.',
      'Keine Kontoerstellung, kein Login, keine Mikrofonberechtigung.',
      'Wechsel per Fingertipp zwischen sauberer Freistellung und Originalhintergrund.',
      'Automatische Erinnerung an die 6-Monats-Gültigkeit, damit du nie ein veraltetes Foto einreichst.',
    ],
    faqs: [
      {
        q: 'Braucht SnapID Apple Intelligence oder das neueste iPhone?',
        a: 'Nein. Die On-Device-Pipeline von SnapID mit Vision und Core Image läuft flüssig auf jedem iPhone oder iPad mit iOS 16 oder neuer.',
      },
    ],
  },
  'home-vs-cvs-passport-photo': {
    badge: 'Vergleich • Kosten & Qualität',
    shortTitle: 'SnapID vs. CVS / Walgreens: Kosten',
    title: 'SnapID zu Hause vs. CVS & Walgreens',
    excerpt: 'Vergleiche Kosten, Wiederholungen, digitale Dateien und Datenschutz: Passfoto zu Hause mit SnapID vs. $16.99–$17.99 im Laden.',
    readTime: '3 Min. Lesezeit',
    specPill: 'Unter $0.50 vs. $16.99+',
    specs: [
      { label: 'CVS / Walgreens', value: '$16.99–$17.99 (nur 2 Ausdrucke)' },
      { label: 'SnapID + 4×6', value: 'Ausdruck unter $0.50 + digital' },
      { label: 'Wiederholungen', value: 'Unbegrenzt zu Hause' },
      { label: 'Globale Vorgaben', value: '270+ Vorgaben (100+ Länder)' },
    ],
    steps: [
      {
        title: 'Preis: unter $0.50 pro Bogen vs. $16.99+ pro Person',
        body: 'Für eine vierköpfige Familie kosten Passfoto-Automaten in der Drogerie fast $70. Das Drucken von 4×6 Bögen aus SnapID kostet insgesamt unter $2.',
      },
      {
        title: 'Digital + Druck zusammen enthalten',
        body: 'Viele Drogerien verlangen extra für eine digitale Kopie oder bieten nur US-Ausdrucke im Format 2×2 an. SnapID exportiert beides – digital und 4×6 Bögen – für 270+ globale Vorgaben.',
      },
      {
        title: 'Unbegrenzte Wiederholungen mit Live-Fernvorschau',
        body: 'Kein gehetztes Thekenlicht oder verkrampfte Ausdrücke – mache so viele Aufnahmen aus 1.5 m, wie du willst, bis jede Konformitätsprüfung grün ist.',
      },
      {
        title: 'Wann eine Kabine im Laden noch sinnvoll ist',
        body: 'Wenn du einen physischen Rückenstempel eines gewerblichen Fotografen für einen Papierantrag für den kanadischen Pass brauchst, gehe in ein Studio; für fast alle anderen Pässe und Visa ist SnapID + ein Ausdruck für unter $0.50 schneller und günstiger.',
      },
    ],
    checklist: [
      'Spare $16+ pro Person beim Ausdruck im Handel.',
      'Erhalte sowohl konforme digitale Uploads als auch 4×6 Druckbögen mit 300 DPI.',
      '270+ internationale Vorlagen (nicht nur US 2×2).',
      '100% private Verarbeitung auf dem Gerät.',
    ],
    faqs: [
      {
        q: 'Werden zu Hause aufgenommene Passfotos rechtlich akzeptiert?',
        a: 'Ja. Das US Department of State, das HM Passport Office (UK), Schengen-Konsulate und die meisten Länder akzeptieren zu Hause aufgenommene Fotos ausdrücklich, solange sie die offiziellen Vorgaben für Größe, Licht und Hintergrund erfüllen.',
      },
    ],
  },
  'baby-passport-photo-at-home': {
    badge: 'Aufnahme • Babys & Neugeborene',
    shortTitle: 'Baby-Passfoto zu Hause',
    title: 'Baby-Passfoto zu Hause: auf weißem Laken',
    excerpt: 'Lege dein Baby auf ein glattes weißes Laken, fotografiere von oben und schneide auf 2×2 Zoll zu – ohne Studio, Hände oder Schnuller im Bild.',
    readTime: '3 Min. Lesezeit',
    specPill: '2×2 in • Weißes Laken',
    specs: [
      { label: 'Druckgröße', value: '2 × 2 Zoll (51 × 51 mm), wie bei Erwachsenen' },
      { label: 'Kopfhöhe', value: '1 bis 1⅜ Zoll (25–35 mm), Kinn bis Scheitel' },
      { label: 'Hintergrund', value: 'Glattes weißes oder gebrochen weißes Laken' },
      { label: 'Aufnahmezeitpunkt', value: 'Innerhalb der letzten 6 Monate' },
    ],
    steps: [
      {
        title: 'Weißes Laken ausbreiten und jede Falte glätten',
        body: 'Lege ein glattes weißes oder gebrochen weißes Laken auf Bett oder Boden. Das US-Außenministerium erlaubt ausdrücklich, ein Baby auf ein Laken zu legen oder einen Kindersitz mit einem Laken abzudecken, weil Babys nicht an einer Wand stehen können. Falten und Schatten auf dem Laken sind der häufigste Ablehnungsgrund – ziehe es also straff.',
      },
      {
        title: 'Ruhigen Moment wählen und alles vom Gesicht entfernen',
        body: 'Fotografiere direkt nach dem Füttern und einem Nickerchen, wenn dein Baby entspannt und wach ist. Nimm Mützen und Haarbänder ab, entferne den Schnuller und halte Hände, Spielzeug und dein eigenes Gesicht aus dem Bild – das Baby muss die einzige Person auf dem Foto sein.',
      },
      {
        title: 'Von direkt oben im weichen Fensterlicht fotografieren',
        body: 'Halte das Handy direkt über das Gesicht deines Babys, etwa eine Armlänge entfernt, nahe am Fenster, aber ohne direkte Sonne. Schalte den Blitz aus, um rote Augen und harte Schatten zu vermeiden. Ein gerolltes Handtuch unter dem Laken kann den Kopf stützen, damit er zur Kamera zeigt.',
      },
      {
        title: 'In SnapID zuschneiden, prüfen und exportieren',
        body: 'Öffne die beste Aufnahme in SnapID, wähle die Passvorlage deines Landes (z. B. US-Pass 2×2 Zoll) und lass die App das Gesicht ausrichten, den Kopf auf 1–1⅜ Zoll skalieren und den Hintergrund auf dem Gerät bereinigen. Exportiere ein 4×6-Druckblatt oder ein digitales JPEG und wiederhole so oft wie nötig – Babys kooperieren selten beim ersten Versuch.',
      },
    ],
    checklist: [
      'Glatter weißer oder gebrochen weißer Hintergrund ohne Falten, Schatten oder Muster.',
      'Gesicht vollständig sichtbar: kein Schnuller, keine Mütze, Hände oder Spielzeug davor.',
      'Kopf zentriert und 1–1⅜ Zoll vom Kinn bis zum Scheitel (US-Maß).',
      'Foto aus den letzten 6 Monaten – Babys verändern sich schnell, kein altes Bild wiederverwenden.',
    ],
    faqs: [
      {
        q: 'Darf ein Baby auf dem Passfoto die Augen geschlossen haben?',
        a: 'Bei Säuglingen akzeptiert das US-Außenministerium teilweise oder sogar vollständig geschlossene Augen, besonders bei Neugeborenen. Offene Augen sind besser, aber ein schlafendes Neugeborenes wird nicht automatisch abgelehnt. Ältere Kinder müssen beide Augen offen haben.',
      },
      {
        q: 'Darf ich mein Baby für das Passfoto hochhalten?',
        a: 'Dein Gesicht und deine Hände dürfen nicht auf dem Foto erscheinen. Das Baby auf ein weißes Laken zu legen oder in einen mit weißem Laken abgedeckten Kindersitz zu setzen, hält den Hintergrund glatt und dich aus dem Bild.',
      },
      {
        q: 'Ist das Baby-Passfoto anders groß als das eines Erwachsenen?',
        a: 'Nein. Ein US-Baby-Passfoto misst dieselben 2×2 Zoll (51×51 mm), mit einer Kopfhöhe von 1 bis 1⅜ Zoll. Andere Länder haben eigene Maße – wähle vor dem Zuschneiden die passende Vorlage in SnapID.',
      },
    ],
  },
  'india-passport-photo-size': {
    badge: 'Reisepass \u2022 Indien',
    shortTitle: 'Indische Passfotogr\u00f6\u00dfe',
    title: "Indische Passfotogröße: 630×810 oder 2×2 Zoll",
    excerpt: "Je nach Antragsweg: ICAO-Upload 630×810 px, Gesicht 80–85% auf Weiß; 2×2 Zoll (51×51 mm) bei Vertretungen im Ausland; im Passport Seva Kendra kein Foto nötig.",
    readTime: '3 Min. Lesezeit',
    specPill: '630\u00d7810 px \u2022 Wei\u00dfer Hintergrund',
    specs: [
      { label: 'Digitaler Upload', value: '630 \u00d7 810 px, Gesicht 80\u201385% des Bildes' },
      { label: 'Druck Ausland / OCI / Visum', value: '51 \u00d7 51 mm (2 \u00d7 2 Zoll), Kopf 25\u201335 mm' },
      { label: 'Hintergrund', value: 'Reinwei\u00df; dunkle Kleidung' },
      { label: 'Im PSK in Indien', value: 'Foto wird am Schalter gemacht' },
    ],
    steps: [
      { title: 'Zuerst den Antragsweg kl\u00e4ren \u2014 die Gr\u00f6\u00dfe folgt ihm', body: 'Seit September 2025 verlangen Passantr\u00e4ge ein ICAO-konformes Foto: Vertretungen im Ausland fordern den Upload eines 630\u00d7810-px-Bildes, bei dem das Gesicht 80\u201385% des Bildes vor reinwei\u00dfem Hintergrund ausf\u00fcllt. Viele Vertretungen und VFS-Checklisten im Ausland verlangen weiterhin ein gedrucktes Foto von 2\u00d72 Zoll (51\u00d751 mm), und OCI- sowie indische Visumfotos bleiben 51\u00d751 mm. In einem Passport Seva Kendra in Indien werden Sie am Schalter fotografiert, Erwachsene bringen also meist kein Foto mit. Pr\u00fcfen Sie vor dem Druck immer die Checkliste Ihrer Vertretung oder von VFS.' },
      { title: 'Vor wei\u00dfer Wand, dunkles Oberteil, Brille ab', body: 'Stellen Sie sich in weiches Fensterlicht vor eine wei\u00dfe Wand und tragen Sie ein dunkles Oberteil \u2014 wei\u00dfe oder helle Kleidung verschmilzt mit dem Hintergrund und ist ein h\u00e4ufiger Ablehnungsgrund. Nehmen Sie die Brille ab: Die ICAO-Richtlinie verlangt das, um Reflexionen zu vermeiden. Neutraler Ausdruck, Mund geschlossen, beide Augen offen und Blick direkt in die Kamera; Kopfbedeckungen sind nur aus religi\u00f6sen Gr\u00fcnden erlaubt und m\u00fcssen das ganze Gesicht zeigen.' },
      { title: 'In SnapID auf die exakte Gr\u00f6\u00dfe zuschneiden', body: '\u00d6ffnen Sie das Foto in SnapID und w\u00e4hlen Sie die passende Gr\u00f6\u00dfe \u2014 630\u00d7810 px f\u00fcr den Upload oder 51\u00d751 mm f\u00fcr den Druck \u2014 per Vorlage oder eigenen mm/px-Ma\u00dfen. Die App richtet die Augen aus, skaliert das Gesicht und bereinigt den Hintergrund auf dem Ger\u00e4t zu Reinwei\u00df. Halten Sie das Gesicht beim Upload gro\u00df (80\u201385%): Ein kleines Gesicht ist die klassische ICAO-Ablehnung.' },
      { title: 'Exportieren und vor dem Absenden pr\u00fcfen', body: 'Exportieren Sie das digitale JPEG f\u00fcr den Upload oder einen 4\u00d76-Bogen f\u00fcr den Druck. Zoomen Sie vor dem Absenden einmal hinein: keine Schatten auf Gesicht oder Wand, keine Reflexionen, Haare verdecken die Augen nicht, Hintergrund von Ecke zu Ecke gleichm\u00e4\u00dfig wei\u00df. Wenn etwas nicht stimmt, machen Sie das Foto zu Hause neu, statt den Antrag zu riskieren.' },
    ],
    checklist: [
      'Richtige Gr\u00f6\u00dfe f\u00fcr Ihren Weg: Upload 630\u00d7810 px oder Druck 51\u00d751 mm Ausland / OCI / Visum.',
      'Reinwei\u00dfer Hintergrund, dunkle Kleidung, keine Schatten oder Muster.',
      'Brille ab, neutraler Ausdruck, Mund geschlossen, beide Augen offen.',
      'Gesicht f\u00fcllt 80\u201385% des Uploads; Kopf 25\u201335 mm auf dem 2\u00d72-Zoll-Druck.',
    ],
    faqs: [
      { q: 'Ist ein indisches Passfoto 2\u00d72 Zoll oder 35\u00d745 mm?', a: 'Beide Gr\u00f6\u00dfen kommen je nach Weg vor. Der ICAO-Upload ist ein Hochformatbild mit 630\u00d7810 px (Verh\u00e4ltnis 35\u00d745 mm), Vertretungen im Ausland und OCI/Visum nutzen einen 2\u00d72-Zoll-Druck (51\u00d751 mm), und Papierformulare in Indien nutzten 35\u00d745 mm. Folgen Sie der Checkliste des genauen Antragsorts.' },
      { q: 'Darf ich auf dem indischen Passfoto eine Brille tragen?', a: 'Nehmen Sie sie ab. Die ICAO-Richtlinie von Passport Seva verlangt, die Brille zur Vermeidung von Reflexionen abzunehmen, und Glanz \u00fcber den Augen ist selbst bei klaren Gl\u00e4sern ein Ablehnungsgrund.' },
      { q: 'Muss ich ein Foto ins Passport Seva Kendra mitbringen?', a: 'Meist nicht: In einem PSK oder Post Office PSK in Indien wird Ihr Foto zusammen mit den Fingerabdr\u00fccken am Schalter aufgenommen. Kleinkinder und einige Kategorien sind Ausnahmen; pr\u00fcfen Sie Ihre Terminunterlagen.' },
    ],
  },
  'vietnam-evisa-photo': {
    badge: 'Visum • Vietnam e-Visa',
    shortTitle: 'Vietnam e-Visa Foto (4×6 cm)',
    title: 'Vietnam e-Visa Foto: 4×6 cm, JPG unter 2 MB',
    excerpt: "Regel von evisa.gov.vn: aktuelles Foto 4×6 cm als JPG/JPEG unter 2 MB, frontal, ohne Hut und Brille, formelle Kleidung, weißer Hintergrund – zu Hause machbar.",
    readTime: '3 Min. Lesezeit',
    specPill: '4×6 cm • JPG <2 MB',
    specs: [
      { label: 'Größe', value: '4 × 6 cm (40 × 60 mm, Hochformat 2:3)' },
      { label: 'Datei', value: 'JPG oder JPEG, unter 2 MB' },
      { label: 'Hintergrund', value: 'Rein weiß, keine Schatten' },
      { label: 'Pose', value: 'Frontal, ohne Hut und Brille' },
    ],
    steps: [
      { title: 'Die genaue Regel kennen, bevor Sie fotografieren', body: 'Das offizielle e-Visa-Portal Vietnams, evisa.gov.vn, verlangt ein aktuelles Bild von 4×6 cm im JPG- oder JPEG-Format mit weniger als 2 MB, frontal, ohne Hut, ohne Brille, in formeller Kleidung vor weißem Hintergrund. Achten Sie auf die Form: 4×6 cm ist ein Hochformat-Rechteck 2:3 — höher und schmaler als ein Passfoto mit 35×45 mm und nicht quadratisch wie das US-Foto mit 2×2 in. Verwenden Sie diese Zuschnitte also nicht wieder.' },
      { title: 'Vor weißer Wand fotografieren, Brille ab', body: 'Stellen Sie sich in weiches Fensterlicht vor eine schlichte weiße Wand, weit genug davon entfernt, um keinen Schatten zu werfen. Brille und Hut abnehmen — das Portal erlaubt beides nicht. Tragen Sie gepflegte, formelle Kleidung in einer Farbe, die sich vom Weiß abhebt, neutraler Ausdruck mit geschlossenem Mund, beide Augen offen und Blick gerade in die Kamera, Kopf und Schultern mittig.' },
      { title: 'In SnapID auf 40×60 mm zuschneiden und JPG exportieren', body: 'Öffnen Sie die Aufnahme in SnapID und stellen Sie eine benutzerdefinierte Größe von 40×60 mm ein (oder eine 2:3-Pixelgröße wie 600×900 px — das Portal nennt Zentimeter, keine Pixel, also genügt jede saubere 2:3-Datei). Lassen Sie die Augen ausrichten, den Kopf zentrieren und den Hintergrund auf dem Gerät zu reinem Weiß säubern, dann exportieren Sie ein einzelnes digitales JPG. Prüfen Sie vor dem Hochladen, ob die Datei unter 2 MB liegt und wirklich auf .jpg oder .jpeg endet — ein iPhone-HEIC geht nicht.' },
      { title: 'Porträt plus Pass-Datenseite hochladen', body: 'Der Antrag verlangt zwei Bilder: Ihr Porträt und ein klares Bild der Datenseite Ihres Passes. Laden Sie das 4×6-Porträt in das Fotofeld hoch, keinen Ausschnitt des im Pass gedruckten Fotos. Warnt das Portal vor dem Foto, beheben Sie zuerst die üblichen Ursachen — Brille, nicht weißer oder schattiger Hintergrund, falsche Form oder Datei über 2 MB — und laden Sie eine frische Aufnahme hoch, statt die alte weiter zu bearbeiten.' },
    ],
    checklist: [
      'Aktuelles Foto, Form 4×6 cm (40×60 mm, Hochformat 2:3), nicht quadratisch.',
      'JPG- oder JPEG-Datei unter 2 MB — kein HEIC oder PNG.',
      'Rein weißer Hintergrund, keine Schatten, formelle Kleidung mit Kontrast zu Weiß.',
      'Frontal, Mund geschlossen, beide Augen offen, ohne Hut und Brille.',
    ],
    faqs: [
      { q: 'Wie groß ist ein Vietnam e-Visa Foto in Pixeln?', a: 'Das Portal nennt 4×6 cm und veröffentlicht keine Pixelgröße. Das ist ein Hochformat 2:3, eine Datei wie 600×900 px passt also. Geprüft werden beim Hochladen tatsächlich das JPG/JPEG-Format und die Dateigröße unter 2 MB.' },
      { q: 'Darf ich auf dem Vietnam e-Visa Foto eine Brille tragen?', a: 'Nein. Die offizielle Anweisung sagt ohne Brille und nennt keine Ausnahme — nehmen Sie auch eine Sehbrille ab, denn Blendung über den Augen ist ein häufiger Grund für eine Warnung des Portals.' },
      { q: 'Kann ich mein Passfoto für das Vietnam e-Visa wiederverwenden?', a: 'Nur wenn es bereits alles erfüllt: aktuell, Form 4×6 cm, weißer Hintergrund, ohne Brille, als JPG unter 2 MB. Ein Ausschnitt aus der Datenseite oder ein quadratischer 2×2-in-Zuschnitt passt nicht — machen Sie ein neues Foto.' },
    ],
  },
  'taiwan-passport-photo': {
    badge: 'Reisepass • Taiwan',
    shortTitle: 'Taiwan Passfoto (35×45 mm)',
    title: 'Taiwan Passfoto: 35×45 mm, Kopf 32–36 mm',
    excerpt: 'BOCA-Regel: zwei identische Farbfotos aus den letzten 6 Monaten, 35×45 mm, Kopf 32–36 mm vom Kinn zum Scheitel, weißer Hintergrund, Ohren sichtbar.',
    readTime: '3 Min. Lesezeit',
    specPill: '35×45 mm • Weißer Hintergrund',
    specs: [
      { label: 'Druckgröße', value: '35 × 45 mm (3,5 × 4,5 cm, ohne Rand)' },
      { label: 'Kopfhöhe', value: '32–36 mm Kinn bis Scheitel (70–80%)' },
      { label: 'Hintergrund', value: 'Rein weiß, keine Schatten' },
      { label: 'Digitale Datei', value: 'JPG/JPEG, ≥413×531 px, ≤5 MB' },
    ],
    steps: [
      {
        title: 'Die genaue BOCA-Regel kennen, bevor Sie fotografieren',
        body: 'Das taiwanische Büro für konsularische Angelegenheiten (BOCA) verlangt zwei identische Farbfotos aus den letzten sechs Monaten, 35 mm breit und 45 mm hoch ohne Rand, mit einem Kopfmaß von 32–36 mm vom Kinn zum Scheitel — etwa 70–80% der Bildhöhe — zentriert vor rein weißem Hintergrund. Das ist weder der quadratische US-Zuschnitt 2×2 Zoll noch der schmalere 33×48-mm-Zuschnitt für Festlandchina, also verwenden Sie diese Dateien nicht wieder.',
      },
      {
        title: 'Auf Augenhöhe, etwa 1,2 m entfernt, vor einer echten weißen Wand fotografieren',
        body: 'Die BOCA schreibt das Objektiv auf Augenhöhe vor, rund 1,2 m vom Gesicht entfernt (mindestens 1 m), mit gleichmäßigem Licht ohne Schatten oder Reflexe — ein nahes Selfie verzerrt das Kopfverhältnis. Blicken Sie frontal in die Kamera, neutraler Ausdruck, Mund geschlossen, beide Augen offen, Haare nicht über Brauen oder Augen, beide Gesichtsränder und die Ohren sichtbar. Eine Brille ist nur ohne Reflexe, ohne Tönung und ohne dicke Fassung über den Augen erlaubt; farbige Kontaktlinsen sind nicht zulässig.',
      },
      {
        title: 'In SnapID auf 35×45 mm zuschneiden und das Kopfmaß prüfen',
        body: 'Öffnen Sie die Aufnahme in SnapID, stellen Sie eine benutzerdefinierte Größe von 35×45 mm ein und skalieren Sie so, dass Kinn bis Scheitel zwischen 32 und 36 mm liegt, der Kopf zentriert ist und die oberen Schultern zu sehen sind. Bleiben Sie bei Ihrem echten Aussehen: Die BOCA erlaubt keine zusammengesetzten, gespiegelten oder veränderten Fotos, also fotografieren Sie vor einer echten weißen Wand, ohne Beauty-Filter und ohne das Selfie zu spiegeln. Exportieren Sie ein JPG mit mindestens 413×531 px und höchstens 5 MB für den Upload oder ein 4×6-Druckblatt für hochwertiges Fotopapier, das Sie auf 35×45 mm schneiden.',
      },
      {
        title: 'Zwei identische Abzüge einreichen — oder hochladen und einen Abzug mitbringen',
        body: 'Papieranträge brauchen zwei identische Abzüge. Wer bei der BOCA oder einer MOFA-Zweigstelle über das Online-Termin-System beantragt, kann das JPG hochladen, muss als Einzelantragsteller aber trotzdem ein identisches Farb-Papierfoto beilegen, weil das ausgedruckte Antragsblatt nur schwarz-weiß ist. Wird das Foto abgelehnt, verlangt die BOCA zwei neue aktuelle Papierfotos — korrigieren Sie Kopfgröße, Schatten oder verdeckte Ohren und fotografieren Sie neu, statt weiter zu bearbeiten.',
      },
    ],
    checklist: [
      'Farbfoto aus den letzten 6 Monaten; zwei identische Abzüge.',
      '35×45 mm ohne Rand; Kopf 32–36 mm Kinn bis Scheitel, zentriert.',
      'Rein weißer Hintergrund, gleichmäßiges Licht, keine Schatten, Reflexe oder roten Augen.',
      'Neutraler Ausdruck, Mund geschlossen, Ohren und beide Gesichtsränder sichtbar; keine farbigen Kontaktlinsen.',
    ],
    faqs: [
      {
        q: 'Darf ich auf dem Taiwan Passfoto eine Brille tragen?',
        a: 'Ja, wenn die Augen klar und ohne Reflexe sichtbar sind. Vermeiden Sie getönte Gläser und dicke Fassungen, und die Fassung darf keinen Teil der Augen verdecken. Farbige Kontaktlinsen sind nicht erlaubt.',
      },
      {
        q: 'Kann ich ein US-Foto 2×2 Zoll oder ein China-Foto 33×48 mm wiederverwenden?',
        a: 'Nein. Taiwans Format ist 35×45 mm mit 32–36 mm Kopfhöhe. Ein quadratischer US-Zuschnitt oder der schmalere, höhere China-Zuschnitt bringt das Kopfverhältnis aus dem Bereich — schneiden Sie aus dem Original neu zu.',
      },
      {
        q: 'Welche Datei braucht der BOCA-Online-Upload?',
        a: 'JPG oder JPEG in RGB-Farbe, mindestens 413 px breit und 531 px hoch, höchstens 5 MB. Einzelantragsteller online legen zusätzlich ein identisches Farb-Papierfoto bei.',
      },
    ],
  },
  'singapore-passport-photo': {
    badge: 'Reisepass • Singapur',
    shortTitle: 'Singapur Passfoto (400×514 px)',
    title: 'Singapur Passfoto: 400×514 px für ICA-Upload',
    excerpt: 'Der ICA-e-Services-Upload muss exakt 400×514 px groß sein, höchstens 3 Monate alt, weißer Hintergrund; gedruckt 35×45 mm matt oder halbmatt.',
    readTime: '3 Min. Lesezeit',
    specPill: '400×514 px • Weißer Hintergrund',
    specs: [
      { label: 'Online-Upload', value: 'Exakt 400 × 514 px' },
      { label: 'Druckgröße', value: '35 × 45 mm, ohne Rand' },
      { label: 'Hintergrund', value: 'Reinweiß, keine Schatten' },
      { label: 'Aufnahmealter', value: 'Letzte 3 Monate' },
    ],
    steps: [
      {
        title: 'Die exakte ICA-Größe kennen, bevor Sie auslösen',
        body: 'Singapurs Immigration & Checkpoints Authority (ICA) verlangt beim Upload über ihre e-Services ein Foto von exakt 400 × 514 Pixeln – eine feste Größe, kein Mindestmaß. Ein gedrucktes Foto für einen Papierantrag ist 35 mm breit und 45 mm hoch, ohne Rand, auf mattem oder halbmattem Fotopapier. In beiden Fällen muss es ein neues Farbfoto aus den letzten 3 Monaten sein, vor reinweißem Hintergrund und nach ISO- und ICAO-Spezifikationen.',
      },
      {
        title: 'Kein Selfie – fotografieren lassen oder Fernauslöser',
        body: 'ICA weist darauf hin, dass Selfies mit dem Handy ihre Fotoanforderungen normalerweise nicht erfüllen und den Antrag verzögern können, und empfiehlt, eine andere Person fotografieren zu lassen. Stellen Sie sich vor eine echte weiße Wand in gleichmäßigem Licht, schauen Sie auf Augenhöhe in die Kamera, neutraler Ausdruck, Mund geschlossen, Augen offen, und lösen Sie aus etwa 1,5 m Entfernung mit einem zweiten Handy oder Browser aus, damit das Weitwinkelobjektiv den Kopf nicht verzerrt.',
      },
      {
        title: 'Auf 400×514 px zuschneiden, aber nicht verändern',
        body: 'ICA empfiehlt Handy-Apps, die für Pass- oder Ausweisfotos gemacht sind, und erlaubt das Ändern der Bildgröße, verbietet aber jede andere Veränderung oder Verschönerung, einschließlich geänderter Gesichtszüge oder Fotofilter. Fotografieren Sie also vor einer echten weißen Wand, schalten Sie den Beauty-Modus aus und stellen Sie in SnapID eine benutzerdefinierte Größe von 400×514 px ein, Kopf und Schultern mittig, Export ohne Retusche. Die endgültige Annahme entscheidet ICA.',
      },
      {
        title: 'Über e-Services hochladen oder matt ausdrucken',
        body: 'Online laden Sie die Datei mit 400×514 px über ICA e-Services hoch, als JPG, JPEG, HEIC, HEIF oder PNG, höchstens 8 MB. Für die Papierabgabe drucken Sie 35×45 mm auf mattes oder halbmattes (nicht reflektierendes) Fotopapier. Lehnt ICA das Foto ab, beheben Sie die Ursache – Schatten, gräulicher Hintergrund, Selfie-Winkel oder älter als 3 Monate – und fotografieren Sie neu, statt weiter zu bearbeiten.',
      },
    ],
    checklist: [
      'Neues Farbfoto aus den letzten 3 Monaten.',
      'Online-Upload exakt 400×514 px; Druck 35×45 mm ohne Rand.',
      'Reinweißer Hintergrund, gleichmäßiges Licht, keine Schatten oder Graustich.',
      'Keine Filter oder Retusche – nur Größe ändern, echtes Aussehen.',
    ],
    faqs: [
      {
        q: 'Kann ich das Singapur-Passfoto mit dem Handy machen?',
        a: 'Ja, aber nicht als Nahaufnahme-Selfie. ICA empfiehlt Apps für Passfotos und eine andere Person als Fotografen, weil Selfies die Anforderungen normalerweise nicht erfüllen und den Antrag verzögern können.',
      },
      {
        q: 'Ist 35×45 mm dasselbe wie 400×514 px?',
        a: 'Fast, aber nicht exakt – die Proportionen unterscheiden sich leicht. Exportieren Sie für den e-Services-Upload exakt 400×514 px und für den Druck einen separaten 35×45-mm-Ausschnitt, statt eines ins andere zu strecken.',
      },
      {
        q: 'Welche Datei braucht der ICA-e-Services-Upload?',
        a: 'Exakt 400×514 Pixel, als JPG, JPEG, HEIC, HEIF oder PNG, höchstens 8 MB, innerhalb der letzten 3 Monate aufgenommen, vor reinweißem Hintergrund (geprüft am 26.12.2026).',
      },
    ],
  },
};

const FR_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: 'Passeport • États-Unis',
    shortTitle: 'Photo de passeport américain (2×2 in)',
    title: 'Photo de passeport américain à la maison (2×2 in)',
    excerpt: 'Règles exactes du Département d\'État américain : 2×2 pouces (51×51 mm), tête de 1 à 1⅜ in, fond blanc ou blanc cassé, JPEG numérique ou planche 4×6.',
    readTime: '3 min de lecture',
    specPill: '2×2 in • 300 DPI',
    specs: [
      { label: 'Taille d\'impression', value: '2 × 2 in (51 × 51 mm)' },
      { label: 'Taille numérique', value: '600×600 à 1200×1200 px' },
      { label: 'Fond', value: 'Blanc ou blanc cassé' },
      { label: 'Hauteur de tête', value: '1 à 1⅜ in (50%–69%)' },
    ],
    steps: [
      {
        title: 'Choisissez « US Passport (2×2 in) » dans SnapID',
        body: 'Ouvrez SnapID et choisissez le modèle officiel US Passport. Il verrouille automatiquement le format 1:1, la cible de 300 DPI et le profil de fond blanc.',
      },
      {
        title: 'Placez-vous à 1.5 m de l\'appareil et à 20 cm du mur',
        body: 'Utilisez le déclencheur à distance sans fil de SnapID sur un second téléphone ou le navigateur d\'un ordinateur portable pour éviter la distorsion grand-angle des selfies et les ombres sur le mur.',
      },
      {
        title: 'Alignez les yeux, remplacez le fond et lancez les contrôles',
        body: 'SnapID met les deux pupilles à niveau, ajuste la hauteur de tête à 50 %–69 % du cadre, remplace le fond proprement sur l\'appareil et vérifie l\'éclairage et les lunettes.',
      },
      {
        title: 'Exportez un JPEG numérique ou une planche d\'impression 4×6',
        body: 'Enregistrez un JPEG unique pour un renouvellement en ligne ou exportez une planche de 4×6 pouces avec repères de coupe à imprimer chez CVS, Walgreens ou Walmart pour moins de $0.50.',
      },
    ],
    checklist: [
      'Photo prise au cours des 6 derniers mois (SnapID suit automatiquement votre date d\'expiration à 6 mois).',
      'Pas de lunettes — les règles du Département d\'État américain interdisent les lunettes sur les photos de passeport.',
      'Expression neutre ou sourire naturel, les deux yeux ouverts, en regardant droit devant.',
      'Fond blanc uni ou blanc cassé, sans aucune ombre dure derrière les oreilles.',
    ],
    faqs: [
      {
        q: 'Puis-je porter des lunettes sur une photo de passeport américain ?',
        a: 'Non. Les lunettes ne sont plus autorisées sur les photos de passeport américain depuis 2016, sauf avec un certificat médical signé.',
      },
      {
        q: 'Quelle taille de fichier faut-il pour le renouvellement en ligne d\'un passeport américain ?',
        a: 'Format JPEG, format carré 1:1, au moins 600×600 pixels. (Le plafond strict de ≤240 KB s\'applique aux envois de visa DS-160.) SnapID gère automatiquement le dimensionnement et la compression.',
      },
      {
        q: "Puis-je prendre ma photo de passeport américain à la maison ?",
        a: "Oui, si elle respecte les règles du Département d’État vérifiées le 24 déc. 2026 : couleur, moins de 6 mois, 2×2 pouces, tête de 1 à 1⅜ in, fond blanc ou blanc cassé uni, sans lunettes. Le modèle US de SnapID cadre et contrôle ces points ; l’acceptation finale revient au Département d’État.",
      },
      {
        q: "Fond blanc ou blanc cassé : lequel est correct ?",
        a: "Les deux sont acceptés si le fond est uni, sans ombres, texture ni objets. Le modèle US de SnapID exporte un blanc uni, dans la règle ; évitez les murs à motifs ou avec des ombres.",
      },
    ],
  },
  'uk-passport-photo': {
    badge: 'Passeport • Royaume-Uni',
    shortTitle: 'Photo de passeport britannique (35×45 mm)',
    title: 'Exigences photo passeport britannique (35×45 mm)',
    excerpt: 'Normes du HM Passport Office : impression 35×45 mm ou numérique 600×750 px minimum, fond crème ou gris clair uni, expression neutre.',
    readTime: '3 min de lecture',
    specPill: '35×45 mm • Crème/Gris',
    specs: [
      { label: 'Taille d\'impression', value: '35 × 45 mm' },
      { label: 'Numérique min.', value: '600 × 750 px (≥50 KB)' },
      { label: 'Fond', value: 'Crème / Gris clair (#F0EDE8)' },
      { label: 'Hauteur de tête', value: '29–34 mm' },
    ],
    steps: [
      {
        title: 'Choisissez le modèle UK Passport',
        body: 'Sélectionnez United Kingdom Passport dans SnapID pour appliquer les proportions 35×45 mm et le fond gris clair/crème conforme aux normes HMPO.',
      },
      {
        title: 'Photographiez de face, éclairage uniforme, à 1.5 m',
        body: 'Placez-vous face à une fenêtre avec une douce lumière du jour, à 20 cm du mur, bouche fermée et expression neutre.',
      },
      {
        title: 'Vérifiez le cadrage et le fond HMPO',
        body: 'SnapID ajuste la hauteur de tête entre 29 et 34 mm et contrôle les yeux rouges, les reflets et les ombres irrégulières.',
      },
      {
        title: 'Exportez le fichier numérique ou une planche 4×6',
        body: 'Téléversez le JPEG numérique haute résolution directement dans les demandes en ligne sur GOV.UK ou imprimez une planche 4×6 pour une demande papier.',
      },
    ],
    checklist: [
      'Fond crème uni ou gris clair — évitez un blanc trop lumineux et surexposé s\'il efface les cheveux clairs.',
      'Expression neutre, bouche fermée ; ni sourire ni froncement de sourcils.',
      'Pas de lunettes sauf nécessité (et jamais avec reflets ou verres teintés).',
      'Aucune retouche beauté numérique ni correction des yeux rouges au pinceau.',
    ],
    faqs: [
      {
        q: 'Puis-je téléverser une photo numérique SnapID directement sur GOV.UK ?',
        a: 'Oui. GOV.UK vous permet de téléverser une photo numérique directement depuis votre appareil, sans code de cabine photo.',
      },
      {
        q: 'Pourquoi le Royaume-Uni préfère-t-il le gris clair ou le crème ?',
        a: 'Le HM Passport Office recommande un gris clair uni ou un crème pour que les contours du visage et les cheveux clairs restent nettement séparés du fond.',
      },
      {
        q: 'De quand doit dater la photo de passeport britannique ?',
        a: 'Prise au cours du dernier mois — bien plus strict que les 6 mois admis par la plupart des pays — et il faut une nouvelle photo pour chaque nouveau passeport, même si votre apparence n’a pas changé (GOV.UK, vérifié le 26 déc. 2026). Ne réutilisez pas la photo de l’ancien passeport.',
      },
      {
        q: 'Quelles règles de taille et de retouche pour la photo numérique ?',
        a: 'Au moins 600×750 px, entre 50 Ko et 10 Mo, en couleur, nette et au point, et non altérée par un logiciel. Exportez sans filtres beauté ni retouche ; l’acceptation finale revient au HM Passport Office.',
      },
    ],
  },
  'china-passport-visa-photo': {
    badge: 'Passeport et visa • Chine',
    shortTitle: 'Passeport et visa Chine (33×48 mm)',
    title: 'Photo passeport et visa Chine : normes (33×48 mm)',
    excerpt: 'Exigences strictes NIA et COVA : impression 33×48 mm, numérique 354×472 à 420×560 px, fond blanc pur, oreilles visibles, vêtements foncés.',
    readTime: '3 min de lecture',
    specPill: '33×48 mm • Blanc',
    specs: [
      { label: 'Taille d\'impression', value: '33 × 48 mm' },
      { label: 'Pixels numériques', value: '354×472 à 420×560 px' },
      { label: 'Fond', value: 'Blanc pur (#FFFFFF)' },
      { label: 'Taille du fichier', value: 'JPEG 40 KB – 120 KB' },
    ],
    steps: [
      {
        title: 'Choisissez le modèle China Passport / COVA Visa',
        body: 'SnapID configure le format exact 33×48 mm, le fond blanc pur et les limites strictes de pixels et de taille de fichier exigées par les consulats chinois.',
      },
      {
        title: 'Portez des vêtements foncés et montrez les deux oreilles',
        body: 'Évitez les hauts blancs ou pâles sur fond blanc. Glissez vos cheveux derrière les deux oreilles et retirez colliers et boucles d\'oreilles.',
      },
      {
        title: 'Utilisez la capture à distance sans fil à 1.5 m',
        body: 'Photographiez à hauteur des yeux avec un éclairage frontal uniforme, sans ombres sous le menton ni sous le nez.',
      },
      {
        title: 'Exportez un JPEG conforme ou une planche 4×6',
        body: 'SnapID dimensionne automatiquement le JPEG pour les envois COVA / China Consular App et génère une planche d\'impression 4×6 quand des copies papier sont nécessaires.',
      },
    ],
    checklist: [
      'Les deux oreilles et les sourcils doivent être clairement visibles.',
      'Portez des vêtements foncés ou contrastés — jamais de blanc.',
      'Ni lunettes, ni chapeau, ni bijoux visibles.',
      'Taille du fichier JPEG strictement entre 40 KB et 120 KB pour les formulaires COVA en ligne.',
    ],
    faqs: [
      {
        q: 'Pourquoi la China Consular App rejette-t-elle si souvent les photos ?',
        a: 'La plupart des rejets viennent de chemises blanches qui se fondent dans le fond, d\'oreilles couvertes, d\'ombres irrégulières ou de tailles de fichier hors de la plage 40–120 KB. SnapID vérifie tout cela en local.',
      },
      {
        q: 'La même photo convient-elle au passeport chinois et au visa chinois ?',
        a: 'Oui, les deux utilisent la norme 33×48 mm sur fond blanc pur.',
      },
    ],
  },
  'canada-passport-photo': {
    badge: 'Passeport • Canada',
    shortTitle: 'Photo de passeport Canada (50×70 mm)',
    title: 'Exigences photo passeport Canada (50×70 mm)',
    excerpt: 'Dimensions IRCC : 50×70 mm (2×2¾ in), du sommet du crâne au menton 31–36 mm, fond blanc/clair uni, expression strictement neutre.',
    readTime: '3 min de lecture',
    specPill: '50×70 mm • Tête 31–36 mm',
    specs: [
      { label: 'Taille d\'impression', value: '50 × 70 mm (2 × 2¾ in)' },
      { label: 'Hauteur de tête', value: '31–36 mm (du crâne au menton)' },
      { label: 'Fond', value: 'Blanc uni / clair' },
      { label: 'DPI', value: '300 DPI minimum' },
    ],
    steps: [
      {
        title: 'Sélectionnez Canada Passport / PR (50×70 mm)',
        body: 'SnapID applique le cadre plus haut de 50×70 mm et ajuste votre mesure du sommet du crâne au menton à la plage exacte de 31–36 mm exigée par IRCC.',
      },
      {
        title: 'Photographiez sans aucune ombre à 1.5 m',
        body: 'IRCC Canada est réputé très strict sur les ombres derrière les oreilles et sous le menton. Placez-vous à plus de 20 cm du mur, face à une fenêtre lumineuse.',
      },
      {
        title: 'Vérifiez l\'expression neutre et le cadrage',
        body: 'Consultez la liste de conformité dans SnapID pour confirmer des épaules centrées, des yeux à niveau et un fond blanc propre.',
      },
      {
        title: 'Exportez l\'envoi numérique PR ou une planche 4×6',
        body: 'Utilisez un JPEG numérique pour les portails en ligne PR/eTA, ou vérifiez si votre demande papier de passeport exige le tampon d\'un photographe professionnel au verso.',
      },
    ],
    checklist: [
      'Hauteur du sommet du crâne au menton strictement de 31–36 mm.',
      'Expression faciale neutre, bouche fermée, sans sourire.',
      'Éclairage uniforme, sans aucune ombre sur le visage ni sur le fond.',
      'Remarque : les demandes papier de passeport canadien exigent le tampon du photographe avec nom et date au verso ; les portails en ligne d\'IRCC acceptent directement les envois numériques.',
    ],
    faqs: [
      {
        q: 'Puis-je utiliser une photo faite à la maison pour un renouvellement PR canadien en ligne ?',
        a: 'Oui, les portails en ligne de carte PR et de citoyenneté acceptent les photos numériques 50×70 mm qui respectent les normes IRCC en pixels et en éclairage.',
      },
    ],
  },
  'japan-korea-passport-photo': {
    badge: 'Passeport • Japon et Corée',
    shortTitle: 'Passeport Japon et Corée (35×45 mm)',
    title: 'Photo passeport Japon et Corée du Sud (35×45 mm)',
    excerpt: 'Règles exactes 35×45 mm pour passeports et visas japonais et coréens : tête 32–36 mm, fond blanc/clair uni, photo de moins de 6 mois.',
    readTime: '3 min de lecture',
    specPill: '35×45 mm • 300 DPI',
    specs: [
      { label: 'Taille d\'impression', value: '35 × 45 mm' },
      { label: 'Hauteur de tête', value: '32–36 mm (Japon : 34±2 mm)' },
      { label: 'Fond', value: 'Blanc uni (#FFFFFF)' },
      { label: 'Marge supérieure', value: '4±2 mm au-dessus de la tête' },
    ],
    steps: [
      {
        title: 'Choisissez le modèle Japan ou South Korea Passport',
        body: 'SnapID inclut des modèles dédiés pour le Japon (tête de 34±2 mm, marge supérieure de 4±2 mm) et la Corée du Sud (tête de 32–36 mm, fond blanc pur).',
      },
      {
        title: 'Photographiez de face, cheveux dégagés des yeux',
        body: 'Assurez-vous que la frange ne couvre ni les sourcils ni les yeux, et gardez les épaules bien droites face à l\'appareil, à 1.5 m de distance.',
      },
      {
        title: 'Nettoyez le fond au niveau des cheveux',
        body: 'Remplacez les tons irréguliers du mur par un blanc pur sur l\'appareil, tout en préservant les contours naturels des cheveux.',
      },
      {
        title: 'Exportez en numérique ou en planche 4×6 / format L',
        body: 'Enregistrez pour les demandes en ligne MyNaPortal / Government24 ou imprimez une planche à 300 DPI avec repères de coupe.',
      },
    ],
    checklist: [
      'Hauteur de tête de 32–36 mm avec 2–6 mm de marge au-dessus des cheveux.',
      'Fond blanc uni, sans motifs ni dominante de couleur.',
      'Ni lentilles de contact colorées, ni montures épaisses, ni filtres beauté.',
      'Photo prise au cours des 6 derniers mois.',
    ],
    faqs: [
      {
        q: 'Les dimensions des photos de passeport du Japon et de la Corée du Sud sont-elles identiques ?',
        a: 'Les deux sont en 35×45 mm avec une hauteur de tête presque identique de 32–36 mm, mais la Corée du Sud exige strictement un blanc pur tandis que le Japon autorise les fonds clairs unis.',
      },
    ],
  },
  'passport-photo-validity': {
    badge: 'Passeport • Validité et expiration',
    shortTitle: 'Validité d\'une photo de passeport',
    title: 'Validité d\'une photo de passeport : les délais',
    excerpt: 'Photos passeport et visa : moins de 6 mois en général, 1 mois seulement au Royaume-Uni. SnapID suit le délai de 6 mois pour vous.',
    readTime: '4 min de lecture',
    specPill: 'Règle des 6 mois • R.-Uni : 1 mois',
    specs: [
      { label: 'Passeport et visa US', value: 'Moins de 6 mois' },
      { label: 'Passeport britannique', value: 'Dernier mois' },
      { label: 'Visa Schengen', value: 'Pas plus de 6 mois' },
      { label: 'Visa Chine et loterie DV', value: 'Moins de 6 mois' },
    ],
    steps: [
      {
        title: 'Une photo n\'a pas de date d\'expiration — mais une fenêtre d\'acceptation',
        body: 'Aucune autorité n\'imprime de date d\'expiration sur votre photo. À la place, chaque demande fixe une fenêtre de récence : le Département d\'État américain indique que votre photo de passeport « doit avoir été prise au cours des 6 derniers mois », et la même règle des 6 mois couvre les photos de visa américain (DS-160). Une fois votre photo plus ancienne que la fenêtre, elle est simplement refusée — la fenêtre joue le rôle d\'une date d\'expiration.',
      },
      {
        title: 'Les fenêtres, pays par pays',
        body: 'Passeport et visa américains : au cours des 6 derniers mois (travel.state.gov). Visa Schengen : pas plus de 6 mois selon le Code des visas de l\'UE (les listes de contrôle des États membres, par ex. celle du ministère tchèque des Affaires étrangères, le formulent mot pour mot). Visa chinois : au cours des 6 derniers mois (exigences photo publiées par les ambassades chinoises et la demande COVA). Passeport canadien : au cours des 6 derniers mois, et le photographe inscrit la date au verso du tirage (canada.ca). Loterie DV : au cours des 6 derniers mois — et réutiliser la photo d\'une participation d\'une année précédente vous rend inéligible. Le Royaume-Uni est l\'exception stricte : GOV.UK exige une photo « prise au cours du dernier mois », plus une photo entièrement nouvelle pour chaque nouveau passeport, même si votre apparence n\'a pas changé.',
      },
      {
        title: 'Ne confondez pas validité de la photo et validité du passeport',
        body: 'Le document et la photo suivent des horloges différentes. Un passeport américain délivré à 16 ans ou plus est valable 10 ans (5 ans avant 16 ans), mais la photo jointe à un renouvellement doit toujours dater des 6 derniers mois — vous ne pouvez pas réutiliser la photo vieille de dix ans imprimée dans votre ancien passeport. Un passeport valide ne rend jamais une vieille photo acceptable, et une photo récente ne prolonge jamais un passeport qui expire.',
      },
      {
        title: 'Refaites la photo tôt si votre apparence a changé',
        body: 'Six mois est la limite extérieure, pas une garantie. Le Département d\'État américain avertit que si une photo ne reflète pas votre apparence actuelle — même si elle a moins de 6 mois — l\'ambassade ou le consulat en demandera une nouvelle. Un grand changement de coiffure, une nouvelle pilosité faciale ou une variation de poids importante sont autant de raisons de refaire la photo dans la fenêtre, et le visage des enfants change encore plus vite.',
      },
      {
        title: 'Laissez SnapID suivre la fenêtre de 6 mois pour vous',
        body: 'SnapID suit automatiquement votre date d\'expiration à 6 mois : chaque photo enregistrée porte sa fenêtre de validité, et le rappel automatique de validité à 6 mois vous avertit avant que vous ne soumettiez une photo périmée. Quand le rappel se déclenche, refaites la photo en une minute avec le modèle officiel de votre document — sans visite en studio, sans deviner à partir des dates de fichiers.',
      },
    ],
    checklist: [
      'Vérifiez la date de prise avant de réutiliser une photo enregistrée — la plupart des fenêtres se ferment à 6 mois.',
      'Vous demandez un passeport britannique ? La fenêtre est le dernier mois, pas les 6 derniers mois.',
      'Ne réutilisez jamais la photo de loterie DV de l\'année dernière — le Département d\'État rend les participations réutilisées inéligibles.',
      'Refaites la photo tôt après un grand changement d\'apparence, même dans la fenêtre des 6 mois.',
      'SnapID suit automatiquement votre date d\'expiration à 6 mois, avec un rappel avant qu\'elle n\'arrive à échéance.',
    ],
    faqs: [
      {
        q: 'Une photo de passeport expire-t-elle ?',
        a: 'Il n\'y a pas de date d\'expiration imprimée, mais les fenêtres d\'acceptation jouent ce rôle : la plupart des autorités n\'acceptent que les photos prises au cours des 6 derniers mois, et le Royaume-Uni seulement au cours du dernier mois. Une photo plus ancienne que la fenêtre est refusée : considérez 6 mois comme son expiration pratique.',
      },
      {
        q: 'Puis-je réutiliser la photo de mon passeport actuel lors du renouvellement ?',
        a: 'Presque jamais. Un passeport américain est valable 10 ans, mais la photo de renouvellement doit dater des 6 derniers mois : celle de votre ancien passeport est donc beaucoup trop vieille. Le Royaume-Uni va plus loin : GOV.UK exige une nouvelle photo pour chaque nouveau passeport, même si votre apparence n\'a pas changé.',
      },
      {
        q: 'Une photo de 5 mois reste-t-elle valable si mon apparence a changé ?',
        a: 'Pas nécessairement. Le Département d\'État américain indique que si votre photo ne reflète pas votre apparence actuelle, l\'ambassade ou le consulat demandera une nouvelle photo — même si elle a moins de 6 mois. Si vous avez beaucoup changé, refaites-la.',
      },
      {
        q: 'Comment fonctionne le suivi d\'expiration de SnapID ?',
        a: 'SnapID suit automatiquement la fenêtre de validité de 6 mois de votre photo enregistrée et vous le rappelle avant qu\'elle n\'arrive à échéance, pour que vous ne soumettiez jamais une photo périmée par erreur. Le moment venu, refaites la photo dans l\'application avec le modèle officiel du document demandé.',
      },
    ],
  },
  'schengen-visa-photo': {
    badge: 'Visa • Europe (29 pays)',
    shortTitle: 'Photo visa Schengen (35×45 mm)',
    title: 'Photo visa Schengen : exigences pour 29 pays',
    excerpt: 'Règles photo 35×45 mm conformes OACI pour la France, l\'Allemagne, l\'Italie, l\'Espagne et tous les pays Schengen : visage 70%–80%, fond gris clair/blanc.',
    readTime: '3 min de lecture',
    specPill: '35×45 mm • Visage 70–80%',
    specs: [
      { label: 'Taille d\'impression', value: '35 × 45 mm' },
      { label: 'Couverture du visage', value: '70%–80% (32–36 mm)' },
      { label: 'Fond', value: 'Gris clair (#E0E0E0) / Blanc' },
      { label: 'Ancienneté', value: 'Moins de 6 mois' },
    ],
    steps: [
      {
        title: 'Sélectionnez Schengen Visa (35×45 mm) dans SnapID',
        body: 'Un seul modèle couvre la France, l\'Allemagne, l\'Italie, l\'Espagne, les Pays-Bas, la Suisse et les 29 États membres de l\'espace Schengen.',
      },
      {
        title: 'Photographiez bien de face à 1.5 m de distance',
        body: 'Utilisez le déclencheur à distance sans fil pour que votre tête soit parfaitement à niveau, sans aucune distorsion d\'objectif.',
      },
      {
        title: 'Vérifiez la proportion du visage de 70%–80%',
        body: 'SnapID aligne le sommet de la tête et le menton selon les directives biométriques OACI et bascule vers un gris clair ou un blanc pur sur l\'appareil.',
      },
      {
        title: 'Imprimez une planche 4×6 avec 6–8 exemplaires',
        body: 'Les centres VFS Global et TLScontact exigent 2 tirages identiques brillants/mats — une planche 4×6 vous donne des exemplaires de rechange pour moins de $0.50.',
      },
    ],
    checklist: [
      'Le visage couvre 70%–80% de la hauteur verticale (32–36 mm).',
      'Expression neutre, yeux ouverts regardant directement l\'objectif.',
      'Fond gris clair uni ou blanc cassé, sans aucune ombre.',
      'Impression haute résolution à 300 DPI sur papier photo de qualité.',
    ],
    faqs: [
      {
        q: 'VFS Global et TLScontact acceptent-ils les photos 4×6 imprimées à la maison et découpées ?',
        a: 'Oui, à condition qu\'elles soient imprimées sur du vrai papier photo à 300 DPI et découpées proprement au format 35×45 mm — jamais sur du papier ordinaire de bureau.',
      },
    ],
  },
  'us-visa-ds160-photo': {
    badge: 'Visa • DS-160 / DS-260 (US)',
    shortTitle: 'Photo visa US DS-160 (≤240 KB)',
    title: 'Guide photo visa US DS-160 (600×600 px, ≤240 KB)',
    excerpt: 'Passez le validateur photo strict du CEAC pour le DS-160 du premier coup : carré 1:1, 600×600 à 1200×1200 px, JPEG sRGB de moins de 240 KB, blanc pur.',
    readTime: '3 min de lecture',
    specPill: '600×600 px • ≤240 KB',
    specs: [
      { label: 'Dimensions', value: '600×600 – 1200×1200 px' },
      { label: 'Taille max. du fichier', value: '240 KB (JPEG sRGB)' },
      { label: 'Fond', value: 'Blanc pur (#FFFFFF)' },
      { label: 'Hauteur des yeux', value: '56%–69% depuis le bas' },
    ],
    steps: [
      {
        title: 'Sélectionnez US Visa DS-160 dans SnapID',
        body: 'SnapID règle le recadrage carré 1:1, la bande de hauteur des yeux (56%–69% depuis le bas) et le plafond strict d\'export JPEG de ≤240 KB.',
      },
      {
        title: 'Photographiez sans lunettes, à la lumière du jour uniforme',
        body: 'Retirez toutes les lunettes et placez-vous à 20 cm du mur pour éliminer les halos d\'ombre qui déclenchent un rejet du CEAC.',
      },
      {
        title: 'Lancez le contrôle de conformité sur l\'appareil',
        body: 'Vérifiez la proportion de la tête, le fond blanc pur et la netteté des yeux avant d\'exporter.',
      },
      {
        title: 'Exportez un JPEG de ≤240 KB + un tirage 4×6 en option',
        body: 'Téléversez le JPEG directement dans le formulaire CEAC DS-160 et imprimez éventuellement un exemplaire de secours 2×2 in pour votre entretien à l\'ambassade.',
      },
    ],
    checklist: [
      'JPEG carré 1:1 entre 600×600 et 1200×1200 pixels.',
      'Taille de fichier strictement ≤240 KB — SnapID optimise la qualité automatiquement.',
      'Fond blanc pur, pas de lunettes, pas d\'ombres.',
      'Apportez 1–2 exemplaires imprimés 2×2 in à l\'entretien au consulat en secours.',
    ],
    faqs: [
      {
        q: 'Pourquoi le CEAC a-t-il indiqué « Photo failed quality standards: compression or background » ?',
        a: 'En général, le fichier dépassait 240 KB, était trop compressé ou présentait des ombres grises de mur. SnapID exporte des JPEG sRGB propres, dimensionnés juste en dessous de 240 KB.',
      },
    ],
  },
  'green-card-dv-lottery-photo': {
    badge: 'Immigration • USCIS / DV',
    shortTitle: 'Photo Green Card et loterie DV',
    title: 'Green Card (I-485) et loterie DV : liste photo',
    excerpt: 'Évitez la disqualification automatique à la loterie DV : photo récente de moins de 6 mois, 600×600 px, ≤240 KB, aucune retouche du visage.',
    readTime: '3 min de lecture',
    specPill: '2×2 in • ≤240 KB',
    specs: [
      { label: 'Dimensions', value: '600 × 600 px (2 × 2 in)' },
      { label: 'Taille max. du fichier', value: 'JPEG 240 KB' },
      { label: 'Fond', value: 'Blanc uni (#FFFFFF)' },
      { label: 'Ancienneté', value: 'Doit être récente (< 6 mois)' },
    ],
    steps: [
      {
        title: 'Choisissez le modèle US Green Card / DV Lottery',
        body: 'Applique les dimensions carrées exactes de 600×600 px et une hauteur de tête de 50%–69%.',
      },
      {
        title: 'Prenez une photo entièrement nouvelle',
        body: 'Ne réutilisez jamais la photo de participation DV de l\'année dernière — le Département d\'État disqualifie automatiquement les photos en double.',
      },
      {
        title: 'Gardez des traits du visage 100% authentiques',
        body: 'SnapID n\'applique jamais de filtres beauté ni d\'affinement du visage, ce qui protège votre participation d\'un rejet biométrique.',
      },
      {
        title: 'Exportez en numérique + rappel d\'expiration à 6 mois',
        body: 'Enregistrez votre JPEG de ≤240 KB et laissez SnapID suivre la fenêtre de validité de 6 mois.',
      },
    ],
    checklist: [
      'Ne réutilisez jamais une photo d\'une participation précédente à la loterie DV.',
      'JPEG d\'exactement 600×600 px de moins de 240 KB.',
      'Ni lunettes, ni chapeau, ni retouche numérique du visage.',
      'Fond blanc uni avec un cadrage naturel tête et épaules.',
    ],
    faqs: [
      {
        q: 'La loterie DV autorise-t-elle le remplacement du fond ?',
        a: 'Il est toujours préférable de photographier d\'abord devant un mur blanc uni ou clair. SnapID vous permet de basculer en un toucher entre le fond d\'origine et un détourage blanc propre.',
      },
    ],
  },
  'drivers-license-id-photo': {
    badge: 'Cartes d\'identité • Formats sur mesure',
    shortTitle: 'Permis et cartes d\'identité sur mesure',
    title: 'Permis et cartes d\'identité : formats sur mesure',
    excerpt: 'Besoin de 1×1 pouce, 25×35 mm, 30×40 mm ou d\'un format pixel précis pour un badge ou un examen ? Réglez dimensions et DPI sur mesure dans SnapID.',
    readTime: '2 min de lecture',
    specPill: 'Sur mesure mm / in / px',
    specs: [
      { label: 'Unités', value: 'mm, pouce ou px' },
      { label: 'Résolution', value: 'Sur mesure (300 DPI par défaut)' },
      { label: 'Fonds', value: 'Blanc, Bleu, Rouge, Gris' },
      { label: 'Sortie', value: 'Numérique + planche d\'impression 4×6' },
    ],
    steps: [
      {
        title: 'Ouvrez Format personnalisé dans SnapID',
        body: 'Saisissez la largeur et la hauteur exactes, l\'unité (mm, pouces ou pixels) et le DPI cible.',
      },
      {
        title: 'Photographiez ou importez n\'importe quel portrait',
        body: 'Utilisez le déclencheur à distance sans fil ou choisissez un portrait existant dans la photothèque de votre iPhone.',
      },
      {
        title: 'Choisissez la couleur de fond requise',
        body: 'Basculez entre blanc pur, bleu clair, rouge ou gris clair avec une fusion des bords au niveau des cheveux.',
      },
      {
        title: 'Exportez un fichier unique ou une planche 4×6 en mosaïque',
        body: 'SnapID dispose automatiquement autant d\'exemplaires que possible sur une planche 4×6 avec repères de coupe.',
      },
    ],
    checklist: [
      'Prend en charge les dimensions en mm, en pouces et en pixels exacts.',
      'Convient aux examens (IELTS, TOEFL, CPA), cartes d\'étudiant, badges professionnels et permis de conduire internationaux.',
      'Prend en charge les fonds bleu, rouge, blanc et gris.',
      '100% hors ligne — aucun envoi.',
    ],
    faqs: [
      {
        q: 'Puis-je faire une photo de 1×1 pouce (25×25 mm) ou une photo d\'identité chinoise de 1 pouce (25×35 mm) ?',
        a: 'Oui. Les modèles intégrés comme les dimensions personnalisées en mm/in/px sont pris en charge, y compris les fonds rouge et bleu.',
      },
    ],
  },
  'cvs-walgreens-4x6-print': {
    badge: 'Impression • Économisez 16 $+',
    shortTitle: 'Imprimer pour moins de $0.50 chez CVS et Walgreens',
    title: 'Photo de passeport imprimée pour moins de $0.50',
    excerpt: 'Ne payez plus $16.99–$17.99 en pharmacie : exportez une planche 4×6 à 300 DPI avec repères de coupe dans SnapID et commandez un tirage 4×6 standard.',
    readTime: '3 min de lecture',
    specPill: '4×6 in • 1800×1200 px',
    specs: [
      { label: 'Taille de la planche', value: '4 × 6 pouces (10 × 15 cm)' },
      { label: 'Résolution', value: '1800 × 1200 px @ 300 DPI' },
      { label: 'Exemplaires / planche', value: '2 à 8 photos' },
      { label: 'Coût habituel', value: '$0.18–$0.42 par planche' },
    ],
    steps: [
      {
        title: 'Exportez une planche d\'impression 4×6 dans SnapID',
        body: 'Après avoir réussi le contrôle de conformité, choisissez la mise en page d\'impression 4×6 pouces avec les repères de coupe extérieurs activés et enregistrez-la dans Photos.',
      },
      {
        title: 'Commandez un « tirage photo 4×6 » ordinaire (pas « Passport Photo »)',
        body: 'Ouvrez l\'application ou la borne CVS, Walgreens ou Walmart, sélectionnez le tirage standard 4×6 ($0.18 chez Walmart, $0.39 chez Walgreens, $0.42 chez CVS) et téléversez votre planche enregistrée.',
      },
      {
        title: 'Désactivez le recadrage automatique ou le zoom sans bordures si on vous le demande',
        body: 'La mise en page 4×6 de SnapID correspond déjà aux proportions exactes 3:2 à 300 DPI, préservant les dimensions physiques 1:1.',
      },
      {
        title: 'Découpez proprement le long des repères de coupe extérieurs',
        body: 'Utilisez un massicot ou des ciseaux bien aiguisés le long des discrets repères d\'angle pour obtenir 2–8 tirages officiels au format exact.',
      },
    ],
    checklist: [
      'Choisissez du papier photo brillant ou mat (les deux sont acceptés par les règles US et Schengen).',
      'Commandez toujours un tirage 4×6 standard — pas le service passeport en magasin à $16.99–$17.99.',
      'Vérifiez que « Remplir / Amélioration auto » est désactivé à la borne.',
      'Découpez soigneusement le long des croix extérieures pour qu\'aucune marque ne reste sur la photo finale.',
    ],
    faqs: [
      {
        q: 'Un tirage 4×6 aura-t-il la taille physique exacte de 2×2 pouces ?',
        a: 'Oui. SnapID génère à exactement 300 DPI (1800×1200 px pour 6×4 in), donc chaque vignette 2×2 in mesure 600×600 px et s\'imprime à l\'échelle physique 1:1.',
      },
    ],
  },
  'digital-vs-print-passport-photo': {
    badge: 'Impression • Guide de choix',
    shortTitle: 'Numérique ou planche d\'impression 4×6',
    title: 'Photo passeport : numérique ou imprimée ?',
    excerpt: 'En ligne : limites exactes en pixels et KB. En personne : tirages physiques à 300 DPI. SnapID exporte les deux formats en une seule prise.',
    readTime: '2 min de lecture',
    specPill: 'Numérique + Impression',
    specs: [
      { label: 'Export numérique', value: 'JPEG / PNG sRGB' },
      { label: 'Limite de taille', value: 'Ajustement auto (ex. ≤240 KB)' },
      { label: 'Export impression', value: '4×6 in @ 300 DPI' },
      { label: 'Repères de coupe', value: 'Croix aux coins extérieurs' },
    ],
    steps: [
      {
        title: 'Vérifiez votre canal de demande',
        body: 'Les renouvellements en ligne (passeport US en ligne, DS-160, GOV.UK, COVA) exigent un seul JPEG numérique. Les envois par courrier ou les rendez-vous VFS/ambassade exigent des tirages physiques.',
      },
      {
        title: 'Photographiez une seule fois dans SnapID',
        body: 'SnapID conserve votre original local en pleine résolution : vous n\'avez jamais à refaire la prise.',
      },
      {
        title: 'Exportez en numérique pour les portails en ligne',
        body: 'Correspond automatiquement aux dimensions exactes en pixels et aux plafonds de taille de fichier, avec des métadonnées EXIF propres.',
      },
      {
        title: 'Exportez une planche 4×6 en secours',
        body: 'Gardez une planche 4×6 dans Photos au cas où un agent demanderait des copies physiques de secours au rendez-vous.',
      },
    ],
    checklist: [
      'Numérique : largeur/hauteur exactes en pixels et plafond strict en KB.',
      'Impression : 300 DPI sur du vrai papier photo, jamais sur du papier d\'imprimante ordinaire.',
      'Les deux peuvent être exportés depuis la même session SnapID en quelques secondes.',
    ],
    faqs: [
      {
        q: 'Puis-je imprimer une photo de passeport sur une imprimante jet d\'encre à la maison ?',
        a: 'Seulement si vous utilisez du papier photo brillant/mat à l\'échelle 100% (sans ajustement à la page). Pour une meilleure tenue et fidélité des couleurs, un tirage photo 4×6 en magasin (moins de $0.50) est recommandé.',
      },
    ],
  },
  'wireless-remote-shutter': {
    badge: 'Prise de vue • Caméra à distance',
    shortTitle: 'Se photographier seul, déclencheur à distance',
    title: 'Photo de passeport en solo : déclencheur sans fil',
    excerpt: 'Un selfie à bout de bras déforme le nez et rate les proportions. La caméra distante Wi-Fi locale de SnapID vous photographie seul à 1.5 m.',
    readTime: '3 min de lecture',
    specPill: 'Wi-Fi local • Aucune 2e appli',
    specs: [
      { label: 'Distance', value: '1.5 m (5 ft) de l\'appareil' },
      { label: 'Écart au mur', value: '20–50 cm du mur' },
      { label: 'Côté distant', value: 'Tout navigateur (sans appli)' },
      { label: 'Retardateur', value: 'Déclencheur 0 s / 3 s / 10 s' },
    ],
    steps: [
      {
        title: 'Placez votre iPhone à hauteur des yeux, à 1.5 m',
        body: 'Posez votre iPhone sur un trépied, une étagère ou une pile de livres en utilisant l\'appareil photo arrière, plus net.',
      },
      {
        title: 'Ouvrez Caméra à distance dans SnapID et scannez le QR code',
        body: 'Scannez avec n\'importe quel second téléphone, tablette ou ordinateur portable sur le même réseau Wi-Fi. Approuvez l\'appairage sur votre iPhone.',
      },
      {
        title: 'Vérifiez le cadrage en direct, touchez pour la mise au point, réglez le retardateur 3 s',
        body: 'Voyez-vous en direct dans le navigateur, vérifiez l\'alignement tête et épaules, touchez votre visage pour verrouiller la mise au point et l\'exposition, puis lancez le compte à rebours de 3 s pour regarder droit dans l\'objectif.',
      },
      {
        title: 'Examinez la vignette et passez au contrôle de conformité',
        body: 'Les photos restent en privé sur votre iPhone hôte — rien n\'est téléchargé dans le navigateur ni envoyé à un serveur.',
      },
    ],
    checklist: [
      'Utilise l\'appareil photo arrière à 1.5 m pour une géométrie optique de qualité studio.',
      'Fonctionne avec tout navigateur iPhone, Android, iPad ou Mac/Windows.',
      'L\'appairage exige l\'approbation explicite de l\'hôte et reste strictement sur le Wi-Fi local.',
      'Utilisez le compte à rebours de 3 s pour que vos yeux regardent directement l\'objectif de l\'iPhone.',
    ],
    faqs: [
      {
        q: 'Le second appareil doit-il installer SnapID ?',
        a: 'Non. Le contrôleur à distance fonctionne directement dans Safari, Chrome ou Edge via votre Wi-Fi local.',
      },
    ],
  },
  'avoid-passport-photo-rejection': {
    badge: 'Prise de vue • Guide optique',
    shortTitle: '8 raisons de rejet d\'une photo',
    title: 'Photo passeport rejetée : 8 causes, 8 solutions',
    excerpt: 'Règle des 1.5 m, écart de 20 cm au mur, lumière frontale de fenêtre : évitez ombres, reflets, tête penchée et distorsion grand-angle.',
    readTime: '4 min de lecture',
    specPill: 'Règle des 1.5 m • Mur à 20 cm',
    specs: [
      { label: 'Distance de l\'appareil', value: '1.5 m (élimine la distorsion)' },
      { label: 'Distance au mur', value: '≥20 cm (élimine les ombres)' },
      { label: 'Source de lumière', value: 'Lumière du jour frontale uniforme' },
      { label: 'Inclinaison de la tête', value: '±2° max (redressée automatiquement)' },
    ],
    steps: [
      {
        title: 'Solutions 1–2 : distance (1.5 m) et écart au mur (20 cm)',
        body: 'Les selfies à bout de bras agrandissent le nez et rétrécissent les oreilles ; se tenir collé au mur projette un contour sombre et dur derrière votre tête.',
      },
      {
        title: 'Solutions 3–4 : ombres latérales et reflets de plafonnier',
        body: 'Placez-vous directement face à une fenêtre lumineuse plutôt que de côté, et éteignez les spots de plafond agressifs qui creusent des ombres dans les orbites.',
      },
      {
        title: 'Solutions 5–6 : lunettes, frange et contraste des vêtements',
        body: 'Retirez vos lunettes, dégagez la frange des sourcils et des yeux, et portez une chemise moyenne ou foncée pour que vos épaules se détachent sur un fond blanc.',
      },
      {
        title: 'Solutions 7–8 : expression et aucune retouche IA',
        body: 'Gardez une expression neutre et détendue, bouche fermée, et n\'appliquez jamais de filtres beauté — SnapID vérifie la netteté, la pose et l\'éclairage en local.',
      },
    ],
    checklist: [
      '1.5 m de l\'appareil + objectif arrière = zéro distorsion grand-angle.',
      '20–50 cm du mur = fond doux et sans ombres.',
      'Faites face directement à la fenêtre pour un éclairage égal des deux joues.',
      'Vérifiez chaque coche verte de la liste de conformité SnapID avant d\'exporter.',
    ],
    faqs: [
      {
        q: 'SnapID peut-il corriger de fortes ombres d\'éclairage latéral sur mon visage ?',
        a: 'Aucun logiciel ne peut honnêtement corriger un visage à moitié dans l\'ombre sans altérer la structure du visage. SnapID détecte l\'éclairage facial irrégulier et vous guide pour vous tourner vers la lumière et refaire la prise.',
      },
    ],
  },
  'offline-privacy-background-removal': {
    badge: 'Confidentialité • IA sur l\'appareil',
    shortTitle: 'Détourage précis des cheveux, hors ligne',
    title: 'Détourage précis des cheveux, 100% hors ligne',
    excerpt: 'La plupart des sites envoient votre portrait biométrique dans le cloud. SnapID fait la segmentation et le détourage 100% en local, sur votre appareil.',
    readTime: '3 min de lecture',
    specPill: '0 octet envoyé',
    specs: [
      { label: 'Segmentation', value: 'Apple Vision + Core Image' },
      { label: 'Qualité des bords', value: 'Filtre guidé + détourage des franges' },
      { label: 'Envoi cloud', value: '0 octet (100% hors ligne)' },
      { label: 'Compte', value: 'Aucun requis' },
    ],
    steps: [
      {
        title: 'Pourquoi la confidentialité des photos biométriques compte',
        body: 'Les portraits de face en haute résolution sont des données biométriques sensibles. Les outils web gratuits stockent souvent les envois sur des serveurs tiers.',
      },
      {
        title: 'Comment SnapID détoure les cheveux en local',
        body: 'SnapID utilise la segmentation de personne intégrée d\'Apple avec un filtrage guidé des bords et un détourage des franges colorées pour préserver proprement les mèches fines.',
      },
      {
        title: 'Basculez entre couleurs unies officielles et fond d\'origine',
        body: 'Basculez en un toucher entre blanc pur, gris clair, crème, bleu clair, rouge ou votre fond d\'origine.',
      },
      {
        title: 'Coffre local privé avec suivi d\'expiration à 6 mois',
        body: 'Les photos terminées restent dans le stockage privé de tâches sur votre appareil jusqu\'à ce que vous les enregistriez explicitement dans Photos ou les partagiez.',
      },
    ],
    checklist: [
      'Fonctionne en mode avion — aucun internet nécessaire pour l\'édition ou l\'export.',
      'Aucune création de compte, aucune connexion, aucune autorisation micro.',
      'Basculer en un toucher entre détourage propre et fond d\'origine.',
      'Rappel automatique de validité à 6 mois pour ne jamais soumettre une photo périmée.',
    ],
    faqs: [
      {
        q: 'SnapID exige-t-il Apple Intelligence ou le dernier iPhone ?',
        a: 'Non. Le pipeline Vision et Core Image intégré de SnapID fonctionne sans accroc sur tout iPhone ou iPad sous iOS 16 ou version ultérieure.',
      },
    ],
  },
  'home-vs-cvs-passport-photo': {
    badge: 'Comparatif • Coût et qualité',
    shortTitle: 'SnapID ou CVS / Walgreens : les coûts comparés',
    title: 'SnapID à la maison vs CVS et Walgreens',
    excerpt: 'Coût, reprises, fichiers numériques, confidentialité : comparez la photo faite à la maison avec SnapID aux $16.99–$17.99 facturés en magasin.',
    readTime: '3 min de lecture',
    specPill: 'Moins de $0.50 vs $16.99+',
    specs: [
      { label: 'CVS / Walgreens', value: '$16.99–$17.99 (2 tirages seulement)' },
      { label: 'SnapID + 4×6', value: 'Tirage à moins de $0.50 + numérique' },
      { label: 'Reprises', value: 'Illimitées à la maison' },
      { label: 'Normes mondiales', value: '270+ normes (100+ pays)' },
    ],
    steps: [
      {
        title: 'Prix : moins de $0.50 la planche contre $16.99+ par personne',
        body: 'Pour une famille de quatre, les cabines passeport en pharmacie coûtent près de $70. Imprimer des planches 4×6 depuis SnapID coûte moins de $2 au total.',
      },
      {
        title: 'Numérique + impression inclus ensemble',
        body: 'Beaucoup de pharmacies facturent un supplément pour une copie numérique ou ne fournissent que des tirages US 2×2. SnapID exporte le numérique et les planches 4×6 selon 270+ normes mondiales.',
      },
      {
        title: 'Reprises illimitées avec aperçu à distance en direct',
        body: 'Pas d\'éclairage de comptoir précipité ni d\'expressions gênantes — prenez autant de photos que vous voulez à 1.5 m jusqu\'à ce que chaque contrôle de conformité soit vert.',
      },
      {
        title: 'Quand une cabine en magasin reste pertinente',
        body: 'Si vous avez besoin du tampon physique au verso d\'un photographe professionnel pour une demande papier de passeport canadien, rendez-vous en studio ; pour presque tous les autres passeports et visas, SnapID + un tirage à moins de $0.50 est plus rapide et moins cher.',
      },
    ],
    checklist: [
      'Économisez plus de $16 par personne sur l\'impression en magasin.',
      'Obtenez à la fois des envois numériques conformes et des planches d\'impression 4×6 à 300 DPI.',
      '270+ modèles internationaux (pas seulement le 2×2 US).',
      'Traitement 100% privé sur l\'appareil.',
    ],
    faqs: [
      {
        q: 'Les photos de passeport prises à la maison sont-elles légalement acceptées ?',
        a: 'Oui. Le Département d\'État américain, le HM Passport Office (Royaume-Uni), les consulats Schengen et la plupart des pays acceptent explicitement les photos prises à la maison dès lors qu\'elles respectent les normes officielles de taille, d\'éclairage et de fond.',
      },
    ],
  },
  'baby-passport-photo-at-home': {
    badge: 'Prise de vue • Bébés et nouveau-nés',
    shortTitle: 'Photo de passeport de bébé à la maison',
    title: 'Photo de passeport bébé à la maison : drap blanc',
    excerpt: 'Allongez votre bébé sur un drap blanc uni, photographiez au-dessus et recadrez au format 2×2 pouces, sans studio, mains ni tétine dans le cadre.',
    readTime: '3 min de lecture',
    specPill: '2×2 in • Drap blanc',
    specs: [
      { label: "Format d'impression", value: '2 × 2 pouces (51 × 51 mm), comme les adultes' },
      { label: 'Hauteur de la tête', value: '1 à 1⅜ pouce (25–35 mm), du menton au sommet' },
      { label: 'Fond', value: 'Drap blanc ou blanc cassé uni' },
      { label: 'Ancienneté', value: 'Moins de 6 mois' },
    ],
    steps: [
      {
        title: 'Étalez un drap blanc et lissez tous les plis',
        body: "Posez un drap blanc ou blanc cassé uni sur le lit ou le sol. Le département d'État américain autorise expressément d'allonger un bébé sur un drap, ou de couvrir un siège auto d'un drap, car les bébés ne peuvent pas tenir debout contre un mur. Les plis et les ombres sur le drap sont la cause de refus la plus fréquente : tendez-le bien.",
      },
      {
        title: 'Choisissez un moment calme et dégagez le visage',
        body: "Photographiez juste après un repas et une sieste, quand votre bébé est détendu et éveillé. Retirez bonnets et bandeaux, enlevez la tétine et gardez les mains, les jouets et votre propre visage hors du cadre : le bébé doit être la seule personne sur la photo.",
      },
      {
        title: 'Photographiez juste au-dessus, en lumière douce de fenêtre',
        body: "Placez le téléphone juste au-dessus du visage de votre bébé, à environ un bras de distance, près d'une fenêtre mais sans soleil direct. Coupez le flash pour éviter les yeux rouges et les ombres dures. Une serviette roulée sous le drap peut soutenir la tête pour qu'elle reste face à l'appareil.",
      },
      {
        title: 'Recadrez et vérifiez dans SnapID, puis exportez',
        body: "Ouvrez la meilleure photo dans SnapID, choisissez le modèle de passeport de votre pays (par exemple passeport américain 2×2 pouces) et laissez l'app redresser le visage, ajuster la tête à 1–1⅜ pouce et nettoyer le fond sur l'appareil. Exportez une planche 4×6 à imprimer ou un JPEG numérique, et recommencez autant que nécessaire : les bébés coopèrent rarement du premier coup.",
      },
    ],
    checklist: [
      'Fond blanc ou blanc cassé uni, sans plis, ombres ni motifs.',
      'Visage entièrement visible : ni tétine, ni bonnet, ni mains, ni jouets devant.',
      'Tête centrée, de 1 à 1⅜ pouce du menton au sommet (format américain).',
      'Photo de moins de 6 mois : les bébés changent vite, ne réutilisez pas une ancienne photo.',
    ],
    faqs: [
      {
        q: "Un bébé peut-il avoir les yeux fermés sur sa photo de passeport ?",
        a: "Pour les nourrissons, le département d'État américain accepte des yeux partiellement, voire complètement fermés, surtout chez les nouveau-nés. Visez des yeux ouverts si possible, mais une photo de nouveau-né endormi n'est pas refusée automatiquement. Les enfants plus grands doivent avoir les deux yeux ouverts.",
      },
      {
        q: 'Puis-je tenir mon bébé dans les bras pour la photo de passeport ?',
        a: "Votre visage et vos mains ne doivent pas apparaître sur la photo. Allonger le bébé sur un drap blanc, ou l'installer dans un siège auto couvert d'un drap blanc, garde un fond uni et vous laisse hors du cadre.",
      },
      {
        q: "La photo de passeport d'un bébé a-t-elle une autre taille que celle d'un adulte ?",
        a: "Non. Aux États-Unis, la photo de passeport d'un bébé mesure les mêmes 2×2 pouces (51×51 mm), avec une tête de 1 à 1⅜ pouce. Les autres pays ont leurs propres formats : choisissez le modèle correspondant dans SnapID avant de recadrer.",
      },
    ],
  },
  'india-passport-photo-size': {
    badge: 'Passeport \u2022 Inde',
    shortTitle: 'Taille de photo de passeport indien',
    title: "Photo de passeport indien : 630×810 ou 2×2 po",
    excerpt: "Selon le lieu de demande : envoi ICAO 630×810 px, visage à 80–85% sur fond blanc, impression 2×2 po (51×51 mm) en mission, aucune photo au Passport Seva Kendra.",
    readTime: '3 min de lecture',
    specPill: '630\u00d7810 px \u2022 Fond blanc',
    specs: [
      { label: 'Envoi num\u00e9rique', value: '630 \u00d7 810 px, visage 80\u201385% du cadre' },
      { label: 'Impression \u00e9tranger / OCI / visa', value: '51 \u00d7 51 mm (2 \u00d7 2 po), t\u00eate 25\u201335 mm' },
      { label: 'Fond', value: 'Blanc uni ; v\u00eatements fonc\u00e9s' },
      { label: 'Dans un PSK en Inde', value: 'Photo prise au guichet' },
    ],
    steps: [
      { title: 'V\u00e9rifiez d\u2019abord votre parcours : la taille en d\u00e9pend', body: 'Depuis septembre 2025, les demandes de passeport exigent une photo conforme ICAO : les missions \u00e0 l\u2019\u00e9tranger demandent l\u2019envoi d\u2019une image de 630\u00d7810 px, visage occupant 80\u201385% du cadre sur fond blanc uni. De nombreuses missions et listes VFS \u00e0 l\u2019\u00e9tranger demandent encore une photo imprim\u00e9e de 2\u00d72 po (51\u00d751 mm), et les photos OCI et de visa indien restent en 51\u00d751 mm. Dans un Passport Seva Kendra en Inde, on vous photographie au guichet : les adultes n\u2019apportent donc g\u00e9n\u00e9ralement pas de photo. Confirmez toujours sur la liste de votre mission ou de VFS avant d\u2019imprimer.' },
      { title: 'Devant un mur blanc, haut fonc\u00e9, sans lunettes', body: 'Placez-vous face \u00e0 une lumi\u00e8re douce de fen\u00eatre, dos \u00e0 un mur blanc, avec un haut fonc\u00e9 : les v\u00eatements blancs ou clairs se fondent dans le fond, refus fr\u00e9quent. Retirez vos lunettes : la directive ICAO demande de les enlever pour \u00e9viter les reflets. Expression neutre, bouche ferm\u00e9e, deux yeux ouverts regardant l\u2019objectif ; les couvre-chefs ne sont admis que pour motif religieux et doivent laisser voir tout le visage.' },
      { title: 'Recadrez \u00e0 la taille exacte dans SnapID', body: 'Ouvrez la photo dans SnapID et choisissez la taille adapt\u00e9e \u2014 630\u00d7810 px pour l\u2019envoi ou 51\u00d751 mm pour l\u2019impression \u2014 via un mod\u00e8le int\u00e9gr\u00e9 ou des dimensions personnalis\u00e9es en mm/px. L\u2019app aligne les yeux, dimensionne le visage et nettoie le fond en blanc uni sur l\u2019appareil. Pour l\u2019envoi, gardez le visage grand (80\u201385%) : un petit visage est le refus ICAO classique.' },
      { title: 'Exportez, puis contr\u00f4lez avant d\u2019envoyer', body: 'Exportez le JPEG num\u00e9rique pour l\u2019envoi ou une planche 4\u00d76 pour l\u2019impression. Avant d\u2019envoyer, zoomez une fois : aucune ombre sur le visage ni le mur, aucun reflet, cheveux ne couvrant pas les yeux, fond blanc uniforme d\u2019un coin \u00e0 l\u2019autre. Au moindre doute, refaites la photo \u00e0 la maison plut\u00f4t que de risquer la demande.' },
    ],
    checklist: [
      'Bonne taille selon le parcours : envoi 630\u00d7810 px, ou impression 51\u00d751 mm \u00e9tranger / OCI / visa.',
      'Fond blanc uni, v\u00eatements fonc\u00e9s, ni ombres ni motifs.',
      'Sans lunettes, expression neutre, bouche ferm\u00e9e, deux yeux ouverts.',
      'Visage occupant 80\u201385% \u00e0 l\u2019envoi ; t\u00eate de 25\u201335 mm sur l\u2019impression 2\u00d72 po.',
    ],
    faqs: [
      { q: 'La photo de passeport indien fait-elle 2\u00d72 po ou 35\u00d745 mm ?', a: 'Les deux tailles existent selon le parcours. L\u2019envoi ICAO est une image verticale de 630\u00d7810 px (proportion 35\u00d745 mm), les missions \u00e0 l\u2019\u00e9tranger et OCI/visa utilisent une impression 2\u00d72 po (51\u00d751 mm), et les formulaires papier en Inde ont utilis\u00e9 le 35\u00d745 mm. Suivez la liste du lieu exact de votre demande.' },
      { q: 'Puis-je porter des lunettes sur la photo de passeport indien ?', a: 'Retirez-les. La directive ICAO de Passport Seva demande d\u2019enlever les lunettes pour \u00e9viter les reflets, et un reflet sur les yeux motive un refus m\u00eame avec des verres transparents.' },
      { q: 'Dois-je apporter une photo dans un Passport Seva Kendra ?', a: 'En g\u00e9n\u00e9ral non : dans un PSK ou un Post Office PSK en Inde, votre photo est prise au guichet avec vos empreintes. Les jeunes enfants et certaines cat\u00e9gories font exception ; v\u00e9rifiez les instructions de votre rendez-vous.' },
    ],
  },
  'vietnam-evisa-photo': {
    badge: 'Visa • e-Visa Vietnam',
    shortTitle: 'Photo e-Visa Vietnam (4×6 cm)',
    title: 'Photo e-Visa Vietnam : 4×6 cm, JPG moins de 2 Mo',
    excerpt: "La règle d'evisa.gov.vn : photo récente 4×6 cm en JPG/JPEG de moins de 2 Mo, de face, sans chapeau ni lunettes, tenue formelle, fond blanc. À faire chez vous.",
    readTime: '3 min de lecture',
    specPill: '4×6 cm • JPG <2 Mo',
    specs: [
      { label: 'Taille', value: '4 × 6 cm (40 × 60 mm, portrait 2:3)' },
      { label: 'Fichier', value: 'JPG ou JPEG, moins de 2 Mo' },
      { label: 'Fond', value: 'Blanc uni, sans ombres' },
      { label: 'Pose', value: 'De face, sans chapeau ni lunettes' },
    ],
    steps: [
      { title: 'Connaître la règle exacte avant de photographier', body: 'Le portail officiel de l’e-Visa du Vietnam, evisa.gov.vn, demande une image récente de 4×6 cm au format JPG ou JPEG, de moins de 2 Mo, de face, sans chapeau, sans lunettes, en tenue formelle, sur fond blanc. Attention à la forme : 4×6 cm est un rectangle portrait 2:3, plus haut et plus étroit qu’une photo de passeport 35×45 mm et pas carré comme la photo américaine 2×2 in ; ne réutilisez donc pas ces recadrages.' },
      { title: 'Photographier devant un mur blanc, sans lunettes', body: 'Placez-vous face à une lumière douce de fenêtre, un mur blanc uni derrière vous, assez loin du mur pour ne pas projeter d’ombre. Retirez lunettes et chapeau : le portail n’autorise ni l’un ni l’autre. Portez une tenue formelle et soignée dans une couleur qui contraste avec le blanc, expression neutre bouche fermée, regard direct vers l’appareil, les deux yeux ouverts, tête et épaules centrées.' },
      { title: 'Recadrer à 40×60 mm dans SnapID et exporter un JPG', body: 'Ouvrez la photo dans SnapID et définissez une taille personnalisée de 40×60 mm (ou une taille 2:3 en pixels comme 600×900 px : le portail indique des centimètres, pas des pixels, donc tout fichier 2:3 propre convient). Laissez-le aligner vos yeux, centrer votre tête et nettoyer le fond en blanc uni sur l’appareil, puis exportez un JPG numérique. Avant l’envoi, vérifiez que le fichier fait moins de 2 Mo et se termine bien par .jpg ou .jpeg : un HEIC d’iPhone ne convient pas.' },
      { title: 'Envoyer le portrait et la page de données du passeport', body: 'La demande exige deux images : votre portrait et une image nette de la page de données de votre passeport. Envoyez le portrait 4×6 dans l’emplacement photo, pas un recadrage de la photo imprimée dans votre passeport. Si le portail signale la photo, corrigez d’abord les causes habituelles — lunettes, fond non blanc ou ombragé, mauvaise forme, fichier de plus de 2 Mo — et envoyez une photo fraîche plutôt que de retoucher encore l’ancienne.' },
    ],
    checklist: [
      'Photo récente, forme 4×6 cm (40×60 mm, portrait 2:3), pas carrée.',
      'Fichier JPG ou JPEG de moins de 2 Mo, ni HEIC ni PNG.',
      'Fond blanc uni, sans ombres, tenue formelle contrastant avec le blanc.',
      'De face, bouche fermée, deux yeux ouverts, sans chapeau ni lunettes.',
    ],
    faqs: [
      { q: 'Quelle est la taille en pixels d’une photo e-Visa Vietnam ?', a: 'Le portail indique 4×6 cm et ne publie aucune taille en pixels. C’est une forme portrait 2:3, donc un fichier comme 600×900 px convient. Ce que l’envoi vérifie réellement, c’est le format JPG/JPEG et un poids inférieur à 2 Mo.' },
      { q: 'Puis-je porter des lunettes sur la photo e-Visa Vietnam ?', a: 'Non. L’instruction officielle dit sans lunettes, sans exception mentionnée : retirez aussi les lunettes de vue, car les reflets sur les yeux sont une cause fréquente de signalement par le portail.' },
      { q: 'Puis-je réutiliser ma photo de passeport pour l’e-Visa Vietnam ?', a: 'Seulement si elle remplit déjà tout : récente, forme 4×6 cm, fond blanc, sans lunettes, JPG de moins de 2 Mo. Un recadrage de la page de données ou un recadrage carré 2×2 in ne convient pas : refaites une photo.' },
    ],
  },
  'taiwan-passport-photo': {
    badge: 'Passeport • Taïwan',
    shortTitle: 'Photo passeport Taïwan (35×45 mm)',
    title: 'Photo de passeport Taïwan : 35×45 mm, tête 32–36 mm',
    excerpt: 'Règle du BOCA : deux photos couleur identiques des 6 derniers mois, 35×45 mm, tête de 32–36 mm du menton au sommet, fond blanc, oreilles visibles.',
    readTime: '3 min de lecture',
    specPill: '35×45 mm • Fond blanc',
    specs: [
      { label: 'Taille imprimée', value: '35 × 45 mm (3,5 × 4,5 cm, sans bordure)' },
      { label: 'Hauteur de la tête', value: '32–36 mm du menton au sommet (70–80%)' },
      { label: 'Fond', value: 'Blanc uni, sans ombres' },
      { label: 'Fichier numérique', value: 'JPG/JPEG, ≥413×531 px, ≤5 Mo' },
    ],
    steps: [
      {
        title: 'Connaître la règle exacte du BOCA avant de photographier',
        body: 'Le Bureau des affaires consulaires de Taïwan (BOCA) demande deux photographies couleur identiques prises au cours des six derniers mois, de 35 mm de large sur 45 mm de haut hors bordure, avec une tête de 32–36 mm du menton au sommet — environ 70–80% de la hauteur — centrée sur fond blanc uni. Ce n’est ni le recadrage carré américain de 2×2 po ni le format plus étroit de 33×48 mm pour la Chine continentale : ne réutilisez pas ces fichiers.',
      },
      {
        title: 'Photographier à hauteur des yeux, à environ 1,2 m, devant un vrai mur blanc',
        body: 'Le BOCA précise l’objectif à hauteur des yeux, à environ 1,2 m du visage (au moins 1 m), avec une lumière uniforme sans ombres ni reflets — un selfie de près déforme la proportion de la tête. Regardez l’objectif de face, expression neutre, bouche fermée, yeux ouverts, cheveux dégagés des sourcils et des yeux, les deux côtés du visage et les oreilles visibles. Les lunettes ne sont admises que sans reflets, sans verres teintés et sans monture épaisse couvrant les yeux ; les lentilles colorées sont interdites.',
      },
      {
        title: 'Recadrer en 35×45 mm dans SnapID et vérifier la tête',
        body: 'Ouvrez la prise dans SnapID, réglez une taille personnalisée de 35×45 mm et mettez à l’échelle pour que le menton au sommet mesure entre 32 et 36 mm, tête centrée et haut des épaules visible. Gardez votre apparence réelle : le BOCA n’autorise ni photos composites, ni photos inversées ou retouchées, donc photographiez devant un vrai fond blanc, sans filtre beauté et sans retourner le selfie. Exportez un JPG d’au moins 413×531 px et de 5 Mo maximum pour l’envoi, ou une planche 4×6 à imprimer sur papier photo de qualité puis à découper en 35×45 mm.',
      },
      {
        title: 'Déposer deux tirages identiques, ou envoyer le fichier et joindre un tirage',
        body: 'La demande papier exige deux tirages identiques. Si vous déposez au BOCA ou dans une antenne du MOFA via le système de rendez-vous en ligne, vous pouvez envoyer le JPG, mais les demandeurs individuels en ligne doivent quand même joindre une photo couleur identique sur papier, car la feuille imprimée n’est qu’en noir et blanc. Si la photo est refusée, le BOCA demande deux nouvelles photos papier récentes — corrigez la taille de la tête, les ombres ou les oreilles cachées et reprenez la photo au lieu de retoucher davantage.',
      },
    ],
    checklist: [
      'Photo couleur des 6 derniers mois ; deux tirages identiques.',
      '35×45 mm sans bordure ; tête de 32–36 mm du menton au sommet, centrée.',
      'Fond blanc uni, lumière uniforme, sans ombres, reflets ni yeux rouges.',
      'Expression neutre, bouche fermée, oreilles et deux côtés du visage visibles ; pas de lentilles colorées.',
    ],
    faqs: [
      {
        q: 'Puis-je porter des lunettes sur la photo de passeport de Taïwan ?',
        a: 'Oui, si les yeux sont clairement visibles sans reflets. Évitez les verres teintés et les montures épaisses, et la monture ne doit couvrir aucune partie des yeux. Les lentilles colorées ne sont pas autorisées.',
      },
      {
        q: 'Puis-je réutiliser une photo américaine 2×2 po ou chinoise 33×48 mm ?',
        a: 'Non. Le format de Taïwan est 35×45 mm avec une tête de 32–36 mm. Un recadrage carré américain ou le format chinois, plus étroit et plus haut, place la proportion hors de la fourchette : recadrez à nouveau depuis l’original.',
      },
      {
        q: 'Quel fichier faut-il pour l’envoi en ligne du BOCA ?',
        a: 'JPG ou JPEG en couleur RVB, au moins 413 px de large sur 531 px de haut, et 5 Mo maximum. Les demandeurs individuels en ligne joignent aussi une photo couleur identique sur papier.',
      },
    ],
  },
  'singapore-passport-photo': {
    badge: 'Passeport • Singapour',
    shortTitle: 'Photo passeport Singapour (400×514 px)',
    title: 'Photo de passeport Singapour : 400×514 px ICA',
    excerpt: 'Le téléversement ICA e-Services doit faire exactement 400×514 px, daté de moins de 3 mois, fond blanc ; imprimée, 35×45 mm mat ou semi-mat.',
    readTime: '3 min de lecture',
    specPill: '400×514 px • Fond blanc',
    specs: [
      { label: 'Téléversement', value: 'Exactement 400 × 514 px' },
      { label: 'Format imprimé', value: '35 × 45 mm, sans bordure' },
      { label: 'Fond', value: 'Blanc uni, sans ombres' },
      { label: 'Ancienneté', value: '3 derniers mois' },
    ],
    steps: [
      {
        title: 'Connaître la taille exacte ICA avant de déclencher',
        body: 'L’Immigration & Checkpoints Authority de Singapour (ICA) exige une photographie d’exactement 400 × 514 pixels lors du téléversement via ses e-Services : une taille exacte, pas un minimum. La photo imprimée pour une demande papier mesure 35 mm de large sur 45 mm de haut, sans bordure, sur papier mat ou semi-mat. Dans les deux cas, il faut une photo couleur récente, prise au cours des 3 derniers mois, sur fond blanc uni et selon les spécifications ISO et OACI.',
      },
      {
        title: 'Pas de selfie : faites-vous photographier ou déportez',
        body: 'ICA prévient que les selfies au téléphone ne respectent habituellement pas ses exigences et peuvent retarder la demande, et recommande de demander à quelqu’un d’autre de prendre la photo. Placez-vous devant un vrai mur blanc, en lumière uniforme, regardez l’objectif à hauteur des yeux, expression neutre, bouche fermée, yeux ouverts, et déclenchez à environ 1,5 m avec un second téléphone ou le navigateur pour éviter la déformation du grand-angle de près.',
      },
      {
        title: 'Recadrer à 400×514 px, sans altérer la photo',
        body: 'ICA recommande les applications mobiles conçues pour les photos de passeport ou de carte d’identité et autorise le redimensionnement, mais interdit toute autre altération ou embellissement, y compris modifier les traits du visage ou utiliser des filtres. Photographiez donc devant un vrai fond blanc, coupez le mode beauté et, dans SnapID, réglez une taille personnalisée de 400×514 px, tête et épaules centrées, export sans retouche. L’acceptation finale revient à ICA.',
      },
      {
        title: 'Téléverser via e-Services ou imprimer en mat',
        body: 'En ligne, téléversez le fichier de 400×514 px via ICA e-Services, en JPG, JPEG, HEIC, HEIF ou PNG, sans dépasser 8 Mo. Pour un dépôt papier, imprimez en 35×45 mm sur papier photo mat ou semi-mat (non réfléchissant). Si ICA refuse la photo, corrigez la cause — ombres, fond grisâtre, angle de selfie ou photo de plus de 3 mois — et refaites la prise plutôt que de retoucher davantage.',
      },
    ],
    checklist: [
      'Photo couleur récente, prise au cours des 3 derniers mois.',
      'Téléversement exactement 400×514 px ; impression 35×45 mm sans bordure.',
      'Fond blanc uni, lumière uniforme, sans ombres ni teinte grise.',
      'Aucun filtre ni retouche : redimensionner seulement, vrai visage.',
    ],
    faqs: [
      {
        q: 'Puis-je prendre la photo de passeport de Singapour au téléphone ?',
        a: 'Oui, mais pas en selfie de près. ICA recommande les applications conçues pour les photos de passeport et de demander à quelqu’un d’autre de prendre la photo, car les selfies ne respectent habituellement pas les exigences et peuvent retarder la demande.',
      },
      {
        q: '35×45 mm, est-ce la même chose que 400×514 px ?',
        a: 'Presque, mais pas exactement : les proportions diffèrent légèrement. Exportez le fichier exact de 400×514 px pour le téléversement e-Services et un recadrage séparé de 35×45 mm pour l’impression, sans étirer l’un pour obtenir l’autre.',
      },
      {
        q: 'Quel fichier faut-il pour le téléversement ICA e-Services ?',
        a: 'Exactement 400×514 pixels, en JPG, JPEG, HEIC, HEIF ou PNG, sans dépasser 8 Mo, prise au cours des 3 derniers mois sur fond blanc uni (vérifié le 26 déc. 2026).',
      },
    ],
  },
};

const PT_BR_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: 'Passaporte • Estados Unidos',
    shortTitle: 'Foto para passaporte dos EUA (2×2 pol)',
    title: 'Foto de passaporte dos EUA em casa (2×2 pol)',
    excerpt: 'Regras oficiais do US Department of State: 2×2 polegadas (51×51 mm), cabeça de 1 a 1⅜ pol, fundo branco ou off-white, JPEG digital ou folha 4×6.',
    readTime: '3 min de leitura',
    specPill: '2×2 pol • 300 DPI',
    specs: [
      { label: 'Tamanho impresso', value: '2 × 2 in (51 × 51 mm)' },
      { label: 'Tamanho digital', value: '600×600 to 1200×1200 px' },
      { label: 'Fundo', value: 'Branco ou off-white' },
      { label: 'Altura da cabeça', value: '1 to 1⅜ in (50%–69%)' },
    ],
    steps: [
      {
        title: 'Selecione "US Passport (2×2 in)" no SnapID',
        body: 'Abra o SnapID e escolha o modelo oficial de passaporte dos EUA. Ele trava a proporção 1:1, a meta de 300 DPI e o perfil de fundo branco automaticamente.',
      },
      {
        title: 'Fique a 1.5 m da câmera e a 20 cm da parede',
        body: 'Use o obturador remoto sem fio do SnapID em outro celular ou no navegador do notebook para evitar a distorção de selfie grande-angular e sombras na parede.',
      },
      {
        title: 'Alinhe os olhos, troque o fundo e rode a verificação',
        body: 'O SnapID nivela as duas pupilas, ajusta a altura da cabeça para 50%–69% do quadro, troca o fundo de forma limpa no aparelho e verifica iluminação e óculos.',
      },
      {
        title: 'Exporte o JPEG digital ou a folha de impressão 4×6',
        body: 'Salve um JPEG único para a renovação online ou exporte uma folha de 4×6 polegadas com marcas de corte para imprimir na CVS, Walgreens ou Walmart por menos de $0.50.',
      },
    ],
    checklist: [
      'Tirada nos últimos 6 meses (o SnapID acompanha sua data de validade de 6 meses automaticamente).',
      'Sem óculos — as regras do US State Department proíbem óculos em fotos de passaporte.',
      'Expressão neutra ou sorriso natural, com os dois olhos abertos, olhando para a frente.',
      'Fundo branco liso ou off-white, sem sombras fortes atrás das orelhas.',
    ],
    faqs: [
      {
        q: 'Posso usar óculos na foto do passaporte dos EUA?',
        a: 'Não. Óculos não são permitidos em fotos de passaporte dos EUA desde 2016, exceto com atestado médico assinado.',
      },
      {
        q: 'Qual é o tamanho de arquivo exigido para renovar o passaporte dos EUA online?',
        a: 'Formato JPEG, proporção quadrada 1:1, no mínimo 600×600 pixels. (O limite rígido de ≤240 KB vale para uploads do visto DS-160.) O SnapID cuida do tamanho e da compressão automaticamente.',
      },
      {
        q: "Posso tirar minha foto de passaporte dos EUA em casa?",
        a: "Sim, se seguir as regras do Departamento de Estado verificadas em 24 dez 2026: colorida, últimos 6 meses, 2×2 polegadas, cabeça de 1 a 1⅜ pol, fundo branco ou off-white liso e sem óculos. O modelo dos EUA do SnapID enquadra e confere esses pontos; a aceitação final é do Departamento de Estado.",
      },
      {
        q: "Fundo branco ou off-white: qual é o correto?",
        a: "Ambos são aceitos, desde que o fundo seja liso, sem sombras, textura ou objetos. O modelo dos EUA do SnapID exporta branco liso, dentro da regra; evite paredes com desenhos ou sombras.",
      },
    ],
  },
  'uk-passport-photo': {
    badge: 'Passaporte • Reino Unido',
    shortTitle: 'Foto para passaporte do Reino Unido (35×45 mm)',
    title: 'Foto para passaporte do Reino Unido (35×45 mm)',
    excerpt: 'Especificações do HM Passport Office: impressão 35×45 mm ou digital mínima de 600×750 px, fundo creme liso ou cinza claro, expressão neutra.',
    readTime: '3 min de leitura',
    specPill: '35×45 mm • Creme/Cinza',
    specs: [
      { label: 'Tamanho impresso', value: '35 × 45 mm' },
      { label: 'Mínimo digital', value: '600 × 750 px (≥50 KB)' },
      { label: 'Fundo', value: 'Creme / Cinza claro (#F0EDE8)' },
      { label: 'Altura da cabeça', value: '29–34 mm' },
    ],
    steps: [
      {
        title: 'Escolha o modelo de passaporte do Reino Unido',
        body: 'Selecione United Kingdom Passport no SnapID para aplicar a proporção 35×45 mm e o fundo cinza claro/creme conforme o HMPO.',
      },
      {
        title: 'Tire um retrato de frente, bem iluminado, a 1.5 m',
        body: 'Fique de frente para uma janela com luz do dia suave, a 20 cm da parede, e mantenha a boca fechada com expressão neutra.',
      },
      {
        title: 'Confira o enquadramento e o fundo do HMPO',
        body: 'O SnapID alinha a altura da cabeça entre 29 e 34 mm e verifica olho vermelho, reflexo ou sombras desiguais.',
      },
      {
        title: 'Exporte o arquivo digital ou a folha de impressão 4×6',
        body: 'Envie o JPEG digital em alta resolução direto para os pedidos online no GOV.UK ou imprima uma folha 4×6 se o pedido for em papel.',
      },
    ],
    checklist: [
      'Fundo creme liso ou cinza claro — evite branco estourado demais se ele apagar cabelos claros.',
      'Expressão neutra com a boca fechada; sem sorrir nem franzir a testa.',
      'Sem óculos, a menos que sejam essenciais (e nunca com reflexo ou lentes escurecidas).',
      'Sem retoque de beleza digital nem pintura sobre o olho vermelho.',
    ],
    faqs: [
      {
        q: 'Posso enviar uma foto digital do SnapID direto no GOV.UK?',
        a: 'Sim. O GOV.UK permite enviar uma foto digital direto do seu aparelho, sem precisar de código de cabine fotográfica.',
      },
      {
        q: 'Por que o Reino Unido prefere cinza claro ou creme?',
        a: 'O HM Passport Office recomenda cinza claro liso ou creme para que as bordas do rosto e os cabelos claros fiquem bem separados do fundo.',
      },
      {
        q: 'De quando deve ser a foto de passaporte do Reino Unido?',
        a: 'Tirada no último mês — bem mais rigoroso que os 6 meses da maioria dos países — e é preciso uma foto nova para cada passaporte novo, mesmo que sua aparência não tenha mudado (GOV.UK, verificado em 26 dez 2026). Não reutilize a foto do passaporte antigo.',
      },
      {
        q: 'Quais regras de tamanho e edição valem para a foto digital?',
        a: 'Pelo menos 600×750 px, entre 50 KB e 10 MB, colorida, nítida e focada, e sem alteração por software. Exporte sem filtros de beleza nem retoques; a aceitação final é decisão do HM Passport Office.',
      },
    ],
  },
  'china-passport-visa-photo': {
    badge: 'Passaporte e visto • China',
    shortTitle: 'Passaporte e visto da China (33×48 mm)',
    title: 'Foto para passaporte e visto da China (33×48 mm)',
    excerpt: 'Exigências rígidas da NIA e do COVA: impressão 33×48 mm, digital de 354×472 a 420×560 px, fundo branco puro, orelhas visíveis e roupa escura.',
    readTime: '3 min de leitura',
    specPill: '33×48 mm • Branco',
    specs: [
      { label: 'Tamanho impresso', value: '33 × 48 mm' },
      { label: 'Pixels digitais', value: '354×472 to 420×560 px' },
      { label: 'Fundo', value: 'Branco puro (#FFFFFF)' },
      { label: 'Tamanho do arquivo', value: '40 KB – 120 KB JPEG' },
    ],
    steps: [
      {
        title: 'Escolha o modelo China Passport / COVA Visa',
        body: 'O SnapID configura a proporção exata de 33×48 mm, o fundo branco puro e os limites rígidos de pixels e tamanho de arquivo exigidos pelos consulados chineses.',
      },
      {
        title: 'Use roupa escura e mostre as duas orelhas',
        body: 'Evite blusas brancas ou claras sobre fundo branco. Prenda o cabelo atrás das duas orelhas e tire colares e brincos.',
      },
      {
        title: 'Use a captura remota sem fio a 1.5 m',
        body: 'Fotografe na altura dos olhos, com iluminação frontal uniforme, para não haver sombras sob o queixo ou o nariz.',
      },
      {
        title: 'Exporte o JPEG aprovado ou a folha de impressão 4×6',
        body: 'O SnapID dimensiona o JPEG automaticamente para uploads no COVA / China Consular App e gera uma folha de impressão 4×6 quando forem necessárias cópias em papel.',
      },
    ],
    checklist: [
      'As duas orelhas e as sobrancelhas devem estar bem visíveis.',
      'Use roupa escura ou contrastante — nunca branca.',
      'Sem óculos, chapéus ou joias visíveis.',
      'Tamanho do arquivo JPEG estritamente entre 40 KB e 120 KB nos formulários online do COVA.',
    ],
    faqs: [
      {
        q: 'Por que o China Consular App rejeita fotos com tanta frequência?',
        a: 'A maioria das rejeições vem de camisas brancas que se misturam ao fundo, orelhas cobertas, sombras desiguais ou arquivos fora de 40–120 KB. O SnapID verifica tudo isso localmente.',
      },
      {
        q: 'A mesma foto serve para passaporte e visto da China?',
        a: 'Sim, os dois usam a especificação de 33×48 mm com fundo branco puro.',
      },
    ],
  },
  'canada-passport-photo': {
    badge: 'Passaporte • Canadá',
    shortTitle: 'Foto para passaporte do Canadá (50×70 mm)',
    title: 'Foto para passaporte e PR do Canadá (50×70 mm)',
    excerpt: 'Medidas do IRCC: 50×70 mm (2×2¾ pol), do topo da cabeça ao queixo 31–36 mm, fundo branco/claro liso e expressão neutra rigorosa.',
    readTime: '3 min de leitura',
    specPill: '50×70 mm • Cabeça de 31–36 mm',
    specs: [
      { label: 'Tamanho impresso', value: '50 × 70 mm (2 × 2¾ in)' },
      { label: 'Altura da cabeça', value: '31–36 mm (crown to chin)' },
      { label: 'Fundo', value: 'Branco liso / claro' },
      { label: 'DPI', value: '300 DPI minimum' },
    ],
    steps: [
      {
        title: 'Selecione Canada Passport / PR (50×70 mm)',
        body: 'O SnapID aplica o quadro mais alto de 50×70 mm e mapeia a medida do topo da cabeça ao queixo para a janela exata de 31–36 mm do IRCC.',
      },
      {
        title: 'Fotografe sem nenhuma sombra a 1.5 m',
        body: 'O IRCC do Canadá é famoso pelo rigor com sombras atrás das orelhas e sob o queixo. Fique a mais de 20 cm da parede, de frente para uma janela clara.',
      },
      {
        title: 'Confira a expressão neutra e o enquadramento',
        body: 'Veja a lista de conformidade no SnapID para confirmar ombros centralizados, olhos nivelados e fundo branco limpo.',
      },
      {
        title: 'Exporte o upload digital de PR ou a folha 4×6',
        body: 'Use o JPEG digital nos portais online de PR/eTA ou verifique se o seu pedido de passaporte em papel exige o carimbo de fotógrafo comercial no verso.',
      },
    ],
    checklist: [
      'Altura do topo da cabeça ao queixo estritamente entre 31–36 mm.',
      'Expressão facial neutra, boca fechada, sem sorrir.',
      'Iluminação uniforme, sem nenhuma sombra no rosto ou no fundo.',
      'Observação: pedidos de passaporte canadense em papel exigem o carimbo com nome/data do fotógrafo no verso; os portais online do IRCC aceitam uploads digitais direto.',
    ],
    faqs: [
      {
        q: 'Posso usar uma foto tirada em casa para renovar o PR canadense online?',
        a: 'Sim, os portais online de cartão de PR e cidadania aceitam fotos digitais de 50×70 mm que atendam às especificações de pixels e iluminação do IRCC.',
      },
    ],
  },
  'japan-korea-passport-photo': {
    badge: 'Passaporte • Japão e Coreia',
    shortTitle: 'Passaporte Japão e Coreia (35×45 mm)',
    title: 'Foto para passaporte Japão e Coreia (35×45 mm)',
    excerpt: 'Regras exatas de 35×45 mm para passaportes e vistos do Japão e da Coreia: cabeça de 32–36 mm, fundo branco/claro liso e foto dos últimos 6 meses.',
    readTime: '3 min de leitura',
    specPill: '35×45 mm • 300 DPI',
    specs: [
      { label: 'Tamanho impresso', value: '35 × 45 mm' },
      { label: 'Altura da cabeça', value: '32–36 mm (Japan: 34±2 mm)' },
      { label: 'Fundo', value: 'Branco liso (#FFFFFF)' },
      { label: 'Margem superior', value: '4±2 mm above head' },
    ],
    steps: [
      {
        title: 'Escolha o modelo de passaporte do Japão ou da Coreia do Sul',
        body: 'O SnapID traz modelos dedicados para o Japão (cabeça de 34±2 mm, margem superior de 4±2 mm) e para a Coreia do Sul (cabeça de 32–36 mm, fundo branco puro).',
      },
      {
        title: 'Tire um retrato de frente com o cabelo longe dos olhos',
        body: 'Garanta que a franja não cubra as sobrancelhas nem os olhos e mantenha os ombros alinhados com a câmera, a 1.5 m de distância.',
      },
      {
        title: 'Aplique a limpeza de fundo no nível do cabelo',
        body: 'Troque os tons irregulares da parede por branco puro no aparelho, preservando as bordas naturais do cabelo.',
      },
      {
        title: 'Exporte o digital ou a folha 4×6 / tamanho L',
        body: 'Salve para os pedidos online no MyNaPortal / Government24 ou imprima uma folha em 300 DPI com marcas de corte.',
      },
    ],
    checklist: [
      'Altura da cabeça de 32–36 mm, com margem de 2–6 mm acima do cabelo.',
      'Fundo branco liso, sem padrões nem desvio de cor.',
      'Sem lentes de contato coloridas, armações grossas ou filtros de beleza.',
      'Tirada nos últimos 6 meses.',
    ],
    faqs: [
      {
        q: 'As medidas da foto de passaporte do Japão e da Coreia do Sul são iguais?',
        a: 'As duas são 35×45 mm, com altura da cabeça quase idêntica, de 32–36 mm, mas a Coreia do Sul exige branco puro de forma rígida, enquanto o Japão permite fundos claros lisos.',
      },
    ],
  },
  'passport-photo-validity': {
    badge: 'Passaporte • Validade e prazo',
    shortTitle: 'Validade da foto de passaporte',
    title: 'Por quanto tempo vale a foto do passaporte?',
    excerpt: 'A maioria das fotos de passaporte e visto deve ser dos últimos 6 meses — o Reino Unido aceita só o último mês. O SnapID controla o prazo para você.',
    readTime: '4 min de leitura',
    specPill: 'Regra de 6 meses • Reino Unido: 1 mês',
    specs: [
      { label: 'Passaporte e visto dos EUA', value: 'Nos últimos 6 meses' },
      { label: 'Passaporte do Reino Unido', value: 'No último mês' },
      { label: 'Visto Schengen', value: 'No máximo 6 meses' },
      { label: 'Visto da China e DV Lottery', value: 'Nos últimos 6 meses' },
    ],
    steps: [
      {
        title: 'A foto não tem data de validade — mas tem uma janela de aceitação',
        body: 'Nenhuma autoridade imprime uma data de validade na sua foto. Em vez disso, cada pedido define uma janela de atualidade: o US Department of State diz que sua foto de passaporte "needs to have been taken within the last 6 months", e a mesma regra de 6 meses vale para fotos de visto dos EUA (DS-160). Quando a foto passa da janela, ela é simplesmente recusada — a janela funciona como uma data de validade.',
      },
      {
        title: 'As janelas, país por país',
        body: 'Passaporte e visto dos EUA: nos últimos 6 meses (travel.state.gov). Visto Schengen: no máximo 6 meses, pelo EU Visa Code (as listas de conferência dos Estados-membros, como a do Czech MFA, dizem isso palavra por palavra). Visto da China: nos últimos 6 meses (requisitos de foto publicados pelas embaixadas chinesas e pelo pedido COVA). Passaporte do Canadá: nos últimos 6 meses, e o fotógrafo escreve a data no verso da impressão (canada.ca). DV Lottery: nos últimos 6 meses — e reutilizar a foto da inscrição do ano anterior torna você inelegível. O Reino Unido é o caso rígido: o GOV.UK exige uma foto "tirada no último mês", além de uma foto totalmente nova para cada passaporte novo, mesmo que sua aparência não tenha mudado.',
      },
      {
        title: 'Não confunda validade da foto com validade do passaporte',
        body: 'O documento e a foto seguem relógios diferentes. Um passaporte dos EUA emitido aos 16 anos ou mais vale por 10 years (5 years para menores de 16), mas a foto enviada na renovação ainda precisa ser dos últimos 6 meses — você não pode reutilizar a foto de dez anos impressa no passaporte antigo. Um passaporte válido nunca torna uma foto antiga aceitável, e uma foto nova nunca prorroga um passaporte vencendo.',
      },
      {
        title: 'Tire outra foto antes se sua aparência mudou',
        body: 'Seis meses é o limite máximo, não uma garantia. O US Department of State avisa que, se uma foto não refletir sua aparência atual — mesmo que não tenha mais de 6 meses — a embaixada ou o consulado vai pedir uma nova. Mudanças grandes no cabelo, barba nova ou mudança significativa de peso são motivos para refazer a foto dentro da janela, e o rosto das crianças muda ainda mais rápido.',
      },
      {
        title: 'Deixe o SnapID controlar a janela de 6 meses para você',
        body: 'O SnapID acompanha sua data de validade de 6 meses automaticamente: cada foto salva carrega sua janela de validade, e o lembrete automático de validade de 6 meses avisa antes de você enviar uma foto desatualizada. Quando o lembrete tocar, tire outra foto em um minuto com o modelo oficial do seu documento — sem ir a um estúdio e sem adivinhar pelas datas dos arquivos.',
      },
    ],
    checklist: [
      'Confira a data em que a foto foi tirada antes de reutilizar qualquer foto salva — a maioria das janelas fecha em 6 meses.',
      'Vai pedir passaporte do Reino Unido? A janela é o último mês, não os últimos 6 meses.',
      'Nunca reutilize a foto da DV Lottery do ano passado — o State Department torna inscrições reutilizadas inelegíveis.',
      'Tire outra foto antes, depois de uma mudança grande na aparência, mesmo dentro da janela de 6 meses.',
      'O SnapID acompanha sua data de validade de 6 meses automaticamente, com lembrete antes de vencer.',
    ],
    faqs: [
      {
        q: 'Foto de passaporte vence?',
        a: 'Não há uma data de validade impressa, mas as janelas de aceitação funcionam como uma: a maioria das autoridades só aceita fotos tiradas within the last 6 months, e o Reino Unido só within the last month. Uma foto mais antiga que a janela é recusada, então trate 6 meses como a validade prática dela.',
      },
      {
        q: 'Posso reutilizar a foto do meu passaporte atual na renovação?',
        a: 'Quase nunca. Um passaporte dos EUA vale por 10 years, mas a foto da renovação precisa ter sido tirada within the last 6 months, então a foto do passaporte antigo já está velha demais. O Reino Unido vai além: o GOV.UK exige uma foto nova para cada passaporte novo, mesmo que sua aparência não tenha mudado.',
      },
      {
        q: 'Uma foto de 5 meses ainda serve se eu mudei de visual?',
        a: 'Nem sempre. O US Department of State diz que, se a foto não refletir sua aparência atual, a embaixada ou o consulado vai pedir uma foto nova — mesmo quando a foto tem menos de 6 meses. Se você mudou bastante, tire outra.',
      },
      {
        q: 'Como funciona o controle de validade do SnapID?',
        a: 'O SnapID acompanha a janela de validade de 6 meses da sua foto salva automaticamente e lembra você antes de a janela fechar, para você nunca enviar uma foto desatualizada por engano. Quando chegar a hora, tire a foto de novo no app, com o modelo oficial do documento que você vai pedir.',
      },
    ],
  },
  'schengen-visa-photo': {
    badge: 'Visto • Europa (29 países)',
    shortTitle: 'Foto para visto Schengen (35×45 mm)',
    title: 'Foto para visto Schengen: regras dos 29 países',
    excerpt: 'Regras de foto 35×45 mm conforme a ICAO para França, Alemanha, Itália, Espanha e todos os países Schengen: rosto de 70%–80%, fundo cinza claro/branco.',
    readTime: '3 min de leitura',
    specPill: '35×45 mm • Rosto de 70–80%',
    specs: [
      { label: 'Tamanho impresso', value: '35 × 45 mm' },
      { label: 'Cobertura do rosto', value: '70%–80% (32–36 mm)' },
      { label: 'Fundo', value: 'Cinza claro (#E0E0E0) / Branco' },
      { label: 'Atualidade', value: 'Nos últimos 6 meses' },
    ],
    steps: [
      {
        title: 'Selecione Schengen Visa (35×45 mm) no SnapID',
        body: 'Um único modelo cobre França, Alemanha, Itália, Espanha, Holanda, Suíça e todos os 29 Estados-membros do espaço Schengen.',
      },
      {
        title: 'Fotografe de frente, a 1.5 m de distância',
        body: 'Use o obturador remoto sem fio para manter a cabeça totalmente nivelada, sem distorção da lente.',
      },
      {
        title: 'Confira a proporção do rosto de 70%–80%',
        body: 'O SnapID alinha o topo da cabeça e o queixo às diretrizes biométricas da ICAO e troca para cinza claro ou branco puro no aparelho.',
      },
      {
        title: 'Imprima uma folha 4×6 com 6–8 cópias',
        body: 'Os centros da VFS Global e da TLScontact exigem 2 impressões idênticas em papel brilhante/fosco — imprimir uma folha 4×6 dá cópias de reserva por menos de $0.50.',
      },
    ],
    checklist: [
      'O rosto cobre 70%–80% da altura vertical (32–36 mm).',
      'Expressão neutra, olhos abertos e olhando direto para a lente.',
      'Fundo cinza claro liso ou off-white, sem nenhuma sombra.',
      'Impressão em alta resolução, 300 DPI, em papel fotográfico de qualidade.',
    ],
    faqs: [
      {
        q: 'A VFS Global e a TLScontact aceitam fotos 4×6 impressas em casa e recortadas?',
        a: 'Sim, desde que sejam impressas em papel fotográfico de verdade, em 300 DPI, e recortadas com capricho em 35×45 mm — nunca em papel comum de escritório.',
      },
    ],
  },
  'us-visa-ds160-photo': {
    badge: 'Visto • DS-160 / DS-260 dos EUA',
    shortTitle: 'Foto DS-160 visto EUA (≤240 KB)',
    title: 'Foto para visto EUA DS-160 (600×600 px, ≤240 KB)',
    excerpt: 'Passe de primeira no validador rígido de fotos do CEAC DS-160: quadrada 1:1, de 600×600 a 1200×1200 px, JPEG sRGB abaixo de 240 KB, branco puro.',
    readTime: '3 min de leitura',
    specPill: '600×600 px • ≤240 KB',
    specs: [
      { label: 'Dimensões', value: '600×600 – 1200×1200 px' },
      { label: 'Tamanho máximo do arquivo', value: '240 KB (JPEG sRGB)' },
      { label: 'Fundo', value: 'Branco puro (#FFFFFF)' },
      { label: 'Altura dos olhos', value: '56%–69% from bottom' },
    ],
    steps: [
      {
        title: 'Selecione US Visa DS-160 no SnapID',
        body: 'O SnapID define o corte quadrado 1:1, a faixa de altura dos olhos (56%–69% from bottom) e o limite rígido de exportação em JPEG de ≤240 KB.',
      },
      {
        title: 'Fotografe sem óculos, com luz do dia uniforme',
        body: 'Tire todos os óculos e fique a 20 cm da parede para eliminar halos de sombra que provocam rejeição no CEAC.',
      },
      {
        title: 'Rode a verificação de conformidade no aparelho',
        body: 'Confira a proporção da cabeça, o fundo branco puro e o foco nítido nos olhos antes de exportar.',
      },
      {
        title: 'Exporte o JPEG de ≤240 KB + impressão 4×6 opcional',
        body: 'Envie o JPEG direto para o formulário CEAC DS-160 e, se quiser, imprima uma cópia de reserva de 2×2 pol para a entrevista na embaixada.',
      },
    ],
    checklist: [
      'JPEG quadrado 1:1, entre 600×600 e 1200×1200 pixels.',
      'Tamanho do arquivo estritamente ≤240 KB — o SnapID otimiza a qualidade automaticamente.',
      'Fundo branco puro, sem óculos, sem sombras.',
      'Leve 1–2 cópias impressas de 2×2 pol para a entrevista no consulado, como reserva.',
    ],
    faqs: [
      {
        q: 'Por que o CEAC disse "Photo failed quality standards: compression or background"?',
        a: 'Normalmente o arquivo passou de 240 KB, foi comprimido demais ou tinha sombras da parede cinza. O SnapID exporta JPEGs sRGB limpos, dimensionados logo abaixo de 240 KB.',
      },
    ],
  },
  'green-card-dv-lottery-photo': {
    badge: 'Imigração • USCIS / DV',
    shortTitle: 'Foto para Green Card e Loteria DV',
    title: 'Foto para Green Card e Loteria DV dos EUA',
    excerpt: 'Evite a desclassificação automática na DV Lottery: foto nova com menos de 6 meses, 600×600 px, ≤240 KB, zero alterações digitais no rosto.',
    readTime: '3 min de leitura',
    specPill: '2×2 pol • ≤240 KB',
    specs: [
      { label: 'Dimensões', value: '600 × 600 px (2 × 2 in)' },
      { label: 'Tamanho máximo do arquivo', value: '240 KB JPEG' },
      { label: 'Fundo', value: 'Branco liso (#FFFFFF)' },
      { label: 'Atualidade', value: 'Deve ser nova (< 6 meses)' },
    ],
    steps: [
      {
        title: 'Escolha o modelo US Green Card / DV Lottery',
        body: 'Aplica as dimensões quadradas exatas de 600×600 px e a altura da cabeça de 50%–69%.',
      },
      {
        title: 'Tire uma foto totalmente nova',
        body: 'Nunca reutilize a foto da inscrição DV do ano passado — o State Department desclassifica fotos repetidas automaticamente.',
      },
      {
        title: 'Mantenha os traços do rosto 100% autênticos',
        body: 'O SnapID nunca aplica filtros de beleza nem afinamento do rosto, protegendo sua inscrição contra rejeição biométrica.',
      },
      {
        title: 'Exporte o digital + lembrete de validade de 6 meses',
        body: 'Salve seu JPEG de ≤240 KB e deixe o SnapID acompanhar a janela de validade de 6 meses.',
      },
    ],
    checklist: [
      'Nunca reutilize uma foto de uma inscrição anterior na DV Lottery.',
      'JPEG de exatamente 600×600 px, abaixo de 240 KB.',
      'Sem óculos, chapéus ou retoque digital no rosto.',
      'Fundo branco liso, com enquadramento natural de cabeça e ombros.',
    ],
    faqs: [
      {
        q: 'A DV Lottery permite troca de fundo?',
        a: 'O melhor é sempre fotografar primeiro contra uma parede branca lisa ou clara. O SnapID permite alternar entre o fundo original e o recorte branco limpo com um toque.',
      },
    ],
  },
  'drivers-license-id-photo': {
    badge: 'Documentos • Tamanhos personalizados',
    shortTitle: 'CNH e tamanhos de documento personalizados',
    title: 'Foto para CNH e documentos: tamanho livre',
    excerpt: 'Precisa de 1×1 polegada, 25×35 mm, 30×40 mm ou um tamanho em pixels específico para crachá ou portal de prova? Defina qualquer medida e DPI no SnapID.',
    readTime: '2 min de leitura',
    specPill: 'Personalizado em mm / pol / px',
    specs: [
      { label: 'Unidades', value: 'mm, inch, or px' },
      { label: 'Resolução', value: 'Custom (default 300 DPI)' },
      { label: 'Fundos', value: 'White, Blue, Red, Grey' },
      { label: 'Saída', value: 'Digital + 4×6 Print Sheet' },
    ],
    steps: [
      {
        title: 'Abra Tamanho Personalizado no SnapID',
        body: 'Informe a largura e a altura exatas, a unidade (mm, polegadas ou pixels) e o DPI desejado.',
      },
      {
        title: 'Fotografe ou importe qualquer retrato',
        body: 'Use o obturador remoto sem fio ou escolha um retrato que já está na biblioteca do seu iPhone.',
      },
      {
        title: 'Escolha a cor de fundo exigida',
        body: 'Alterne entre branco puro, azul claro, vermelho ou cinza claro, com fusão de bordas no nível do cabelo.',
      },
      {
        title: 'Exporte um arquivo único ou a folha 4×6 lado a lado',
        body: 'O SnapID organiza automaticamente quantas cópias couberem com capricho em uma folha de impressão 4×6, com marcas de corte.',
      },
    ],
    checklist: [
      'Aceita dimensões em mm, polegadas e pixels exatos.',
      'Serve para provas (IELTS, TOEFL, CPA), carteirinhas de estudante, crachás de trabalho e permissões internacionais para dirigir.',
      'Aceita fundos azul, vermelho, branco e cinza.',
      '100% offline — zero uploads.',
    ],
    faqs: [
      {
        q: 'Posso fazer uma foto de 1×1 polegada (25×25 mm) ou a foto 3x4 chinesa de 1 polegada (25×35 mm)?',
        a: 'Sim. Tanto os modelos prontos quanto as dimensões personalizadas em mm/pol/px são aceitos, incluindo fundos vermelho e azul.',
      },
    ],
  },
  'cvs-walgreens-4x6-print': {
    badge: 'Impressão • Economize $16+',
    shortTitle: 'Imprimir por menos de $0.50 na CVS e Walgreens',
    title: 'Imprimir foto de passaporte por menos de $0.50',
    excerpt: 'Pare de pagar $16.99–$17.99 por fotos de passaporte na farmácia. Exporte uma folha 4×6 em 300 DPI com marcas de corte no SnapID e peça uma impressão 4×6 comum.',
    readTime: '3 min de leitura',
    specPill: '4×6 pol • 1800×1200 px',
    specs: [
      { label: 'Tamanho da folha', value: '4 × 6 inch (10 × 15 cm)' },
      { label: 'Resolução', value: '1800 × 1200 px @ 300 DPI' },
      { label: 'Cópias / folha', value: '2 to 8 photos' },
      { label: 'Custo típico', value: '$0.18–$0.42 per sheet' },
    ],
    steps: [
      {
        title: 'Exporte uma folha de impressão 4×6 no SnapID',
        body: 'Depois de passar na verificação de conformidade, escolha o layout de impressão de 4×6 polegadas com as marcas de corte externas ativadas e salve em Fotos.',
      },
      {
        title: 'Peça uma "4×6 photo print" comum (não "Passport Photo")',
        body: 'Abra o app ou o quiosque da CVS, Walgreens ou Walmart, selecione a impressão 4×6 padrão ($0.18 at Walmart, $0.39 at Walgreens, $0.42 at CVS) e envie a folha salva.',
      },
      {
        title: 'Desative o corte automático ou o zoom sem bordas, se for pedido',
        body: 'O layout 4×6 do SnapID já corresponde às proporções exatas de 3:2 em 300 DPI, preservando as dimensões físicas de 1:1.',
      },
      {
        title: 'Recorte com capricho pelas marcas de corte externas',
        body: 'Use um cortador de papel ou uma tesoura afiada, seguindo as marcas discretas nos cantos, para obter de 2 a 8 impressões oficiais no tamanho exato.',
      },
    ],
    checklist: [
      'Escolha papel fotográfico brilhante ou fosco (os dois são aceitos pelas regras dos EUA e Schengen).',
      'Peça sempre uma impressão 4×6 padrão — não o serviço de passaporte na loja, de $16.99–$17.99.',
      'Confira se "Fill / Auto-enhance" está desativado no quiosque.',
      'Recorte com cuidado pelas miras externas, para não sobrar nenhuma marca na foto final.',
    ],
    faqs: [
      {
        q: 'Uma impressão 4×6 terá o tamanho físico exato de 2×2 polegadas?',
        a: 'Sim. O SnapID renderiza em 300 DPI exatos (1800×1200 px para 6×4 pol), então cada bloco de 2×2 pol mede 600×600 px e imprime em escala física de 1:1.',
      },
    ],
  },
  'digital-vs-print-passport-photo': {
    badge: 'Impressão • Guia de decisão',
    shortTitle: 'Digital ou folha de impressão 4×6',
    title: 'Foto digital ou impressa: qual você precisa?',
    excerpt: 'Portais online exigem limites exatos de pixels e KB; renovações presenciais exigem impressões físicas em 300 DPI. O SnapID exporta os dois de uma só foto.',
    readTime: '2 min de leitura',
    specPill: 'Digital + Impressão',
    specs: [
      { label: 'Exportação digital', value: 'sRGB JPEG / PNG' },
      { label: 'Limite de tamanho', value: 'Auto-fit (e.g. ≤240 KB)' },
      { label: 'Exportação para impressão', value: '4×6 in @ 300 DPI' },
      { label: 'Guias de corte', value: 'Outer corner crosshairs' },
    ],
    steps: [
      {
        title: 'Confira o canal do seu pedido',
        body: 'Renovações online (US online passport, DS-160, GOV.UK, COVA) exigem um único JPEG digital. Envios pelo correio ou idas à VFS/embaixada exigem impressões físicas.',
      },
      {
        title: 'Fotografe uma vez no SnapID',
        body: 'O SnapID guarda seu original local em resolução total, para você nunca precisar fotografar de novo.',
      },
      {
        title: 'Exporte o digital para os portais online',
        body: 'Ajusta automaticamente as dimensões exatas em pixels e os tetos de tamanho de arquivo, com metadados EXIF limpos.',
      },
      {
        title: 'Exporte a folha de impressão 4×6 como reserva',
        body: 'Deixe uma folha 4×6 em Fotos, caso um atendente peça cópias físicas de reserva no atendimento.',
      },
    ],
    checklist: [
      'Digital: largura/altura exatas em pixels e teto rígido de KB.',
      'Impressão: 300 DPI em papel fotográfico de verdade, nunca em papel comum de impressora.',
      'Os dois podem ser exportados da mesma sessão do SnapID em segundos.',
    ],
    faqs: [
      {
        q: 'Posso imprimir uma foto de passaporte em uma impressora jato de tinta em casa?',
        a: 'Só se você usar papel fotográfico brilhante/fosco em escala de 100% (sem ajuste à página). Para melhor durabilidade e precisão de cor, recomenda-se uma impressão fotográfica 4×6 de loja (menos de $0.50).',
      },
    ],
  },
  'wireless-remote-shutter': {
    badge: 'Fotografia • Câmera remota',
    shortTitle: 'Tirar a foto sozinho com obturador remoto',
    title: 'Tirar foto 3x4 sozinho com obturador remoto',
    excerpt: 'Selfies com o braço esticado distorcem o nariz e reprovam na proporção. Use a câmera remota por Wi-Fi local do SnapID para fotografar sozinho a 1.5 m.',
    readTime: '3 min de leitura',
    specPill: 'Wi-Fi local • Sem 2º app',
    specs: [
      { label: 'Distância', value: '1.5 m (5 ft) from camera' },
      { label: 'Distância da parede', value: '20–50 cm from wall' },
      { label: 'Lado remoto', value: 'Any browser (no app)' },
      { label: 'Contagem regressiva', value: '0s / 3s / 10s shutter' },
    ],
    steps: [
      {
        title: 'Coloque o iPhone na altura dos olhos, a 1.5 m',
        body: 'Apoie o iPhone em um tripé, em uma estante ou em uma pilha de livros, usando a câmera traseira, que é mais nítida.',
      },
      {
        title: 'Abra a Câmera Remota no SnapID e escaneie o QR code',
        body: 'Escaneie com qualquer outro celular, tablet ou notebook na mesma rede Wi-Fi. Aprove o pareamento no seu iPhone.',
      },
      {
        title: 'Confira o enquadramento ao vivo, toque para focar e ajuste o timer de 3s',
        body: 'Veja a si mesmo ao vivo no navegador, confira o alinhamento de cabeça e ombros, toque no seu rosto para travar foco/exposição e acione a contagem de 3s para olhar direto para a lente.',
      },
      {
        title: 'Revise a miniatura e siga para a verificação',
        body: 'As fotos ficam privadas no seu iPhone anfitrião — nada é baixado para o navegador nem enviado a nenhum servidor.',
      },
    ],
    checklist: [
      'Usa a câmera traseira a 1.5 m, com geometria óptica de estúdio.',
      'Funciona com qualquer navegador de iPhone, Android, iPad ou Mac/Windows.',
      'O pareamento exige aprovação explícita do anfitrião e fica estritamente no Wi-Fi local.',
      'Use a contagem de 3s para seus olhos olharem direto para a lente do iPhone.',
    ],
    faqs: [
      {
        q: 'O segundo aparelho precisa instalar o SnapID?',
        a: 'Não. O controle remoto roda direto no Safari, Chrome ou Edge, pela sua rede Wi-Fi local.',
      },
    ],
  },
  'avoid-passport-photo-rejection': {
    badge: 'Fotografia • Guia de óptica',
    shortTitle: '8 motivos de reprovação das fotos',
    title: '8 motivos de reprovação da foto e como evitar',
    excerpt: 'Domine a regra de 1.5 m de distância, os 20 cm da parede e a luz frontal da janela para evitar sombras, reflexos, cabeça inclinada e distorção grande-angular.',
    readTime: '4 min de leitura',
    specPill: 'Regra de 1.5 m • Parede a 20 cm',
    specs: [
      { label: 'Distância da câmera', value: '1.5 m (eliminates distortion)' },
      { label: 'Distância da parede', value: '≥20 cm (eliminates shadows)' },
      { label: 'Fonte de luz', value: 'Even front daylight' },
      { label: 'Inclinação da cabeça', value: 'Within ±2° (auto-leveled)' },
    ],
    steps: [
      {
        title: 'Correções 1–2: distância (1.5 m) e distância da parede (20 cm)',
        body: 'Selfies com o braço esticado aumentam o nariz e encolhem as orelhas; encostar na parede projeta um contorno escuro e duro atrás da cabeça.',
      },
      {
        title: 'Correções 3–4: sombras laterais e reflexo do teto',
        body: 'Fique de frente para uma janela clara, em vez de ficar de lado para ela, e desligue spots fortes no teto que criam sombras nas órbitas dos olhos.',
      },
      {
        title: 'Correções 5–6: óculos, franja e contraste da roupa',
        body: 'Tire os óculos, afaste a franja das sobrancelhas/olhos e use uma camisa média ou escura, para os ombros se destacarem sobre o fundo branco.',
      },
      {
        title: 'Correções 7–8: expressão e nada de retoque por IA',
        body: 'Mantenha uma expressão neutra e relaxada, com a boca fechada, e nunca aplique filtros de beleza — o SnapID verifica nitidez, postura e iluminação localmente.',
      },
    ],
    checklist: [
      '1.5 m da câmera + lente traseira = zero distorção grande-angular.',
      '20–50 cm da parede = fundo suave e sem sombras.',
      'Fique de frente para a janela, com iluminação igual nas duas bochechas.',
      'Confira todos os sinais verdes na lista de conformidade do SnapID antes de exportar.',
    ],
    faqs: [
      {
        q: 'O SnapID corrige sombras fortes de luz lateral no meu rosto?',
        a: 'Nenhum software corrige com honestidade um rosto meio na sombra sem alterar a estrutura facial. O SnapID detecta iluminação facial desigual e orienta você a virar para a luz e fotografar de novo.',
      },
    ],
  },
  'offline-privacy-background-removal': {
    badge: 'Privacidade • IA no aparelho',
    shortTitle: 'Recorte offline no nível do cabelo e privacidade',
    title: 'Remoção de fundo precisa, 100% no aparelho',
    excerpt: 'A maioria dos sites de foto para documento envia seu retrato biométrico para servidores na nuvem. O SnapID faz a segmentação e o refinamento 100% localmente.',
    readTime: '3 min de leitura',
    specPill: '0 bytes enviados',
    specs: [
      { label: 'Segmentação', value: 'Apple Vision + Core Image' },
      { label: 'Qualidade da borda', value: 'Guided filter + de-fringing' },
      { label: 'Envio para a nuvem', value: '0 bytes (100% offline)' },
      { label: 'Conta', value: 'None required' },
    ],
    steps: [
      {
        title: 'Por que a privacidade da foto biométrica importa',
        body: 'Retratos frontais em alta resolução são dados biométricos sensíveis. Ferramentas web gratuitas costumam guardar os uploads em servidores de terceiros.',
      },
      {
        title: 'Como o SnapID recorta o cabelo localmente',
        body: 'O SnapID usa a segmentação de pessoas no aparelho da Apple, com filtragem guiada de bordas e remoção de franja de cor, para preservar fios finos de cabelo com limpeza.',
      },
      {
        title: 'Alterne entre cores sólidas oficiais ou o fundo original',
        body: 'Alterne entre branco puro, cinza claro, creme, azul claro, vermelho ou seu fundo original com um toque.',
      },
      {
        title: 'Cofre local privado com controle de validade de 6 meses',
        body: 'As fotos prontas ficam no seu armazenamento privado de tarefas no aparelho, até você salvar em Fotos ou compartilhar explicitamente.',
      },
    ],
    checklist: [
      'Funciona no Modo Avião — zero internet necessária para editar ou exportar.',
      'Sem criação de conta, sem login, sem permissão de microfone.',
      'Alternância com um toque entre o recorte limpo e o fundo original.',
      'Lembrete automático de validade de 6 meses, para você nunca enviar uma foto desatualizada.',
    ],
    faqs: [
      {
        q: 'O SnapID exige Apple Intelligence ou o iPhone mais recente?',
        a: 'Não. O pipeline de Vision e Core Image no aparelho do SnapID roda sem problemas em qualquer iPhone ou iPad com iOS 16 ou posterior.',
      },
    ],
  },
  'home-vs-cvs-passport-photo': {
    badge: 'Comparativo • Custo e qualidade',
    shortTitle: 'SnapID x CVS / Walgreens: custo comparado',
    title: 'SnapID em casa x CVS e Walgreens: fotos',
    excerpt: 'Compare custo, repetições, arquivos digitais e privacidade entre tirar sua foto para passaporte em casa com o SnapID e pagar $16.99–$17.99 na loja.',
    readTime: '3 min de leitura',
    specPill: 'Menos de $0.50 x $16.99+',
    specs: [
      { label: 'CVS / Walgreens', value: '$16.99–$17.99 (2 prints only)' },
      { label: 'SnapID + 4×6', value: 'Under $0.50 print + digital' },
      { label: 'Repetições', value: 'Unlimited at home' },
      { label: 'Especificações globais', value: '270+ specs (100+ countries)' },
    ],
    steps: [
      {
        title: 'Preço: menos de $0.50 por folha x $16.99+ por pessoa',
        body: 'Para uma família de quatro pessoas, as cabines de passaporte das farmácias custam quase $70. Imprimir folhas 4×6 a partir do SnapID custa menos de $2 no total.',
      },
      {
        title: 'Digital + impressão juntos',
        body: 'Muitas farmácias cobram a mais por uma cópia digital ou só entregam impressões 2×2 dos EUA. O SnapID exporta o digital e as folhas 4×6 em mais de 270+ especificações globais.',
      },
      {
        title: 'Repetições ilimitadas com prévia remota ao vivo',
        body: 'Sem iluminação apressada de balcão nem expressões constrangedoras — tire quantas fotos quiser a 1.5 m, até todas as verificações ficarem verdes.',
      },
      {
        title: 'Quando uma cabine na loja ainda faz sentido',
        body: 'Se você precisa do carimbo físico no verso, de um fotógrafo comercial, para um pedido de passaporte canadense em papel, vá a um estúdio; para quase todos os outros passaportes e vistos, o SnapID + uma impressão de menos de $0.50 é mais rápido e mais barato.',
      },
    ],
    checklist: [
      'Economize $16+ por pessoa na impressão em loja.',
      'Receba uploads digitais aprovados e folhas de impressão 4×6 em 300 DPI.',
      'Mais de 270+ modelos internacionais (não só o 2×2 dos EUA).',
      'Processamento 100% privado no aparelho.',
    ],
    faqs: [
      {
        q: 'Fotos de passaporte tiradas em casa são aceitas legalmente?',
        a: 'Sim. O US Department of State, o HM Passport Office (UK), os consulados Schengen e a maioria dos países aceitam explicitamente fotos tiradas em casa, desde que atendam às especificações oficiais de tamanho, iluminação e fundo.',
      },
    ],
  },
  'baby-passport-photo-at-home': {
    badge: 'Foto • Bebês e recém-nascidos',
    shortTitle: 'Foto de passaporte de bebê em casa',
    title: 'Foto de passaporte de bebê em casa: lençol branco',
    excerpt: 'Deite seu bebê sobre um lençol branco liso, fotografe de cima e recorte no tamanho 2×2 polegadas, sem estúdio e sem mãos ou chupeta no quadro.',
    readTime: '3 min de leitura',
    specPill: '2×2 in • Lençol branco',
    specs: [
      { label: 'Tamanho de impressão', value: '2 × 2 polegadas (51 × 51 mm), igual ao de adultos' },
      { label: 'Altura da cabeça', value: '1 a 1⅜ polegada (25–35 mm), do queixo ao topo' },
      { label: 'Fundo', value: 'Lençol branco ou off-white liso' },
      { label: 'Foto tirada', value: 'Nos últimos 6 meses' },
    ],
    steps: [
      {
        title: 'Estenda um lençol branco e alise todas as dobras',
        body: 'Coloque um lençol branco ou off-white liso sobre a cama ou o chão. O Departamento de Estado dos EUA permite expressamente deitar o bebê sobre um lençol, ou cobrir a cadeirinha do carro com um, porque bebês não conseguem ficar em pé encostados na parede. Dobras e sombras no lençol são a causa mais comum de recusa, então estique bem.',
      },
      {
        title: 'Escolha um momento calmo e tire o que cobre o rosto',
        body: 'Fotografe logo depois de mamar e tirar uma soneca, quando o bebê está relaxado e acordado. Tire gorros e faixas, remova a chupeta e mantenha mãos, brinquedos e o seu rosto fora do enquadramento: o bebê deve ser a única pessoa na foto.',
      },
      {
        title: 'Fotografe bem de cima, com luz suave da janela',
        body: 'Posicione o celular bem acima do rosto do bebê, a cerca de um braço de distância, perto da janela mas sem sol direto. Desligue o flash para evitar olhos vermelhos e sombras duras. Uma toalha enrolada sob o lençol pode apoiar a cabeça para ela ficar voltada para a câmera.',
      },
      {
        title: 'Recorte e confira no SnapID, depois exporte',
        body: 'Abra a melhor foto no SnapID, escolha o modelo de passaporte do seu país (por exemplo, passaporte dos EUA 2×2 polegadas) e deixe o app nivelar o rosto, ajustar a cabeça para 1–1⅜ polegada e limpar o fundo no próprio aparelho. Exporte uma folha 4×6 para imprimir ou um JPEG digital, e repita quantas vezes precisar: bebês raramente cooperam de primeira.',
      },
    ],
    checklist: [
      'Fundo branco ou off-white liso, sem dobras, sombras ou estampas.',
      'Rosto totalmente visível: sem chupeta, gorro, mãos ou brinquedos cobrindo.',
      'Cabeça centralizada, de 1 a 1⅜ polegada do queixo ao topo (tamanho dos EUA).',
      'Foto dos últimos 6 meses: bebês mudam rápido, não reutilize uma antiga.',
    ],
    faqs: [
      {
        q: 'O bebê pode estar de olhos fechados na foto do passaporte?',
        a: 'Para bebês, o Departamento de Estado dos EUA aceita olhos parcial ou até totalmente fechados, principalmente em recém-nascidos. Tente olhos abertos quando der, mas a foto de um recém-nascido dormindo não é recusada automaticamente. Crianças maiores precisam estar com os dois olhos abertos.',
      },
      {
        q: 'Posso segurar meu bebê no colo para a foto do passaporte?',
        a: 'Seu rosto e suas mãos não podem aparecer na foto. Deitar o bebê sobre um lençol branco, ou acomodá-lo numa cadeirinha coberta com lençol branco, mantém o fundo liso e você fora do enquadramento.',
      },
      {
        q: 'O tamanho da foto de passaporte de bebê é diferente do de adulto?',
        a: 'Não. Nos EUA, a foto de passaporte de bebê tem as mesmas 2×2 polegadas (51×51 mm), com a cabeça de 1 a 1⅜ polegada. Outros países usam tamanhos próprios: escolha o modelo correspondente no SnapID antes de recortar.',
      },
    ],
  },
  'india-passport-photo-size': {
    badge: 'Passaporte \u2022 \u00cdndia',
    shortTitle: 'Tamanho da foto de passaporte indiano',
    title: "Foto de passaporte indiano: 630×810 ou 2×2 pol",
    excerpt: "Depende de onde solicita: envio ICAO 630×810 px, rosto a 80–85% em fundo branco; impressão 2×2 pol (51×51 mm) em missões; sem foto no Passport Seva Kendra.",
    readTime: '3 min de leitura',
    specPill: '630\u00d7810 px \u2022 Fundo branco',
    specs: [
      { label: 'Envio digital', value: '630 \u00d7 810 px, rosto 80\u201385% do quadro' },
      { label: 'Impress\u00e3o exterior / OCI / visto', value: '51 \u00d7 51 mm (2 \u00d7 2 pol), cabe\u00e7a 25\u201335 mm' },
      { label: 'Fundo', value: 'Branco liso; roupas escuras' },
      { label: 'Em um PSK na \u00cdndia', value: 'Foto tirada no balc\u00e3o' },
    ],
    steps: [
      { title: 'Confira primeiro o seu caminho \u2014 o tamanho depende dele', body: 'Desde setembro de 2025, os pedidos de passaporte exigem foto conforme ICAO: miss\u00f5es no exterior pedem o envio de imagem de 630\u00d7810 px, com o rosto ocupando 80\u201385% do quadro em fundo branco liso. Muitas miss\u00f5es e listas da VFS no exterior ainda pedem foto impressa de 2\u00d72 pol (51\u00d751 mm), e as fotos de OCI e visto indiano continuam 51\u00d751 mm. Em um Passport Seva Kendra na \u00cdndia, a foto \u00e9 tirada no balc\u00e3o, ent\u00e3o adultos normalmente n\u00e3o levam foto. Confirme sempre na lista da sua miss\u00e3o ou da VFS antes de imprimir.' },
      { title: 'Diante de parede branca, roupa escura, sem \u00f3culos', body: 'Fique de frente para luz suave de janela, com parede branca atr\u00e1s e blusa escura \u2014 roupa branca ou clara se mistura ao fundo e \u00e9 recusa comum. Tire os \u00f3culos: a diretriz ICAO pede a retirada para evitar reflexos. Express\u00e3o neutra, boca fechada, os dois olhos abertos olhando para a c\u00e2mera; coberturas de cabe\u00e7a s\u00f3 por motivo religioso e devem mostrar o rosto inteiro.' },
      { title: 'Corte no tamanho exato no SnapID', body: 'Abra a foto no SnapID e escolha o tamanho certo \u2014 630\u00d7810 px para envio ou 51\u00d751 mm para impress\u00e3o \u2014 com modelo integrado ou dimens\u00f5es personalizadas em mm/px. O app nivela os olhos, ajusta o rosto e limpa o fundo para branco liso no aparelho. No envio, mantenha o rosto grande (80\u201385%): rosto pequeno \u00e9 a recusa ICAO cl\u00e1ssica.' },
      { title: 'Exporte e confira antes de enviar', body: 'Exporte o JPEG digital para envio ou uma folha 4\u00d76 para impress\u00e3o. Antes de enviar, amplie uma vez: sem sombras no rosto ou na parede, sem reflexos, cabelo sem cobrir os olhos e fundo branco uniforme de canto a canto. Se algo estiver errado, refa\u00e7a em casa em vez de arriscar o pedido.' },
    ],
    checklist: [
      'Tamanho certo para o caminho: envio 630\u00d7810 px, ou impress\u00e3o 51\u00d751 mm exterior / OCI / visto.',
      'Fundo branco liso, roupas escuras, sem sombras nem estampas.',
      'Sem \u00f3culos, express\u00e3o neutra, boca fechada, os dois olhos abertos.',
      'Rosto ocupando 80\u201385% no envio; cabe\u00e7a de 25\u201335 mm na impress\u00e3o 2\u00d72 pol.',
    ],
    faqs: [
      { q: 'A foto de passaporte indiano \u00e9 2\u00d72 pol ou 35\u00d745 mm?', a: 'Os dois tamanhos aparecem conforme o caminho. O envio ICAO \u00e9 imagem vertical de 630\u00d7810 px (propor\u00e7\u00e3o 35\u00d745 mm), miss\u00f5es no exterior e OCI/visto usam impress\u00e3o 2\u00d72 pol (51\u00d751 mm), e formul\u00e1rios em papel na \u00cdndia usaram 35\u00d745 mm. Siga a lista do local exato da solicita\u00e7\u00e3o.' },
      { q: 'Posso usar \u00f3culos na foto de passaporte indiano?', a: 'Tire os \u00f3culos. A diretriz ICAO do Passport Seva pede a retirada para evitar reflexos, e brilho sobre os olhos \u00e9 motivo de recusa mesmo com lentes transparentes.' },
      { q: 'Preciso levar foto a um Passport Seva Kendra?', a: 'Normalmente n\u00e3o: em um PSK ou Post Office PSK na \u00cdndia, sua foto \u00e9 capturada no balc\u00e3o junto com as digitais. Crian\u00e7as pequenas e algumas categorias s\u00e3o exce\u00e7\u00e3o; confira as instru\u00e7\u00f5es do agendamento.' },
    ],
  },
  'vietnam-evisa-photo': {
    badge: 'Visto • e-Visa do Vietnã',
    shortTitle: 'Foto e-Visa Vietnã (4×6 cm)',
    title: "Foto do e-Visa do Vietnã: 4×6 cm, JPG até 2 MB",
    excerpt: "Regra do evisa.gov.vn: foto recente 4×6 cm em JPG/JPEG abaixo de 2 MB, de frente, sem chapéu nem óculos, roupa formal, fundo branco. Fotografe em casa.",
    readTime: '3 min de leitura',
    specPill: '4×6 cm • JPG <2 MB',
    specs: [
      { label: 'Tamanho', value: '4 × 6 cm (40 × 60 mm, retrato 2:3)' },
      { label: 'Arquivo', value: 'JPG ou JPEG, abaixo de 2 MB' },
      { label: 'Fundo', value: 'Branco liso, sem sombras' },
      { label: 'Pose', value: 'De frente, sem chapéu nem óculos' },
    ],
    steps: [
      { title: 'Conheça a regra exata antes de fotografar', body: 'O portal oficial do e-Visa do Vietnã, evisa.gov.vn, pede uma imagem recente de 4×6 cm em formato JPG ou JPEG, abaixo de 2 MB, de frente, sem chapéu, sem óculos, com roupa formal e fundo branco. Atenção ao formato: 4×6 cm é um retângulo vertical 2:3, mais alto e estreito que uma foto de passaporte de 35×45 mm e não quadrado como a foto americana de 2×2 pol, então não reutilize esses recortes.' },
      { title: 'Fotografe diante de uma parede branca, sem óculos', body: 'Fique de frente para uma luz suave de janela, com uma parede branca lisa atrás e longe o bastante dela para não projetar sombra. Tire os óculos e qualquer chapéu: o portal não permite nenhum dos dois. Use roupa formal e arrumada em cor que contraste com o branco, expressão neutra com a boca fechada, olhar direto para a câmera com os dois olhos abertos e cabeça e ombros centralizados.' },
      { title: 'Recorte para 40×60 mm no SnapID e exporte um JPG', body: 'Abra a foto no SnapID e defina um tamanho personalizado de 40×60 mm (ou um tamanho 2:3 em pixels como 600×900 px: o portal indica centímetros, não pixels, então qualquer arquivo 2:3 limpo serve). Deixe ele nivelar seus olhos, centralizar sua cabeça e limpar o fundo para branco liso no aparelho, e exporte um JPG digital. Antes de enviar, confira se o arquivo está abaixo de 2 MB e termina mesmo em .jpg ou .jpeg: HEIC de iPhone não serve.' },
      { title: 'Envie o retrato e a página de dados do passaporte', body: 'A solicitação pede duas imagens: seu retrato e uma imagem nítida da página de dados do seu passaporte. Envie o retrato 4×6 no campo da foto, não um recorte da foto impressa no passaporte. Se o portal alertar sobre a foto, corrija primeiro as causas comuns — óculos, fundo não branco ou com sombras, formato errado ou arquivo acima de 2 MB — e envie uma foto nova em vez de continuar editando a antiga.' },
    ],
    checklist: [
      'Foto recente, formato 4×6 cm (40×60 mm, retrato 2:3), não quadrada.',
      'Arquivo JPG ou JPEG abaixo de 2 MB, não HEIC nem PNG.',
      'Fundo branco liso, sem sombras, roupa formal contrastando com o branco.',
      'De frente, boca fechada, dois olhos abertos, sem chapéu nem óculos.',
    ],
    faqs: [
      { q: 'Qual é o tamanho em pixels da foto do e-Visa do Vietnã?', a: 'O portal indica 4×6 cm e não publica tamanho em pixels. É um formato vertical 2:3, então um arquivo como 600×900 px se encaixa. O que o envio realmente verifica é o formato JPG/JPEG e o tamanho abaixo de 2 MB.' },
      { q: 'Posso usar óculos na foto do e-Visa do Vietnã?', a: 'Não. A instrução oficial diz sem óculos e não menciona exceção: tire também os óculos de grau, pois o brilho sobre os olhos é um motivo frequente de alerta do portal.' },
      { q: 'Posso reutilizar minha foto de passaporte no e-Visa do Vietnã?', a: 'Só se ela já cumprir tudo: recente, formato 4×6 cm, fundo branco, sem óculos e JPG abaixo de 2 MB. Um recorte da página de dados ou um recorte quadrado de 2×2 pol não se encaixa: tire uma foto nova.' },
    ],
  },
  'taiwan-passport-photo': {
    badge: 'Passaporte • Taiwan',
    shortTitle: 'Foto passaporte Taiwan (35×45 mm)',
    title: 'Foto para passaporte de Taiwan: 35×45 mm, cabeça 32–36 mm',
    excerpt: 'Regra do BOCA: duas fotos coloridas idênticas dos últimos 6 meses, 35×45 mm, cabeça de 32–36 mm do queixo ao topo, fundo branco, orelhas visíveis.',
    readTime: '3 min de leitura',
    specPill: '35×45 mm • Fundo branco',
    specs: [
      { label: 'Tamanho impresso', value: '35 × 45 mm (3,5 × 4,5 cm, sem borda)' },
      { label: 'Altura da cabeça', value: '32–36 mm do queixo ao topo (70–80%)' },
      { label: 'Fundo', value: 'Branco liso, sem sombras' },
      { label: 'Arquivo digital', value: 'JPG/JPEG, ≥413×531 px, ≤5 MB' },
    ],
    steps: [
      {
        title: 'Conheça a regra exata do BOCA antes de fotografar',
        body: 'O Bureau de Assuntos Consulares de Taiwan (BOCA) pede duas fotografias coloridas idênticas tiradas nos últimos seis meses, com 35 mm de largura por 45 mm de altura sem contar a borda, e a cabeça medindo 32–36 mm do queixo ao topo — cerca de 70–80% da altura — centralizada sobre fundo branco liso. Não é o recorte quadrado de 2×2 pol dos EUA nem o formato mais estreito de 33×48 mm da China continental, então não reutilize esses arquivos.',
      },
      {
        title: 'Fotografe na altura dos olhos, a cerca de 1,2 m, diante de uma parede branca real',
        body: 'O BOCA especifica a lente na altura dos olhos, a cerca de 1,2 m do rosto (no mínimo 1 m), com luz uniforme e sem sombras ou reflexos — uma selfie de perto distorce a proporção da cabeça. Olhe para a câmera de frente, expressão neutra, boca fechada, olhos abertos, cabelo sem cobrir sobrancelhas nem olhos, e os dois lados do rosto e as orelhas visíveis. Óculos só valem sem reflexo, sem lentes tingidas e sem armação grossa cobrindo os olhos; lentes de contato coloridas não são permitidas.',
      },
      {
        title: 'Recorte para 35×45 mm no SnapID e confira a faixa da cabeça',
        body: 'Abra a foto no SnapID, defina um tamanho personalizado de 35×45 mm e ajuste a escala para o queixo ao topo ficar entre 32 e 36 mm, com a cabeça centralizada e o topo dos ombros visível. Mantenha sua aparência real: o BOCA não permite fotos compostas, espelhadas ou alteradas, então fotografe diante de um fundo branco real, sem filtro de beleza e sem inverter a selfie. Exporte um JPG de pelo menos 413×531 px e no máximo 5 MB para enviar, ou uma folha 4×6 para imprimir em papel fotográfico de alta qualidade e recortar em 35×45 mm.',
      },
      {
        title: 'Entregue duas cópias idênticas, ou envie o arquivo e leve uma cópia',
        body: 'O pedido em papel exige duas cópias idênticas. Se você solicitar no BOCA ou em um escritório do MOFA pelo sistema de agendamento on-line, pode enviar o JPG, mas solicitantes individuais on-line ainda precisam anexar uma foto colorida idêntica em papel, porque a folha impressa sai só em preto e branco. Se a foto for recusada, o BOCA pede duas novas fotos recentes em papel — corrija o tamanho da cabeça, as sombras ou as orelhas cobertas e fotografe de novo em vez de editar mais.',
      },
    ],
    checklist: [
      'Foto colorida dos últimos 6 meses; duas cópias idênticas.',
      '35×45 mm sem borda; cabeça de 32–36 mm do queixo ao topo, centralizada.',
      'Fundo branco liso, luz uniforme, sem sombras, reflexos ou olhos vermelhos.',
      'Expressão neutra, boca fechada, orelhas e os dois lados do rosto visíveis; sem lentes coloridas.',
    ],
    faqs: [
      {
        q: 'Posso usar óculos na foto do passaporte de Taiwan?',
        a: 'Sim, se os olhos estiverem claramente visíveis e sem reflexos. Evite lentes tingidas e armações grossas, e a armação não pode cobrir nenhuma parte dos olhos. Lentes de contato coloridas não são permitidas.',
      },
      {
        q: 'Posso reutilizar uma foto de 2×2 pol dos EUA ou de 33×48 mm da China?',
        a: 'Não. O formato de Taiwan é 35×45 mm com a cabeça entre 32 e 36 mm. Um recorte quadrado americano ou o chinês, mais estreito e alto, deixa a proporção fora da faixa: recorte de novo a partir do original.',
      },
      {
        q: 'Qual arquivo o envio on-line do BOCA exige?',
        a: 'JPG ou JPEG em cor RGB, pelo menos 413 px de largura por 531 px de altura e no máximo 5 MB. Solicitantes individuais on-line também anexam uma foto colorida idêntica em papel.',
      },
    ],
  },
  'singapore-passport-photo': {
    badge: 'Passaporte • Singapura',
    shortTitle: 'Foto passaporte Singapura (400×514 px)',
    title: 'Foto de passaporte de Singapura: 400×514 px ICA',
    excerpt: 'O envio ao ICA e-Services deve ter exatamente 400×514 px, foto dos últimos 3 meses e fundo branco; impressa, 35×45 mm fosco ou semifosco.',
    readTime: '3 min de leitura',
    specPill: '400×514 px • Fundo branco',
    specs: [
      { label: 'Envio online', value: 'Exatamente 400 × 514 px' },
      { label: 'Tamanho impresso', value: '35 × 45 mm, sem borda' },
      { label: 'Fundo', value: 'Branco liso, sem sombras' },
      { label: 'Idade da foto', value: 'Últimos 3 meses' },
    ],
    steps: [
      {
        title: 'Saiba o tamanho exato da ICA antes de fotografar',
        body: 'A Autoridade de Imigração e Postos de Controle de Singapura (ICA) exige uma fotografia de exatamente 400 × 514 pixels no envio pelos e-Services: um tamanho exato, não um mínimo. A foto impressa para pedido em papel mede 35 mm de largura por 45 mm de altura, sem borda, em papel fosco ou semifosco. Nos dois casos, deve ser uma foto colorida nova, tirada nos últimos 3 meses, sobre fundo branco liso e conforme as especificações ISO e ICAO.',
      },
      {
        title: 'Nada de selfie: peça ajuda ou use controle remoto',
        body: 'A ICA avisa que selfies de celular normalmente não atendem aos requisitos e podem atrasar o pedido, e recomenda pedir a outra pessoa para tirar a foto. Fique diante de uma parede branca de verdade, com luz uniforme, olhe para a câmera na altura dos olhos, expressão neutra, boca fechada e olhos abertos, e dispare a cerca de 1,5 m com um segundo celular ou o navegador para evitar a distorção da grande-angular de perto.',
      },
      {
        title: 'Recorte e redimensione para 400×514 px, sem alterar',
        body: 'A ICA recomenda aplicativos de celular feitos para fotos de passaporte ou documento de identidade e permite redimensionar a foto digital, mas proíbe alterá-la ou embelezá-la de qualquer outra forma, incluindo modificar traços do rosto ou usar filtros. Fotografe diante de um fundo branco real, desligue o modo beleza e, no SnapID, defina um tamanho personalizado de 400×514 px, centralize cabeça e ombros e exporte sem retoques. A aceitação final é decisão da ICA.',
      },
      {
        title: 'Envie pelos e-Services ou imprima fosco para papel',
        body: 'Online, envie o arquivo de 400×514 px pelos ICA e-Services em JPG, JPEG, HEIC, HEIF ou PNG, sem passar de 8 MB. Para entrega em papel, imprima em 35×45 mm em papel fotográfico fosco ou semifosco (sem reflexo). Se a ICA recusar a foto, corrija a causa — sombras, fundo acinzentado, ângulo de selfie ou foto com mais de 3 meses — e refaça a foto em vez de continuar editando.',
      },
    ],
    checklist: [
      'Foto colorida nova, tirada nos últimos 3 meses.',
      'Envio online exatamente 400×514 px; impressão 35×45 mm sem borda.',
      'Fundo branco liso, luz uniforme, sem sombras nem tom cinza.',
      'Sem filtros nem retoques: só redimensionar, aparência real.',
    ],
    faqs: [
      {
        q: 'Posso tirar a foto de passaporte de Singapura com o celular?',
        a: 'Pode, mas não como selfie de perto. A ICA recomenda aplicativos feitos para fotos de passaporte e pedir a outra pessoa para tirar a foto, porque selfies normalmente não atendem aos requisitos e podem atrasar o pedido.',
      },
      {
        q: '35×45 mm é o mesmo que 400×514 px?',
        a: 'Quase, mas não exatamente: as proporções diferem um pouco. Exporte o arquivo exato de 400×514 px para o envio aos e-Services e um recorte separado de 35×45 mm para imprimir, sem esticar um até virar o outro.',
      },
      {
        q: 'Que arquivo o envio aos ICA e-Services exige?',
        a: 'Exatamente 400×514 pixels, em JPG, JPEG, HEIC, HEIF ou PNG, sem passar de 8 MB, tirada nos últimos 3 meses sobre fundo branco liso (verificado em 26 dez 2026).',
      },
    ],
  },
};

const LOCALE_OVERRIDES: Partial<Record<LocaleCode, Partial<Record<GuideSlug, LocalizedGuideOverride>>>> = {
  'zh-cn': ZH_CN_OVERRIDES,
  'zh-tw': ZH_TW_OVERRIDES,
  ja: JA_OVERRIDES,
  ko: KO_OVERRIDES,
  es: ES_OVERRIDES,
  de: DE_OVERRIDES,
  fr: FR_OVERRIDES,
  'pt-br': PT_BR_OVERRIDES,
};

export function getGuidesForLocale(locale: LocaleCode): GuideItem[] {
  const overrides = LOCALE_OVERRIDES[locale];
  if (!overrides) return EN_GUIDES;
  return EN_GUIDES.map((base) => {
    const ov = overrides[base.slug as GuideSlug];
    if (!ov) return base;
    return {
      ...base,
      ...ov,
    };
  });
}

export function getGuideBySlug(locale: LocaleCode, slug: string): GuideItem | undefined {
  return getGuidesForLocale(locale).find((g) => g.slug === slug);
}

export function getRelatedGuides(locale: LocaleCode, currentSlug: string, count = 3): GuideItem[] {
  const all = getGuidesForLocale(locale);
  const current = all.find((g) => g.slug === currentSlug);
  const sameCat = all.filter((g) => g.slug !== currentSlug && g.category === current?.category);
  const others = all.filter((g) => g.slug !== currentSlug && g.category !== current?.category);
  return [...sameCat, ...others].slice(0, count);
}
