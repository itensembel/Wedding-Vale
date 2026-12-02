# Wedding-Vale

Marketing site for WeddingVale, luxury wedding planners. Next.js (App Router) with a persistent
three.js world, GSAP scroll choreography and Lenis smooth scrolling.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Deploy on Vercel with the default Next.js preset.

### Environment variables (Vercel → Settings → Environment Variables)

| Key | Value |
| --- | --- |
| `BLOG_API_URL` | `https://admin.weddingvale.in` (this is also the default if unset) |
| `REVALIDATE_SECRET` | same random string as on the admin project, so new posts show instantly |

## Structure

```
public/
  brand/          logo variants (gold, white, wine)
  images/         wedding photography and silk textures
src/
  app/            layout, page, global styles, icons
  components/
    three/        PetalWorld canvas, petal shader, formations, gold rings
    sections/     one component + CSS module per page section
    layout/       header, footer, curtain intro, WhatsApp button
    art/          animated SVG illustrations (couple, ritual art)
    providers/    smooth scroll, tone sync, client-only experience
    ui/           icons
  lib/            site content, WhatsApp helpers, GSAP hook, shared scene state
```

## How the 3D world works

A single fixed canvas renders instanced rose petals. Every petal stores a target position for six
formations (vale, rain, garlands, seven orbits, bokeh, heart). Each section declares the formation
it wants with `data-formation`, and the shader morphs between them as you scroll. Ritual panels
also tint the petals (`scene.ritual`), and `data-tone` on a section changes the page colour.

## Blog

`/blog` and `/blog/<slug>` show posts written in the admin portal
([Wedding-Vale-admin](https://github.com/itensembel/Wedding-Vale-admin)). Posts and images are stored on
Cloudinary; this site reads them from `BLOG_API_URL/api/public/posts`, caches them for 60 seconds,
and refreshes at once when the admin calls `POST /api/revalidate`. Cover images are always shown whole
(`object-fit: contain`, Cloudinary `c_limit`), never cropped or zoomed.

## Content

All copy, rituals, services, packages and the phone number live in `src/lib/site.ts`.
The enquiry form sends nothing to a server: it composes a WhatsApp message to the brand number.
