# Sarvarbek Berdiyev — Portfolio

React + TypeScript + Vite portfolio, Feature-Sliced Design (FSD) arxitekturasida,
light/dark tema va ingliz/rus tili qo'llab-quvvatlash bilan.

## Ishga tushirish

```bash
npm install
npm run dev
```

http://localhost:5173 da oching.

## Production build

```bash
npm run build
```

Natija `dist/` papkasida — Netlify, Vercel, GitHub Pages'ga shu papkani deploy qilasiz.

## Arxitektura (FSD)

```
src/
  app/            — provayderlar (theme, i18n), global CSS, App.tsx
  pages/home/     — bosh sahifa, faqat widget'larni yig'adi
  widgets/        — mustaqil blok'lar: header, hero, experience-section,
                     projects-section, skills-section, education-section, footer
                     (har birida o'z ui/ va co-located .css fayli)
  features/       — foydalanuvchi interaktsiyalari: theme-toggle, language-switch
  entities/       — tarjima qilinmaydigan sof ma'lumot: kompaniya nomlari,
                     texnologiyalar, linklar, sanalar (experience, project, skill, education)
  shared/
    lib/i18n/     — I18nProvider, useI18n() hook
    lib/theme/    — ThemeProvider, useTheme() hook
    config/i18n/  — en.ts va ru.ts lug'atlari (barcha tarjima matni shu yerda)
```

Qoida: har bir slice faqat o'zidan quyi qatlamdan import qiladi
(`widgets` → `entities`/`shared`, lekin aksincha yo'q). Har bir slice'ning
tashqi API'si — `index.ts` fayli.

## Yangi til qo'shish

`src/shared/config/i18n/` ichida yangi fayl yarating (masalan `uz.ts`),
`Dictionary` interfeysini to'liq to'ldiring, so'ng `shared/lib/i18n/context.tsx`
dagi `dictionaries` obyektiga qo'shing va `LanguageSwitch.tsx` dagi `LOCALES`
massiviga tilni qo'shing.

## Tekshirib chiqish kerak bo'lgan joylar

- `entities/project/model/data.ts` — "Task Manager Bot" va "Portfolio Website"
  loyihalarining `demo` linklari hozircha `#` — haqiqiy URL qo'ying.
- GitHub linklar profilga (`github.com/berdiyevs`) ishora qiladi — har loyiha
  uchun alohida repo kerak bo'lsa, shu faylda o'zgartiring.
