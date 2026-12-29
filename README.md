# AgroSense - Smart irrigation powered by IoT
**Live website:** https://irene-alonso-trenado.github.io/agrosense/
**Repository:** https://github.com/irene-alonso-trenado/agrosense
Practical Work II - Fundamentals of Computer Engineering - Universidad
Francisco de Vitoria.
## 1. Startup overview
AgroSense is a fictional startup that sells a smart irrigation system for
farms. Wireless soil sensors measure moisture and temperature, send the data
by LoRaWAN to a cloud platform, and smart valves water each field only when
the soil needs it.
## 2. Product design
- **Product:** a sensor kit (soil sensors, smart valve and LoRaWAN gateway)
plus a monthly subscription to the AgroSense Cloud platform.
- **Problem:** many farms water by habit or by timer, which wastes water and
money, while droughts in Spain are more frequent every year.
- **Users:** small and medium farms, vineyards, orchards and agricultural
cooperatives.
- **Value proposition:** up to 30% less water, real-time data on any device
and automatic irrigation without changing the existing pipes.
- **Business model:** one-time sensor kit (EUR 249) + monthly plans: Starter
(EUR 19), Pro (EUR 49) and Cooperative (custom price).
- **Why this product:** in Practical Work I we studied the Internet of
Things, focusing on devices that take periodic readings from a sensor, decide
and act. Agriculture was one of our case studies, so AgroSense turns that
research into a product.
- **How it translates into the web application:** the Home page presents the
value proposition and the Field Twin, a live digital twin of a 6-zone farm;
the Product page explains features, how it works, use cases and pricing,
includes a water savings calculator and links to one page per core feature;
the rest of the pages present the company, the team, the partners and the
contact form.

## 3. Team and role assignment criteria
| Member | Role | Why |
|---|---|---|
| Fernando Gutiérrez Díaz | CEO & CFO | Strong communication and organisation skills. Enjoys presenting ideas and planning, so they lead the vision, the partnerships and the budget. |
| Irene Alonso Trenado | CTO | The member with the most experience in HTML, CSS and Git, so they set up the repository, the base structure and the technical standards. |
| Jaime Barceló Guerrero | CPO | Interested in understanding users' needs; turned our IoT research into a product with clear features and prices. |
| Marcos Hernández Sebastián | Lead Designer (UX/UI) | Creative profile with an eye for design; responsible for the visual identity, the blog and the product brochure. |
| José Luis García Martínez | COO | Organised and methodical; coordinated tasks and deadlines and built the contact and feature pages. |
| Sarah González Henrique | CMO | Interested in communication and social media; responsible for how AgroSense presents itself to farmers. |

We also balanced the workload: every member built at least one section of the website, their own personal page and part of this document.
## 4. Sitemap
```mermaid
graph TD
 A[index.html - Home] --> B[product.html]
 B --> FS[feature-sensors.html]
 B --> FV[feature-valves.html]
 B --> FC[feature-cloud.html]
 A --> C[about.html]
 A --> D[team.html]
 A --> E[blog.html]
 A --> F[partners.html]
 A --> G[faq.html - FAQ and legal]
 A --> H[contact.html]
 D --> M1[member-1.html]
 D --> M2[member-2.html]
 D --> M3[member-3.html]
 D --> M4[member-4.html]
 D --> M5[member-5.html]
 D --> M6[member-6.html]
```
## 5. Technologies used
- **HTML5:** structure of every page, using semantic tags (header, nav, main,
section, article, footer).
- **CSS3:** one global stylesheet (css/styles.css) linked from every page,
built on design tokens (CSS variables) that are redefined for the dark theme;
three modular stylesheets for specific views (dashboard.css, calculator.css
and feature.css); Flexbox and Grid for the layout, keyframe animations and a
media query for mobile devices.
- **JavaScript (client-side only):** js/main.js adds the dark mode (saved
with localStorage), the mobile menu, the Field Twin (setInterval repeats a
read-decide-act cycle every 2 seconds for 6 simulated sensors), the water
savings calculator, the contact form validation, the FAQ accordion, and the
blog and partners pages loaded with fetch(). No backend and no private keys.
- **JSON:** data/blog-posts.json and data/partners.json keep the content
separate from the HTML; the pages build their cards from these files.
- **SVG:** the logo (also used as favicon) and the three feature
illustrations are original vector graphics created for the project, sharp at
any size and under 2 KB each.
- **Git and GitHub:** version control and teamwork; **GitHub Pages** to
publish the website.
- **What we learned:** Working on AgroSense taught us how a real static website 
is organised: a global stylesheet built on design tokens, modular stylesheets
for specific views, and a single JavaScript file whose blocks only run on the 
page that needs them. We learned to use relative paths (../) correctly, to load
JSON data with fetch() and why it needs a web server, and to make the site
responsive with media queries. With Git we learned to work in parallel on
separate files, to pull before every push and to resolve merge conflicts.
## 6. Architecture (technical notes)
```text
agrosense/
|-- index.html Home page (root, served by GitHub Pages)
|-- 404.html Custom error page
|-- README.md This document (DDD)
|-- LICENSE MIT License
|-- .gitignore Excludes OS and editor files
|-- css/styles.css Global stylesheet (light and dark theme)
|-- css/dashboard.css Modular stylesheet for the Field Twin
|-- css/calculator.css Modular stylesheet for the calculator
|-- css/feature.css Modular stylesheet for the feature pages
|-- js/main.js Client-side scripts
|-- data/ JSON content (blog posts and partners)
|-- assets/images/ Team photos (WebP), logo and illustrations (SVG)
|-- assets/docs/ Team CVs and product brochure (PDF)
|-- public/ All secondary pages, including the 3 feature pages
```
- index.html is in the root so GitHub Pages opens it as the landing page.
- Pages inside public/ use relative paths with ../ to reach css/, js/ and
assets/.
- 404.html uses paths starting with /agrosense/ because it can be shown at
any URL.
- Images are compressed WebP files to keep the repository light and the pages
fast.
- The JSON files are loaded with fetch(), so the site must be served by a web
server (Live Server locally, GitHub Pages online); opening the HTML files
with a double click does not load them.
## 7. Partner selection
| Company | Website | Why we chose it |
|---|---|---|
| Libelium | https://www.libelium.com | Spanish leader in IoT sensors for smart agriculture. |
| Netafim | https://www.netafim.com | World leader in drip irrigation; our valves work with this kind of system. |
| Arduino | https://www.arduino.cc | Hardware platform used to prototype our sensors. |
| Espressif Systems | https://www.espressif.com | Maker of the ESP32 chip used in our devices. |
| The Things Industries | https://www.thethingsindustries.com | LoRaWAN network technology that carries our data. |
| Telefonica Tech | https://telefonicatech.com | IoT connectivity and cloud services to scale in Spain. |

Together they cover every layer of our product: sensors, irrigation, network and cloud.
## 8. Team work

We used our WhatsApp group to divide the website into pages and discuss shared details, such as which GitHub account to link in the footer. Irene set up the repository, global stylesheet and base scripts. The shared template keeps the navigation and footer consistent across the site.

The product and feature pages illustrate how we split the work. Jaime's product cards link to José Luis's three pages, which explain the sensor, valve and cloud platform. Each page links back to the product overview. The three pages share one stylesheet, so a change to the layout or the specification tables applies to all of them.

| Team member | Responsibilities |
| --- | --- |
| Fernando Gutiérrez Díaz | About, team organisation chart and partners |
| Irene Alonso Trenado | Repository, global styles, theme switcher, home page, Field Twin and README template |
| Jaime Barceló Guerrero | Product overview, water savings calculator, FAQ and legal notices |
| Marcos Hernández Sebastián | Blog, filters and product brochure |
| José Luis García Martínez | Contact form, client-side validation, feature pages, SVG illustrations and team work documentation |
| Sarah González Henrique | Custom 404 page and conclusions |

Each member is responsible for a personal profile and for recording their own changes in the development log.

## 9. Problems during the development
[Problems]
## 10. Conclusions
[Conclusions]
## 11. Use of AI tools
We used AI tools to help us plan the structure and generate a first version
of part of the code. Every member reviewed, adapted and tested the code, and
the explanations in this document describe how each part works.
## 12. Development log
Every member adds one line to their own list each time they push a change.
### Fernando Gutiérrez Díaz - CEO & CFO
· (2026-12-23) · Built the About page and the Team page with the organisational chart, and wrote the role assignment criteria.
· (2026-12-24) · Built the Partners page generated dynamically from data/partners.json and verified the partner selection table.
· (2026-12-25) · Added my personal page with photos, bio, CV and social links.
· (2026-12-29) · Created the custom 404 error page.
### Irene Alonso Trenado - CTO
· (2026-12-21) · Created the project structure, the global stylesheet with dark
mode, the base JavaScript, the SVG logo and this README template.
· (2026-12-21) · Changed some errors from the README.
· (2026-12-23) · Built the home page with the hero, key benefits and the Field Twin 
live dashboard. Also wrote the "What we learned" part of the README.
· (2026-12-23) · Added the team members' real names and fixed the README formatting and 
the development log.
· 2026-12-28 · Built my personal page with my photos, bio and downloadable CV.
### Jaime - CPO
· (2026-12-21) · Built the product page with features, how it works, use cases, pricing and the water savings calculator.
· (2026-12-26) · Built the FAQ and legal page.
· (2026-12-26) · Corrected the formatting of my previous entry in the README.
· (2026-12-28) · Added my personal page with bio, CV and social links.
· (2026-12-28) · Revised and corrected some gramatical errors of the README.
· (2026-12-29) · Added my profile photo to the home, team and personal pages.
### Marcos - UX/UI Lead
· (2026-12-26) · Added my personal page, the blog page and its loading and tag filters
· (2026-12-28) · Added button to download the product brochure and the brochure itself.
### José - COO
· (2026-12-23) · Added the sensor, valve and cloud pages, their SVG illustrations and shared styles. Documented team responsibilities in section 8.
· (2026-12-28) · Added my COO profile with two photos, a GitHub link and a summary of my studies and projects.
· (2026-12-28) · Added a downloadable PDF CV to my profile.
· (2026-12-28) · Built the contact page with browser checks, a privacy link and a demo confirmation.
· (2026-12-28) · Added field-specific validation, inline feedback and focus on the first invalid field.
### Sarah - CMO
