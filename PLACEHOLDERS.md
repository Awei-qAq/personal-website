# Placeholder replacement guide

Everything listed below is temporary. Swap in your own copy and photographs before publishing.

## Brand & contact

| Location | Current placeholder | Replace with |
| --- | --- | --- |
| `lib/site.ts` → `name` | `Wei Chen` | Your name / studio name |
| `lib/site.ts` → `email` | `hello@weichen.studio` | Your real email |
| `lib/site.ts` → `tagline`, `intro`, `about` | Sample biography | Your introduction |
| `lib/site.ts` → `pricing` | Sample packages & RMB prices | Your packages and rates |

The email appears in the header (mobile), hero CTA, pricing inquire buttons, contact section, and footer — all driven from `site.email`.

## Images

| File | Used on | Suggested replacement |
| --- | --- | --- |
| `public/images/hero.jpg` | Full-bleed hero | Signature image that represents your voice |
| `public/images/about.jpg` | Introduction portrait | A portrait of you (or a quiet self-referential frame) |
| `public/images/portrait-1.jpg` | Work grid | Portrait from your archive |
| `public/images/portrait-2.jpg` | Work grid | Portrait from your archive |
| `public/images/landscape-1.jpg` | Work grid | Landscape / environment frame |
| `public/images/landscape-2.jpg` | Work grid | Landscape / environment frame |
| `public/images/street-1.jpg` | Work grid | Street / documentary frame |
| `public/images/detail-1.jpg` | Work grid | Detail / still-life / process frame |

Titles and categories for each work item live in `lib/site.ts` → `works` (`title`, `category`, `alt`). Update those when you swap files.

Keep filenames the same, or update both the file path in `works` / page usage and this list.
