/* Prompt Studio, optional AI layer.
 Every feature works without a key. This module is the single place a key plugs in:
 OpenAI-compatible /chat/completions endpoints. The key lives in this browser only. */

const LS_KEY = "ps.ai.v1";

export const PRESETS = [
  {
    id: "openai",
    name: "OpenAI",
    base: "https://api.openai.com/v1",
    model: "gpt-4o-mini",
  },
  {
    id: "openrouter",
    name: "OpenRouter",
    base: "https://openrouter.ai/api/v1",
    model: "openai/gpt-4o-mini",
  },
  {
    id: "groq",
    name: "Groq",
    base: "https://api.groq.com/openai/v1",
    model: "llama-3.3-70b-versatile",
  },
  { id: "custom", name: "مخصص / Custom", base: "", model: "" },
];

export const AI = {
  cfg: { preset: "openai", base: "", model: "", key: "" },

  load() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) this.cfg = { ...this.cfg, ...JSON.parse(raw) };
    } catch (e) {
      /* ignore corrupt config */
    }
    return this.cfg;
  },

  save(patch) {
    this.cfg = { ...this.cfg, ...patch };
    localStorage.setItem(LS_KEY, JSON.stringify(this.cfg));
    return this.cfg;
  },

  clear() {
    this.cfg = { preset: "openai", base: "", model: "", key: "" };
    localStorage.removeItem(LS_KEY);
  },

  get ready() {
    return !!(this.cfg.key && this.cfg.key.trim().length > 8);
  },

  get baseUrl() {
    const b = (this.cfg.base || "").trim().replace(/\/+$/, "");
    if (b) return b;
    const p = PRESETS.find((x) => x.id === this.cfg.preset) || PRESETS[0];
    return p.base.replace(/\/+$/, "");
  },

  get model() {
    const m = (this.cfg.model || "").trim();
    if (m) return m;
    const p = PRESETS.find((x) => x.id === this.cfg.preset) || PRESETS[0];
    return p.model;
  },

  async chat(messages, { temperature = 0.7, maxTokens = 1400 } = {}) {
    if (!this.ready) throw new Error("no-key");
    const url = `${this.baseUrl}/chat/completions`;
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${this.cfg.key.trim()}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages,
        temperature,
        max_tokens: maxTokens,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data?.error?.message || `${res.status} ${res.statusText}`;
      throw new Error(msg);
    }
    const text = data?.choices?.[0]?.message?.content;
    if (!text) throw new Error("empty-response");
    return text.trim();
  },

  async generatePrompt(
    idea,
    { kind = "general", lang = "ar", level = "standard", tone = "pro" } = {},
  ) {
    const L = lang === "ar";
    const sys = L
      ? `أنت مهندس برومبتات محترف. مهمتك: تحويل فكرة المستخدم إلى برومبت واحد جاهز للاستخدام في أفضل نماذج الذكاء الاصطناعي.
القواعد:
- اكتب البرومبت نفسه فقط، بدون أي شرح قبله أو بعده.
- استخدم هيكلًا واضحًا بعناوين: الدور، السياق، المهمة، المتطلبات، القيود، شكل المخرجات.
- اجعل كل تعليمة محددة وقابلة للتنفيذ، بدون حشو.
- حط المتغيرات اللي لازم المستخدم يملأها بين [أقواس مربعة].
- اكتب بالعربية الفصحى المبسطة.
- الطول المناسب: ${level === "quick" ? "قصير جدًا (أقل من ١٢٠ كلمة)" : level === "pro" ? "مفصل (٢٥٠–٤٠٠ كلمة)" : "متوسط (١٥٠–٢٥٠ كلمة)"}.
- نوع البرومبت المطلوب: ${kind}. النبرة: ${tone}.`
      : `You are a professional prompt engineer. Turn the user's idea into one ready-to-use prompt for a top AI model.
Rules:
- Output the prompt only, with no preface or commentary.
- Use clear sections: Role, Context, Task, Requirements, Constraints, Output format.
- Every instruction must be specific and actionable, with no filler.
- Wrap values the user must fill in square [brackets].
- Target length: ${level === "quick" ? "very short (under 120 words)" : level === "pro" ? "detailed (250-400 words)" : "medium (150-250 words)"}.
- Prompt type: ${kind}. Tone: ${tone}.`;

    return this.chat(
      [
        { role: "system", content: sys },
        { role: "user", content: idea },
      ],
      { temperature: 0.75 },
    );
  },

  async improvePrompt(
    text,
    {
      lang = "ar",
      format = true,
      constraints = true,
      example = false,
      shorten = false,
    } = {},
  ) {
    const L = lang === "ar";
    const sys = L
      ? `أنت مهندس برومبتات خبير. مهمتك: إعادة كتابة البرومبت المرفق ليصبح أقوى وأدق.
القواعد:
- اخرج البرومبت المحسّن فقط، بدون شرح أو مقدمات.
- حافظ على هدف المستخدم ونبرته، ولا تغيّر المطلوب.
- ${format ? "أضف قسم شكل المخرجات بشكل صريح." : ""}
- ${constraints ? "أضف قيودًا واضحة وقابلة للتحقق." : ""}
- ${example ? "أضف مثالًا قصيرًا واحدًا." : ""}
- ${shorten ? "اختصر التكرار واحذف أي حشو." : ""}
- استخدم عناوين واضحة، وحط المتغيرات بين [أقواس].`
      : `You are an expert prompt engineer. Rewrite the attached prompt to be stronger and more precise.
Rules:
- Output only the improved prompt, no explanation.
- Keep the user's goal and tone; do not change what is being asked.
- ${format ? "Add an explicit output-format section." : ""}
- ${constraints ? "Add clear, checkable constraints." : ""}
- ${example ? "Add one short example." : ""}
- ${shorten ? "Remove repetition and cut padding." : ""}
- Use clear sections and wrap variables in [brackets].`;

    return this.chat(
      [
        { role: "system", content: sys },
        { role: "user", content: text },
      ],
      { temperature: 0.5 },
    );
  },

  async test() {
    return this.chat([{ role: "user", content: "Reply with exactly: OK" }], {
      maxTokens: 8,
      temperature: 0,
    });
  },
};
