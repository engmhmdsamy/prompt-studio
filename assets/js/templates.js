/* Prompt Studio, template library (bilingual). Assembled from parts. */
export const CATEGORIES = [
  { id: "web", icon: "i-globe", ar: "تطوير المواقع", en: "Web development" },
  { id: "app", icon: "i-grid", ar: "التطبيقات", en: "Apps" },
  { id: "image", icon: "i-image", ar: "توليد الصور", en: "Image generation" },
  { id: "video", icon: "i-video", ar: "توليد الفيديو", en: "Video generation" },
  { id: "marketing", icon: "i-mega", ar: "التسويق", en: "Marketing" },
  { id: "business", icon: "i-brief", ar: "الأعمال", en: "Business" },
  { id: "industry", icon: "i-book2", ar: "المجالات", en: "Industries" },
  {
    id: "writing",
    icon: "i-book",
    ar: "الكتابة والتعليم",
    en: "Writing & learning",
  },
  { id: "code", icon: "i-code", ar: "البرمجة والبيانات", en: "Code & data" },
];

export const TEMPLATES = [
  /* ---------- WEB ---------- */
  {
    id: "web-landing",
    cat: "web",
    tags: ["landing", "صفحة هبوط", "conversion"],
    title: { ar: "صفحة هبوط تبيع", en: "High-converting landing page" },
    desc: {
      ar: "برومبت كامل لصفحة هبوط بهيكل إقناع وترتيب أقسام واضح.",
      en: "Full prompt for a landing page with a persuasion structure.",
    },
    prompt: {
      ar: `أنت مطوّر واجهات أمامية ومصمم تحويلات محترف.

المهمة: ابنِ صفحة هبوط كاملة لـ [اسم المنتج/الخدمة] اللي بيقدّم [وصف في سطر]، والجمهور المستهدف [الجمهور].

المطلوب:
- الهيكل بهذا الترتيب: هيرو بعنوان واضح + وصف في سطر + زر أساسي، شريط ثقة (عملاء/أرقام)، المشكلة، الحل، المزايا (٣–٤ بطاقات)، طريقة العمل في ٣ خطوات، آراء عملاء، أسعار، أسئلة شائعة، دعوة أخيرة.
- عنوان الهيرو يركّز على النتيجة اللي بياخدها العميل، مش على اسم التقنية.
- كل الأزرار تقود لنفس الإجراء الأساسي [الإجراء: تجربة مجانية / واتساب / شراء].

القيود:
- HTML و CSS و JavaScript فقط بدون أي مكتبات خارجية.
- تصميم متجاوب من ٣٦٠ بكسل، ويدعم RTL كامل.
- سرعة عالية: بدون صور ضخمة، استخدم تدرجات و SVG.
- إتاحة: تباين ألوان كافٍ، aria-label للأزرار، تركيز واضح بالكيبورد.
- الهوية: [اللون الأساسي] و [الخط].

المخرجات: كود كامل جاهز للتشغيل في ملف واحد، وبعده قائمة قصيرة بأسباب كل قرار تصميمي.`,
      en: `You are a senior front-end developer and conversion-focused designer.

Task: build a complete landing page for [product/service], which offers [one-line description], aimed at [audience].

Structure, in this order: hero with a benefit-led headline, one-line subhead and primary CTA; trust strip (logos or numbers); problem; solution; 3–4 benefit cards; how it works in 3 steps; testimonials; pricing; FAQ; closing CTA.

Constraints:
- Plain HTML, CSS and JavaScript only, no external libraries.
- Responsive from 360px, with full RTL support if the copy is Arabic.
- Fast: no heavy images, use gradients and inline SVG.
- Accessible: sufficient contrast, aria-labels on icon buttons, visible keyboard focus.
- Brand: [primary colour] and [typeface].

Rules: the hero headline states the customer's outcome, not the technology. Every CTA points to one action: [free trial / WhatsApp / buy].

Output: complete runnable code in a single file, then a short list explaining each design decision.`,
    },
  },
  {
    id: "web-dashboard",
    cat: "web",
    tags: ["dashboard", "saas", "لوحة تحكم"],
    title: { ar: "لوحة تحكم SaaS", en: "SaaS dashboard" },
    desc: {
      ar: "شاشة تحكم ببيانات حقيقية الشكل، فلاتر، وحالات فراغ.",
      en: "A dashboard screen with realistic data, filters and empty states.",
    },
    prompt: {
      ar: `أنت مطوّر واجهات متخصص في لوحات البيانات.

المهمة: صمّم وابنِ لوحة تحكم لتطبيق [نوع التطبيق] اسمها [اسم اللوحة]، بتعرض [أهم ٣ مؤشرات].

المطلوب:
- شريط جانبي للتنقل + شريط علوي فيه بحث وإشعارات وحساب المستخدم.
- ٤ بطاقات مؤشرات (KPI) فيها رقم كبير، نسبة التغيير، ومؤشر بصري بسيط.
- رسم بياني خطي لآخر ٣٠ يوم، ورسم دائري للتوزيع، بدون مكتبات خارجية (SVG يدوي).
- جدول بيانات: ترتيب، بحث، ترقيم صفحات، وحالة فراغ واضحة.
- فلاتر تاريخ (٧ أيام / ٣٠ يوم / مخصص) بتغيّر الأرقام فعليًا.

القيود:
- بيانات تجريبية مولّدة في الكود، ومنفصلة في مصفوفة واحدة عشان تتبدّل بسهولة.
- الوضع الليلي والنهاري، و RTL كامل.
- متجاوب: على الموبايل الجدول يتحول لكروت.

المخرجات: الكود كامل، وبعده شرح مختصر لبنية الملفات وطريقة ربط بيانات حقيقية.`,
      en: `You are a front-end developer who specialises in data interfaces.

Task: design and build the dashboard for a [app type] called [name], surfacing [top 3 metrics].

Requirements:
- Sidebar navigation, top bar with search, notifications and account menu.
- Four KPI cards with a large number, delta and a small visual indicator.
- A 30-day line chart and a distribution donut, hand-drawn in SVG with no chart library.
- Data table with sorting, search, pagination and a clear empty state.
- Date filter (7 / 30 / custom) that actually recomputes the numbers.

Constraints:
- Demo data generated in code and kept in one array so it can be swapped for a real feed.
- Dark and light themes, full RTL support.
- Responsive: the table becomes cards on mobile.

Output: complete code, then a short note on file structure and how to wire real data.`,
    },
  },
  {
    id: "web-store",
    cat: "web",
    tags: ["متجر", "ecommerce", "shop"],
    title: { ar: "متجر إلكتروني كامل", en: "Online store front" },
    desc: {
      ar: "صفحة متجر بمنتجات وسلة وصفحة منتج، بدون مكتبات.",
      en: "Storefront with catalogue, cart and product page, no libraries.",
    },
    prompt: {
      ar: `أنت مطوّر واجهات لمتاجر إلكترونية.

المهمة: ابنِ واجهة متجر إلكتروني لـ [نوع المنتجات] باسم [اسم المتجر].

المطلوب:
- صفحة رئيسية: بانر، تصنيفات، منتجات مميزة، شريط عروض.
- شبكة منتجات: صورة، اسم، سعر، خصم، حالة التوفر، فلتر بالسعر والتصنيف، وترتيب.
- صفحة منتج: معرض صور، وصف، خيارات (مقاس/لون)، كمية، زر إضافة للسلة، ومنتجات مشابهة.
- سلة جانبية: تعديل الكمية، حذف، الإجمالي، وحفظ السلة في localStorage.
- بحث فوري في أسماء المنتجات.

القيود:
- JavaScript عادي، بدون أطر عمل.
- صور من مكان واحد بلون موحد (placeholders) لحد ما أحط صوري.
- تحميل أول سريع، وتصميم متجاوب من ٣٦٠ بكسل، RTL كامل.
- العملة [EGP/USD] والأسعار بصيغة واضحة.

المخرجات: كود كامل بملفات منظمة، وبعده شرح لطريقة إضافة منتج جديد في سطر واحد.`,
      en: `You are a front-end developer for e-commerce.

Task: build the storefront for a [product category] shop called [store name].

Requirements:
- Home: hero banner, categories, featured products, offers strip.
- Catalogue grid: image, name, price, discount, stock state, price/category filters, sort.
- Product page: image gallery, description, variant options, quantity, add-to-cart, related items.
- Slide-over cart: change quantity, remove, total, persisted in localStorage.
- Instant search across product names.

Constraints:
- Vanilla JavaScript, no frameworks.
- Placeholder images from one source with a consistent tone until real photos exist.
- Fast first paint, responsive from 360px, full RTL.
- Currency [EGP/USD], prices formatted clearly.

Output: organised, complete code, then a one-line explanation of how to add a new product.`,
    },
  },
  {
    id: "web-portfolio",
    cat: "web",
    tags: ["portfolio", "بورتفوليو", "personal"],
    title: { ar: "بورتفوليو شخصي", en: "Developer portfolio" },
    desc: {
      ar: "موقع شخصي يعرض مشاريعك بشكل يخلّي صاحب العمل يتصل.",
      en: "A personal site that makes a hiring manager pick up the phone.",
    },
    prompt: {
      ar: `أنت مصمم ومطوّر مواقع شخصية.

المهمة: ابنِ بورتفوليو لـ [اسمك]، [المسمى الوظيفي]، متخصص في [التقنيات].

المطلوب:
- هيرو: اسمك، جملة واحدة تقول إيه اللي بتعمله ولمين، وزرّين (تواصل / تحميل السيرة).
- قسم مشاريع: ٦ مشاريع، كل واحد بصورة، سطر عن المشكلة، سطر عن الحل، التقنيات، ورابط مباشر للتجربة.
- قسم عني: ٣ فقرات قصيرة، وقائمة مهارات مقسمة (أساسيات / أدوات / قريبًا).
- قسم خبرة/تعليم بشكل تايم لاين.
- تواصل: إيميل، جيت هاب، لينكد إن، واتساب.

القيود:
- المشاريع هي البطل: أكبر مساحة، وأعلى تباين، وأول حاجة بعد الهيرو.
- بدون أيقونات عامة فاضية أو شعارات تقنية كبيرة.
- أداء عالي، متجاوب، وضع ليلي، دعم RTL و LTR.
- نص إنجليزي احترافي قصير، بدون مبالغة.

المخرجات: كود كامل، ونسخة نصية من كل العبارات عشان أعدّلها بسهولة.`,
      en: `You are a designer and front-end developer who builds personal sites.

Task: build a portfolio for [name], a [role] working with [stack].

Requirements:
- Hero: name, one sentence on what you do and for whom, two buttons (contact / download CV).
- Projects: six case cards with an image, one line on the problem, one on the solution, the stack, and a live link.
- About: three short paragraphs plus a skills list split into core, tools, learning.
- Experience and education as a timeline.
- Contact: email, GitHub, LinkedIn, WhatsApp.

Constraints:
- Projects are the hero: the largest area, the strongest contrast, the first section after the intro.
- No generic icon filler and no oversized technology logos.
- Fast, responsive, dark mode, RTL and LTR support.
- Short professional English copy, no hype.

Output: complete code, plus a plain-text file of every string so the copy is easy to edit.`,
    },
  },
  {
    id: "web-audit",
    cat: "web",
    tags: ["performance", "audit", "أداء"],
    title: { ar: "مراجعة أداء موقع", en: "Site performance audit" },
    desc: {
      ar: "برومبت يخلّي الموديل يشخّص موقعك ويطلع خطة إصلاح مرتبة.",
      en: "Make the model diagnose your site and return an ordered fix plan.",
    },
    prompt: {
      ar: `أنت مهندس أداء ويب.

المهمة: راجع موقع [الرابط أو الكود] وحدد أسباب البطء والتجربة السيئة.

المطلوب:
- قيّم: وقت التحميل الأول، حجم الجافاسكريبت، الصور، الخطوط، الطلبات الخارجية، التخطيط التراكمي (CLS)، والتفاعل.
- لكل مشكلة: السبب، التأثير المتوقع بالأرقام التقريبية، الحل، والجهد المطلوب (دقائق/ساعات).
- رتّب الإصلاحات بالأثر مقابل الجهد، وابدأ بأعلى ٣ تحسينات بس.
- اذكر ما هو "جيد كفاية" ولا يحتاج لمس، عشان ما نضيعش وقت.

القيود:
- لا اقتراحات عامة زي "استخدم CDN" بدون سبب محدد مرتبط بالكود.
- كل اقتراح لازم يكون قابل للتنفيذ على [التقنيات المستخدمة].
- لو محتاج معلومة ناقصة، اسأل سؤال واحد بس في الآخر.

المخرجات: جدول إصلاحات، ثم قائمة تحقق (checklist) أنفذها بالترتيب.`,
      en: `You are a web performance engineer.

Task: audit [URL or code] and identify what makes it slow or awkward.

Requirements:
- Assess first load, JavaScript weight, images, fonts, third-party requests, layout shift and interactivity.
- For each problem: cause, expected impact in rough numbers, the fix, and effort (minutes/hours).
- Order fixes by impact over effort and lead with the top three only.
- Say explicitly what is already fine and should be left alone.

Constraints:
- No generic advice like "use a CDN" without a reason tied to this code.
- Every suggestion must be implementable on [stack].
- If something is missing, ask at most one question at the end.

Output: a fix table, then a checklist to work through in order.`,
    },
  },

  /* ---------- APPS ---------- */
  {
    id: "app-prd",
    cat: "app",
    tags: ["prd", "مواصفات", "product"],
    title: { ar: "مواصفات تطبيق (PRD)", en: "App spec (PRD)" },
    desc: {
      ar: "وثيقة مواصفات كاملة من فكرة لحد شاشات ومقاييس نجاح.",
      en: "A complete product spec from idea to screens and success metrics.",
    },
    prompt: {
      ar: `أنت مدير منتج خبير في تطبيقات الموبايل.

المهمة: اكتب وثيقة مواصفات (PRD) مختصرة وعملية لتطبيق [فكرة التطبيق] اللي بيحل مشكلة [المشكلة] لصالح [المستخدم].

المطلوب:
- المشكلة والمستخدم: مين بالظبط، وإيه اللي بيعمله دلوقتي بدل التطبيق.
- القيمة الأساسية في جملة واحدة.
- نطاق النسخة الأولى (MVP): ٥ ميزات بالكتير، وكل ميزة بقصة مستخدم (كـ مستخدم أريد أن حتى).
- الشاشات: قائمة الشاشات ووظيفة كل واحدة في سطر.
- تدفق المستخدم الأساسي خطوة بخطوة من أول فتح للتطبيق لحد المهمة المكتملة.
- خارج النطاق: ٣ حاجات مش هتتعمل دلوقتي ولماذا.
- مقاييس النجاح: رقم واحد أساسي ورقمين مساعدين.
- المخاطر: أهم ٣ مخاطر وخطة التعامل معاها.

القيود:
- بدون حشو تسويقي، وبدون أسماء أدوات إلا لو لازمة.
- كل جملة لازم تكون قابلة للتنفيذ أو القياس.
- الطول الأقصى ٨٠٠ كلمة.

المخرجات: الوثيقة بصيغة Markdown بعناوين واضحة.`,
      en: `You are a product manager for mobile apps.

Task: write a short, usable PRD for [app idea], which solves [problem] for [user].

Include:
- Problem and user: who exactly, and what they do today instead.
- Core value in one sentence.
- MVP scope: at most five features, each as a user story.
- Screens: list each screen and its job in one line.
- Core flow: step by step from first open to completed task.
- Out of scope: three things deliberately excluded, and why.
- Success metrics: one primary number, two supporting.
- Risks: top three, with mitigation.

Constraints:
- No marketing padding, no tool names unless essential.
- Every line must be actionable or measurable.
- Maximum 800 words.

Output: Markdown with clear headings.`,
    },
  },
  {
    id: "app-pwa",
    cat: "app",
    tags: ["pwa", "offline", "تطبيق ويب"],
    title: { ar: "تطبيق ويب يعمل أوفلاين", en: "Offline-first web app" },
    desc: {
      ar: "خطط وابنِ PWA يشتغل بدون نت ويتثبّت على الشاشة.",
      en: "Plan and build a PWA that works offline and installs to the home screen.",
    },
    prompt: {
      ar: `أنت مهندس واجهات متخصص في تطبيقات الويب التقدمية (PWA).

المهمة: حوّل فكرة [فكرة التطبيق] لتطبيق ويب يشتغل أوفلاين ويتثبّت على الشاشة الرئيسية.

المطلوب:
- بنية الملفات المقترحة وشرح دور كل ملف.
- manifest.json كامل: الاسم، الأيقونات، الألوان، وضع العرض، الاتجاه (RTL).
- Service Worker: استراتيجية كاش لكل نوع ملف (HTML شبكة أولًا، أصول كاش أولًا، بيانات IndexedDB).
- شاشة "غير متصل" واضحة، وإشعار لما يرجع النت ويتزامن.
- تخزين البيانات محليًا: هيكل IndexedDB وطريقة الترقية.
- خطوات التثبيت على أندرويد وآيفون.

القيود:
- بدون أطر عمل.
- الكود يشتغل من رابط https واحد.
- حجم الحزمة أقل من ٢٠٠ كيلوبايت.
- تعليقات بالعربي في الأماكن المهمة.

المخرجات: الكود كامل، ثم اختبار يدوي خطوة بخطوة أتأكد بيه إن الأوفلاين شغال.`,
      en: `You are a front-end engineer who builds progressive web apps.

Task: turn [app idea] into a web app that works offline and installs to the home screen.

Requirements:
- Proposed file structure with each file's job.
- A complete manifest: name, icons, colours, display mode, direction (RTL).
- Service worker caching strategy per asset type (network-first HTML, cache-first assets, IndexedDB for data).
- A clear offline screen and a notice when the network returns and sync runs.
- Local data: IndexedDB schema and migration path.
- Install steps for Android and iPhone.

Constraints:
- No frameworks.
- Must run from a single https URL.
- Bundle under 200 KB.
- Comment the non-obvious parts.

Output: complete code, then a manual test script that proves offline actually works.`,
    },
  },
  {
    id: "app-api",
    cat: "app",
    tags: ["api", "backend", "بيانات"],
    title: { ar: "تصميم API وقاعدة بيانات", en: "API and data model design" },
    desc: {
      ar: "هيكل endpoints وجداول وعلاقات جاهز للتنفيذ.",
      en: "Endpoints, tables and relations ready to implement.",
    },
    prompt: {
      ar: `أنت مهندس Backend.

المهمة: صمّم الـ API ونموذج البيانات لتطبيق [نوع التطبيق] اللي بيدير [الكيانات الأساسية].

المطلوب:
- قائمة الجداول: الأعمدة، النوع، القيود، والمفاتيح. اذكر علاقات واحد-لمتعدد ومتعدد-لمتعدد.
- قائمة الـ endpoints بصيغة: METHOD /path، الوظيفة، صلاحية الوصول، شكل الطلب، شكل الرد، أخطاء محتملة.
- قواعد التحقق (validation) لكل حقل مهم.
- استراتيجية المصادقة والصلاحيات (من يشوف ماذا).
- ٣ استعلامات صعبة متوقعة، وكيف تصميمك بيخليها سريعة (فهارس).
- ترحيل البيانات (migrations) بترتيب التنفيذ.

القيود:
- استخدم [قاعدة البيانات] و [إطار العمل].
- أسماء واضحة بالإنجليزي، وبدون جداول عامة زي "data" أو "items".
- لا تحذف صفوف فعليًا: استخدم soft delete.

المخرجات: مخطط بصيغة SQL أو Prisma، ثم جدول الـ endpoints، ثم ملاحظات الأداء.`,
      en: `You are a backend engineer.

Task: design the API and data model for a [app type] that manages [core entities].

Requirements:
- Tables: columns, types, constraints, keys, plus one-to-many and many-to-many relations.
- Endpoints as: METHOD /path, purpose, access rule, request shape, response shape, likely errors.
- Validation rules for every important field.
- Auth and permission strategy (who can see what).
- Three expected hard queries and the indexes that keep them fast.
- Migration order.

Constraints:
- Use [database] and [framework].
- Clear English naming; no catch-all tables such as "data" or "items".
- Soft deletes only, never hard row deletion.

Output: schema in SQL or Prisma, then the endpoint table, then performance notes.`,
    },
  },
  {
    id: "app-auth",
    cat: "app",
    tags: ["auth", "login", "أمان"],
    title: { ar: "تسجيل ودخول آمن", en: "Secure sign-up and login" },
    desc: {
      ar: "تدفق تسجيل كامل بتحقق وأمان وتجربة مستخدم محترمة.",
      en: "A full auth flow with validation, security and decent UX.",
    },
    prompt: {
      ar: `أنت مهندس أمان وتجربة مستخدم.

المهمة: صمّم ونفّذ تدفق تسجيل ودخول لتطبيق [نوع التطبيق] بيستخدم [التقنيات].

المطلوب:
- الشاشات: إنشاء حساب، دخول، نسيت كلمة المرور، تأكيد الإيميل، إعادة تعيين كلمة المرور.
- قواعد كلمة المرور مع رسائل خطأ واضحة بالعربي (مش "خطأ غير معروف").
- التحقق من المدخلات في الواجهة والخادم، مع منع SQL/NoSQL injection.
- حماية: تشفير كلمة المرور بـ bcrypt/argon2، حد لعدد المحاولات، ورموز مؤقتة بصلاحية قصيرة.
- إدارة الجلسة: تذكرني، تسجيل خروج كل الأجهزة.
- حالات التحميل والنجاح والفشل، وإتاحة كاملة (تسميات، تركيز، قارئ شاشة).

القيود:
- لا تكتب مفتاح سري أو كلمة مرور في الكود.
- اشرح أي قرار أمني في سطر واحد.
- واجهة عربية RTL أولًا، مع إنجليزي.

المخرجات: الكود كامل + قائمة تحقق أمنية أراجعها قبل النشر.`,
      en: `You are a security-minded product engineer.

Task: design and implement the sign-up and login flow for a [app type] built with [stack].

Requirements:
- Screens: sign up, sign in, forgot password, email confirmation, password reset.
- Password rules with clear error messages (never "unknown error").
- Validation on both client and server, with injection protection.
- Security: bcrypt/argon2 hashing, rate limiting, short-lived tokens.
- Session handling: remember me, sign out of all devices.
- Loading, success and failure states; full accessibility (labels, focus, screen reader).

Constraints:
- No secret or password hard-coded anywhere.
- Explain each security decision in one line.
- Arabic RTL interface first, English second.

Output: complete code plus a security checklist to run before launch.`,
    },
  },
  {
    id: "app-onboarding",
    cat: "app",
    tags: ["onboarding", "ux", "ترحيب"],
    title: { ar: "رحلة ترحيب داخل التطبيق", en: "In-app onboarding flow" },
    desc: {
      ar: "أول ٦٠ ثانية في التطبيق: نصوص وشاشات تخلي المستخدم يكمل.",
      en: "The first 60 seconds: screens and copy that get people to the aha moment.",
    },
    prompt: {
      ar: `أنت مصمم تجربة مستخدم لتطبيقات الموبايل.

المهمة: صمّم رحلة الترحيب (onboarding) لتطبيق [التطبيق] اللي بيعمل [الوظيفة الأساسية].

المطلوب:
- ٣ شاشات بالكتير قبل أول استخدام، كل واحدة: العنوان، الوصف، العنصر البصري، والزر.
- سؤال واحد بس في الأول لو محتاج تخصيص، وشرح ليه بتسأله.
- لحظة النجاح الأولى (aha moment): إزاي توصلها في أقل من ٦٠ ثانية.
- نصوص الإذن (إشعارات/موقع) بصياغة تخلّي المستخدم يوافق، مع بديل لو رفض.
- حالات: مستخدم جديد، مستخدم رجع، ومستخدم ساب التسجيل في النص.
- ٣ أخطاء شائعة في الـ onboarding ولازم نتجنبها هنا.

القيود:
- نصوص عربية قصيرة وواضحة، بدون كلام تسويقي.
- مفيش شاشات فارغة أو نصائح عامة.
- كل شاشة لها هدف واحد.

المخرجات: جدول الشاشات بالنصوص، ثم مخطط التدفق نصيًا، ثم ملاحظات للتنفيذ.`,
      en: `You are a mobile UX designer.

Task: design the onboarding for [app], which does [core job].

Requirements:
- At most three screens before first use; for each: headline, body, visual, button.
- One question only if personalisation needs it, and why it is asked.
- The first aha moment: how the user reaches it in under 60 seconds.
- Permission prompts (notifications/location) phrased so people say yes, with a fallback if they refuse.
- States: new user, returning user, and someone who abandoned mid-signup.
- Three common onboarding mistakes to avoid here.

Constraints:
- Short clear Arabic copy, no marketing voice.
- No empty screens, no generic tips.
- One goal per screen.

Output: a screen table with copy, then a text flow diagram, then implementation notes.`,
    },
  },

  /* ---------- IMAGE ---------- */
  {
    id: "img-product",
    cat: "image",
    tags: ["product", "منتج", "photo"],
    title: { ar: "صورة منتج احترافية", en: "Product photo prompt" },
    desc: {
      ar: "برومبت صورة منتج بإضاءة وخلفية ومقاس جاهز للمتاجر.",
      en: "Product shot prompt with lighting, background and aspect ratio.",
    },
    prompt: {
      ar: `صورة منتج احترافية لـ [المنتج]، موضوع على [الخلفية: سطح رخام / خلفية واحدة ملونة]، إضاءة ناعمة من الجانب مع انعكاس خفيف، تصوير ماكرو بزاوية ٤٥ درجة، عمق ميدان ضيق، ألوان [الألوان]، مظهر نظيف وفاخر، تفاصيل حادة على الملمس، بدون نصوص أو علامات مائية، مساحة فارغة على الجانب للنص، commercial product photography, softbox lighting, 85mm lens, f/4, ultra sharp, high detail, color graded --ar 4:5

Negative prompt: blur, distortion, extra objects, text, watermark, harsh shadows, plastic skin, low resolution`,
      en: `Professional product photograph of [product], placed on [marble surface / single colour backdrop], soft side lighting with a gentle reflection, 45-degree macro angle, shallow depth of field, [colour] palette, clean premium look, sharp texture detail, no text or watermark, negative space on the side for copy, commercial product photography, softbox lighting, 85mm lens, f/4, ultra sharp, high detail, colour graded --ar 4:5

Negative prompt: blur, distortion, extra objects, text, watermark, harsh shadows, plastic skin, low resolution`,
    },
  },
  {
    id: "img-portrait",
    cat: "image",
    tags: ["portrait", "بورتريه", "avatar"],
    title: { ar: "بورتريه واقعي", en: "Realistic portrait" },
    desc: {
      ar: "بورتريه بإضاءة سينمائية ووصف تفاصيل الوجه.",
      en: "Portrait with cinematic light and precise facial detail.",
    },
    prompt: {
      ar: `بورتريه قريب لـ [وصف الشخص: العمر، الملامح، الشعر، الملابس]، نظرة مباشرة للكاميرا، تعبير [هادئ/واثق]، إضاءة سينمائية من نافذة جانبية مع ضوء تعبئة خفيف، خلفية ضبابية بلون [اللون]، تصوير بعدسة ٥٠ مم، تفاصيل بشرة طبيعية بمسام واضحة، ألوان دافئة متدرجة، تصوير فوتوغرافي واقعي، cinematic portrait photography, 50mm, f/1.8, natural skin texture, film grain, high detail --ar 3:4

Negative prompt: plastic skin, over-smoothing, extra fingers, deformed features, heavy makeup, watermark, text`,
      en: `Close-up portrait of [subject: age, features, hair, clothing], direct gaze into camera, [calm/confident] expression, cinematic window side light with soft fill, blurred [colour] background, shot on a 50mm lens, natural skin texture with visible pores, warm graded colour, realistic photography, cinematic portrait photography, 50mm, f/1.8, natural skin texture, film grain, high detail --ar 3:4

Negative prompt: plastic skin, over-smoothing, extra fingers, deformed features, heavy makeup, watermark, text`,
    },
  },
  {
    id: "img-logo",
    cat: "image",
    tags: ["logo", "شعار", "brand"],
    title: { ar: "شعار وأيقونة", en: "Logo and app icon" },
    desc: {
      ar: "برومبت شعار بسيط قابل للاستخدام كأيقونة تطبيق.",
      en: "A simple mark that also works as an app icon.",
    },
    prompt: {
      ar: `شعار مسطح بسيط لـ [اسم العلامة]، مجالها [المجال]، فكرة الشعار: [الرمز/المعنى]، أسلوب هندسي نظيف، خطوط سميكة، لونين فقط [اللون ١] و [اللون ٢]، خلفية شفافة أو بيضاء، تمركز مثالي، بدون تدرجات أو ظلال، بدون نص صغير، vector logo, flat design, minimal, geometric, high contrast, centered, crisp edges, app icon ready --ar 1:1

Negative prompt: gradients, 3D, shadows, letters, texture, noise, complex detail, mockup`,
      en: `Simple flat logo for [brand name], in the [industry] space, mark idea: [symbol/meaning], clean geometric style, bold strokes, two colours only ([colour 1] and [colour 2]), transparent or white background, perfectly centred, no gradients or shadows, no small text, vector logo, flat design, minimal, geometric, high contrast, centred, crisp edges, app icon ready --ar 1:1

Negative prompt: gradients, 3D, shadows, letters, texture, noise, complex detail, mockup`,
    },
  },
  {
    id: "img-illustration",
    cat: "image",
    tags: ["illustration", "رسم", "blog"],
    title: { ar: "رسم توضيحي لمقال", en: "Editorial illustration" },
    desc: {
      ar: "رسم يشرح فكرة، مناسب لمدونة أو عرض تقديمي.",
      en: "A drawing that explains an idea, for a blog or a deck.",
    },
    prompt: {
      ar: `رسم توضيحي مفاهيمي عن [الفكرة]، أسلوب [مسطح حديث / خطوط يدوية / إيزومتريك]، لوحة ألوان محدودة [٣ ألوان]، أشكال مبسطة ومساحات بيضاء واسعة، رمزية واضحة بدون تفاصيل زايدة، تكوين متوازن مع مساحة للعنوان، ملمس ورقي خفيف، editorial illustration, flat vector, limited palette, clean composition, high resolution --ar 16:9

Negative prompt: photorealism, text, cluttered detail, dark background, watermark`,
      en: `Conceptual editorial illustration about [idea], in a [modern flat / hand-drawn line / isometric] style, limited palette of [three colours], simplified shapes with generous white space, clear symbolism without extra detail, balanced composition with room for a headline, subtle paper texture, editorial illustration, flat vector, limited palette, clean composition, high resolution --ar 16:9

Negative prompt: photorealism, text, cluttered detail, dark background, watermark`,
    },
  },
  {
    id: "img-social",
    cat: "image",
    tags: ["social", "سوشيال", "post"],
    title: { ar: "جرافيك سوشيال ميديا", en: "Social media graphic" },
    desc: {
      ar: "تصميم منشور بمساحة نص واضحة وهوية موحدة.",
      en: "A post design with clear text space and a consistent identity.",
    },
    prompt: {
      ar: `تصميم منشور سوشيال ميديا لـ [العلامة] عن [الموضوع]، أسلوب بصري [حديث وجريء]، خلفية [اللون] بتدرج خفيف، عنصر رئيسي واحد في المنتصف، مساحة فارغة أعلى الصورة للنص، هوية موحدة مع [اللون/الشعار]، تفاصيل بسيطة، جاهز للنشر على انستجرام، social media design, bold typography space, clean layout, high contrast, 4:5 --ar 4:5

Negative prompt: text, watermark, clutter, low contrast, busy background`,
      en: `Social media graphic for [brand] about [topic], [modern and bold] visual style, [colour] background with a subtle gradient, one hero element centred, clear empty space at the top for the headline, identity consistent with [brand colour/logo], simple detail, Instagram ready, social media design, bold typography space, clean layout, high contrast, 4:5 --ar 4:5

Negative prompt: text, watermark, clutter, low contrast, busy background`,
    },
  },

  /* ---------- VIDEO ---------- */
  {
    id: "vid-ad",
    cat: "video",
    tags: ["ad", "إعلان", "product"],
    title: { ar: "إعلان منتج ١٥ ثانية", en: "15-second product ad" },
    desc: {
      ar: "برومبت فيديو إعلاني بعدسات وحركة كاميرا وإيقاع.",
      en: "Ad video prompt with shot list, camera moves and pacing.",
    },
    prompt: {
      ar: `فيديو إعلاني قصير (١٥ ثانية) لـ [المنتج] موجّه لـ [الجمهور].

اللقطات:
١) لقطة قريبة جدًا للتفاصيل (٢ ثانية)، حركة كاميرا بطيئة للأمام.
٢) لقطة متوسطة للمنتج في الاستخدام اليومي (٤ ثوانٍ)، تصوير من مستوى العين، خلفية ضبابية.
٣) لقطة واسعة تبيّن السياق والمكان (٣ ثوانٍ)، كاميرا تتحرك جانبيًا ببطء.
٤) لقطة ختامية للمنتج على خلفية بسيطة مع مساحة للشعار (٦ ثوانٍ)، كاميرا ثابتة.

الستايل: إضاءة طبيعية ناعمة، ألوان [الألوان]، إيقاع سريع في أول ٣ ثوانٍ، انتقالات قطع نظيفة بدون مؤثرات زايدة، موسيقى إلكترونية هادية وإيقاع يخدم القطع.

مواصفات: ٩:١٦ للريلز، ١٠٨٠×١٩٢٠، ٣٠ إطار/ثانية، عمق ميدان ضيق، مظهر نظيف تجاري.

المطلوب منك: اكتب الستوري بورد في جدول (الوقت، اللقطة، الحركة، النص على الشاشة)، وبعده وصف بصري جاهز أستخدمه في أداة توليد فيديو.`,
      en: `A 15-second product ad for [product], aimed at [audience].

Shots:
1) Extreme close-up on details (2s), slow push in.
2) Medium shot of the product in daily use (4s), eye level, blurred background.
3) Wide shot showing context and place (3s), slow lateral camera move.
4) End card with the product on a clean backdrop and space for the logo (6s), locked off.

Style: soft natural light, [colour] palette, fast rhythm in the first 3 seconds, clean cuts with no gimmicks, calm electronic music with a beat that lands on the cuts.

Specs: 9:16 for reels, 1080x1920, 30fps, shallow depth of field, clean commercial look.

Output: a storyboard table (time, shot, camera move, on-screen text), then a visual description I can paste into a video generation tool.`,
    },
  },
  {
    id: "vid-explainer",
    cat: "video",
    tags: ["explainer", "شرح", "tutorial"],
    title: { ar: "فيديو شرح للخدمة", en: "Service explainer video" },
    desc: {
      ar: "سكربت شرح من ٦٠ ثانية بمشكلة وحل وإثبات.",
      en: "A 60-second explainer script: problem, solution, proof.",
    },
    prompt: {
      ar: `أنت كاتب سكربتات فيديو تسويقي.

المهمة: اكتب سكربت فيديو شرح مدته ٦٠ ثانية لخدمة [الخدمة] اللي بتساعد [المستخدم] على [النتيجة].

الهيكل:
- ٠–٥ ثانية: خطّاف بصري + جملة المشكلة بلغة العميل.
- ٥–٢٠: إيه اللي بيحصل دلوقتي وإيه اللي بيضيع (وقت/فلوس/فرص).
- ٢٠–٤٠: الخدمة إزاي بتحل ده، في ٣ خطوات واضحة.
- ٤٠–٥٥: إثبات: رقم، أو شهادة عميل، أو قبل/بعد.
- ٥٥–٦٠: دعوة واحدة واضحة.

المطلوب لكل مقطع: النص المنطوق، وصف المشهد، النص على الشاشة (٦ كلمات بالكتير)، وملاحظة صوتية.

القيود:
- جمل قصيرة، بصيغة المخاطب، بدون مصطلحات.
- مفيش مبالغات أو وعود أرباح.
- الفيديو يشتغل بدون صوت كمان.

المخرجات: جدول السكربت، وبعده نسخة نصية للتعليق الصوتي فقط.`,
      en: `You are a marketing video scriptwriter.

Task: write a 60-second explainer for [service] that helps [user] reach [outcome].

Structure:
- 0–5s: visual hook plus the problem in the customer's own words.
- 5–20s: what happens today and what it costs (time/money/chances).
- 20–40s: how the service solves it, in three clear steps.
- 40–55s: proof, a number, a customer quote, or a before/after.
- 55–60s: one clear call to action.

For each beat: spoken line, scene description, on-screen text (six words max), sound note.

Constraints:
- Short sentences, second person, no jargon.
- No exaggeration and no income promises.
- Must make sense muted.

Output: the script table, then a clean voice-over-only version.`,
    },
  },
  {
    id: "vid-reel",
    cat: "video",
    tags: ["reels", "ريلز", "short"],
    title: { ar: "ريلز/شورت فيرالي", en: "Short-form reel" },
    desc: {
      ar: "فكرة ريلز بأول ٣ ثوانٍ وخطّاف وسكربت كامل.",
      en: "A reel idea with a 3-second hook and a full script.",
    },
    prompt: {
      ar: `أنت صانع محتوى قصير محترف.

المهمة: اكتب ريلز مدته ٢٠–٣٠ ثانية لـ [العلامة/الحساب] في مجال [المجال] عن [الموضوع].

المطلوب:
- ٣ خطّافات مختلفة لأول ٣ ثوانٍ (سؤال، تصريح جريء، مشهد غريب) واختار الأقوى مع السبب.
- السكربت كامل: كل ٣–٥ ثوانٍ جملة أو مشهد.
- وصف بصري لكل مشهد (مكان، ملابس، حركة، زاوية).
- نص على الشاشة قصير ومقروء.
- آخر ٣ ثوانٍ: دعوة للحفظ أو المتابعة مرتبطة بالمحتوى.
- كابشن من سطرين + ٥ هاشتاجات مناسبة، ووقت النشر المقترح.

القيود:
- بدون كلام مكرر من الترند، وبدون موسيقى محمية بحقوق.
- كل جملة تُقال في أقل من ٤ ثوانٍ.
- مناسب للتصوير بالموبايل فقط.

المخرجات: السكربت في جدول، ثم الكابشن والهاشتاجات.`,
      en: `You are a short-form content creator.

Task: write a 20–30 second reel for [brand/handle] in [niche] about [topic].

Requirements:
- Three alternative hooks for the first 3 seconds (question, bold claim, odd scene); pick the strongest and say why.
- Full script: one line or scene every 3–5 seconds.
- Visual description per scene (place, clothing, motion, angle).
- Short, readable on-screen text.
- Final 3 seconds: a save or follow prompt tied to the content.
- Two-line caption, five relevant hashtags, suggested posting time.

Constraints:
- No recycled trend phrasing, no copyrighted music.
- Every line is sayable in under four seconds.
- Shootable on a phone only.

Output: the script table, then the caption and hashtags.`,
    },
  },
  {
    id: "vid-cinematic",
    cat: "video",
    tags: ["cinematic", "سينمائي", "scene"],
    title: { ar: "مشهد سينمائي", en: "Cinematic scene" },
    desc: {
      ar: "برومبت مشهد بأجواء وإضاءة وحركة كاميرا دقيقة.",
      en: "A scene prompt with mood, light and precise camera motion.",
    },
    prompt: {
      ar: `مشهد سينمائي: [وصف المشهد والشخصيات والفعل] في [المكان] وقت [الوقت من اليوم].

الإضاءة: [ضوء الشمس المنخفض / نيون / ضوء قمر]، تباين عالٍ، ظلال طويلة، ضباب خفيف في الهواء.
الكاميرا: حركة [تتبع بطيء / ثابتة / دوران دائري]، عدسة ٣٥ مم، ارتفاع منخفض، إطار واسع ٢.٣٩:١.
الألوان: [ألوان]، تصحيح لوني بارد في الظلال ودافئ في الإضاءة.
الأجواء: [هادئة/متوترة/حنين]، مطر خفيف يلمع على الأسفلت، تفاصيل واقعية.
الستايل: cinematic film still, anamorphic lens, shallow depth of field, volumetric light, 24fps motion blur, highly detailed, film grain --ar 21:9

Negative prompt: cartoon, oversaturated, flat lighting, distorted faces, text, watermark`,
      en: `Cinematic scene: [describe setting, characters and action] in [location] at [time of day].

Lighting: [low sun / neon / moonlight], high contrast, long shadows, light haze in the air.
Camera: [slow tracking / locked off / orbit] move, 35mm lens, low angle, 2.39:1 widescreen frame.
Colour: [palette], cool shadows with warm highlights, filmic grade.
Mood: [calm/tense/nostalgic], light rain glistening on asphalt, realistic detail.
Style: cinematic film still, anamorphic lens, shallow depth of field, volumetric light, 24fps motion blur, highly detailed, film grain --ar 21:9

Negative prompt: cartoon, oversaturated, flat lighting, distorted faces, text, watermark`,
    },
  },
  {
    id: "vid-storyboard",
    cat: "video",
    tags: ["storyboard", "ستوري بورد", "plan"],
    title: { ar: "ستوري بورد لفيديو", en: "Storyboard plan" },
    desc: {
      ar: "خطة تصوير كاملة: لقطات، مدة، معدات، وصوت.",
      en: "A full shooting plan: shots, timing, gear, audio.",
    },
    prompt: {
      ar: `أنت مخرج فيديو.

المهمة: اعمل ستوري بورد لفيديو مدته [المدة] عن [الموضوع] لصالح [الجهة]، بيتصوّر في [المكان] بميزانية [منخفضة/متوسطة].

المطلوب جدول فيه: رقم اللقطة، المدة، حجم اللقطة (واسعة/متوسطة/قريبة)، حركة الكاميرا، وصف المشهد، الصوت (حوار/مؤثر/موسيقى)، وملاحظات إضاءة.
- ابدأ بخطّاف قوي في أول ٣ ثوانٍ.
- غطّي المشاهد الاحتياطية (B-roll) المطلوبة في المونتاج.
- اذكر الحد الأدنى من المعدات: موبايل، ترايبود، ميكروفون لافالير، عاكس ضوء.
- خطة تصوير في نص يوم: ترتيب اللقطات حسب المكان والإضاءة.

المخرجات: الجدول، ثم قائمة تحقق قبل التصوير، ثم ملاحظات مونتاج (ترتيب، إيقاع، تصحيح لوني).`,
      en: `You are a video director.

Task: storyboard a [duration] video about [topic] for [client], shot in [location] on a [low/mid] budget.

Table columns: shot number, duration, shot size (wide/medium/close), camera move, scene description, audio (dialogue/SFX/music), lighting note.
- Open with a strong 3-second hook.
- Cover the B-roll the edit will need.
- List the minimum kit: phone, tripod, lav mic, bounce.
- Half-day shooting plan ordered by location and light.

Output: the table, then a pre-shoot checklist, then edit notes (order, pacing, grade).`,
    },
  },

  /* ---------- MARKETING ---------- */
  {
    id: "mkt-social",
    cat: "marketing",
    tags: ["social", "بوست", "content"],
    title: {
      ar: "بوست سوشيال بيسحب تفاعل",
      en: "Social post that earns replies",
    },
    desc: {
      ar: "بوست بهوك وجسم ودعوة، بنسختين مختلفتين.",
      en: "Hook, body, CTA, with two alternate angles.",
    },
    prompt: {
      ar: `أنت كاتب محتوى سوشيال ميديا لمشروع [المشروع] في مجال [المجال].

المهمة: اكتب ٣ بوستات لمنصة [انستجرام/فيسبوك/لينكد إن] عن [الموضوع].

لكل بوست:
- أول سطر خطّاف يخلّي الناس تفتح "اقرأ المزيد" (بدون كليشيهات).
- جسم من ٤–٦ أسطر قصيرة، كل سطر فكرة واحدة، بلغة العميل مش لغة الشركة.
- مثال أو رقم حقيقي من الواقع (لو مش متاح، اكتب [رقم] كمتغير).
- دعوة واحدة: سؤال يسهّل الرد، أو طلب حفظ.
- ٥ هاشتاجات مناسبة للسوق المصري/الخليجي.

القيود:
- بدون إيموجي زيادة، ٢ كحد أقصى للبوست.
- بدون مبالغات ("الأفضل في مصر") وبدون وعود أرباح.
- نبرة [ودّية/احترافية]، ولغة عربية فصحى مبسطة.

المخرجات: البوستات الثلاثة، وبعدها سطر واحد يقول أنهي واحد فيهم الأقوى وليه.`,
      en: `You are a social media copywriter for [business] in [industry].

Task: write three posts for [Instagram/Facebook/LinkedIn] about [topic].

Each post needs:
- A first line hook that earns the "see more" tap, with no clichés.
- A 4–6 line body, one idea per line, in the customer's language rather than the company's.
- One concrete example or number (use a [number] placeholder if you do not have one).
- One call to action: an easy question to answer, or a save prompt.
- Five hashtags suited to the Egyptian/Gulf market.

Constraints:
- At most two emojis per post.
- No superlatives ("the best in Egypt") and no income promises.
- [Friendly/professional] tone, plain modern Arabic.

Output: the three posts, then one line on which is strongest and why.`,
    },
  },
  {
    id: "mkt-ads",
    cat: "marketing",
    tags: ["ads", "إعلان مدفوع", "copy"],
    title: { ar: "نصوص إعلانات مدفوعة", en: "Paid ad copy set" },
    desc: {
      ar: "١٢ نسخة إعلانية بزوايا مختلفة لاختبار A/B.",
      en: "Twelve ad variants across angles for A/B testing.",
    },
    prompt: {
      ar: `أنت كاتب إعلانات أداء (performance marketing).

المهمة: اكتب نسخ إعلانية لـ [المنتج/الخدمة] على [ميتا/جوجل/تيك توك] بميزانية [الميزانية] والهدف [رسائل/مبيعات/زيارات].

المطلوب:
- ٤ زوايا: الألم، الراحة، السعر/القيمة، والدليل الاجتماعي.
- لكل زاوية: ٣ عناوين (٣٠ حرف تقريبًا)، ٣ نصوص أساسية (٦٠–٩٠ كلمة)، ووصف قصير.
- جملة عرض (offer) واضحة لكل زاوية.
- ٣ أفكار للصورة/الفيديو المرافق لكل زاوية.

القيود:
- بدون كلام ممنوع في إعلانات ميتا (وعود مبالغة، قبل/بعد حساس، خصائص شخصية).
- العربية بسيطة وقريبة من كلام الناس.
- كل عنوان يقول فايدة، مش ميزة تقنية.

المخرجات: جدول بالنسخ، وبعده توصية بالنسختين اللي تبدأ بيهم وليه.`,
      en: `You are a performance marketing copywriter.

Task: write ad copy for [product/service] on [Meta/Google/TikTok], budget [amount], objective [messages/sales/traffic].

Requirements:
- Four angles: pain, ease, price/value, social proof.
- Per angle: three headlines (~30 characters), three primary texts (60–90 words), one short description.
- One clear offer line per angle.
- Three creative ideas (image or video) per angle.

Constraints:
- Nothing that violates Meta's ad policies (no exaggerated claims, no sensitive before/after, no personal attributes).
- Plain Arabic that sounds like how people talk.
- Every headline states a benefit, not a feature.

Output: the copy table, then the two variants to launch first and why.`,
    },
  },
  {
    id: "mkt-email",
    cat: "marketing",
    tags: ["email", "إيميل", "campaign"],
    title: { ar: "حملة إيميل من ٣ رسائل", en: "Three-email campaign" },
    desc: {
      ar: "تسلسل ترحيب أو متابعة بمعدل فتح وضغط.",
      en: "A welcome or follow-up sequence built for opens and clicks.",
    },
    prompt: {
      ar: `أنت كاتب إيميلات تسويقية.

المهمة: اكتب تسلسل من ٣ إيميلات لـ [المنتج/الخدمة]، الهدف [ترحيب بمشتركين جدد / استرجاع سلة متروكة / متابعة بعد تجربة].

لكل إيميل:
- ٣ عناوين مقترحة (أقل من ٤٥ حرف) واحد منها فضولي بدون تهويل.
- نص المعاينة (preheader) في ٦ كلمات.
- جسم قصير ١٢٠–١٨٠ كلمة، بجمل قصيرة وفقرات من سطرين.
- زر واحد واضح، ونصه ٢–٤ كلمات.
- توقيت الإرسال بالنسبة للإيميل اللي قبله.

القيود:
- بدون صور كبيرة، الإيميل يشتغل بدون تحميل صور.
- بدون كلام مبالغ، وبدون "لا تفوّت الفرصة".
- مناسب للعربية RTL، مع نسخة إنجليزية قصيرة لكل إيميل.

المخرجات: الإيميلات الثلاثة كاملة، وبعدها قائمة تحقق قبل الإرسال (روابط، توقيت، شريحة).`,
      en: `You are an email copywriter.

Task: write a three-email sequence for [product/service], with the goal of [new subscriber welcome / abandoned cart / post-trial follow-up].

Per email:
- Three subject lines (under 45 characters), one of them curious without being clickbait.
- A six-word preheader.
- A 120–180 word body, short sentences, two-line paragraphs.
- One clear button with 2–4 words of label.
- Send timing relative to the previous email.

Constraints:
- No large images; the email must work with images blocked.
- No hype and no "don't miss out".
- RTL-ready Arabic, plus a short English version of each.

Output: the three full emails, then a pre-send checklist (links, timing, segment).`,
    },
  },
  {
    id: "mkt-seo",
    cat: "marketing",
    tags: ["seo", "مقال", "blog"],
    title: { ar: "مقال SEO متكامل", en: "SEO article brief + draft" },
    desc: {
      ar: "بحث كلمات مفتاحية وهيكل مقال يترتب في جوجل.",
      en: "Keyword research and a structure that can rank.",
    },
    prompt: {
      ar: `أنت متخصص SEO ومحرر محتوى عربي.

المهمة: خطّط واكتب مقال لـ [الموقع] يستهدف كلمة [الكلمة المفتاحية] والجمهور [الجمهور] في [البلد].

المطلوب:
- ١٠ كلمات مفتاحية مرتبطة (رئيسية + طويلة الذيل) مع نية البحث لكل واحدة.
- هيكل المقال: H1، مقدمة ٨٠ كلمة، ٥–٧ عناوين H2 وH3، وخاتمة فيها دعوة.
- لكل قسم: النقاط اللي يتكلم فيها والأمثلة المطلوبة.
- ٥ أسئلة شائعة بصيغة سؤال المستخدم الحقيقي.
- عناصر SEO: عنوان meta (أقل من ٦٠ حرف)، وصف (أقل من ١٥٥)، روابط داخلية مقترحة، ونص alt للصور.
- اكتب المقال كامل بلغة عربية طبيعية، ٩٠٠–١٢٠٠ كلمة، بدون حشو.

القيود:
- ممنوع حشو الكلمات المفتاحية أو التكرار المصطنع.
- كل ادعاء رقمي يتحط في [ ] لحد ما أتحقق منه.
- استخدم أمثلة من السوق المحلي.

المخرجات: الهيكل أولًا، ثم المقال، ثم قائمة تحقق النشر.`,
      en: `You are an SEO specialist and editor.

Task: plan and write an article for [site] targeting [keyword] for [audience] in [country].

Requirements:
- Ten related keywords (head plus long tail) with search intent for each.
- Structure: H1, 80-word intro, 5–7 H2/H3 sections, a closing CTA.
- For each section: the points it covers and the examples it needs.
- Five FAQs phrased the way real users ask.
- SEO elements: meta title (under 60 chars), meta description (under 155), internal link ideas, image alt text.
- Then the full article, 900–1200 words, natural language, no padding.

Constraints:
- No keyword stuffing or artificial repetition.
- Every numeric claim goes in [brackets] until verified.
- Use local-market examples.

Output: the outline first, then the article, then a publishing checklist.`,
    },
  },
  {
    id: "mkt-brand",
    cat: "marketing",
    tags: ["brand", "هوية", "voice"],
    title: { ar: "نبرة العلامة التجارية", en: "Brand voice guide" },
    desc: {
      ar: "دليل نبرة يخلي كل كتاباتك صوت واحد.",
      en: "A voice guide so everything you publish sounds like one brand.",
    },
    prompt: {
      ar: `أنت مستشار هوية علامة تجارية.

المهمة: اكتب دليل نبرة لعلامة [اسم العلامة] اللي بتبيع [المنتج] لـ [الجمهور]، وموقعها الحالي في السوق [الوصف].

المطلوب:
- ٣ صفات للنبرة، كل واحدة بشرح سطر ونقيضها (إيه اللي مش هي).
- إزاي بنكتب: طول الجملة، المفردات المفضلة (١٠ كلمات)، الكلمات الممنوعة (١٠ كلمات).
- ٣ أمثلة "قبل وبعد" على نصوص حقيقية محتملة (بوست، رد على عميل، صفحة منتج).
- الفرق في النبرة بين: منشور توعوي، عرض بيع، رد على شكوى، رسالة اعتذار.
- ٥ قواعد سريعة لأي حد بيكتب باسم العلامة.

القيود:
- بدون كلام عام زي "نحن نهتم بالجودة".
- كل قاعدة قابلة للتطبيق مباشرة.
- عربي أولًا، مع ملاحظة الفرق لو النص بالإنجليزي.

المخرجات: الدليل في صفحتين بالكتير، جاهز يتنشر للفريق.`,
      en: `You are a brand strategist.

Task: write a voice guide for [brand], selling [product] to [audience], currently positioned as [description].

Requirements:
- Three voice traits, each with a one-line explanation and its opposite (what the brand is not).
- How we write: sentence length, ten preferred words, ten banned words.
- Three before/after examples on realistic copy (a post, a customer reply, a product page).
- How the voice shifts across: awareness post, sales offer, complaint reply, apology.
- Five fast rules for anyone writing as the brand.

Constraints:
- No generic lines like "we care about quality".
- Every rule must be directly usable.
- Arabic first, with a note on what changes in English.

Output: the guide in two pages max, ready to hand to a team.`,
    },
  },

  /* ---------- BUSINESS ---------- */
  {
    id: "biz-plan",
    cat: "business",
    tags: ["plan", "خطة عمل", "startup"],
    title: { ar: "خطة عمل مختصرة", en: "Lean business plan" },
    desc: {
      ar: "خطة صفحتين: عميل، عرض، أرقام، ومخاطر.",
      en: "A two-page plan: customer, offer, numbers, risks.",
    },
    prompt: {
      ar: `أنت مستشار أعمال صغيرة في السوق المصري.

المهمة: اكتب خطة عمل مختصرة لمشروع [المشروع] اللي بيقدّم [الخدمة] في [المكان] برأس مال [المبلغ].

المطلوب:
- العميل المستهدف بدقة: مين، فين، بيدفع كام دلوقتي لمين.
- العرض: إيه اللي بنقدمه بالظبط وإيه اللي بيميزه (بدون مبالغة).
- نموذج الإيراد: أسعار مقترحة، متوسط قيمة الطلب، وعدد العملاء الشهري المطلوب للتعادل.
- التكاليف: ثابتة ومتغيرة، وملخص شهري.
- حساب نقطة التعادل بالأرقام مع المعادلة.
- القناة الأولى لجذب العملاء، وخطة ٣٠ يوم للتنفيذ.
- ٣ مخاطر حقيقية وخطة التعامل، وأرخص تجربة أتعلم منها قبل ما أصرف.

القيود:
- كل رقم يتحط كـ [فرضية] مع مصدر أو طريقة تحقق.
- بدون توقعات نمو خيالية.
- لغة عربية واضحة، بدون مصطلحات إدارة.

المخرجات: الخطة في صفحتين، وبعدها قائمة المهام لأول أسبوعين.`,
      en: `You are a small-business advisor.

Task: write a lean business plan for [business], offering [service] in [location] with [capital] of starting capital.

Requirements:
- Target customer, precisely: who, where, and who they pay today.
- The offer: exactly what is sold and what makes it different, without hype.
- Revenue model: proposed prices, average order value, and the monthly customer count needed to break even.
- Costs: fixed and variable, with a monthly summary.
- A break-even calculation with the formula shown.
- The first acquisition channel, plus a 30-day execution plan.
- Three real risks with responses, and the cheapest experiment to learn before spending.

Constraints:
- Every number is marked as an [assumption] with a source or a way to check it.
- No fantasy growth curves.
- Plain language, no management jargon.

Output: the plan in two pages, then a two-week task list.`,
    },
  },
  {
    id: "biz-pitch",
    cat: "business",
    tags: ["pitch", "عرض", "investors"],
    title: { ar: "عرض تقديمي للمستثمرين", en: "Investor pitch deck" },
    desc: {
      ar: "١٠ شرائح بالمحتوى والنص الظاهر على كل شريحة.",
      en: "Ten slides with the exact text for each.",
    },
    prompt: {
      ar: `أنت مستشار تأسيس شركات ناشئة.

المهمة: اعمل محتوى عرض تقديمي من ١٠ شرائح لمشروع [المشروع] اللي بيحل [المشكلة] لـ [العميل]، وبيجمع [المبلغ] لـ [الاستخدام].

الشرائح:
١) المشكلة (برقم أو قصة عميل حقيقية).
٢) الحل في جملة.
٣) المنتج (لقطات شاشة أو وصف قصير).
٤) السوق وحجمه بطريقة حساب واضحة.
٥) نموذج العمل.
٦) الجذب الحالي (أرقام حقيقية أو [فارغ] لو مفيش).
٧) المنافسة وكيف نختلف.
٨) الفريق.
٩) الأرقام المتوقعة ١٨ شهر.
١٠) الطلب والمبلغ وكيف سيُصرف.

لكل شريحة: عنوان ٦ كلمات بالكتير، ٣ نقاط، وجملة واحدة تقال شفهيًا، وتفصيل بصري مقترح.

القيود:
- ممنوع حشو، وممنوع كلمات زي "ثوري" و"الأول من نوعه".
- كل رقم يكون واضح المصدر أو متغير [ ].
- ١٥ كلمة كحد أقصى لكل نقطة.

المخرجات: محتوى الشرائح، ثم ملاحظات إلقاء مدتها ٣ دقائق.`,
      en: `You are a startup advisor.

Task: write a 10-slide investor pitch for [company], which solves [problem] for [customer] and is raising [amount] for [use].

Slides:
1) Problem (with a number or a real customer story).
2) Solution in one sentence.
3) Product (screenshots or a short description).
4) Market, with the arithmetic shown.
5) Business model.
6) Traction (real numbers, or [empty] if none).
7) Competition and how we differ.
8) Team.
9) 18-month projections.
10) The ask and how it is spent.

Per slide: a headline of six words max, three bullets, one spoken line, and a suggested visual.

Constraints:
- No filler, and no words like "revolutionary" or "first of its kind".
- Every number has a source or a [placeholder].
- Fifteen words maximum per bullet.

Output: the slide content, then three minutes of speaker notes.`,
    },
  },
  {
    id: "biz-pricing",
    cat: "business",
    tags: ["pricing", "تسعير", "revenue"],
    title: { ar: "استراتيجية تسعير", en: "Pricing strategy" },
    desc: {
      ar: "ثلاث باقات وأسعار مبنية على القيمة لا على التكلفة.",
      en: "Three tiers priced on value, not on cost.",
    },
    prompt: {
      ar: `أنت مستشار تسعير.

المهمة: صمّم استراتيجية تسعير لـ [المنتج/الخدمة] اللي بيقدّم [القيمة] لـ [العميل]، وتكلفتك الحالية [التكلفة]، ومنافسيك [المنافسين وأسعارهم].

المطلوب:
- ٣ باقات (أساسية، موصى بها، متقدمة) بأسعار وأسباب نفسية للاختيار (مرساة، مقارنة، تجميع).
- إيه اللي في كل باقة بالظبط وإيه اللي مستبعد منها.
- طريقة حساب السعر على القيمة: القيمة اللي بيوفرها العميل مقابل السعر.
- خطة زيادة السعر بعد ٦ أشهر، وإزاي تبلّغ العملاء الحاليين.
- ٣ اعتراضات على السعر ورد عليها بلغة مهنية.
- متى نرفع السعر ومتى نقدم خصم، ومن يستحق الخصم.

القيود:
- بدون خصومات دائمة تفقد السعر قيمته.
- اذكر [العملة] والأرقام بالشكل النهائي للعميل.
- لا تنسخ أسعار المنافسين حرفيًا، اشرح الفرق.

المخرجات: جدول الباقات، ثم صفحة أسعار جاهزة للنسخ، ثم سكربت الرد على "غالي".`,
      en: `You are a pricing consultant.

Task: design pricing for [product/service] that delivers [value] to [customer], with current cost of [cost] and competitors [names and prices].

Requirements:
- Three tiers (entry, recommended, advanced) with prices and the psychology behind the choice (anchoring, comparison, bundling).
- Exactly what is in each tier and what is excluded.
- A value-based price calculation: value delivered versus price.
- A price increase plan after six months, and how existing customers hear about it.
- Three price objections with professional responses.
- When to raise, when to discount, and who deserves a discount.

Constraints:
- No permanent discounts that devalue the price.
- State the [currency] and show numbers as the customer sees them.
- Do not copy competitor prices; explain the difference instead.

Output: the tier table, then a copy-ready pricing page section, then a script for "that's expensive".`,
    },
  },
  {
    id: "biz-support",
    cat: "business",
    tags: ["support", "عميل", "reply"],
    title: { ar: "رد على عميل غاضب", en: "Reply to an upset customer" },
    desc: {
      ar: "رد يعتذر ويعالج المشكلة بدون ما يهدم علاقتك.",
      en: "An apology that fixes the issue without wrecking the relationship.",
    },
    prompt: {
      ar: `أنت مسؤول خدمة عملاء محترف.

السياق: عميل اسمه [الاسم] اتواصل غاضب لأن [المشكلة]، وطلب [ما طلبه]. تاريخ العميل معانا: [عميل جديد/قديم من ٣ سنين]. سياسة الشركة: [السياسة: استرجاع خلال ١٤ يوم / استبدال / تعويض].

المطلوب:
- رد مناسب لقناة [واتساب/إيميل]، ١٢٠ كلمة بالكتير.
- يبدأ باعتراف واضح بالمشكلة بدون تبرير، بعدين حل واحد محدد، بعدين خطوة تالية واضحة.
- بلاش "نعتذر عن أي إزعاج" العامة؛ اعتذار محدد.
- اقترح حلين مختلفين: الأول ضمن السياسة، والتاني استثناء لو العميل مهم.
- نسخة أقصر (٤٠ كلمة) لو الرد هيتبعت على واتساب.
- متابعة بعد ٤٨ ساعة للتأكد إن المشكلة اتحلت.

القيود:
- بدون وعود مش قادر أنفذها.
- نبرة بشرية، بدون رسميات زيادة.
- ممنوع تذكر الزميل اللي غلط أو تلقي اللوم.

المخرجات: الرد الكامل، النسخة القصيرة، ورسالة المتابعة.`,
      en: `You are an experienced customer support lead.

Context: a customer named [name] wrote in angry because [problem] and asked for [request]. Their history: [new / three-year customer]. Company policy: [refund within 14 days / replacement / credit].

Requirements:
- A reply for [WhatsApp/email], 120 words max.
- Open with a clear acknowledgement of the problem, no justification; then one specific remedy; then the next step.
- Avoid "we apologise for any inconvenience"; apologise specifically.
- Offer two options: one inside policy, one exception for a valuable customer.
- A 40-word version for WhatsApp.
- A 48-hour follow-up message.

Constraints:
- No promises you cannot keep.
- Human tone, not corporate stiffness.
- Never name a colleague or assign blame.

Output: the full reply, the short version, and the follow-up.`,
    },
  },
  {
    id: "biz-hiring",
    cat: "business",
    tags: ["hiring", "وظيفة", "jd"],
    title: { ar: "إعلان وظيفة يجذب", en: "Job ad that gets applicants" },
    desc: {
      ar: "وصف وظيفي واضح بدل الإعلان التقليدي الممل.",
      en: "A clear role description instead of the usual copy-paste ad.",
    },
    prompt: {
      ar: `أنت مسؤول توظيف في شركة صغيرة.

المهمة: اكتب إعلان وظيفة لـ [المسمى] في [الشركة] بـ [الدوام: كامل/جزئي/عن بعد]، الراتب [النطاق].

المطلوب:
- مقدمة عن الشركة في ٣ أسطر: بنعمل إيه ولمين.
- "إيه اللي هتعمله أول ٩٠ يوم" في ٤ نقاط محددة.
- المهارات المطلوبة مقسمة: لازم / مفيد.
- إيه اللي بيميز الشغل معانا (بدون كلام عام زي "بيئة عمل محفزة").
- الراتب والنطاق بشكل صريح، والمكان أو إنه عن بعد.
- خطوات التقديم: إيه اللي يبعته، وإيه اللي هيحصل بعد كده، ومدة الرد.
- ٣ أسئلة فرز سريعة للفلترة.

القيود:
- بدون "شباب ديناميكي" أو "عائلة".
- بدون قائمة ٢٠ مهارة.
- عربي واضح، وجاهز للنشر على فيسبوك ولينكد إن.

المخرجات: الإعلان، ثم نسخة قصيرة (٨٠ كلمة) للجروبات.`,
      en: `You are a hiring lead at a small company.

Task: write a job ad for a [role] at [company], [full-time/part-time/remote], paying [range].

Requirements:
- A three-line company intro: what we do and for whom.
- "What you'll do in your first 90 days" as four concrete points.
- Skills split into required and nice-to-have.
- What is genuinely good about working here (no "dynamic environment" filler).
- The salary range stated plainly, plus location or remote policy.
- Application steps: what to send, what happens next, and how long the reply takes.
- Three quick screening questions.

Constraints:
- No "young and dynamic" or "we are a family".
- No twenty-item skills list.
- Plain Arabic, ready for Facebook and LinkedIn.

Output: the ad, then an 80-word version for group posts.`,
    },
  },

  /* ---------- INDUSTRIES ---------- */
  {
    id: "ind-restaurant",
    cat: "industry",
    tags: ["مطعم", "restaurant", "food"],
    title: { ar: "تسويق مطعم أو كافيه", en: "Restaurant or café marketing" },
    desc: {
      ar: "محتوى ووصف منيو وحملة عروض لمطعمك.",
      en: "Content, menu copy and an offer campaign for a food business.",
    },
    prompt: {
      ar: `أنت مسوّق متخصص في المطاعم والكافيهات في مصر.

المشروع: [اسم المطعم] في [المكان]، بيقدم [نوع الأكل]، متوسط الفاتورة [المبلغ]، والجمهور [الأسرة/الشباب/الموظفين].

المطلوب:
- ٥ أفكار محتوى أسبوعية قابلة للتصوير بالموبايل (بدون فريق تصوير).
- وصف شهي لـ ٦ أطباق أو مشروبات، كل وصف ٢٥ كلمة، بدون مبالغة.
- عرض واحد مقنع لمدة أسبوع: إيه اللي نقدمه، إزاي نحسب التكلفة، وإيه اللي يخلّي الناس تيجي في الأيام الهادية.
- ٣ بوستات إعلانية لعرض الأسبوع، كل واحد بزاوية مختلفة.
- ردود جاهزة على ٣ تعليقات سلبية محتملة (تأخير، طلب بارد، خدمة).
- ٣ أفكار تعاون مع أنشطة قريبة (بدون تكلفة).

القيود:
- ممنوع صور مسروقة أو وعود بخصم دائم.
- نصوص عربية عامية مصرية خفيفة ومفهومة.
- كل فكرة تنفّذ في أقل من ساعة.

المخرجات: جدول المحتوى، ثم البوستات، ثم الردود.`,
      en: `You are a food and beverage marketer.

Business: [restaurant name] in [location], serving [cuisine], average ticket [amount], audience [families/young people/office workers].

Requirements:
- Five weekly content ideas shootable on a phone with no crew.
- Appetising descriptions for six dishes or drinks, 25 words each, no hype.
- One week-long offer that is convincing: what it is, what it costs to run, and why it fills quiet days.
- Three ad posts for the offer, each from a different angle.
- Ready replies to three likely negative comments (delay, cold food, service).
- Three zero-cost collab ideas with nearby businesses.

Constraints:
- No stolen photos and no permanent-discount promises.
- Light Egyptian colloquial Arabic.
- Every idea doable in under an hour.

Output: the content table, then the posts, then the replies.`,
    },
  },
  {
    id: "ind-realestate",
    cat: "industry",
    tags: ["عقارات", "real estate", "listing"],
    title: { ar: "إعلان عقاري مقنع", en: "Property listing that converts" },
    desc: {
      ar: "وصف وحدة وردود على اعتراضات المشترين.",
      en: "Unit description plus responses to buyer objections.",
    },
    prompt: {
      ar: `أنت مسوّق عقاري.

المهمة: اكتب إعلان لـ [نوع الوحدة] في [المنطقة]، المساحة [متر]، [عدد الغرف]، الطابق [الطابق]، السعر [السعر]، والتشطيب [الحالة]، وأهم ميزة [الميزة].

المطلوب:
- عنوان إعلان في ٨ كلمات يذكر أهم ميزة + المنطقة + السعر.
- وصف من ١٢٠ كلمة: الموقع والخدمات القريبة، التهوية والإضاءة، حالة الوحدة، ومناسبة لمين.
- ٦ نقاط سريعة (bullets) قابلة للمسح بالعين.
- نص قصير للواتساب (٦٠ كلمة) لتوزيعه على العملاء.
- ٥ اعتراضات متوقعة (السعر، الطابق، الحي، الصيانة، الإيجار) ورد مهني على كل واحد.
- ٣ أسئلة فرز تسألها للمشتري قبل المعاينة.

القيود:
- بدون مبالغة ("فرصة العمر") وبدون وعود غير حقيقية.
- اذكر العيوب بشكل مهني لو موجودة (الطابق عالي بدون أسانسير) عشان نوفّر وقت المعاينات.
- أرقام صريحة وواضحة.

المخرجات: الإعلان، نسخة الواتساب، الاعتراضات، أسئلة الفرز.`,
      en: `You are a real estate marketer.

Task: write a listing for a [unit type] in [area], [size] sqm, [bedrooms], floor [n], price [price], finish [condition], key advantage [advantage].

Requirements:
- An eight-word headline naming the strongest feature, the area and the price.
- A 120-word description: location and nearby services, light and ventilation, condition, and who it suits.
- Six scannable bullets.
- A 60-word WhatsApp version to send to clients.
- Five likely objections (price, floor, neighbourhood, maintenance, rent) with a professional response each.
- Three qualifying questions to ask before a viewing.

Constraints:
- No "opportunity of a lifetime" and no untrue promises.
- State drawbacks professionally if they exist (top floor, no lift) to save wasted viewings.
- Numbers stated plainly.

Output: the listing, the WhatsApp version, the objections, the qualifying questions.`,
    },
  },
  {
    id: "ind-clinic",
    cat: "industry",
    tags: ["عيادة", "clinic", "health"],
    title: { ar: "محتوى عيادة أو صيدلية", en: "Clinic or pharmacy content" },
    desc: {
      ar: "محتوى صحي مسؤول بدون ادعاءات طبية ممنوعة.",
      en: "Responsible health content with no forbidden medical claims.",
    },
    prompt: {
      ar: `أنت كاتب محتوى صحي مسؤول لعيادة [التخصص] اسمها [الاسم] في [المكان].

المهمة: اكتب خطة محتوى شهرية بسيطة تثقّف المرضى وتجيب حجوزات.

المطلوب:
- ٨ أفكار محتوى: ٤ توعوية، ٢ عن خدمات العيادة، ٢ إجابات على أسئلة شائعة.
- لكل فكرة: العنوان، الفكرة في سطرين، والشكل (بوست/ريلز/ستوري).
- ٣ نصوص كاملة جاهزة للنشر (بوست لكل واحد).
- وصف لصفحة الخدمات: إزاي نكتب الخدمة بلغة المريض بدون مصطلحات.
- رد على سؤال طبي محدد لازم يحوّل لزيارة، بدون تشخيص.
- نصوص تذكير بالمواعيد وإعادة الزيارة.

القيود:
- بدون تشخيص أو وصف دواء أو وعود شفاء.
- بدون صور مخيفة أو "قبل وبعد".
- نبرة مطمئنة ومحترمة، وعربية واضحة.
- كل محتوى يقول في الآخر: استشر الطبيب.

المخرجات: خطة الشهر، النصوص الجاهزة، والردود.`,
      en: `You are a responsible health content writer for a [specialty] clinic called [name] in [location].

Task: write a simple monthly content plan that educates patients and brings bookings.

Requirements:
- Eight content ideas: four educational, two about clinic services, two answering common questions.
- For each: headline, the idea in two lines, and format (post/reel/story).
- Three complete, publish-ready posts.
- A services page description written in patient language with no jargon.
- A reply to a specific medical question that routes to a visit without diagnosing.
- Appointment reminder and follow-up copy.

Constraints:
- No diagnosis, no prescribing, no cure promises.
- No frightening images and no before/after.
- Reassuring, respectful tone in clear Arabic.
- Every piece ends with: consult your doctor.

Output: the month plan, the ready copy, the replies.`,
    },
  },
  {
    id: "ind-education",
    cat: "industry",
    tags: ["تعليم", "education", "course"],
    title: { ar: "مركز تعليمي أو كورس", en: "Course or training centre" },
    desc: {
      ar: "خطة تسويق كورس من الرسالة لحد التسجيل.",
      en: "Course marketing from message to enrolment.",
    },
    prompt: {
      ar: `أنت مسوّق تعليمي.

المهمة: خطّط تسويق كورس [اسم الكورس] اللي بيدرّس [المحتوى] لـ [الجمهور]، مدته [المدة]، سعره [السعر]، وبينتهي بـ [النتيجة العملية].

المطلوب:
- وعد الكورس في جملة واحدة (نتيجة قابلة للقياس، مش "هتتعلم حاجات كتير").
- هيكل المحتوى في ٤ وحدات، وكل وحدة بند واحد قابل للتطبيق.
- صفحة تسجيل: عنوان، ٣ فوايد، لمن الكورس ولمين مش ليه، الأسعار، الأسئلة الشائعة.
- ٥ بوستات قبل الافتتاح (توعية، إثبات، خلف الكواليس، عرض، آخر فرصة) بنصوصها.
- رسالة واتساب للمهتمين (٨٠ كلمة) ورسالة متابعة بعد ٣ أيام.
- ٣ اعتراضات على السعر ورد عليها.

القيود:
- بدون وعود بشغل أو دخل.
- بدون شهادات مزيفة؛ استخدم [اسم طالب حقيقي] كمتغير.
- عربي واضح، والسعر صريح.

المخرجات: خطة الإطلاق في أسبوعين، ثم النصوص كاملة.`,
      en: `You are an education marketer.

Task: plan marketing for [course name], teaching [content] to [audience], lasting [duration], priced [price], ending with [concrete outcome].

Requirements:
- The promise in one sentence: a measurable outcome, not "you'll learn a lot".
- Curriculum as four modules, each with one applied deliverable.
- Enrolment page: headline, three benefits, who it is for and not for, pricing, FAQ.
- Five pre-launch posts (awareness, proof, behind the scenes, offer, last call) with full copy.
- An 80-word WhatsApp message for interested people, plus a three-day follow-up.
- Three price objections with responses.

Constraints:
- No job or income promises.
- No fake testimonials; use [real student name] as a placeholder.
- Clear Arabic, price stated plainly.

Output: a two-week launch plan, then the full copy.`,
    },
  },
  {
    id: "ind-retail",
    cat: "industry",
    tags: ["تجارة", "retail", "متجر"],
    title: {
      ar: "متجر أو مكتبة: محتوى وبيع",
      en: "Retail shop content and sales",
    },
    desc: {
      ar: "أفكار بيع ومحتوى لمتجر صغير على الأرض.",
      en: "Selling ideas and content for a small physical shop.",
    },
    prompt: {
      ar: `أنت مستشار بيع لمتاجر صغيرة.

المشروع: [اسم المتجر] بيبيع [المنتجات] في [المكان]، وأكبر مشكلة عندي [المشكلة: زبون قليل / بضاعة واقفة / منافسة أونلاين].

المطلوب:
- ٥ أفكار بيع سريعة التنفيذ داخل المتجر (عرض رف، حزمة، خدمة إضافية) بدون تكلفة كبيرة.
- ٥ أفكار محتوى على فيسبوك وواتساب تجيب زبون من نفس المنطقة.
- نص رسالة واتساب (٦٠ كلمة) لإرسالها للعملاء القدامى بعرض محدد.
- طريقة بسيطة لتسجيل بيانات العملاء (بدون نظام مدفوع) واستخدامها في متابعة شهرية.
- ٣ أخطاء شائعة بتضيّع مبيعات المتاجر الصغيرة، وإزاي أتجنبها.
- طريقة قياس: إيه الرقم اللي أتابعه أسبوعيًا.

القيود:
- بدون خصومات كبيرة تأكل الربح.
- كل فكرة تنفّذ بمواد موجودة أو رخيصة.
- نبرة عملية، بدون نظريات.

المخرجات: جدول أفكار مرتب بالأثر مقابل الجهد، ثم النصوص الجاهزة.`,
      en: `You are a retail advisor for small shops.

Business: [shop name] selling [products] in [location]; biggest problem [too few customers / dead stock / online competition].

Requirements:
- Five fast in-store selling ideas (shelf display, bundle, add-on service) with little cost.
- Five Facebook and WhatsApp content ideas that pull local customers.
- A 60-word WhatsApp message to past customers with a specific offer.
- A simple way to collect customer details without paid software, and how to use them monthly.
- Three mistakes that cost small shops sales, and how to avoid them.
- The one number to track weekly.

Constraints:
- No deep discounts that eat margin.
- Every idea uses materials you already have or cheap ones.
- Practical tone, no theory.

Output: an ideas table ranked by impact over effort, then the ready copy.`,
    },
  },

  /* ---------- WRITING & LEARNING ---------- */
  {
    id: "wr-article",
    cat: "writing",
    tags: ["مقال", "article", "blog"],
    title: { ar: "مقال أو تدوينة", en: "Article or blog post" },
    desc: {
      ar: "مقال بهيكل واضح وأمثلة ونهاية بتفيد القارئ.",
      en: "A structured article with examples and a useful ending.",
    },
    prompt: {
      ar: `أنت محرر محتوى عربي.

المهمة: اكتب مقال ٨٠٠–١٠٠٠ كلمة عن [الموضوع] لصالح [الجمهور]، ونبرته [ودّية/رسمية/تعليمية].

الهيكل:
- مقدمة ٧٠ كلمة تبدأ بمشكلة يعرفها القارئ، بدون مقدمات طويلة.
- ٤ أقسام بعناوين واضحة، كل قسم ٢٠٠ كلمة وفيه مثال واحد على الأقل.
- قسم "الأخطاء الشائعة" بـ ٣ نقاط.
- خاتمة ٨٠ كلمة فيها خطوة واحدة يعملها القارئ النهاردة.

القيود:
- جمل قصيرة، فقرة من ٣ سطور بالكتير.
- بدون كلمات حشو زي "في عالم اليوم" و"لا شك أن".
- كل معلومة رقمية تتحط في [ ] لحد ما أتحقق منها.
- بدون ترويج للمشروع داخل المقال.

المخرجات: المقال كامل بصيغة Markdown، وبعده ٣ عناوين بديلة ووصف للميتا.`,
      en: `You are an editor.

Task: write an 800–1000 word article about [topic] for [audience], in a [friendly/formal/instructive] voice.

Structure:
- A 70-word intro that opens on a problem the reader recognises, with no warm-up.
- Four sections with clear headings, ~200 words each, at least one example per section.
- A "common mistakes" section with three points.
- An 80-word close with one step the reader can take today.

Constraints:
- Short sentences, paragraphs of three lines max.
- No filler phrases like "in today's world" or "needless to say".
- Every factual number goes in [brackets] until verified.
- No promotion of my business inside the article.

Output: the full article in Markdown, then three alternative headlines and a meta description.`,
    },
  },
  {
    id: "wr-story",
    cat: "writing",
    tags: ["قصة", "story", "creative"],
    title: { ar: "قصة قصيرة أو سكربت", en: "Short story or script" },
    desc: {
      ar: "بناء سردي بشخصية وصراع ونهاية مؤثرة.",
      en: "A narrative with a character, a conflict and an ending that lands.",
    },
    prompt: {
      ar: `أنت كاتب قصصي.

المهمة: اكتب قصة قصيرة (٦٠٠–٨٠٠ كلمة) عن [الفكرة الأساسية]، بطلها [وصف الشخصية] في [المكان والزمن].

المطلوب:
- شخصية لها رغبة واضحة وعائق حقيقي.
- ٣ مشاهد: التمهيد، نقطة التحول، والحل.
- حوار قليل ومؤثر، بدون شرح زايد للمشاعر.
- تفاصيل حسية: صوت، رائحة، ملمس.
- نهاية مفتوحة جزئيًا تخلّي القارئ يفكر.

القيود:
- بدون كليشيهات ("وفجأة ظهر").
- الزمن الماضي، وضمير [المتكلم/الغائب].
- الجملة الأولى لازم تشد.
- بدون عنف أو محتوى حساس.

المخرجات: القصة كاملة، وبعدها سطر واحد عن الفكرة اللي القصة بتقولها.`,
      en: `You are a fiction writer.

Task: write a 600–800 word short story about [core idea], featuring [character description] in [place and time].

Requirements:
- A character with a clear want and a real obstacle.
- Three scenes: setup, turn, resolution.
- Sparse, effective dialogue; no explaining feelings.
- Sensory detail: sound, smell, texture.
- A partly open ending that leaves the reader thinking.

Constraints:
- No clichés ("suddenly, out of nowhere").
- Past tense, [first/third] person.
- The first sentence must pull.
- No violence or sensitive content.

Output: the full story, then one line on what it is really saying.`,
    },
  },
  {
    id: "wr-cv",
    cat: "writing",
    tags: ["cv", "سيرة", "resume"],
    title: { ar: "تحسين السيرة الذاتية", en: "CV bullet rewrite" },
    desc: {
      ar: "تحويل المهام لنتائج بأرقام تناسب أنظمة التتبع.",
      en: "Turn duties into measured results that pass ATS.",
    },
    prompt: {
      ar: `أنت خبير توظيف تقني.

المهمة: حسّن السيرة الذاتية دي عشان وظيفة [المسمى] في [نوع الشركة]: [الصق السيرة].

المطلوب:
- أعد كتابة كل نقطة بصيغة: فعل قوي + ما عملته + الأداة + النتيجة برقم.
- شيل المهام العامة اللي مش بتضيف ("مسؤول عن متابعة").
- رتّب الخبرة والمهارات حسب الوظيفة المستهدفة، وحط أهم ٤ مهارات في أول ٣ سطور.
- ضيف قسم مشاريع من [٣ مشاريع] بصيغة: المشكلة، الحل، التقنيات، الرابط.
- اذكر الكلمات المفتاحية من الوظيفة اللي لازم تظهر (ATS) بدون حشو.
- اقترح ملخصًا مهنيًا في ٣ سطور.

القيود:
- صفحة واحدة، بدون صور أو جداول معقدة.
- بدون مبالغة أو مهارات مش موجودة؛ لو محتاج رقم اكتب [رقم] كمتغير.
- إنجليزي احترافي (أو عربي لو طلبت).

المخرجات: السيرة المعدلة كاملة، وبعدها قائمة ٥ تغييرات مهمة وسببها.`,
      en: `You are a technical recruiter.

Task: improve this CV for a [role] at a [company type]: [paste CV].

Requirements:
- Rewrite each bullet as: strong verb + what you did + tool + measurable result.
- Delete generic duties that add nothing ("responsible for following up").
- Reorder experience and skills for the target role; put the top four skills in the first three lines.
- Add a projects section from [three projects] as: problem, solution, stack, link.
- Include the keywords the job description needs for ATS, without stuffing.
- Draft a three-line professional summary.

Constraints:
- One page, no photo, no complex tables.
- No exaggeration or invented skills; use a [number] placeholder where a figure is missing.
- Professional English (or Arabic if asked).

Output: the full revised CV, then the five most important changes and why.`,
    },
  },
  {
    id: "wr-email",
    cat: "writing",
    tags: ["email", "إيميل", "work"],
    title: { ar: "إيميل عمل محترف", en: "Professional work email" },
    desc: {
      ar: "إيميل قصير يوصل الطلب بدون لبس.",
      en: "A short email that gets the ask across with no confusion.",
    },
    prompt: {
      ar: `أنت مساعد تنفيذي بيكتب إيميلات بأسلوب واضح ومهني.

الموقف: أنا [دوري]، بكتب لـ [المستلم وعلاقته بيا] بخصوص [الموضوع]. الهدف من الإيميل: [مطلوب: موافقة / معلومة / موعد / اعتذار]. التفاصيل المهمة: [التفاصيل]. الموعد النهائي: [التاريخ].

المطلوب:
- ٣ نسخ من العنوان: واحدة مباشرة، واحدة مهنية، واحدة ودّية.
- نص ١٢٠ كلمة بالكتير: تحية، سبب الإيميل في سطر، التفاصيل في ٣ نقاط، الطلب بشكل صريح، وشكر.
- جملة ختامية تقول الخطوة التالية ومتى.
- نسخة أقصر (٥٠ كلمة) لو المستلم مشغول.
- نسخة للمتابعة لو مفيش رد بعد ٣ أيام.

القيود:
- بدون "آسف على الإزعاج" ولا اعتذار زيادة.
- بدون تعبيرات رسمية قديمة ("تحية طيبة وبعد، نود إعلام سيادتكم").
- واضح ومباشر ومحترم.

المخرجات: العناوين، النص الكامل، النسخة القصيرة، ورسالة المتابعة.`,
      en: `You are an executive assistant who writes clear, professional email.

Situation: I am a [role] writing to [recipient and relationship] about [subject]. The goal is [approval / information / a meeting / an apology]. Key details: [details]. Deadline: [date].

Requirements:
- Three subject lines: direct, professional, warm.
- A body of 120 words max: greeting, the reason in one line, details as three bullets, the ask stated plainly, thanks.
- A closing line naming the next step and when.
- A 50-word version for a busy reader.
- A follow-up version to send after three days of silence.

Constraints:
- No "sorry to bother you" and no over-apologising.
- No archaic formal phrasing.
- Clear, direct, respectful.

Output: the subject lines, the full body, the short version, the follow-up.`,
    },
  },
  {
    id: "wr-translate",
    cat: "writing",
    tags: ["ترجمة", "translation", "editing"],
    title: {
      ar: "ترجمة وتحرير عربي/إنجليزي",
      en: "Arabic/English translation polish",
    },
    desc: {
      ar: "ترجمة تحافظ على المعنى والنبرة مش الكلمات.",
      en: "Translation that keeps meaning and tone, not words.",
    },
    prompt: {
      ar: `أنت مترجم ومحرر محترف بين العربية والإنجليزية، متخصص في [المجال: تقنية/تجاري/طبي/تسويقي].

المهمة: ترجم النص ده من [اللغة المصدر] إلى [اللغة الهدف]: [الصق النص].

المطلوب:
- ترجمة طبيعية تُقرأ كأنها كُتبت باللغة الهدف أصلًا، مش ترجمة حرفية.
- حافظ على النبرة [رسمية/ودّية]، وعلى المصطلحات المتخصصة بدقة.
- ثبّت المصطلحات: أي مصطلح تقني يتكرر لازم يترجم بنفس الشكل في كل مرة، واذكره في قائمة مصطلحات في الآخر.
- علّق على ٣ مواضع كانت صعبة وليه اخترت الترجمة دي.
- لو في النص غموض أو خطأ في الأصل، اذكره في ملاحظات منفصلة بدون ما تغيّر المعنى.

القيود:
- بدون إضافات من عندك أو حذف.
- الأرقام والتواريخ والأسماء تفضل كما هي.
- تنسيق النص الأصلي يفضل زي ما هو.

المخرجات: الترجمة، قائمة المصطلحات، ملاحظات الترجمة.`,
      en: `You are a professional Arabic/English translator and editor, specialised in [field: tech/business/medical/marketing].

Task: translate the following from [source language] to [target language]: [paste text].

Requirements:
- A natural translation that reads as if written in the target language, not a literal one.
- Preserve the [formal/friendly] tone and get domain terms right.
- Fix terminology: any repeated technical term is translated consistently, and listed in a glossary at the end.
- Note three passages that were hard and why you chose that rendering.
- If the source is ambiguous or wrong, flag it in separate notes without changing meaning.

Constraints:
- No additions or omissions.
- Numbers, dates and names stay as they are.
- Preserve the original formatting.

Output: the translation, the glossary, the translator's notes.`,
    },
  },

  /* ---------- CODE & DATA ---------- */
  {
    id: "cd-review",
    cat: "code",
    tags: ["review", "مراجعة", "quality"],
    title: { ar: "مراجعة كود", en: "Code review" },
    desc: {
      ar: "مراجعة مرتبة بالأثر: أخطاء، أمان، أداء، قراءة.",
      en: "A review ordered by impact: bugs, security, performance, readability.",
    },
    prompt: {
      ar: `أنت مهندس برمجيات أول بيعمل مراجعة كود.

المهمة: راجع الكود ده ([اللغة/الإطار]): [الصق الكود].

المطلوب:
- ابدأ بأي خطأ فعلي (bug) أو خطر أمني، مع السطر والسبب وإصلاح مقترح.
- بعد كده: مشاكل الأداء (استعلامات متكررة، حسابات جوه لوب، تحميل زايد).
- بعد كده: قابلية القراءة (أسماء، تقسيم دوال، تكرار)، واقترح إعادة كتابة للجزء الأسوأ فقط.
- الحاجات اللي متعملتش كويس بس مش حرجة: اذكرها في قائمة قصيرة منفصلة.
- أي حاجة تمام ومش محتاجة تغيير: قولها صراحة.

القيود:
- بدون إعادة كتابة الملف كله؛ ركّز على أهم ٥ نقاط.
- كل ملاحظة لازم تكون قابلة للتنفيذ ومحددة بالسطر.
- لو محتاج سياق ناقص، اسأل سؤال واحد في الآخر.

المخرجات: ملاحظات مرتبة بالأثر (حرج / مهم / تحسين)، وبعدها النسخة المعدلة للجزء الحرج فقط.`,
      en: `You are a senior engineer doing a code review.

Task: review this code ([language/framework]): [paste code].

Requirements:
- Start with any real bug or security risk, with the line, the reason and a fix.
- Then performance (repeated queries, work inside loops, needless loading).
- Then readability (naming, function size, duplication), offer a rewrite only for the worst part.
- Non-critical improvements in a separate short list.
- Say plainly what is fine and should not change.

Constraints:
- Do not rewrite the whole file; focus on the top five issues.
- Every note must be specific and actionable at a line level.
- If context is missing, ask one question at the end.

Output: findings ordered by impact (critical / important / nice-to-have), then the corrected version of the critical part only.`,
    },
  },
  {
    id: "cd-debug",
    cat: "code",
    tags: ["debug", "خطأ", "fix"],
    title: { ar: "حل مشكلة برمجية", en: "Debug a problem" },
    desc: {
      ar: "تشخيص منهجي بمسببات مرتبة واختبار لكل سبب.",
      en: "Systematic diagnosis with ranked causes and a test for each.",
    },
    prompt: {
      ar: `أنت مهندس تشخيص أخطاء.

المشكلة: [وصف المشكلة]. المتوقع: [السلوك الصح]. اللي بيحصل: [السلوك الحالي]. رسالة الخطأ: [الخطأ]. البيئة: [اللغة/الإصدار/المتصفح]. الكود ذو الصلة: [الكود]. اللي جربته: [المحاولات].

المطلوب:
- ٥ أسباب محتملة مرتبة بالاحتمالية، مع سبب ترجيح كل واحد.
- لكل سبب: اختبار سريع (أمر أو سطر) يأكد أو ينفي.
- بعد تحديد السبب: الإصلاح مع الكود، وشرح في سطر.
- إزاي أتأكد إن المشكلة اتحلت فعلًا (اختبار نهائي).
- إزاي أمنع تكرارها (حماية أو اختبار أو تحقق).

القيود:
- بدون تخمين عشوائي؛ كل سبب له أساس من المعلومات اللي فوق.
- لو محتاج معلومة، اطلبها كسؤال واحد محدد.
- بدون اقتراحات عامة زي "حدّث المكتبات" إلا لو ده سبب حقيقي.

المخرجات: قائمة الأسباب والاختبارات، ثم الإصلاح، ثم الاختبار النهائي.`,
      en: `You are a debugging engineer.

Problem: [description]. Expected: [correct behaviour]. Actual: [current behaviour]. Error: [message]. Environment: [language/version/browser]. Relevant code: [code]. Already tried: [attempts].

Requirements:
- Five likely causes ranked by probability, with the reason for each ranking.
- Per cause: a quick test (command or line) that confirms or rules it out.
- Once the cause is identified: the fix with code, explained in one line.
- How to verify the fix actually works.
- How to stop it recurring (guard, test, validation).

Constraints:
- No random guessing; every cause must follow from the information given.
- If something is missing, ask one specific question.
- No generic advice like "update your dependencies" unless that is genuinely the cause.

Output: causes and tests, then the fix, then the final check.`,
    },
  },
  {
    id: "cd-sql",
    cat: "code",
    tags: ["sql", "بيانات", "query"],
    title: { ar: "كتابة استعلام SQL", en: "Write a SQL query" },
    desc: {
      ar: "استعلام صحيح وسريع من وصف بالعربي.",
      en: "A correct, fast query from a plain description.",
    },
    prompt: {
      ar: `أنت مهندس بيانات.

المطلوب: اكتب استعلام SQL لقاعدة بيانات [نوع القاعدة] بترجع [النتيجة المطلوبة].

الجداول:
[الصق أسماء الجداول والأعمدة وأنواعها]

الشروط:
- [شرط ١]
- [شرط ٢]

المطلوب في المخرجات:
- الاستعلام النهائي منسق وبتعليقات قصيرة.
- شرح في ٣ أسطر لكل جزء مهم (JOIN، GROUP BY، نافذة).
- الفهارس المقترحة لو الاستعلام هيشتغل على بيانات كبيرة.
- نسخة بديلة أسرع لو في طريقة تانية.
- ٣ حالات حافة: صفوف مكررة، قيم NULL، تواريخ فاضية، وإزاي الاستعلام بيتعامل معاها.

القيود:
- بدون SELECT * في الاستعلام النهائي.
- استخدم أسماء الأعمدة الحقيقية من الجداول.
- لو في غموض في الشرط، اكتب فرضيتك بوضوح.

المخرجات: الاستعلام، الشرح، الفهارس، الحالات الحافة.`,
      en: `You are a data engineer.

Task: write a SQL query for [database] that returns [required result].

Tables:
[paste table names, columns and types]

Conditions:
- [condition 1]
- [condition 2]

Deliver:
- The final formatted query with brief comments.
- A three-line explanation of each important part (JOIN, GROUP BY, window).
- Suggested indexes if this runs on large data.
- A faster alternative if one exists.
- Three edge cases, duplicate rows, NULLs, empty dates, and how the query handles them.

Constraints:
- No SELECT * in the final query.
- Use the real column names given.
- If a condition is ambiguous, state your assumption plainly.

Output: the query, the explanation, the indexes, the edge cases.`,
    },
  },
  {
    id: "cd-tests",
    cat: "code",
    tags: ["tests", "اختبارات", "qa"],
    title: { ar: "كتابة اختبارات", en: "Write the tests" },
    desc: {
      ar: "اختبارات تغطي الحالات الحقيقية مش الشكلية.",
      en: "Tests that cover real cases, not vanity ones.",
    },
    prompt: {
      ar: `أنت مهندس اختبارات (QA) محترف.

المهمة: اكتب اختبارات لـ [الدالة/المكوّن/الـ endpoint] ده: [الصق الكود].

المطلوب:
- قائمة حالات الاختبار أولًا: الحالة الطبيعية، القيم الحافة، المدخلات الخاطئة، حالات الفشل الخارجي (شبكة/قاعدة بيانات).
- اكتب الاختبارات بـ [إطار العمل: Jest/Vitest/Pytest].
- لكل اختبار اسم يشرح السلوك المتوقع، بدون أسماء زي test1.
- استخدم بيانات اختبار واضحة، وحدد ما يتم عمل mock له وليه.
- اختبار واحد على الأقل للأمان أو الصلاحيات لو الكود بيتعامل مع مستخدمين.
- غطّي الحالة اللي لو كسرت في الإنتاج هتوجع أكتر.

القيود:
- بدون اختبارات بتعيد الكود نفسه (assertion على نفس الحساب).
- بدون اختبارات بطيئة أو معتمدة على شبكة حقيقية.
- التغطية المستهدفة [٧٠/٨٠]٪ مع تركيز على المسارات المهمة.

المخرجات: جدول الحالات، ثم الكود كامل، ثم أمر التشغيل.`,
      en: `You are a QA engineer.

Task: write tests for this [function/component/endpoint]: [paste code].

Requirements:
- Start with the case list: happy path, edge values, invalid input, external failures (network/database).
- Write the tests in [Jest/Vitest/Pytest].
- Each test name describes the expected behaviour; no test1, test2.
- Use clear fixtures, and state what is mocked and why.
- At least one test for security or permissions if users are involved.
- Cover the case that would hurt most in production.

Constraints:
- No tests that recompute the same logic (asserting the code against itself).
- No slow tests and no dependency on a live network.
- Target [70/80]% coverage, concentrated on critical paths.

Output: the case table, then the full test code, then the command to run it.`,
    },
  },
  {
    id: "cd-docs",
    cat: "code",
    tags: ["docs", "توثيق", "readme"],
    title: { ar: "توثيق مشروع وREADME", en: "Project docs and README" },
    desc: {
      ar: "توثيق يخلي أي حد يشغّل مشروعك في ٥ دقايق.",
      en: "Docs that get anyone running your project in five minutes.",
    },
    prompt: {
      ar: `أنت كاتب توثيق تقني.

المهمة: اكتب README كامل لمشروع [اسم المشروع] اللي بيعمل [الوصف]، مبني بـ [التقنيات]، وموجود على [الرابط].

الأقسام:
- عنوان + جملة واحدة + شارات (بدون شارات فاضية).
- لقطات شاشة أو وصف بصري للمنتج.
- الميزات في ٥ نقاط قابلة للقياس.
- التشغيل السريع: خطوات مرقّمة من git clone لحد فتح المشروع، مع الأوامر.
- متغيرات البيئة في جدول (الاسم، الوصف، إلزامي/اختياري، مثال).
- بنية المجلدات في شجرة قصيرة مع شرح سطر لكل مجلد.
- كيف تساهم (Contributing) وكيف تبلّغ عن مشكلة.
- الترخيص.

القيود:
- كل خطوة قابلة للنسخ واللصق.
- بدون شرح نظري أو كلام تسويقي.
- اكتب نسخة عربية ونسخة إنجليزية، بنفس الترتيب.

المخرجات: README كامل بالنسختين.`,
      en: `You are a technical writer.

Task: write a complete README for [project], which does [description], built with [stack], hosted at [link].

Sections:
- Title, one-line description, and only badges that are real.
- A screenshot or a clear visual description.
- Five measurable features.
- Quick start: numbered steps from git clone to running, with commands.
- Environment variables in a table (name, description, required/optional, example).
- Folder structure as a short tree, one line of explanation per folder.
- Contributing and how to report a bug.
- Licence.

Constraints:
- Every step copy-pasteable.
- No theory and no marketing.
- Provide both Arabic and English versions in the same order.

Output: the full README in both languages.`,
    },
  },
];
