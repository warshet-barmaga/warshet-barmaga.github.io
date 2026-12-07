# ورشة البرمجة — الموقع التعليمي | Warshet Barmaga site

الموقع التعليمي لورشة البرمجة: DevOps وDevSecOps من الصفر، بالعربي، ومجاني.

- **الرابط:** https://warshet-barmaga.github.io
- **البناء:** Astro + Tailwind CSS، صفحات ثابتة تُنشر على GitHub Pages عبر GitHub Actions.

## التشغيل محليًا

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # ينتج مجلد dist/
npm run preview
```

## الهيكل

```
src/
├── components/   Header, Footer, LanguageSwitcher, ModuleCard, LessonCard, VideoEmbed
├── content/      lessons/ar/**/*.md  (الدرس = ملف Markdown + frontmatter)
├── data/         modules.ts (14 موديول + 146 درس + حالاتها + نصوص الواجهة)
├── layouts/      BaseLayout.astro
├── pages/        index.astro, [lang]/index.astro, [lang]/[page].astro,
│                 [lang]/modules/[slug].astro, [lang]/lessons/[slug].astro
└── styles/       global.css (ألوان الهوية والخطوط)
```

## اللغات

- العربية على `/ar/` والإنجليزية على `/en/`.
- `<html lang dir>` بيتغيّر حسب اللغة، ومفتاح اللغة بينقل للنسخة المقابلة.
- الدروس دلوقتي بالعربي فقط؛ ومفيش صفحات إنجليزية فاضية للدروس لحد ما الترجمة تتعمل.

## إضافة درس

1. أنشئ ملف في `src/content/lessons/ar/module-XX/lesson-YY.md`.
2. اكتب الـ frontmatter: `title, module, lesson, slug, language, status, duration, description` (و`youtubeId` و`githubUrl` لما يتوفرا).
3. حدّث عنوان الدرس وحالته في `src/data/modules.ts` لو الدرس من Module 0.
4. `status: published` بس هو اللي بيعمل صفحة؛ `draft` و`planned` مابيظهرولهم صفحات.

## النشر

`.github/workflows/deploy.yml` بيبني الموقع وينشره على GitHub Pages مع كل push على `main`.
مصدر النشر في إعدادات المستودع لازم يكون **GitHub Actions**.

## ملاحظات

- مفيش أسرار ولا مفاتيح في المستودع، ولا Backend ولا قاعدة بيانات في V1.
