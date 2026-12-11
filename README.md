# Prompt Studio

A bilingual prompt engineering workspace: describe an idea and get a structured prompt back, browse a template library across nine categories, score and rebuild prompts you already use, and keep the ones that work.

Arabic first with full RTL, English one tap away. It runs with **no API key and no build step**.

- **Live site:** https://prompt-studio-y2f.pages.dev
- **Android app:** https://prompt-studio-y2f.pages.dev/prompt-studio-1.0.apk

![Prompt Studio generator](docs/generator.png)

## Features

**Generator.** Write an idea in one line, pick a prompt type (general text, website, app, image, video, marketing, business, code, writing), a depth and a tone. The engine returns a structured prompt: role, context, task, requirements, constraints and output format. Image and video types switch to a visual-prompt shape with composition, lighting, palette, camera notes, technical tags and a negative prompt.

**45 templates in 9 categories.** Web development, apps, image generation, video generation, marketing, business, industries (restaurant, real estate, clinic, education, retail), writing and learning, code and data. Every template exists in Arabic and English. Search, filter by category, preview, copy, favourite, or open one in the editor.

**Prompt improvement.** Paste a prompt you already use. It is scored out of 100 across seven dimensions (clarity, role, context, constraints, output format, examples, specificity), the missing pieces are named, and a rebuilt version is produced. You can ask for an output format, explicit constraints, an example, or a trimmed version.

**Editor.** Write or edit a prompt, and every `[variable]` in the text becomes a fill-in field. Live word and character counts.

**Library.** Favourites and history (last 100 prompts), searchable, reopenable in the editor.

**Export.** Copy with one tap, or export as `.md`, `.txt` or `.json`. Settings can export a full JSON backup of favourites and history.

**Interface.** Arabic and English with automatic direction switching, dark and light themes, responsive down to small phones, keyboard shortcuts (`Ctrl/Cmd + Enter` to generate, `/` to search templates).

![Templates](docs/templates.png)

## No API key required

Every feature above runs entirely in the browser on a local rules engine (`assets/js/engine.js`). Nothing is sent anywhere, and nothing is faked: there is no pretend "AI" call behind the buttons.

## Where an API key would go

Settings has a provider preset (OpenAI, OpenRouter, Groq, or any OpenAI-compatible base URL), a model field and a key field. The key is stored in that browser's `localStorage` only and is sent only to the endpoint you type. With a key:

- a **Generate with AI** button appears next to the local one,
- **Improve** can rewrite with the model instead of the local engine.

The integration lives in one place: `assets/js/ai.js`.

## Run it locally

No dependencies, no build step. Any static server works:

```bash
python3 -m http.server 8080
# open http://localhost:8080
```

The app uses native ES modules, so it needs to be served over HTTP rather than opened from the file system.

## Project structure

```
index.html              app shell: views, icons, modals
assets/css/styles.css   design system, dark and light themes, RTL
assets/js/app.js        UI wiring, storage, routing
assets/js/engine.js     local generation, analysis and improvement engine
assets/js/templates.js  bilingual template library (45 templates, 9 categories)
assets/js/i18n.js       interface strings, Arabic and English
assets/js/ai.js         optional OpenAI-compatible adapter
android/                WebView wrapper source and build script
docs/                   screenshots
```

## Android wrapper

`android/` holds the source of the published APK: a single `Activity` with a `WebView` that loads a bundled offline copy of the site from `assets/www`, plus a small JavaScript bridge so exports land in the phone's Downloads folder. It is built with the Android SDK build tools directly, without Gradle. See `android/README.md`.

![Mobile](docs/mobile.png)

## Notes

- The interface is Arabic-first because that is who it was built for; the English mode is complete, not a partial translation.
- No analytics, no tracking, no third-party scripts. The only external request is Google Fonts on the web build; the Android build embeds the fonts instead.
- The signing keystore for the Android app is not in this repository and never will be.

---

## بالعربي

**Prompt Studio** مساحة عمل لهندسة البرومبتات بالعربي والإنجليزي: تكتب فكرة بسيطة، ويطلع لك برومبت منظم فيه الدور والسياق والمهمة والمتطلبات والقيود وشكل المخرجات.

- **الموقع:** https://prompt-studio-y2f.pages.dev
- **تطبيق أندرويد:** https://prompt-studio-y2f.pages.dev/prompt-studio-1.0.apk

**المزايا:** مولّد برومبتات بتسعة أنواع وثلاثة مستويات، مكتبة ٤٥ قالبًا في تسعة مجالات، تحسين البرومبت بدرجة من ١٠٠ وسبعة معايير، محرر يدعم المتغيرات `[ ]`، مفضلة وسجل، نسخ وتصدير `md` و`txt` و`json`، وضع ليلي ونهاري، عربي RTL أولًا مع تبديل إنجليزي كامل.

**بدون مفتاح API:** كل ما سبق يعمل بالمحرك المحلي داخل المتصفح. ومفتاح أي مزود متوافق مع OpenAI يُضاف اختياريًا من الإعدادات ويُخزن في المتصفح فقط، ويضيف زر «ولّد بالذكاء الاصطناعي» وتحسينًا بالـ AI.
