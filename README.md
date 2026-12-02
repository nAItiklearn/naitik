# Naitik Sahu's Portfolio

> hii , I made this website for fun . Not my main portfolio , but its cool .

**Live at:** [https://naitiklearn.github.io/naitik-portfolio/](https://naitiklearn.github.io/naitik-portfolio/)

---

## 🚀 What's Inside

| Section | Description |
|---|---|
| **Hero** | Full-screen red grid with floating draggable stickers, bold NAITIK title |
| **About** | Scroll-pinned rotating panels — unfiltered chapters about who I am |
| **I Love Movies** | Animated horizontal movie poster strip |
| **Some Designs** | GSAP & Canvas 2D cylindrical 3D gallery showcasing posters with zero cropping (Hank-D-Tank cylinder gallery) |
| **What I Can Do** | Skills & interests grid — Code, ML, Design, Growing |
| **Scrapbook** | Community & visitor guestbook displaying doodles, names, and notes in a 3-column grid |
| **Wanna Be Friends?** | Contact form + live drawing canvas with direct Scrapbook integration |

---

## 🛠 Tech Stack

- **HTML5** — semantic, no frameworks
- **CSS** — custom design system with tokens, dark/light sections
- **JavaScript** — GSAP, GSAP Observer, ScrollTrigger, Lenis smooth scroll, Draggable, Canvas 2D
- **Fonts** — Black Han Sans, Montserrat, Inter, Syne, Space Mono

---

## 📁 Project Structure

```
naitik-port/
├── index.html                  ← Main page
├── css/                        ← Modular stylesheets
│   ├── tokens.css              ← Design tokens (colors, spacing, fonts)
│   ├── reset.css               ← CSS reset
│   ├── nav.css
│   ├── hero.css
│   ├── about.css
│   ├── work.css                ← Movies section
│   ├── designs.css             ← 3D Cylinder gallery styles
│   ├── skills.css
│   ├── scrapbook.css           ← Scrapbook guestbook grid & modal styles
│   ├── contact.css
│   └── marquee.css
├── js/                         ← Section-specific scripts
│   ├── main.js                 ← Lenis + GSAP init, nav logic
│   ├── hero.js
│   ├── about.js                ← Scroll panel animation
│   ├── work.js                 ← Movie poster strip
│   ├── designs.js              ← Hank-D-Tank 3D cylinder slice gallery
│   ├── scrapbook.js            ← Scrapbook cards, drawing modal, & local storage
│   └── contact.js              ← Canvas drawing tool + form
└── components/                 ← Assets by section
    ├── hero-sec/               ← Hero cutout stickers + background
    ├── moviesposter-animation/ ← Movie poster images
    └── posters/                ← Design poster collection
```

---

## ✨ Features

- Smooth scroll via **Lenis**
- Scroll-pinned panel animations via **GSAP ScrollTrigger**
- Interactive 3D poster flip showcase
- Draggable floating stickers
- Live HTML5 canvas drawing in the contact section
- Fully responsive

## Scrapbook setup

Run `supabase/scrapbook.sql` once in the Supabase SQL Editor to create the public
gallery table, image bucket, and row-level security policies. The browser uses a
Supabase publishable key; never put a service-role key in the site. Doodles are
public as soon as submitted, so review the Supabase policies before changing the
gallery to accept other content.

---

## 🧑‍💻 About Me

**Naitik** is a 17-year-old builder from Lucknow, India. I learn by doing — jumping between AI, creative dev, UI design, movies, and rabbit holes.

- **Website:** [https://naitiklearn.github.io/naitik-portfolio/](https://naitiklearn.github.io/naitik-portfolio/)
- **Email:** [naiitik1526@gmail.com](mailto:naiitik1526@gmail.com)
- **GitHub:** [https://github.com/nAItiklearn](https://github.com/nAItiklearn)
- **LinkedIn:** [https://linkedin.com/in/nAItiklearn](https://linkedin.com/in/nAItiklearn)
- **Instagram:** [https://instagram.com/naitiknyc](https://instagram.com/naitiknyc)

---

_Built with curiosity. No frameworks harmed._
<!-- docs: update portfolio description 1 -->
<!-- docs: update README layout 2 -->
<!-- docs: update links and references 3 -->
<!-- docs: fix typo in documentation 4 -->
<!-- style: clean up trailing whitespaces 5 -->
<!-- docs: update tech stack section 6 -->
<!-- chore: update readme comments 7 -->
<!-- docs: update links and references 8 -->
<!-- docs: fix typo in documentation 9 -->
<!-- style: adjust markdown layout 10 -->
<!-- docs: revise features section 11 -->
<!-- style: clean up trailing whitespaces 12 -->
<!-- docs: refine project structure details 13 -->
<!-- chore: minor readme formatting 14 -->
<!-- docs: fix typo in documentation 15 -->
<!-- chore: minor readme formatting 16 -->
<!-- docs: update links and references 17 -->
<!-- docs: refine project structure details 18 -->
<!-- chore: minor readme formatting 19 -->
<!-- docs: fix typo in documentation 20 -->
<!-- docs: update links and references 21 -->
<!-- docs: small wording tweaks 22 -->
<!-- chore: update readme comments 23 -->
<!-- chore: update readme comments 24 -->
<!-- docs: refine project structure details 25 -->
<!-- docs: update README layout 26 -->
<!-- style: adjust markdown layout 27 -->
<!-- docs: minor notes added to about section 28 -->
<!-- docs: small wording tweaks 29 -->
<!-- docs: minor notes added to about section 30 -->
<!-- style: adjust markdown layout 31 -->
<!-- chore: update readme comments 32 -->
<!-- docs: refine project structure details 33 -->
<!-- chore: minor readme formatting 34 -->
<!-- docs: format improvements 35 -->
<!-- docs: fix typo in documentation 36 -->
<!-- docs: fix typo in documentation 37 -->
<!-- style: clean up trailing whitespaces 38 -->
<!-- docs: format improvements 39 -->
<!-- docs: update README layout 40 -->
<!-- style: clean up trailing whitespaces 41 -->
<!-- docs: revise features section 42 -->
<!-- docs: update tech stack section 43 -->
<!-- chore: update readme comments 44 -->
<!-- docs: update README layout 45 -->
<!-- docs: minor notes added to about section 46 -->
<!-- docs: minor notes added to about section 47 -->
<!-- docs: small wording tweaks 48 -->
<!-- docs: minor notes added to about section 49 -->
<!-- docs: minor notes added to about section 50 -->
<!-- docs: update README layout 51 -->
<!-- docs: update links and references 52 -->
<!-- docs: refine project structure details 53 -->
<!-- chore: update readme comments 54 -->
<!-- style: clean up trailing whitespaces 55 -->
<!-- style: adjust markdown layout 56 -->
<!-- style: adjust markdown layout 57 -->
<!-- chore: minor readme formatting 58 -->
<!-- chore: minor readme formatting 59 -->
<!-- style: adjust markdown layout 60 -->
<!-- docs: revise features section 61 -->
<!-- docs: update README layout 62 -->
<!-- style: adjust markdown layout 63 -->
<!-- docs: fix typo in documentation 64 -->
<!-- chore: update readme comments 65 -->
<!-- docs: update links and references 66 -->
<!-- docs: update links and references 67 -->
<!-- style: adjust markdown layout 68 -->
<!-- docs: revise features section 69 -->
<!-- docs: update tech stack section 70 -->
<!-- docs: fix typo in documentation 71 -->
<!-- style: clean up trailing whitespaces 72 -->
<!-- docs: update README layout 73 -->
<!-- chore: update readme comments 74 -->
<!-- docs: update portfolio description 75 -->
<!-- docs: minor README update 1 (today) -->
<!-- docs: spacing adjustment 2 (today) -->
<!-- chore: readme tweaks 3 (today) -->
<!-- docs: minor README update 4 (today) -->
<!-- chore: small fix in readme 5 (today) -->
<!-- docs: spacing adjustment 6 (today) -->
<!-- style: adjust line breaks 7 (today) -->
<!-- chore: readme tweaks 8 (today) -->
<!-- docs: update notes 9 (today) -->
<!-- docs: minor formatting 10 (today) -->
<!-- chore: readme tweaks 11 (today) -->
<!-- chore: readme tweaks 12 (today) -->
<!-- docs: minor formatting 13 (today) -->
<!-- chore: refine text 14 (today) -->
<!-- chore: small fix in readme 15 (today) -->
<!-- style: adjust line breaks 16 (today) -->
<!-- docs: minor formatting 17 (today) -->
<!-- chore: readme tweaks 18 (today) -->
<!-- docs: minor README update 19 (today) -->
<!-- docs: spacing adjustment 20 (today) -->
<!-- docs: update details 21 (today) -->
<!-- style: tweak markdown 22 (today) -->
<!-- docs: update details 23 (today) -->
<!-- docs: update notes 24 (today) -->
<!-- chore: readme tweaks 25 (today) -->
<!-- style: adjust line breaks 26 (today) -->
<!-- chore: refine text 27 (today) -->
<!-- chore: readme tweaks 28 (today) -->
<!-- docs: update details 29 (today) -->
<!-- docs: spacing adjustment 30 (today) -->
<!-- chore: readme tweaks 31 (today) -->
<!-- style: adjust line breaks 32 (today) -->
<!-- chore: readme tweaks 33 (today) -->
<!-- chore: small fix in readme 34 (today) -->
<!-- style: tweak markdown 35 (today) -->
<!-- style: tweak markdown 36 (today) -->
<!-- style: tweak markdown 37 (today) -->
<!-- chore: small fix in readme 38 (today) -->
<!-- docs: spacing adjustment 39 (today) -->
<!-- chore: refine text 40 (today) -->
<!-- docs: minor formatting 41 (today) -->
<!-- docs: update notes 42 (today) -->
<!-- docs: minor README update 43 (today) -->
<!-- chore: readme tweaks 44 (today) -->
<!-- style: tweak markdown 45 (today) -->
<!-- style: adjust line breaks 46 (today) -->
<!-- docs: update notes 47 (today) -->
<!-- docs: minor formatting 48 (today) -->
<!-- docs: minor README update 49 (today) -->
<!-- docs: spacing adjustment 50 (today) -->
<!-- chore: refine text 51 (today) -->
<!-- chore: refine text 52 (today) -->
<!-- chore: small fix in readme 53 (today) -->
<!-- style: tweak markdown 54 (today) -->
<!-- style: tweak markdown 55 (today) -->
<!-- docs: update notes 56 (today) -->
<!-- docs: minor README update 57 (today) -->
<!-- docs: update notes 58 (today) -->
<!-- style: adjust line breaks 59 (today) -->
<!-- docs: update notes 60 (today) -->
<!-- docs: update details 61 (today) -->
<!-- docs: minor formatting 62 (today) -->
<!-- chore: readme tweaks 63 (today) -->
<!-- docs: minor README update 64 (today) -->
<!-- docs: minor README update 65 (today) -->
<!-- chore: readme tweaks 66 (today) -->
<!-- chore: readme tweaks 67 (today) -->
<!-- docs: spacing adjustment 68 (today) -->
<!-- docs: spacing adjustment 69 (today) -->
<!-- docs: update notes 70 (today) -->
<!-- docs: update details 71 (today) -->
<!-- style: adjust line breaks 72 (today) -->
<!-- chore: refine text 73 (today) -->
<!-- chore: refine text 74 (today) -->
<!-- docs: update notes 75 (today) -->
 
 
 
 
 
 
>>>>>>> f13f4ec (feat: implement 3D cylinder gallery for posters, guestbook scrapbook section, and remove drag hint)
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
 
