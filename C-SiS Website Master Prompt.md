# MASTER PROMPT: Redesign of the C-SiS, CUSAT website

## 1. Your role and goal
Act as a senior UI/UX designer and front-end developer. Completely redesign and build the website of the Centre for Science in Society (C-SiS), Cochin University of Science and Technology (CUSAT), Kochi, Kerala.

Current site (use it for content, logo and photos only, not for design): https://c-sis.cusat.ac.in/

C-SiS was started in 1991 to popularise science and technology, especially among children. The new site must feel like visiting a science centre: curious, hands-on and welcoming, while staying credible as a university centre.

Audiences, in priority order:
1. School teachers and heads planning a visit or training
2. Parents looking for programmes for their children
3. Students in classes 4 to 10
4. University staff, officials and the general public

Within 10 seconds a visitor must understand what C-SiS is, what a child or school can do there, and how to get in touch.

## 2. Hard rules
- **No booking.** Do not build any "Book Now" button, booking page, date picker, `/select-date` route, payment or booking form. Leave no disabled button or "coming soon" placeholder for it either. Where a visitor would want to book, show "Contact the centre" with phone and email.
- **Invent nothing.** No made-up statistics, testimonials, names, dates, events, fees or photos. If something is missing, leave it out and list it in `CONTENT-TODO.md`.
- **Remove all filler text.** The current site contains unrelated placeholder paragraphs (for example one beginning "But I must explain to you"). Do not copy them. Do not use `info@educal.com`; it looks like a leftover from a template.
- No backend, login or database.

## 3. Tech stack
- Astro (static output) with TypeScript and plain CSS using custom properties
- All programmes, labs, people, activities and contact details in editable data files under `src/content/`, so staff can update text without touching layout
- Vanilla JavaScript or a small Astro island only where interaction needs it
- Self-hosted fonts and optimised local images
- A `README.md` explaining in simple steps how to run, edit, build and host the site

## 4. Design system

### Concept: "See and Believe"
The centre's own labs are called "See & Believe". The site should let people *do* something, not only read. Spend the visual boldness on the hero; keep everything else calm and clear.

### Colour (these pairs pass WCAG AA)
| Token | Hex | Use |
|---|---|---|
| `--night` | `#14213D` | Headings, body text, hero and footer background (astronomy, night sky) |
| `--teal` | `#0B6E69` | Primary buttons, links, active states (Kerala water, lab glass) |
| `--amber` | `#F2A93B` | Highlight and the hero's moving parts. On `--night` backgrounds, or as a fill with `--night` text |
| `--paper` | `#F6F8F7` | Page background |
| `--mint` | `#E3F1EE` | Alternate section background |
| `--slate` | `#47536B` | Secondary text |
| `--white` | `#FFFFFF` | Surfaces and text on dark or teal |
| `--brick` | `#B4452F` | Biology accent and alerts, used sparingly |
| `--violet` | `#5B4B9A` | Maths accent |
| `--leaf` | `#2F6B3A` | Environment accent (Nature Brigade) |

On the dark background use `#C5CCDA` for secondary text and `#7FD1C7` for links. Never put amber text on a light background.

First inspect the existing C-SiS logo. Keep the logo unchanged. If its colours clash with this palette, tell me and propose an adjustment before building.

### Typography
- Headings: **Anek Latin** (600 to 700). Use **Anek Malayalam** for any Malayalam text so both scripts match.
- Body and interface: **Atkinson Hyperlegible Next**, minimum 17px, line height 1.6, line length under 75 characters.
- Fluid type scale with `clamp()`. Sentence case everywhere.

### Layout and shape
- 12-column grid, maximum width 1200px, 8px spacing scale, left-aligned text
- Generous whitespace between sections
- Radius varies by role: 6px for controls, 14px for content panels, circles only for people's initials and diagram points
- Use lists, tables and photo layouts where they suit the content. Do not turn every section into identical cards.
- One simple line-icon set (Lucide). No emoji as icons.

### Avoid
Purple-to-blue gradients, glassmorphism, floating blobs, stock illustrations, autoplaying carousels, small all-caps labels above headings, fade-in on every section, parallax, and animated counters.

## 5. The signature hero: a pendulum wave
A dark `--night` hero with a row of 12 to 15 pendulums with amber bobs, drawn in SVG or canvas. Their lengths differ so they drift in and out of wave patterns.
- Visitors can drag them aside, or press "Release the pendulums", to start again
- One short plain-language line explains why the pattern appears
- Calculate the periods correctly: in a cycle of length T, pendulum n completes (k + n) swings, and length is proportional to the period squared
- Headline: "See it. Try it. Believe it."
- Supporting line: "Hands-on science for school students and teachers at CUSAT, since 1991."
- Buttons: "Explore programmes" (primary) and "Contact the centre" (secondary)
- With `prefers-reduced-motion`, show a still wave pattern and let the visitor start it
- Pause when off screen or the tab is hidden. It must stay smooth on a low-cost Android phone.
- The headline and buttons must be visible without scrolling on a 360 x 640 screen

## 6. Site structure and navigation
Header: logo, Home, About, Programmes, Labs, Extension activities, People, Gallery, Contact.
- Desktop: sticky, compact on scroll, clear current-page marker
- Mobile: menu button opening a full-height panel with large tap targets, closing on Escape or selection
- Footer: address, phones, email, map link, page links, link to https://cusat.ac.in/
- Routes: `/`, `/our-story`, `/programmes`, `/labs`, `/extension-activities`, `/people`, `/gallery`, `/contact`. Redirect `/about` to `/our-story`.

### Home page, in order
1. Hero (section 5)
2. "Who is coming?" A three-way switch for Schools, Parents and Students that shows the programmes and information relevant to each
3. The three programmes, comparable at a glance: who, when, what happens
4. Labs and science park, as a large photo-led explorer
5. Impact figures, static and large (see section 7)
6. Recent extension activities
7. Mission and vision
8. Visit and contact, with address, phone, email and a map that loads only when clicked

## 7. Content

### Mission
- Foster a scientific attitude and aptitude in students, strengthening the scientific foundation of society
- Popularise science through science communication
- Meet society's needs in science and technology by sharing scientific expertise

### Vision
"Mould a Generation with Scientific Vigor and Temperament by imparting Scientific Knowledge to Society."

### History
The 77th Indian Science Congress was held at CUSAT from 1 to 7 January 1990 with the theme "Science in Society". The idea of a science centre to carry that theme forward led to C-SiS, started in 1991. Present this as a short timeline: 1990, 1991, 2002 (Sasthra Poshini training begins), 2021 (Nature Brigade), 2022 (Young Scientist Forum).

### Impact figures
`235000+`, `11,500+`, `3200+`, and `1410+ students in STDP since 2016`. The current site pairs some numbers and labels unclearly. Keep all labels in one data file, show only the STDP figure until the others are confirmed, and list this in `CONTENT-TODO.md`.

### Programmes
**One Day Attachment Programme (ODAP)**
- For batches of students from one or two schools, 80 to 100 students
- Module M1: 9:00 a.m. to 3:00 p.m.
- Rs 150 per student; the facilities are reserved in advance with a Rs 1000 remittance by money order
- Contact the centre to arrange a date (flag fees and process for confirmation)

**Science Talent and Total Capacity Development Programme (STDP)**
- For students in classes 4 to 9 with an aptitude for science
- Mid-summer programme from the first week of April to the end of the month; a second batch from the first week of May for schools with May vacation

**Young Scientist Forum (YSF)**
- For students in classes 5 to 10
- Second and fourth Saturday of every month, since August 2022
- Hands-on experiments and classes by experts

Check the live programmes page for any further text before finalising.

### Labs and learning stations
- **Physics lab:** hands-on physical science for primary and high school, with trained instructors
- **Chemistry lab:** syllabus experiments with equipment students may not otherwise have
- **Maths lab:** models that make mathematics engaging; supports the "Legacy of Kerala Mathematics" project
- **Biology lab:** blood group testing, observing cells under a microscope, fermentation
- **STEM lab:** project-based learning on real-world problems, mainly for secondary students
- **Astro lab:** astronomy for students and the public, helping to dispel superstitions
- **Media lab:** digital technologies and making media content
- **Science park:** outdoor play models that demonstrate science principles
- **Science pavilions:** Physics, Biology, IEEE Scientia and ISRO
- **Computer lab:** email, internet and multimedia
- **Children's science library:** about 11,000 popular science books and journals and 300 CDs

### Extension activities (show newest first, filter by Teachers, Students, Public, Environment)
- **Sasthra Poshini:** 3-day KSCSTE training for high school teachers, at C-SiS since 2002, about 50 to 60 participants a year
- **Study material workshops:** free Physics, Chemistry, Biology and Maths workshops for teachers, with advance registration
- **Creative workshop on STREAM centres:** with Samagra Shiksha Kerala under STARS, 11 to 12 August 2022
- **World Environment Day:** state-level collegiate quiz on nature conservation with the CUSAT Green Initiative Cell, 5 June 2022, more than 50 colleges
- **Little Scientist Programme:** with the Rural Science and Technology Center, Thuruthikara, at Government Technical High School, Mulanthuruthy, 3 May 2022
- **Water Clinic:** well water testing and awareness in Edappally, with the Department of Chemical Oceanography, 10 March 2022
- **C-SiS Nature Brigade:** environment club with teachers and students from 25 Kerala schools, inaugurated 23 February 2021
- **LED repair training:** hands-on training for women from low-income families, with Ezhikkara Panchayath and Palliackal service cooperative bank, 24 to 26 November 2020
- **Science teaching video competition:** for school science and maths teachers, held during the online learning period

### People
Group into Leadership, Instructors (by subject) and Office and support. Show initials in a circle when there is no real photo.
- Dr. Shaiju P, Hon. Director
- Dr. Abesh Reghuvaran, Assistant Professor
- Krishna Chandra C S, Assistant Section Officer
- Rahul Das P. K, Technical Staff on Contract
- Reshma K R, Nisha K A, Jissy K. G: Instructors on Project Office Duty
- Jasmine K. H, Office and Supporting Staff
- Physics instructors: Janesh K, Gopakumar P, Sinju Mathew, Saritha KS, Neethu Sahadevan
- Chemistry instructor: Ciya Abdulla
- Biology instructors: Thresia Regimol T.T, Dr. Bindu Bhaskaran
- Maths instructors: Athira K B, Anu Prakash

### Contact
12/A, Centre for Science in Society (C-SiS), Cochin University of Science and Technology, Kochi 682 022, Kerala, India
Phone: +91-484-2575039, +91-484-2575552. Fax: +91-484-2575552
Email: c-sis@cusat.ac.in
Map: https://goo.gl/maps/VnCBCx9daauB51uY9

Use tap-to-call and `mailto:` links. Do not build a contact form.

## 8. Images
- Download the real logo and photos from the current site into the project and optimise them (AVIF or WebP, responsive sizes, lazy loading below the fold)
- Gallery: responsive grid with a keyboard-accessible lightbox, using only real C-SiS photos
- Where there is no real photo, design a clean text or diagram layout instead of using stock images
- Write meaningful alt text

## 9. Motion and interaction
- 150 to 250ms ease-out transitions, only on `transform` and `opacity`
- Motion should answer a user action: opening a lab, switching audience, filtering activities
- Every interactive element has hover, focus, pressed and selected states
- Respect `prefers-reduced-motion`

## 10. Responsive, accessible, fast
- Mobile first. Test at 360, 390, 768, 1024, 1440 and 1920px with no horizontal scrolling
- Tap targets at least 44 x 44px; nothing depends on hover
- WCAG 2.2 AA: semantic landmarks, one `h1` per page, skip link, visible focus, full keyboard use
- Lighthouse on mobile: Performance 90+, Accessibility 95+, Best practices 95+, SEO 95+
- Unique title and description per page, Open Graph tags, `EducationalOrganization` structured data, sitemap, custom 404 page

## 11. How to work
1. Visit every page of the current site and collect the content and images. Report anything that conflicts with this prompt.
2. Show me an implementation plan with the sitemap, mobile and desktop wireframes and the design tokens. **Wait for my approval.**
3. Build the design system and the home page. Show me desktop and mobile screenshots. **Wait for my approval.**
4. Build the remaining pages.
5. Test in the browser: every link and control, all screen widths, keyboard only, reduced motion, and a Lighthouse run. Fix what fails.
6. Give me a walkthrough with screenshots, the test results and `CONTENT-TODO.md`. Do not report something as tested if you did not test it.

Save sections 2, 4, 9 and 10 to `AGENTS.md` so they apply to every later change.
