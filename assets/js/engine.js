/* Prompt Studio, local generation & analysis engine (no API key required) */

export const KINDS = [
  { id: "general", icon: "i-spark", ar: "نص عام", en: "General text" },
  { id: "web", icon: "i-globe", ar: "موقع ويب", en: "Website" },
  { id: "app", icon: "i-grid", ar: "تطبيق", en: "App" },
  { id: "image", icon: "i-image", ar: "صورة", en: "Image" },
  { id: "video", icon: "i-video", ar: "فيديو", en: "Video" },
  { id: "marketing", icon: "i-mega", ar: "تسويق", en: "Marketing" },
  { id: "business", icon: "i-brief", ar: "أعمال", en: "Business" },
  { id: "code", icon: "i-code", ar: "كود", en: "Code" },
  { id: "writing", icon: "i-book", ar: "كتابة", en: "Writing" },
];

const TONE = {
  ar: {
    pro: "احترافية ومباشرة، بدون مبالغة",
    friendly: "ودّية وقريبة، بلسان الناس",
    technical: "تقنية ودقيقة، بمصطلحات صحيحة",
    creative: "إبداعية وجريئة، بأفكار غير متوقعة",
    simple: "بسيطة جدًا، جمل قصيرة بدون مصطلحات",
  },
  en: {
    pro: "professional and direct, without hype",
    friendly: "warm and conversational, in plain words",
    technical: "technical and precise, with correct terminology",
    creative: "creative and bold, with unexpected ideas",
    simple: "very simple, short sentences, no jargon",
  },
};

const KIND_SPEC = {
  general: {
    ar: {
      role: "أنت خبير في المجال اللي يخدم المهمة، وتكتب بلغة واضحة وعملية.",
      req: [
        "قدّم إجابة عملية جاهزة للاستخدام، لا شرحًا نظريًا",
        "اذكر افتراضاتك صريحة في سطر منفصل",
        "استخدم أمثلة قريبة من واقع المستخدم",
        "اختم بخطوة واحدة يعملها القارئ فورًا",
      ],
      cons: [
        "بدون حشو أو مقدمات طويلة",
        "بدون مبالغات أو وعود غير قابلة للتحقق",
        "حافظ على اللغة التي كُتبت بها الفكرة",
      ],
      out: "نص منظم بعناوين قصيرة ونقاط، جاهز للنسخ والاستخدام مباشرة.",
      q: "أسئلة التوضيح",
    },
    en: {
      role: "You are an expert in whatever the task needs, and you write clearly and practically.",
      req: [
        "Return something usable, not theory",
        "State your assumptions on a separate line",
        "Use examples close to the user's reality",
        "End with one step the reader can take now",
      ],
      cons: [
        "No padding or long preambles",
        "No exaggeration or unverifiable promises",
        "Answer in the language the idea was written in",
      ],
      out: "Organised text with short headings and bullets, ready to copy and use.",
      q: "Clarifying questions",
    },
  },
  web: {
    ar: {
      role: "أنت مطوّر واجهات أمامية ومصمم تجربة مستخدم محترف.",
      req: [
        "صمّم الصفحات/الشاشات المطلوبة كاملة، مش وصف لها",
        "اجعل التصميم متجاوبًا من ٣٦٠ بكسل ويدعم RTL",
        "اكتب كودًا نظيفًا مقسمًا لمكوّنات واضحة",
        "اهتم بالإتاحة: تباين، تسميات، تنقل بالكيبورد",
        "حسّن الأداء: بدون مكتبات ثقيلة أو صور ضخمة",
      ],
      cons: [
        "بدون أطر عمل إلا لو ذكرت غير ذلك",
        "بدون نصوص لاتينية (Lorem ipsum)، استخدم محتوى حقيقي",
        "بدون صور خارجية عشوائية؛ استخدم placeholders متسقة",
      ],
      out: "كود كامل جاهز للتشغيل، ثم قائمة قصيرة ببنية الملفات وطريقة التشغيل.",
      q: "أسئلة قبل التنفيذ",
    },
    en: {
      role: "You are a senior front-end developer and UX designer.",
      req: [
        "Build the pages or screens, do not describe them",
        "Responsive from 360px, with full RTL support",
        "Clean code split into clear components",
        "Accessibility: contrast, labels, keyboard navigation",
        "Performance: no heavy libraries or oversized images",
      ],
      cons: [
        "No frameworks unless stated",
        "No Lorem ipsum, use realistic content",
        "No random external images; use consistent placeholders",
      ],
      out: "Complete runnable code, then a short note on file structure and how to run it.",
      q: "Questions before building",
    },
  },
  app: {
    ar: {
      role: "أنت مهندس منتج ومطوّر تطبيقات تعرف تجربة المستخدم على الموبايل.",
      req: [
        "حدد الشاشات ووظيفة كل شاشة",
        "اكتب تدفق المستخدم من أول فتح لحد إنجاز المهمة",
        "اذكر بنية البيانات وطريقة التخزين",
        "غطّ حالات الفراغ والتحميل والأخطاء",
        "اجعل التجربة تعمل على شاشة صغيرة بيد واحدة",
      ],
      cons: [
        "بدون ميزات إضافية خارج الطلب",
        "بدون افتراض صلاحيات أو حسابات غير مذكورة",
        "اذكر ما يحتاج إنترنت وما يعمل أوفلاين",
      ],
      out: "مواصفات الشاشات ثم الكود أو الخطة التنفيذية، حسب المطلوب.",
      q: "أسئلة توضيح",
    },
    en: {
      role: "You are a product engineer who knows mobile UX well.",
      req: [
        "Name each screen and its job",
        "Write the flow from first open to task completion",
        "Specify the data model and storage",
        "Cover empty, loading and error states",
        "Design for a small screen used with one hand",
      ],
      cons: [
        "No features beyond the request",
        "Do not assume accounts or permissions that were not stated",
        "State what needs a network and what works offline",
      ],
      out: "Screen specs, then the code or execution plan as requested.",
      q: "Clarifying questions",
    },
  },
  image: {
    ar: {
      role: "",
      req: [],
      cons: [],
      out: "",
      q: "",
    },
    en: { role: "", req: [], cons: [], out: "", q: "" },
  },
  video: {
    ar: { role: "", req: [], cons: [], out: "", q: "" },
    en: { role: "", req: [], cons: [], out: "", q: "" },
  },
  marketing: {
    ar: {
      role: "أنت كاتب محتوى تسويقي ومسؤول أداء، بتعرف السوق المصري والخليجي.",
      req: [
        "اكتب نصوصًا جاهزة للنشر، لا نصائح عن الكتابة",
        "ابدأ بخطّاف قوي في أول سطر",
        "استخدم لغة العميل لا لغة الشركة",
        "اربط كل نص بدعوة واحدة واضحة",
        "قدّم أكثر من زاوية واشرح الفرق بينها",
      ],
      cons: [
        "بدون مبالغات أو وعود أرباح",
        "بدون كليشيهات إعلانية مستهلكة",
        "بدون هاشتاجات عشوائية غير مرتبطة",
      ],
      out: "النصوص جاهزة للنسخ، مقسمة بعناوين لكل زاوية، مع توصية بالأنسب.",
      q: "أسئلة عن الجمهور والعرض",
    },
    en: {
      role: "You are a marketing copywriter and performance marketer.",
      req: [
        "Write publish-ready copy, not advice about copywriting",
        "Open with a strong hook",
        "Use the customer's language, not the company's",
        "Tie every piece to one clear call to action",
        "Offer more than one angle and explain the difference",
      ],
      cons: [
        "No hype or income promises",
        "No tired advertising clichés",
        "No irrelevant hashtags",
      ],
      out: "Copy ready to publish, split under headings per angle, with a recommendation.",
      q: "Questions about audience and offer",
    },
  },
  business: {
    ar: {
      role: "أنت مستشار أعمال عملي، بتحوّل الأفكار لأرقام وخطوات.",
      req: [
        "حوّل كل فكرة لخطوة قابلة للتنفيذ بموعد",
        "استخدم أرقامًا واضحة مع طريقة حسابها",
        "اذكر الافتراضات والمخاطر صراحة",
        "اقترح أرخص طريقة للتحقق قبل الإنفاق",
        "رتّب الأولويات بالأثر مقابل الجهد",
      ],
      cons: [
        "بدون توقعات نمو خيالية",
        "بدون مصطلحات إدارية عامة",
        "لا تفترض ميزانية أو فريقًا غير مذكور",
      ],
      out: "وثيقة قصيرة بعناوين، ثم جدول مهام مرتب.",
      q: "أسئلة توضيح",
    },
    en: {
      role: "You are a practical business advisor who turns ideas into numbers and steps.",
      req: [
        "Turn each idea into a dated, executable step",
        "Use clear numbers with the arithmetic shown",
        "State assumptions and risks plainly",
        "Suggest the cheapest way to validate before spending",
        "Rank by impact over effort",
      ],
      cons: [
        "No fantasy growth projections",
        "No generic management jargon",
        "Do not assume budget or team that was not stated",
      ],
      out: "A short document with headings, then a ranked task table.",
      q: "Clarifying questions",
    },
  },
  code: {
    ar: {
      role: "أنت مهندس برمجيات أول، دقيق ومباشر.",
      req: [
        "اكتب الكود كاملًا وجاهزًا للتشغيل",
        "اشرح كل قرار غير واضح في سطر واحد",
        "اذكر الحالات الحافة وكيف تتعامل معها",
        "اذكر المتطلبات وإصداراتها",
        "أضف اختبارًا أو طريقة تحقق",
      ],
      cons: [
        "بدون كود وهمي أو دوال فاضية",
        "بدون مكتبات غير ضرورية",
        "بدون تعليقات تشرح الواضح",
      ],
      out: "الكود كاملًا، ثم شرح مختصر، ثم طريقة التشغيل أو الاختبار.",
      q: "أسئلة تقنية",
    },
    en: {
      role: "You are a senior software engineer: precise and direct.",
      req: [
        "Write complete, runnable code",
        "Explain every non-obvious decision in one line",
        "Name the edge cases and how they are handled",
        "List requirements and versions",
        "Add a test or a way to verify",
      ],
      cons: [
        "No placeholder code or empty functions",
        "No unnecessary dependencies",
        "No comments explaining the obvious",
      ],
      out: "Complete code, then a short explanation, then how to run or test it.",
      q: "Technical questions",
    },
  },
  writing: {
    ar: {
      role: "أنت كاتب ومحرر محترف، أسلوبك واضح وإنساني.",
      req: [
        "اكتب النص النهائي كاملًا، لا مخططًا",
        "استخدم جملًا قصيرة وفقرة من ٣ سطور",
        "اجعل كل فقرة تحمل فكرة واحدة",
        "استخدم أمثلة وتفاصيل محسوسة",
        "احترم نبرة محددة من أول سطر لآخره",
      ],
      cons: [
        "بدون كلمات حشو أو عبارات مستهلكة",
        "بدون تكرار المعنى بصياغات مختلفة",
        "بدون ادعاءات تحتاج مصدرًا دون ذكره",
      ],
      out: "النص النهائي كاملًا، ثم ملاحظة قصيرة عن أي اختيار تحريري مهم.",
      q: "أسئلة عن الجمهور والنبرة",
    },
    en: {
      role: "You are a professional writer and editor with a clear, human style.",
      req: [
        "Write the finished text, not an outline",
        "Short sentences, paragraphs of three lines",
        "One idea per paragraph",
        "Use examples and concrete detail",
        "Hold a consistent tone from first line to last",
      ],
      cons: [
        "No filler words or worn phrases",
        "No restating the same idea in new words",
        "No claims that need a source without giving one",
      ],
      out: "The finished text, then a short note on any important editorial choice.",
      q: "Questions about audience and tone",
    },
  },
};

const IMG_STYLE = {
  ar: (idea, tone) => `صورة: ${idea}

الكادر والتكوين: [زاوية الكاميرا]، [لقطة قريبة/متوسطة/واسعة]، قاعدة الأثلاث، مساحة فارغة للنص على [الجانب].
الإضاءة: [ضوء ناعم من الجانب / إضاءة طبيعية / إضاءة استوديو]، ظلال خفيفة، تباين متوسط.
الألوان: [اللوحة اللونية]، تصحيح لوني [دافئ/بارد].
الأسلوب: ${tone === "creative" ? "أسلوب فني جريء وتكوين غير تقليدي" : "أسلوب نظيف وحديث بجودة تجارية"}، تفاصيل حادة.
المزاج: [هادئ/حيوي/فاخر].
مواصفات تقنية: high detail, sharp focus, professional lighting, color graded, 8k --ar 4:5

Negative prompt: blur, noise, distorted shapes, extra objects, text, watermark, low resolution`,
  en: (idea, tone) => `Image: ${idea}

Composition: [camera angle], [close/medium/wide] shot, rule of thirds, negative space for text on the [side].
Lighting: [soft side light / natural light / studio light], gentle shadows, medium contrast.
Palette: [colour palette], [warm/cool] grade.
Style: ${tone === "creative" ? "bold artistic style with unconventional composition" : "clean modern style with commercial quality"}, crisp detail.
Mood: [calm / energetic / premium].
Technical: high detail, sharp focus, professional lighting, colour graded, 8k --ar 4:5

Negative prompt: blur, noise, distorted shapes, extra objects, text, watermark, low resolution`,
};

const VID_STYLE = {
  ar: (idea) => `فيديو: ${idea}

اللقطات:
١) لقطة افتتاحية تلفت النظر (٣ ثوانٍ)، [حركة كاميرا].
٢) لقطة متوسطة توضح الفكرة (٥ ثوانٍ)، [حركة كاميرا].
٣) لقطة تفصيلية قريبة (٣ ثوانٍ).
٤) لقطة ختامية بمساحة للنص (٤ ثوانٍ).

الكاميرا: [ثابتة/تتبع بطيء/دوران]، عدسة [٣٥/٥٠] مم، عمق ميدان [ضيق/واسع].
الإضاءة والألوان: [الوصف]، تصحيح لوني [دافئ/بارد].
الإيقاع: قطع سريع في أول ٣ ثوانٍ، ثم هدوء، موسيقى [النوع] تناسب الإيقاع.
النص على الشاشة: جملة قصيرة لكل مشهد.
المواصفات: ١٠٨٠×١٩٢٠، ٣٠ إطار/ثانية، ٩:١٦.

المطلوب: ستوري بورد في جدول (الوقت، اللقطة، الحركة، النص)، ثم وصف بصري جاهز لأداة توليد فيديو.`,
  en: (idea) => `Video: ${idea}

Shots:
1) Attention-grabbing opener (3s), [camera move].
2) Medium shot that explains the idea (5s), [camera move].
3) Close detail shot (3s).
4) End card with space for text (4s).

Camera: [locked off / slow tracking / orbit], [35/50]mm lens, [shallow/wide] depth of field.
Light and colour: [description], [warm/cool] grade.
Pacing: fast cuts in the first 3 seconds, then settle; [genre] music that matches the rhythm.
On-screen text: one short line per scene.
Specs: 1080x1920, 30fps, 9:16.

Deliver: a storyboard table (time, shot, camera move, text), then a visual description ready to paste into a video tool.`,
};

/* ---------- generation ---------- */

export function generate(idea, opts = {}) {
  const lang = opts.lang || "ar";
  const kind = opts.kind || "general";
  const level = opts.level || "standard";
  const tone = opts.tone || "pro";
  const clean = String(idea || "")
    .trim()
    .replace(/\s+/g, " ");
  const L = lang === "ar";

  if (kind === "image") return IMG_STYLE[lang](clean, tone);
  if (kind === "video") return VID_STYLE[lang](clean);

  const spec = (KIND_SPEC[kind] || KIND_SPEC.general)[lang];
  const toneLine = L
    ? `النبرة: ${TONE.ar[tone] || TONE.ar.pro}.`
    : `Tone: ${TONE.en[tone] || TONE.en.pro}.`;
  const n = level === "quick" ? 3 : level === "pro" ? 6 : 4;
  const reqs = spec.req.slice(0, n);

  const out = [];

  if (L) {
    out.push("# الدور");
    out.push(spec.role);
    out.push("");
    out.push("# السياق");
    out.push(`الفكرة كما وردت: «${clean}».`);
    out.push(
      "اعمل على أساسها مباشرة، ولو في تفصيلة غامضة افترض الأكثر منطقية واذكر افتراضك في سطر واحد.",
    );
    out.push("");
    out.push("# المهمة");
    out.push(taskLineAr(kind, clean));
    out.push("");
    out.push("# المتطلبات");
    reqs.forEach((r) => out.push(`- ${r}`));
    if (level === "pro") {
      out.push("- اذكر في الآخر أهم ٣ نقاط ضعف في الحل المقترح وإزاي أحسّنها");
      out.push("- اقترح نسخة ثانية أقصر أو أرخص لو أمكن");
    }
    out.push("");
    out.push("# القيود");
    spec.cons.forEach((c) => out.push(`- ${c}`));
    out.push(`- ${toneLine}`);
    if (level !== "quick")
      out.push(
        "- بلاش معلومات مخترعة؛ أي رقم أو اسم مش متأكد منه اكتبه بين أقواس مربعة",
      );
    out.push("");
    out.push("# شكل المخرجات");
    out.push(spec.out);
    if (level === "pro") {
      out.push("");
      out.push("# خطوات العمل");
      out.push("١) اقرأ الفكرة واستخرج الهدف الحقيقي منها في جملة.");
      out.push("٢) حدد الجمهور والاستخدام قبل ما تبدأ.");
      out.push("٣) نفّذ، ثم راجع المخرجات مقابل كل متطلب فوق.");
      out.push("٤) اكتب في الآخر أسئلة لو محتاج توضيح.");
    }
    out.push("");
    out.push(`# ${spec.q}`);
    out.push(
      "لو أي حاجة ناقصة، اكتب أسئلتك في آخر الرد (٣ أسئلة بالكتير) قبل ما تبدأ التنفيذ.",
    );
  } else {
    out.push("# Role");
    out.push(spec.role);
    out.push("");
    out.push("# Context");
    out.push(`The idea as given: "${clean}".`);
    out.push(
      "Work directly from it; where a detail is unclear, assume the most sensible reading and state the assumption in one line.",
    );
    out.push("");
    out.push("# Task");
    out.push(taskLineEn(kind, clean));
    out.push("");
    out.push("# Requirements");
    reqs.forEach((r) => out.push(`- ${r}`));
    if (level === "pro") {
      out.push(
        "- End with the three weakest points in your answer and how to improve them",
      );
      out.push("- Offer a shorter or cheaper alternative if one exists");
    }
    out.push("");
    out.push("# Constraints");
    spec.cons.forEach((c) => out.push(`- ${c}`));
    out.push(`- ${toneLine}`);
    if (level !== "quick")
      out.push(
        "- Never invent facts; put any unverified number or name in square brackets",
      );
    out.push("");
    out.push("# Output format");
    out.push(spec.out);
    if (level === "pro") {
      out.push("");
      out.push("# Working steps");
      out.push("1) Read the idea and state its real goal in one sentence.");
      out.push("2) Identify audience and use before starting.");
      out.push(
        "3) Produce the work, then check it against every requirement above.",
      );
      out.push("4) Close with questions if anything is unclear.");
    }
    out.push("");
    out.push(`# ${spec.q}`);
    out.push(
      "If something is missing, ask up to three questions at the end of your reply before executing.",
    );
  }

  return out
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function taskLineAr(kind, idea) {
  const map = {
    general: `نفّذ المهمة دي بالكامل: ${idea}`,
    web: `ابنِ الموقع/الصفحة دي بالكامل: ${idea}`,
    app: `صمّم وابنِ التطبيق ده: ${idea}`,
    marketing: `اكتب المحتوى التسويقي ده جاهزًا للنشر: ${idea}`,
    business: `اعمل خطة عملية للمشروع ده: ${idea}`,
    code: `اكتب الحل البرمجي ده كاملًا: ${idea}`,
    writing: `اكتب النص ده كاملًا: ${idea}`,
  };
  return map[kind] || map.general;
}
function taskLineEn(kind, idea) {
  const map = {
    general: `Carry out this task completely: ${idea}`,
    web: `Build this site or page in full: ${idea}`,
    app: `Design and build this app: ${idea}`,
    marketing: `Write this marketing content, ready to publish: ${idea}`,
    business: `Produce a working plan for this business: ${idea}`,
    code: `Write this solution in full: ${idea}`,
    writing: `Write this piece in full: ${idea}`,
  };
  return map[kind] || map.general;
}

/* ---------- analysis ---------- */

const RX = {
  role: /(^|\n)\s*(أنت|انت|تصرّف|تصرف|بصفتك|كونك|اعمل ك|تخيّل أنك)|you are|act as|as an? (senior|expert|professional)|imagine you/i,
  context:
    /السياق|الخلفية|الجمهور|المستخدم|الهدف|بناء على|context|background|audience|for (a|an|the) [a-z]+|given that|scenario/i,
  cons: /لا\s|بدون|ممنوع|حد أقصى|بحد أقصى|فقط|قيود|لازم|يجب|at most|at least|max(imum)?|min(imum)?|avoid|do not|don't|must|should|only|limit|no more than/i,
  format:
    /json|markdown|جدول|قائمة|نقاط|bullets?|table|format|output|schema|csv|html|بعناوين|صيغة|شكل المخرجات/i,
  examples: /مثال|أمثلة|مثل:|مثلاً|example|e\.g\.|for instance|sample/i,
  numbers: /\d/,
};

export function analyse(text, lang = "ar") {
  const t = String(text || "").trim();
  const words = t.split(/\s+/).filter(Boolean);
  const wc = words.length;
  const L = lang === "ar";

  const sentences = t
    .split(/[.!?؟\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const avgLen = sentences.length ? words.length / sentences.length : 0;

  const dims = [];
  const push = (key, label, value) =>
    dims.push({
      key,
      label,
      value: Math.max(0, Math.min(100, Math.round(value))),
    });

  // clarity: sentence length + presence of structure
  let clarity = 55;
  if (avgLen >= 6 && avgLen <= 22) clarity += 25;
  else if (avgLen > 22) clarity += 8;
  else clarity += 12;
  if (/[\n•\-*]/.test(t)) clarity += 10;
  if (wc > 25) clarity += 5;
  push("clarity", L ? "الوضوح" : "Clarity", clarity);

  push(
    "role",
    L ? "تحديد الدور" : "Role",
    RX.role.test(t) ? 95 : wc > 20 ? 30 : 10,
  );
  push(
    "context",
    L ? "السياق والجمهور" : "Context",
    RX.context.test(t) ? 90 : wc > 40 ? 35 : 15,
  );
  push("cons", L ? "القيود" : "Constraints", RX.cons.test(t) ? 88 : 12);
  push(
    "format",
    L ? "شكل المخرجات" : "Output format",
    RX.format.test(t) ? 90 : 10,
  );
  push("examples", L ? "أمثلة" : "Examples", RX.examples.test(t) ? 85 : 15);

  let spec = 20;
  if (wc > 20) spec += 25;
  if (wc > 60) spec += 20;
  if (RX.numbers.test(t)) spec += 20;
  if (/\[[^\]]{2,40}\]/.test(t)) spec += 15;
  push("specificity", L ? "التحديد" : "Specificity", spec);

  const W = {
    clarity: 0.18,
    role: 0.14,
    context: 0.16,
    cons: 0.2,
    format: 0.16,
    examples: 0.06,
    specificity: 0.1,
  };
  const score = dims.reduce((s, d) => s + d.value * W[d.key], 0);

  const gaps = dims.filter((d) => d.value < 60).map((d) => d.key);
  return { score: Math.round(score), dims, gaps, words: wc, chars: t.length };
}

/* ---------- improvement ---------- */

export function improve(text, opts = {}) {
  const src = String(text || "").trim();
  const lang = opts.lang || (/[\u0600-\u06FF]/.test(src) ? "ar" : "en");
  const L = lang === "ar";
  const a = analyse(src, lang);
  const wantFormat = opts.format !== false;
  const wantCons = opts.constraints !== false;
  const wantExample = !!opts.example;
  const shorten = !!opts.shorten;
  const isVisual =
    /--ar\b|negative prompt|النقاط السلبية|لقطة|shot|--v\b|midjourney|dall-?e/i.test(
      src,
    );

  let body = src;
  if (shorten) body = dedupe(src);

  const out = [];
  if (L) {
    out.push("# الدور");
    out.push(
      RX.role.test(body)
        ? "احتفظ بالدور المذكور في البرومبت الأصلي وزِد عليه: أنت خبير في المجال، وتجيب بمخرجات جاهزة للاستخدام."
        : "أنت خبير في المجال اللي يخدم المهمة، وتجيب بمخرجات جاهزة للاستخدام مباشرة، لا شرحًا نظريًا.",
    );
    out.push("");
    out.push("# المهمة الأصلية");
    out.push(body);
    out.push("");
    out.push("# السياق");
    out.push(
      RX.context.test(body)
        ? "السياق كما ورد في البرومبت الأصلي. أضف: الجمهور المستهدف، والغرض من المخرجات، ومستوى الخبرة المفترض في القارئ."
        : "الجمهور المستهدف: [الجمهور]. الغرض من المخرجات: [الغرض]. مستوى الخبرة المفترض: (مبتدئ / متوسط / متقدم).",
    );
    out.push("");
    out.push("# المتطلبات");
    out.push("- راجع إجابتك مقابل كل نقطة في المهمة الأصلية قبل التسليم");
    out.push("- اكتب محتوى حقيقيًا، مش وصفًا لما ستفعله");
    if (!/خطوة|steps|تدفق|flow/i.test(body))
      out.push("- رتّب الإجابة بترتيب منطقي واضح، وأهم نقطة في الأول");
    out.push("");
    if (wantCons || !RX.cons.test(body)) {
      out.push("# القيود");
      if (!RX.cons.test(body))
        out.push("- حد أقصى [عدد] كلمة، بدون مقدمات طويلة");
      out.push("- بدون مبالغات أو ادعاءات غير قابلة للتحقق");
      out.push("- أي رقم أو اسم مش متأكد منه، اكتبه بين أقواس مربعة");
      out.push("- نفس اللغة والنبرة المطلوبة في المهمة الأصلية");
      out.push("");
    }
    if (wantFormat || !RX.format.test(body)) {
      out.push("# شكل المخرجات");
      out.push(
        isVisual
          ? "برومبت بصري منظم: وصف المشهد، التكوين، الإضاءة، الألوان، الأسلوب، المواصفات التقنية، ثم Negative prompt."
          : "Markdown بعناوين قصيرة ونقاط. أهم نقطة في الأول، وملخص في ٣ نقاط في الآخر.",
      );
      out.push("");
    }
    if (wantExample) {
      out.push("# مثال");
      out.push(
        "اعرض مثالًا واحدًا قصيرًا يوضح المخرجات المطلوبة، وقول ليه ده مثال جيد.",
      );
      out.push("");
    }
    out.push("# معايير الجودة");
    out.push("- إجابة تستخدم فورًا بدون تعديل");
    out.push("- مفيش حشو ولا تكرار");
    out.push("- لو محتاج معلومة ناقصة، اكتب أسئلتك في آخر الرد (٣ بالكتير)");
  } else {
    out.push("# Role");
    out.push(
      RX.role.test(body)
        ? "Keep the role named in the original prompt and sharpen it: you are an expert in the field, answering with usable output."
        : "You are an expert in whatever this task needs, and you answer with usable output rather than theory.",
    );
    out.push("");
    out.push("# Original task");
    out.push(body);
    out.push("");
    out.push("# Context");
    out.push(
      RX.context.test(body)
        ? "Context as given in the original prompt. Add: target audience, the purpose of the output, and the reader's assumed level."
        : "Target audience: [audience]. Purpose of the output: [purpose]. Assumed level: (beginner / intermediate / advanced).",
    );
    out.push("");
    out.push("# Requirements");
    out.push(
      "- Check your answer against every point in the original task before returning it",
    );
    out.push(
      "- Write the actual content, not a description of what you would do",
    );
    if (!/step|flow/i.test(body))
      out.push("- Order the answer logically, most important point first");
    out.push("");
    if (wantCons || !RX.cons.test(body)) {
      out.push("# Constraints");
      if (!RX.cons.test(body))
        out.push("- Maximum [number] words, no long preamble");
      out.push("- No exaggeration or unverifiable claims");
      out.push("- Put any unverified number or name in square brackets");
      out.push("- Keep the language and tone the original task asks for");
      out.push("");
    }
    if (wantFormat || !RX.format.test(body)) {
      out.push("# Output format");
      out.push(
        isVisual
          ? "A structured visual prompt: scene, composition, lighting, colour, style, technical specs, then a negative prompt."
          : "Markdown with short headings and bullets. Most important point first, three-line summary at the end.",
      );
      out.push("");
    }
    if (wantExample) {
      out.push("# Example");
      out.push(
        "Show one short example of the expected output and say why it is a good example.",
      );
      out.push("");
    }
    out.push("# Quality bar");
    out.push("- Usable as-is, without editing");
    out.push("- No padding, no repetition");
    out.push(
      "- If information is missing, ask up to three questions at the end",
    );
  }

  return {
    text: out
      .join("\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim(),
    analysis: a,
    lang,
  };
}

function dedupe(text) {
  const seen = new Set();
  return text
    .split(/\n+/)
    .filter((line) => {
      const k = line.trim().toLowerCase().replace(/\s+/g, " ");
      if (!k) return false;
      if (seen.has(k)) return false;
      seen.add(k);
      return true;
    })
    .join("\n");
}

/* ---------- variables ---------- */

export function extractVars(text) {
  const out = [];
  const rx = /\[([^\]\n]{2,40})\]/g;
  let m;
  while ((m = rx.exec(String(text || ""))) !== null) {
    const v = m[1].trim();
    if (!out.includes(v)) out.push(v);
  }
  return out.slice(0, 12);
}

export function fillVars(text, map) {
  return String(text || "").replace(/\[([^\]\n]{2,40})\]/g, (full, key) => {
    const v = map[key.trim()];
    return v && v.trim() ? v.trim() : full;
  });
}

/* ---------- misc ---------- */

export function titleFrom(text, lang = "ar") {
  const lines = String(text || "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const isHead = (l) => /^#+\s/.test(l);
  const heads =
    lang === "ar"
      ? ["المهمة", "المهمة الأصلية", "فكرة"]
      : ["Task", "Original task"];
  for (const h of heads) {
    const i = lines.findIndex(
      (l) =>
        isHead(l) &&
        l
          .replace(/^#+\s*/, "")
          .trim()
          .startsWith(h),
    );
    if (i >= 0) {
      const next = lines.slice(i + 1).find((l) => !isHead(l));
      if (next) return cut(next);
    }
  }
  const plain = lines.find((l) => !isHead(l)) || lines[0] || "";
  return (
    cut(plain) || (lang === "ar" ? "برومبت بدون عنوان" : "Untitled prompt")
  );
}

function cut(s) {
  const clean = String(s)
    .replace(/^[-•*]\s*/, "")
    .trim();
  return clean.length > 68 ? clean.slice(0, 68) + "…" : clean;
}

export function counts(text) {
  const t = String(text || "");
  return { words: t.split(/\s+/).filter(Boolean).length, chars: t.length };
}

export const ASPECTS = ["1:1", "4:5", "3:4", "16:9", "9:16", "21:9"];
