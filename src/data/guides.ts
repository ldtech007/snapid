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
      'Exact US Department of State rules: 2×2 inches (51×51 mm), head height 1–1⅜ in, plain white background, digital JPEG or 4×6 print sheet.',
    readTime: '3 min read',
    specPill: '2×2 in • 300 DPI',
    specs: [
      { label: 'Print Size', value: '2 × 2 in (51 × 51 mm)' },
      { label: 'Digital Size', value: '600×600 to 1200×1200 px' },
      { label: 'Background', value: 'Plain white (#FFFFFF)' },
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
];

const ZH_CN_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: '护照 • 美国',
    shortTitle: '美国护照照片 (2×2 英寸)',
    title: '在家拍摄合规美国护照照片指南（2×2 英寸 / 51×51 mm）',
    excerpt: '美国国务院官方标准：2×2 英寸、头部高度 1–1⅜ 英寸、纯白底、不可戴眼镜，支持电子版与 4×6 冲印排版。',
  },
  'uk-passport-photo': {
    badge: '护照 • 英国',
    shortTitle: '英国护照照片 (35×45 mm)',
    title: '英国护照照片规格与 GOV.UK 电子照指南（35×45 mm）',
    excerpt: '英国护照署标准：35×45 mm 冲印或 ≥600×750 px 电子照、奶白/浅灰底、自然闭口表情。',
  },
  'china-passport-visa-photo': {
    badge: '护照与签证 • 中国',
    shortTitle: '中国护照与签证照 (33×48 mm)',
    title: '中国护照与中国领事 App / COVA 签证照片全攻略（33×48 mm）',
    excerpt: '严格满足 33×48 mm、354×472 至 420×560 px、40–120 KB、纯白底、露双耳与深色上衣要求。',
  },
  'canada-passport-photo': {
    badge: '护照 • 加拿大',
    shortTitle: '加拿大护照与枫叶卡 (50×70 mm)',
    title: '加拿大护照与 PR 枫叶卡照片规格指南（50×70 mm）',
    excerpt: 'IRCC 严格规范：50×70 mm、头顶至下巴 31–36 mm、无阴影白底与中性表情要求。',
  },
  'japan-korea-passport-photo': {
    badge: '护照 • 日本与韩国',
    shortTitle: '日本与韩国护照照 (35×45 mm)',
    title: '日本、韩国护照及签证照片规范指南（35×45 mm）',
    excerpt: '详解日韩 35×45 mm 头部占比（32–36 mm）、顶部留白与纯白底色合规要点。',
  },
  'passport-photo-validity': {
    badge: '护照 • 照片时效',
    shortTitle: '证件照有效期与 6 个月规则',
    title: '证件照有效期多久？各国照片时效规则',
    excerpt: '多数国家要求证件照为近 6 个月内拍摄，英国只认近 1 个月。SnapID 自动追踪 6 个月有效期并提醒你及时换新照。',
  },
  'schengen-visa-photo': {
    badge: '签证 • 欧洲申根 29 国',
    shortTitle: '申根签证照片 (35×45 mm)',
    title: '欧洲申根 29 国签证照片官方要求（35×45 mm）',
    excerpt: '适用于法、德、意、西等 29 个申根国：35×45 mm、人脸占比 70%–80%、浅灰或白底。',
  },
  'us-visa-ds160-photo': {
    badge: '签证 • 美国 DS-160',
    shortTitle: '美签 DS-160 电子照 (≤240 KB)',
    title: '美国签证 DS-160 / CEAC 电子照一次过审攻略（600×600 px）',
    excerpt: '彻底解决 CEAC 提示压缩或背景报错：1:1 正方形、600–1200 px、sRGB JPEG 且严格 ≤240 KB。',
  },
  'green-card-dv-lottery-photo': {
    badge: '移民 • 美国绿卡 / DV',
    shortTitle: '美国绿卡与 DV 抽签照',
    title: '美国绿卡（I-485）与 DV 乐透抽签照片防拒签清单',
    excerpt: '严禁复用往年旧照、严禁 AI 磨皮瘦脸，严格符合 600×600 px 与 ≤240 KB 规范。',
  },
  'drivers-license-id-photo': {
    badge: '各类证件 • 自定义尺寸',
    shortTitle: '驾照、考试与自定义尺寸',
    title: '驾照、学生证、考试报名与自定义尺寸证件照（mm / in / px）',
    excerpt: '自由输入宽高与单位（一寸/二寸/小二寸/像素），支持白底、蓝底、红底与 4×6 拼版。',
  },
  'cvs-walgreens-4x6-print': {
    badge: '冲印 • 省下 $16+',
    shortTitle: 'CVS / Walgreens 低价冲印攻略',
    title: '如何在 CVS、Walgreens、Walmart 花不到 $0.50 冲印护照照',
    excerpt: '用 SnapID 导出带外侧裁切十字标的 300 DPI 4×6 排版图，按普通 6 寸照片冲印即可。',
  },
  'digital-vs-print-passport-photo': {
    badge: '冲印 • 选择指南',
    shortTitle: '电子版 vs 4×6 冲印排版',
    title: '网申电子照还是线下 4×6 冲印？一次拍摄同时搞定',
    excerpt: '梳理各渠道对像素/体积与实体冲印的不同要求，一次拍摄在 SnapID 同时导出两种格式。',
  },
  'wireless-remote-shutter': {
    badge: '拍摄 • 无线遥控',
    shortTitle: '1.5 米单人无线遥控自拍',
    title: '一个人怎么拍出专业证件照？SnapID 局域网无线遥控教程',
    excerpt: '用另一台手机或电脑浏览器扫码，1.5 米外实时取景、点按对焦与 3 秒倒计时快门，告别大鼻子畸变。',
  },
  'avoid-passport-photo-rejection': {
    badge: '拍摄 • 避坑指南',
    shortTitle: '证件照被拒的 8 大常见原因',
    title: '护照签证照被拒的 8 大原因与物理光学避坑指南',
    excerpt: '掌握 1.5 米机位、20 cm 离墙与正面窗光三大原则，轻松消除阴阳脸、硬阴影与反光。',
  },
  'offline-privacy-background-removal': {
    badge: '隐私 • 端侧离线抠图',
    shortTitle: '不上传云端的发丝级换底',
    title: '端侧发丝级人像换底：为什么证件照绝不该上传云端',
    excerpt: '全程使用 Apple Vision 与 Core Image 本地运行，发丝去溢色且零字节上传云端服务器。',
  },
  'home-vs-cvs-passport-photo': {
    badge: '对比 • 成本与体验',
    shortTitle: 'SnapID 在家拍 vs 线下照相馆',
    title: '在家用 SnapID vs 去 CVS / 照相馆拍证件照全方位对比',
    excerpt: '从单次成本（不到 $0.50 vs $16.99 起）、重拍次数、电子版交付与全球 270+ 项规格全面对比。',
  },
};

const ZH_TW_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: '護照 • 美國',
    shortTitle: '美國護照照片 (2×2 吋)',
    title: '在家拍攝合規美國護照照片指南（2×2 吋 / 51×51 mm）',
    excerpt: '美國國務院官方標準：2×2 吋、頭高 1–1⅜ 吋、純白底、不可戴眼鏡，支援電子檔與 4×6 沖洗排版。',
  },
  'uk-passport-photo': {
    badge: '護照 • 英國',
    shortTitle: '英國護照照片 (35×45 mm)',
    title: '英國護照照片規格與 GOV.UK 電子檔指南（35×45 mm）',
    excerpt: '英國護照署標準：35×45 mm 沖洗或 ≥600×750 px 電子檔、淺灰/米白底、自然閉口表情。',
  },
  'china-passport-visa-photo': {
    badge: '護照與簽證 • 中國',
    shortTitle: '中國護照與簽證照 (33×48 mm)',
    title: '中國護照與 COVA 簽證照片規格全攻略（33×48 mm）',
    excerpt: '嚴格符合 33×48 mm、354–420 × 472–560 px、40–120 KB、純白底、露雙耳與深色上衣規定。',
  },
  'canada-passport-photo': {
    badge: '護照 • 加拿大',
    shortTitle: '加拿大護照與楓葉卡 (50×70 mm)',
    title: '加拿大護照與 PR 照片規格指南（50×70 mm）',
    excerpt: 'IRCC 規範：50×70 mm、頭頂至下巴 31–36 mm、無陰影白底與中性表情。',
  },
  'japan-korea-passport-photo': {
    badge: '護照 • 日本與韓國',
    shortTitle: '日本與韓國護照照 (35×45 mm)',
    title: '日本、韓國護照與簽證照片規範指南（35×45 mm）',
    excerpt: '詳解日韓 35×45 mm 頭部高度（32–36 mm）、頂部留白與純白背景要點。',
  },
  'passport-photo-validity': {
    badge: '護照 • 照片時效',
    shortTitle: '證件照效期與 6 個月規則',
    title: '證件照效期多久？各國照片時效規則',
    excerpt: '多數國家要求證件照為近 6 個月內拍攝，英國只認近 1 個月。SnapID 自動追蹤 6 個月效期並提醒你及時換新照。',
  },
  'schengen-visa-photo': {
    badge: '簽證 • 歐洲申根 29 國',
    shortTitle: '申根簽證照片 (35×45 mm)',
    title: '歐洲申根 29 國簽證照片官方要求（35×45 mm）',
    excerpt: '適用於法、德、義、西等 29 個申根國：35×45 mm、臉部占比 70%–80%、淺灰或白底。',
  },
  'us-visa-ds160-photo': {
    badge: '簽證 • 美國 DS-160',
    shortTitle: '美簽 DS-160 電子照 (≤240 KB)',
    title: '美國簽證 DS-160 數位照片一次過審攻略（600×600 px）',
    excerpt: '徹底解決 CEAC 驗證失敗：1:1 正方形、600–1200 px、sRGB JPEG 且嚴格 ≤240 KB。',
  },
  'green-card-dv-lottery-photo': {
    badge: '移民 • 美國綠卡 / DV',
    shortTitle: '美國綠卡與 DV 抽籤照',
    title: '美國綠卡（I-485）與 DV 樂透抽籤照片核對清單',
    excerpt: '嚴禁重複使用舊照、嚴禁 AI 過度修圖，完全符合 600×600 px 與 ≤240 KB 規範。',
  },
  'drivers-license-id-photo': {
    badge: '各類證件 • 自訂尺寸',
    shortTitle: '駕照、考試與自訂尺寸',
    title: '駕照、學生證、考試與自訂尺寸證件照（mm / in / px）',
    excerpt: '自由輸入寬高與單位，支援白底、藍底、紅底與 4×6 沖洗排版。',
  },
  'cvs-walgreens-4x6-print': {
    badge: '沖洗 • 省下 $16+',
    shortTitle: 'CVS / Walgreens 低價沖洗攻略',
    title: '如何在 CVS、Walgreens、Walmart 花不到 $0.50 沖洗合規護照照',
    excerpt: '用 SnapID 匯出帶裁切十字標的 300 DPI 4×6 排版圖，以一般 4×6 照片沖洗即可。',
  },
  'digital-vs-print-passport-photo': {
    badge: '沖洗 • 選擇指南',
    shortTitle: '電子檔 vs 4×6 沖洗排版',
    title: '線上電子照還是實體 4×6 沖洗？一次拍攝同時完成',
    excerpt: '整理線上申請與紙本送件的規格差異，一次拍攝即可同時匯出兩種格式。',
  },
  'wireless-remote-shutter': {
    badge: '拍攝 • 無線遙控',
    shortTitle: '1.5 公尺單人無線遙控自拍',
    title: '一個人怎麼拍出專業證件照？SnapID 區網無線遙控教學',
    excerpt: '用另一支手機或電腦瀏覽器掃碼，1.5 公尺外即時預覽、點按對焦與 3 秒倒數快門。',
  },
  'avoid-passport-photo-rejection': {
    badge: '拍攝 • 避坑指南',
    shortTitle: '證件照被退件的 8 大原因',
    title: '護照簽證照被退件的 8 大原因與光學避坑指南',
    excerpt: '掌握 1.5 公尺距離、20 公分離牆與正面窗光，徹底消除陰影與廣角變形。',
  },
  'offline-privacy-background-removal': {
    badge: '隱私 • 本機離線去背',
    shortTitle: '不上傳雲端的髮絲級去背',
    title: '本機髮絲級人像去背換底：為何證件照絕不該上傳雲端',
    excerpt: '全程使用 Apple Vision 與 Core Image 本機運算，零位元組上傳雲端。',
  },
  'home-vs-cvs-passport-photo': {
    badge: '比較 • 成本與體驗',
    shortTitle: 'SnapID 在家拍 vs 相館',
    title: '在家用 SnapID vs 去 CVS / 相館拍證件照全方位比較',
    excerpt: '從費用（不到 $0.50 vs $16.99 起）、重拍自由度、電子檔交付與全球 270+ 項規格完整比較。',
  },
};

const JA_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: 'パスポート • アメリカ',
    shortTitle: '米国パスポート写真 (2×2インチ)',
    title: '自宅で撮るアメリカパスポート写真ガイド（2×2インチ）',
    excerpt: '米国務省公式規格：2×2インチ、白背景、眼鏡不可。電子申請と4×6プリントに対応。',
  },
  'japan-korea-passport-photo': {
    badge: 'パスポート • 日本・韓国',
    shortTitle: '日本・韓国パスポート (35×45mm)',
    title: '日本・韓国パスポート証明写真の公式規格（35×45mm）',
    excerpt: '頭頂から顎まで34±2mm、上部余白4±2mm、無地白背景。マイナポータル電子申請やプリントに対応。',
  },
  'passport-photo-validity': {
    badge: 'パスポート • 写真の有効期限',
    shortTitle: '証明写真の有効期限（6か月ルール）',
    title: '証明写真の有効期限は？各国の6か月ルール',
    excerpt: '多くの国では証明写真は6か月以内に撮影したものが必要で、英国は1か月以内です。SnapIDは6か月の有効期限を自動で追跡し、期限前にリマインドします。',
  },
  'schengen-visa-photo': {
    badge: 'ビザ • 欧州シェンゲン',
    shortTitle: 'シェンゲンビザ写真 (35×45mm)',
    title: '欧州シェンゲンビザ証明写真の公式ルール（35×45mm）',
    excerpt: 'フランス・ドイツ・イタリア・スペインなど29カ国共通のICAO規格を解説。',
  },
  'wireless-remote-shutter': {
    badge: '撮影 • リモコン',
    shortTitle: '1.5m ワイヤレスリモコン撮影',
    title: '一人で綺麗に撮る：Wi-Fiワイヤレスリモコン撮影ガイド',
    excerpt: '別のスマホやPCのブラウザからリアルタイム確認・ピント合わせ・3秒タイマー撮影が可能。',
  },
  'offline-privacy-background-removal': {
    badge: 'プライバシー • 端末内処理',
    shortTitle: 'クラウド送信ゼロの背景変更',
    title: '顔写真をクラウドに送らない：端末内での自然な背景透過',
    excerpt: 'Apple VisionとCore Imageにより、髪の毛の境界も美しく100%オフラインで背景を変更。',
  },
};

const KO_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'us-passport-photo': {
    badge: '여권 • 미국',
    shortTitle: '미국 여권 사진 (2×2 인치)',
    title: '집에서 찍는 미국 여권 사진 규격 가이드 (2×2 인치)',
    excerpt: '미국 국무부 공식 규격: 2×2 인치, 흰색 배경, 안경 금지. 온라인 제출 및 4×6 인화 지원.',
  },
  'japan-korea-passport-photo': {
    badge: '여권 • 한국·일본',
    shortTitle: '한국·일본 여권 사진 (35×45mm)',
    title: '한국·일본 여권 및 비자 사진 공식 규격 (35×45mm)',
    excerpt: '가로 35mm × 세로 45mm, 머리 길이 32~36mm, 순백색 배경. 정부24 온라인 신청 및 인화 완벽 대응.',
  },
  'passport-photo-validity': {
    badge: '여권 • 사진 유효 기간',
    shortTitle: '증명사진 유효 기간 (6개월 규칙)',
    title: '증명사진 유효 기간은? 나라별 6개월 규칙',
    excerpt: '대부분의 나라는 최근 6개월 이내에 찍은 사진을 요구하고, 영국은 1개월 이내만 인정합니다. SnapID는 6개월 유효 기간을 자동으로 추적해 만료 전에 알려줍니다.',
  },
  'schengen-visa-photo': {
    badge: '비자 • 유럽 솅겐',
    shortTitle: '솅겐 비자 사진 (35×45mm)',
    title: '유럽 솅겐 비자 사진 규정 총정리 (35×45mm)',
    excerpt: '프랑스·독일·이탈리아·스페인 등 29개국 공통 ICAO 규격과 70~80% 얼굴 비율 안내.',
  },
  'wireless-remote-shutter': {
    badge: '촬영 • 무선 셔터',
    shortTitle: '1.5m 혼자 찍는 원격 셔터',
    title: '혼자서도 스튜디오처럼: Wi-Fi 무선 원격 카메라 가이드',
    excerpt: '별도 앱 설치 없이 다른 기기 브라우저로 QR 스캔해 1.5m 거리에서 실시간 확인 및 촬영.',
  },
  'offline-privacy-background-removal': {
    badge: '개인정보 • 온디바이스',
    shortTitle: '업로드 없는 배경 교체',
    title: '클라우드 업로드 0바이트: 온디바이스 정밀 배경 교체',
    excerpt: 'Apple Vision과 Core Image로 기기 내에서만 처리해 민감한 얼굴 사진 유출을 원천 차단합니다.',
  },
};

const LOCALE_OVERRIDES: Partial<Record<LocaleCode, Partial<Record<GuideSlug, LocalizedGuideOverride>>>> = {
  'zh-cn': ZH_CN_OVERRIDES,
  'zh-tw': ZH_TW_OVERRIDES,
  ja: JA_OVERRIDES,
  ko: KO_OVERRIDES,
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
