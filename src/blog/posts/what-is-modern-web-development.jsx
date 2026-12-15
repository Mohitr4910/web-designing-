export const meta = {
  slug: 'what-is-modern-web-development',
  title: 'What Is Modern Web Development? Technologies, Trends and Benefits',
  excerpt:
    'Learn what modern web development means, which technologies power it, the key trends in 2026, and how it helps your business grow online.',
  date: '2026-12-15', // YYYY-MM-DD
  category: 'Web Development',
  tags: [
    'Modern Web Development',
    'Modern Web Stack',
    'Modern Full Stack Development',
    'Modern Web Application Development',
    'Web Development Trends 2026',
  ],
  // FEATURED IMAGE: yaha apni featured image ka path lagao
  // (public folder me image rakho, naam me space ya special character mat rakho)
  image: '/what-is-modern-web-development.webp',
  readingTime: 7,
  metaTitle: 'What Is Modern Web Development? Tech, Trends & Benefits',
  metaDescription:
    'Learn what modern web development means, which technologies power it, the key trends in 2026, and how it helps your business grow online.',
};

/*
  Block types used inside each section:
  { t:'p', x:'text' }                               (text supports [link](url) and **bold**)
  { t:'h3', x:'sub heading' }
  { t:'ul', items:[ 'text' | ['Bold label', 'text'] ] }
  { t:'quote', x:'pull quote text' }
  { t:'stack', cap:'caption', layers:[{name, sub, items:[['Bold','text']]}] }   (layered stack diagram)
  { t:'table', head:[...], rows:[[...]], hl: columnIndex }                      (hl = highlighted column, optional)
  { t:'rows', items:[['Title','text']] }                                         (title left, text right)
  { t:'points', items:[['Title','text']] }                                       (two-column points)
  { t:'case', src, alt, href, title, x }                                         (image + case study text)
  { t:'checklist', items:[['Question','hint']] }
  { t:'tip', label:'Label', x:'text' }                                           (dark highlight panel)
*/

/* ------------------------------------------------------------------
   INTERNAL LINKS
   PDF ke publishing notes ke hisaab se: services link 1-2 baar hi use hota hai.
   18 Dec aur 21 Dec ke posts publish hone ke baad unka URL yaha daal do,
   tab tak link apne aap hidden rahega (dead link nahi dikhega).
------------------------------------------------------------------- */
const LINKS = {
  services: 'https://weblaunchpro.in/website-development-services/', // CONFIRM: apne Website Development service page ka sahi URL
  responsive: '', // 18 Dec post: Responsive Web Development
  design: '', // 21 Dec post: Website Design Services
};

const responsiveNote = LINKS.responsive
  ? ` For a deeper look, read our guide to [responsive web development](${LINKS.responsive}).`
  : '';
const designNote = LINKS.design
  ? ` If design is where you want to start, see our [website design services](${LINKS.design}).`
  : '';

const lead = `Modern web development is building websites and web applications with current tools, frameworks and standards, with a focus on speed, security, mobile usability, scalability and user experience. This guide explains the technologies behind it, the trends shaping 2026 and what it means for your business.`;

const intro = [
  `Ten years ago, a business website was often a few static pages with a contact form. Today, customers expect a site that loads in seconds, works smoothly on a phone, feels secure, and lets them do things: book, pay, track, compare, chat. That shift is what people mean by modern web development.`,
  `In this guide, we explain what modern web development is in simple language, the technologies behind it, the trends shaping 2026, and what it means for your business. We build websites for businesses across India at WebLaunchPro, so we have kept this practical rather than academic.`,
];

const sections = [
  {
    id: 'what-is-modern-web-development',
    title: 'What Is Modern Web Development?',
    blocks: [
      {
        t: 'p',
        x: `Modern web development is the practice of building websites and web applications using current tools, frameworks and standards, with a focus on speed, security, mobile usability, scalability and user experience.`,
      },
      { t: 'p', x: `It is different from older approaches in a few ways:` },
      {
        t: 'ul',
        items: [
          ['Mobile first.', 'The site is designed for phones first and then enlarged for desktops, not the other way round.'],
          ['Component based.', 'Pages are built from reusable pieces (header, product card, form), which makes sites easier to update and maintain.'],
          ['Performance focused.', 'Load time, image optimisation and clean code are treated as core requirements, not extras.'],
          ['API driven.', 'The front end (what users see) talks to the back end (data and logic) through APIs, so the same system can power a website, an app and other tools.'],
          ['Built for change.', 'The site can grow with new features without being rebuilt from scratch.'],
        ],
      },
      {
        t: 'quote',
        x: `A modern website is not just a good looking site. It is one that is fast, secure, easy to manage and ready to scale.`,
      },
    ],
  },
  {
    id: 'core-technologies',
    title: 'Core Technologies Behind Modern Web Development',
    blocks: [
      {
        t: 'p',
        x: `Modern websites are built in layers. You may hear the phrase **modern web stack**, which simply means the combination of technologies used together to build and run a site.`,
      },
      {
        t: 'stack',
        cap: 'The modern web stack, layer by layer. A full stack developer works on the first two layers.',
        layers: [
          {
            name: 'Front end',
            sub: 'What visitors see and use',
            items: [
              ['HTML, CSS and JavaScript', 'remain the foundation of every website.'],
              ['React, Next.js, Vue and Angular', 'are popular frameworks and libraries for building fast, interactive interfaces. React is especially widely used for business sites and web apps.'],
              ['Tailwind CSS', 'and similar tools help teams build consistent, responsive designs faster.'],
            ],
          },
          {
            name: 'Back end',
            sub: 'The logic and data behind the scenes',
            items: [
              ['Node.js', 'lets developers use JavaScript on the server as well.'],
              ['Python with Django', 'is known for security and quick development, and works well for business platforms and dashboards.'],
              ['PHP with WordPress', 'powers a large share of the web and suits content-heavy sites that clients want to manage themselves.'],
            ],
          },
          {
            name: 'Databases',
            sub: 'Where your data is stored',
            items: [
              ['MySQL and PostgreSQL', 'are reliable choices for structured data such as orders, customers and bookings.'],
              ['MongoDB', 'is common when data is flexible and changes shape often.'],
            ],
          },
          {
            name: 'Hosting and delivery',
            sub: 'How the site reaches visitors',
            items: [
              ['Cloud hosting and CDNs', '(content delivery networks) serve your site from servers closer to the visitor, which improves speed.'],
              ['HTTPS/SSL', 'is now a basic requirement for trust and for search rankings.'],
            ],
          },
        ],
      },
      { t: 'h3', x: 'Full stack development' },
      {
        t: 'p',
        x: `You will often see the term **modern full stack development**. A full stack developer works on both the front end and the back end, so one team can design, build and connect the whole product. For small and mid-size businesses, this usually means fewer handoffs and a smoother project.`,
      },
    ],
  },
  {
    id: 'languages',
    title: 'Which Languages Are Used in Modern Web Development?',
    blocks: [
      { t: 'p', x: `There is no single best language. The right choice depends on the project:` },
      {
        t: 'table',
        head: ['Language', 'Typically used for'],
        rows: [
          ['JavaScript / TypeScript', 'Interactive front ends, Node.js back ends, full web apps'],
          ['Python', 'Back ends, data-driven platforms, automation'],
          ['PHP', 'WordPress sites, content-driven websites'],
          ['Java', 'Large enterprise systems'],
          ['SQL', 'Working with databases'],
        ],
      },
      {
        t: 'p',
        x: `A good development partner chooses the stack based on your goals, budget and long-term maintenance needs, not just what is trendy.`,
      },
    ],
  },
  {
    id: 'trends-2026',
    title: 'Key Trends in Modern Web Development (2026)',
    blocks: [
      {
        t: 'rows',
        items: [
          [
            'Mobile-first and responsive design',
            `In India, most people browse on their phones. If your site is slow or awkward on mobile, you lose customers before they read a word. Mobile-first design is now the starting point, not a bonus.${responsiveNote}`,
          ],
          [
            'Speed and Core Web Vitals',
            `Google measures real-world experience through Core Web Vitals: how fast the main content loads, how quickly the page responds to taps, and how stable the layout stays while loading. Faster sites tend to keep visitors longer and convert better.`,
          ],
          [
            'Progressive Web Apps (PWAs)',
            `PWAs let a website behave like an app: quick loading, offline support and a home-screen icon, without forcing users to download anything.`,
          ],
          [
            'Jamstack and headless architecture',
            `In a headless setup, the content system and the front end are separate. This often means better speed, better security and more flexibility to publish the same content across web and mobile.`,
          ],
          [
            'AI-assisted features',
            `Chatbots, smart search, product recommendations and content assistance are becoming common on business websites. Used well, they save time for both visitors and your team.`,
          ],
          [
            'Security by default',
            `Regular updates, secure authentication, data protection and safe form handling are part of modern development. With data privacy getting more attention, this matters for customer trust.`,
          ],
          [
            'Accessibility',
            `Websites that work for everyone, including people using screen readers or keyboard navigation, reach a wider audience and are simply better built.`,
          ],
        ],
      },
    ],
  },
  {
    id: 'benefits',
    title: 'Benefits of Modern Web Development for Your Business',
    blocks: [
      {
        t: 'points',
        items: [
          ['Faster websites that keep visitors', 'People leave slow pages. Clean code and optimised assets keep them reading and buying.'],
          ['Better experience on every device', 'One responsive website works on phones, tablets and desktops without separate versions.'],
          ['Stronger SEO foundation', 'Fast loading, mobile-friendly layouts, clean structure and HTTPS all help search engines understand and rank your site. (Good development supports SEO, but rankings also depend on content, links and competition.)'],
          ['Easier updates', 'Component-based builds and good content management mean you can change text, prices and images without calling a developer every time.'],
          ['Room to grow', 'Start with a simple business site today and add booking, payments, a customer portal or e-commerce later, without starting over.'],
          ['Improved security and trust', 'Modern frameworks and hosting practices reduce common risks, and visitors notice the padlock and the professional feel.'],
          ['Lower long-term cost', 'A well-built site may need more attention at the start, but it usually needs fewer emergency fixes and rebuilds later.'],
        ],
      },
    ],
  },
  {
    id: 'modern-vs-traditional',
    title: 'Modern Web Development vs Traditional Development',
    blocks: [
      {
        t: 'table',
        head: ['', 'Traditional approach', 'Modern approach'],
        hl: 2,
        rows: [
          ['Design', 'Desktop first', 'Mobile first, responsive'],
          ['Structure', 'Page by page', 'Reusable components'],
          ['Speed', 'Often heavy and slow', 'Optimised for performance'],
          ['Updates', 'Developer needed for most changes', 'Easier content and feature updates'],
          ['Growth', 'Often needs a rebuild', 'Built to scale'],
          ['Security', 'Added later', 'Built in from the start'],
        ],
      },
    ],
  },
  {
    id: 'right-for-every-business',
    title: 'Is Modern Web Development Right for Every Business?',
    blocks: [
      {
        t: 'p',
        x: `Yes, but the scale differs. A local shop may only need a fast, clean, mobile-friendly site with a strong Google Business Profile. A growing service company may need a custom website with booking and a dashboard. A retailer may need a full online store. The principles stay the same; the stack and budget change.${designNote}`,
      },
      {
        t: 'case',
        // IMAGE: Mathura Mithai Wala ka screenshot public folder me rakho (naam me space nahi)
        src: '/mathura-mithai-wala-website.webp',
        alt: 'mobile-friendly website for Mathura Mithai Wala Bhopal',
        href: 'https://mathura-mithai.vercel.app/',
        title: 'Mathura Mithai Wala, Bhopal',
        x: `For example, we built a mobile-friendly website for [Mathura Mithai Wala](https://mathura-mithai.vercel.app/), a sweet shop in Bhopal running since 1974. The goal was not to use the flashiest technology, but to give long-time customers and new visitors a fast, clear way to see the menu and reach the shop. That is modern web development at its best: the right tools for the real goal.`,
      },
    ],
  },
  {
    id: 'choose-a-partner',
    title: 'How to Choose the Right Web Development Partner',
    blocks: [
      { t: 'p', x: `Before hiring anyone, ask these questions:` },
      {
        t: 'checklist',
        items: [
          ['Can I see live projects?', 'Real, working websites say more than a sales pitch.'],
          ['How do you plan before building?', 'A good team discusses your goals and agrees the structure and layout with you first.'],
          ['Which technologies will you use, and why?', 'The answer should be tied to your needs.'],
          ['Will the site be mobile-friendly and fast?', 'Ask how they test this.'],
          ['What happens after launch?', 'Support, updates and fixes should be clear.'],
          ['Is pricing transparent?', 'Look for clear plans or a detailed quote, with GST and extras stated upfront.'],
        ],
      },
    ],
  },
  {
    id: 'final-thoughts',
    title: 'Final Thoughts',
    blocks: [
      {
        t: 'tip',
        label: 'The takeaway',
        x: `Modern web development is not about chasing every new tool. It is about building websites that are fast, secure, easy to use on a phone, simple to manage and ready to grow with your business. The technology will keep changing, but those goals will not.`,
      },
      {
        t: 'p',
        x: `If you are planning a new website or thinking of upgrading an old one, the WebLaunchPro team can help you pick the right approach for your goals and budget. Take a look at our [website development services](${LINKS.services}) or [contact us](/contact-us/) for a free discussion.`,
      },
    ],
  },
];

const faqs = [
  ['What is modern web development in simple words?', 'It is building websites using current tools and practices so they load fast, work on all devices, stay secure and can grow with your business.'],
  ['What is a modern web stack?', 'It is the set of technologies used together to build a site: usually a front-end framework (like React), a back end (like Node.js or Django), a database and cloud hosting.'],
  ['Is WordPress still modern?', 'Yes. Modern WordPress development, with clean themes, performance optimisation and proper security, is still a strong choice for content-driven business sites.'],
  ['Do I need a custom website or is a template enough?', 'Templates can work for simple sites with a limited budget. Custom development suits businesses that need unique design, special features or long-term scalability.'],
  ['How long does a modern website take to build?', 'A simple business website can take a few weeks. Larger web applications or e-commerce projects take longer, depending on features and approvals.'],
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
};

const imgName = meta.image.split('/').pop();
const imgSel = [imgName, encodeURI(imgName)].map((n) => `img[src$="${n}"]`);

/* ------------------------------------------------------------------
   DESIGN: "layered stack" blog post
   Cool paper white, deep navy ink, teal as the working colour, saffron as the single accent.
   Headings: Bricolage Grotesque. Reading text: Literata (serif).
   Desktop: sticky contents rail on the left. The memorable element is the layered stack diagram.
------------------------------------------------------------------- */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,500;0,7..72,700;1,7..72,400&display=swap');

.mw-post{
  --paper:#f5f7fa; --ink:#0d1b2a; --body:#2b3a4a; --muted:#5f6f80; --line:#d8e0e8;
  --teal:#0a6e6a; --teal-d:#07524f; --teal-soft:#e4f3f1;
  --sun:#f0a21a; --navy:#0d1b2a;
  --head:'Bricolage Grotesque',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
  --text:'Literata',Georgia,'Times New Roman',serif;
  font-family:var(--text); color:var(--body); background:#fff;
  font-size:1.0625rem; line-height:1.78; -webkit-font-smoothing:antialiased;
  max-width:100%; overflow-wrap:break-word}
.mw-post *{box-sizing:border-box}
.mw-post p{font-family:var(--text) !important; color:var(--body) !important; line-height:1.8 !important; margin:0 0 20px !important; font-size:1.0625rem !important}
.mw-post strong{color:var(--ink) !important; font-weight:700}
.mw-post a{color:var(--teal) !important; font-weight:600; text-decoration:underline; text-decoration-thickness:1.5px; text-underline-offset:3px; text-decoration-color:rgba(10,110,106,.4); transition:color .2s, text-decoration-color .2s}
.mw-post a:hover{color:var(--teal-d) !important; text-decoration-color:var(--teal-d)}
.mw-post a:focus-visible,.mw-post summary:focus-visible{outline:3px solid var(--sun); outline-offset:3px; border-radius:4px}
.mw-post ::selection{background:var(--teal); color:#fff}

/* reading progress bar (scroll-driven, no JS) */
.mw-progress{position:fixed; top:0; left:0; width:100%; height:4px; z-index:9999; transform-origin:0 50%; transform:scaleX(0); background:var(--sun); pointer-events:none}
@supports (animation-timeline:scroll()){
  .mw-progress{animation:mwprog linear both; animation-timeline:scroll(root)}
  @keyframes mwprog{to{transform:scaleX(1)}}
}

/* ---------- PAGE GRID ---------- */
.mw-grid{display:grid; grid-template-columns:minmax(0,1fr)}
.mw-lead,.mw-intro,.mw-body{max-width:48rem; min-width:0}
@media (min-width:1040px){
  .mw-grid{grid-template-columns:240px minmax(0,1fr); grid-template-rows:auto auto 1fr; column-gap:64px;
    grid-template-areas:"toc lead" "toc intro" "toc body"}
  .mw-lead{grid-area:lead}
  .mw-intro{grid-area:intro}
  .mw-body{grid-area:body}
  .mw-toc{grid-area:toc; position:sticky; top:96px; align-self:start}
}

/* ---------- SHORT ANSWER ---------- */
.mw-lead{margin:0 0 30px; padding:22px 26px; background:var(--paper); border-left:5px solid var(--teal); border-radius:0 12px 12px 0}
.mw-lead .k{display:block; margin:0 0 6px; font-family:var(--head); font-size:1rem; font-weight:700; color:var(--teal)}
.mw-post .mw-lead p{margin:0 !important; font-size:1.15rem !important; line-height:1.65 !important; color:var(--ink) !important}

/* ---------- CONTENTS ---------- */
.mw-toc{margin:6px 0 24px; padding:20px 22px; background:var(--paper); border:1px solid var(--line); border-radius:12px}
.mw-toc .hd{display:block; margin:0 0 10px; font-family:var(--head); font-size:1rem; font-weight:700; color:var(--ink)}
.mw-post .mw-toc ol{margin:0 !important; padding:0 !important; list-style:none !important}
.mw-post .mw-toc li{margin:0 !important; padding:0 !important; list-style:none !important}
.mw-post .mw-toc a{display:block; padding:6px 0 6px 14px; border-left:2px solid var(--line); font-family:var(--head); font-size:.93rem; font-weight:500; line-height:1.4; color:var(--body) !important; text-decoration:none !important}
.mw-post .mw-toc a:hover{border-left-color:var(--teal); color:var(--teal) !important}
@media (min-width:1040px){
  .mw-toc{margin:0; padding:0; background:none; border:0; border-radius:0}
  .mw-toc .hd{margin-bottom:12px}
}

/* ---------- HEADINGS ---------- */
.mw-post h2.mw-h2{position:relative; margin:68px 0 20px !important; padding:20px 0 0 !important; border:0 !important; scroll-margin-top:96px;
  font-family:var(--head) !important; font-size:clamp(1.65rem,3vw,2.2rem) !important; line-height:1.18 !important; font-weight:800 !important; letter-spacing:-.025em; color:var(--ink) !important}
.mw-post h2.mw-h2::before{content:"" !important; position:absolute; left:0; top:0; width:44px; height:4px; border-radius:2px; background:var(--sun)}
.mw-post h2.mw-h2::after{content:none !important}
.mw-body > section:first-child > h2.mw-h2{margin-top:32px !important}
.mw-post h3.mw-h3{margin:36px 0 12px !important; padding:0 !important; border:0 !important; font-family:var(--head) !important; font-size:1.3rem !important; line-height:1.3 !important; font-weight:700 !important; letter-spacing:-.015em; color:var(--ink) !important}
.mw-post h3.mw-h3::before{content:none !important}

/* ---------- LIST ---------- */
.mw-post ul.mw-list{margin:0 0 26px !important; padding:0 !important; list-style:none !important; display:grid; gap:12px}
.mw-post ul.mw-list li{position:relative; margin:0 !important; padding:0 0 0 24px !important; list-style:none !important; color:var(--body) !important; line-height:1.7 !important}
.mw-post ul.mw-list li::before{content:"" !important; position:absolute; left:2px; top:.72em; width:8px; height:8px; background:var(--teal); border-radius:1px}
.mw-post ul.mw-list li::marker{content:"" !important}

/* ---------- PULL QUOTE ---------- */
.mw-quote{margin:34px 0; padding:6px 0 6px 26px; border-left:5px solid var(--sun); font-family:var(--head); font-size:clamp(1.25rem,2.4vw,1.55rem); line-height:1.4; font-weight:700; letter-spacing:-.015em; color:var(--ink)}

/* ---------- STACK DIAGRAM ---------- */
.mw-stackfig{margin:26px 0 30px; padding:0}
.mw-post ul.mw-stack{margin:0 !important; padding:0 !important; list-style:none !important; border-radius:14px; overflow:hidden; border:1px solid var(--line)}
.mw-post ul.mw-stack > li.mw-layer{display:grid; grid-template-columns:200px minmax(0,1fr); margin:0 !important; padding:0 !important; list-style:none !important; background:#fff}
.mw-post ul.mw-stack > li.mw-layer + li.mw-layer{border-top:1px solid var(--line)}
.mw-layer .nm{display:flex; flex-direction:column; justify-content:center; gap:4px; padding:20px 20px; background:var(--c); color:#fff}
.mw-layer:nth-child(1){--c:#238f89}
.mw-layer:nth-child(2){--c:#0a6e6a}
.mw-layer:nth-child(3){--c:#0b4f58}
.mw-layer:nth-child(4){--c:#0d1b2a}
.mw-layer .nm b{font-family:var(--head); font-size:1.15rem; font-weight:800; line-height:1.2; letter-spacing:-.01em; color:#fff !important}
.mw-layer .nm span{font-family:var(--head); font-size:.85rem; font-weight:500; line-height:1.35; color:rgba(255,255,255,.85)}
.mw-post ul.mw-layer-items{margin:0 !important; padding:18px 22px !important; list-style:none !important; display:grid; gap:10px; align-content:center}
.mw-post ul.mw-layer-items li{margin:0 !important; padding:0 !important; list-style:none !important; font-size:.97rem; line-height:1.6 !important; color:var(--body) !important}
.mw-post ul.mw-layer-items li::before{content:none !important}
.mw-stackfig figcaption{margin:10px 2px 0; font-family:var(--head); font-size:.88rem; line-height:1.5; color:var(--muted)}

/* ---------- TABLE ---------- */
.mw-tablewrap{overflow-x:auto; margin:20px 0 28px; border:1px solid var(--line); border-radius:12px; -webkit-overflow-scrolling:touch}
.mw-table{width:100%; min-width:520px; border-collapse:collapse; font-family:var(--head); font-size:.98rem}
.mw-table th{padding:14px 18px; text-align:left; background:var(--navy); color:#fff !important; font-weight:700}
.mw-table th.on{background:var(--teal)}
.mw-table td{padding:14px 18px; border-top:1px solid var(--line); vertical-align:top; line-height:1.5; color:var(--body) !important}
.mw-table td:first-child{font-weight:700; color:var(--ink) !important}
.mw-table td.on{background:var(--teal-soft); color:var(--ink) !important}

/* ---------- TREND ROWS ---------- */
.mw-rows{margin:6px 0 24px; border-top:2px solid var(--ink)}
.mw-row{display:grid; grid-template-columns:220px minmax(0,1fr); gap:8px 28px; padding:22px 0; border-bottom:1px solid var(--line)}
.mw-row b{font-family:var(--head); font-size:1.12rem; font-weight:700; line-height:1.3; letter-spacing:-.01em; color:var(--ink)}
.mw-post .mw-row p{margin:0 !important; font-size:1rem !important; line-height:1.72 !important}

/* ---------- BENEFIT POINTS ---------- */
.mw-points{display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:30px 36px; margin:10px 0 24px}
.mw-pt{padding-top:14px; border-top:3px solid var(--teal)}
.mw-pt:last-child:nth-child(odd){grid-column:1 / -1}
.mw-pt b{display:block; margin:0 0 6px; font-family:var(--head); font-size:1.1rem; font-weight:700; line-height:1.3; letter-spacing:-.01em; color:var(--ink)}
.mw-post .mw-pt p{margin:0 !important; font-size:.99rem !important; line-height:1.7 !important}

/* ---------- CASE STUDY ---------- */
.mw-case{display:grid; grid-template-columns:minmax(0,5fr) minmax(0,6fr); gap:28px; align-items:center; margin:28px 0; padding:24px; background:var(--teal-soft); border-radius:14px}
.mw-case figure{margin:0}
.mw-case img{display:block; width:100%; height:auto; border-radius:10px; border:1px solid var(--line); background:#fff}
.mw-case h3{margin:0 0 10px; font-family:var(--head); font-size:1.25rem; font-weight:800; line-height:1.25; color:var(--ink)}
.mw-post .mw-case p{margin:0 !important; font-size:1rem !important; line-height:1.72 !important}

/* ---------- CHECKLIST ---------- */
.mw-post ul.mw-check{margin:6px 0 26px !important; padding:0 !important; list-style:none !important; border-top:2px solid var(--ink)}
.mw-post ul.mw-check li{display:flex; gap:16px; align-items:flex-start; margin:0 !important; padding:18px 0 !important; list-style:none !important; border-bottom:1px solid var(--line)}
.mw-check li::before{content:"" !important; flex:none; width:22px; height:22px; margin-top:3px; border:2px solid var(--teal); border-radius:5px; background:var(--teal-soft)}
.mw-check b{display:block; font-family:var(--head); font-size:1.08rem; font-weight:700; line-height:1.35; color:var(--ink)}
.mw-check span{display:block; margin-top:2px; font-size:.98rem; line-height:1.6; color:var(--body)}

/* ---------- TAKEAWAY ---------- */
.mw-tip{margin:10px 0 26px; padding:28px 32px; background:var(--navy); border-radius:14px; border-top:6px solid var(--sun)}
.mw-tip .k{display:block; margin:0 0 8px; font-family:var(--head); font-size:1rem; font-weight:700; color:var(--sun)}
.mw-post .mw-tip p{margin:0 !important; color:#fff !important; font-family:var(--head) !important; font-size:1.2rem !important; line-height:1.55 !important; font-weight:500}

/* ---------- FAQ ---------- */
.mw-faqs{border-top:2px solid var(--ink)}
.mw-faq{border-bottom:1px solid var(--line)}
.mw-faq summary{position:relative; cursor:pointer; list-style:none; padding:20px 52px 20px 0; font-family:var(--head); font-size:1.1rem; font-weight:700; line-height:1.4; letter-spacing:-.01em; color:var(--ink) !important}
.mw-faq summary::-webkit-details-marker{display:none}
.mw-faq summary::after{content:"+" !important; position:absolute; right:4px; top:50%; transform:translateY(-50%); font-family:var(--head); font-size:1.7rem; font-weight:500; line-height:1; color:var(--teal)}
.mw-faq[open] summary::after{content:"\\2212" !important}
.mw-post .mw-faq p{margin:0 0 22px !important; padding-right:52px; font-size:1rem !important}

/* ---------- CTA ---------- */
.mw-cta{margin:72px 0 8px; padding:clamp(28px,5vw,52px); background:var(--navy); border-radius:16px; border-top:6px solid var(--sun)}
.mw-post .mw-cta h3{margin:0 0 12px !important; padding:0 !important; max-width:34rem; font-family:var(--head) !important; font-size:clamp(1.55rem,3.2vw,2.15rem) !important; line-height:1.15 !important; font-weight:800 !important; letter-spacing:-.025em; color:#fff !important}
.mw-post .mw-cta p{max-width:36rem; margin:0 !important; color:#c9d6e3 !important; font-size:1.05rem !important}
.mw-btns{display:flex; flex-wrap:wrap; gap:12px; margin-top:26px}
.mw-post a.mw-btn{display:inline-flex; align-items:center; justify-content:center; min-height:50px; padding:12px 28px; border-radius:10px; font-family:var(--head); font-size:1rem; font-weight:700; text-decoration:none !important; transition:transform .2s, background .2s}
.mw-post a.mw-btn:hover{transform:translateY(-2px)}
.mw-post a.mw-btn.p{background:var(--sun); color:var(--ink) !important}
.mw-post a.mw-btn.p:hover{background:#ffb83a}
.mw-post a.mw-btn.s{border:1.5px solid rgba(255,255,255,.55); color:#fff !important}
.mw-post a.mw-btn.s:hover{background:rgba(255,255,255,.1)}

@media (prefers-reduced-motion:reduce){
  .mw-post *{transition:none !important}
  .mw-progress{animation:none !important; display:none}
}

/* ---------- TABLET / MOBILE ---------- */
@media (max-width:760px){
  .mw-post ul.mw-stack > li.mw-layer{grid-template-columns:minmax(0,1fr)}
  .mw-layer .nm{padding:14px 18px}
  .mw-row{grid-template-columns:minmax(0,1fr)}
  .mw-points{grid-template-columns:minmax(0,1fr)}
  .mw-case{grid-template-columns:minmax(0,1fr); padding:18px}
}
@media (max-width:540px){
  .mw-post{font-size:1rem}
  .mw-post p{font-size:1rem !important}
  .mw-post .mw-lead p{font-size:1.07rem !important}
  .mw-lead{padding:18px 18px}
  .mw-post h2.mw-h2{margin-top:56px !important}
  .mw-tip{padding:22px 20px}
  .mw-post .mw-tip p{font-size:1.08rem !important}
  .mw-post a.mw-btn{width:100%}
  .mw-faq summary{padding-right:40px}
  .mw-post .mw-faq p{padding-right:0}
}

/* FEATURED IMAGE FIX: image crop na ho, poori dikhe. Ye apne aap meta.image ke naam se kaam karta hai, naam badlo to yaha kuch badalna nahi hai */
${imgSel.join(',')}{width:100% !important; height:auto !important; max-height:none !important; aspect-ratio:auto !important; object-fit:contain !important; border-radius:14px}
${imgSel.map((q) => `*:has(> ${q})`).join(',')}{height:auto !important; max-height:none !important; aspect-ratio:auto !important}
`;

/* Renders [text](url) links and **bold** inside a string */
function Rich({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = /^https?:/.test(link[2]) && !link[2].includes('weblaunchpro.in');
      return (
        <a key={i} href={link[2]} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
          {link[1]}
        </a>
      );
    }
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    return part;
  });
}

function Item({ it }) {
  if (Array.isArray(it)) {
    return (
      <li>
        <strong>{it[0]}</strong> <Rich text={it[1]} />
      </li>
    );
  }
  return (
    <li>
      <Rich text={it} />
    </li>
  );
}

function Block({ b }) {
  switch (b.t) {
    case 'p':
      return (
        <p>
          <Rich text={b.x} />
        </p>
      );
    case 'h3':
      return <h3 className="mw-h3">{b.x}</h3>;
    case 'ul':
      return (
        <ul className="mw-list">
          {b.items.map((it, i) => (
            <Item key={i} it={it} />
          ))}
        </ul>
      );
    case 'quote':
      return <blockquote className="mw-quote">{b.x}</blockquote>;
    case 'stack':
      return (
        <figure className="mw-stackfig">
          <ul className="mw-stack">
            {b.layers.map((l) => (
              <li className="mw-layer" key={l.name}>
                <div className="nm">
                  <b>{l.name}</b>
                  <span>{l.sub}</span>
                </div>
                <ul className="mw-layer-items">
                  {l.items.map((it, i) => (
                    <Item key={i} it={it} />
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          {b.cap && <figcaption>{b.cap}</figcaption>}
        </figure>
      );
    case 'table':
      return (
        <div className="mw-tablewrap">
          <table className="mw-table">
            <thead>
              <tr>
                {b.head.map((h, j) => (
                  <th key={j} className={j === b.hl ? 'on' : undefined}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((c, j) => (
                    <td key={j} className={j === b.hl ? 'on' : undefined}>
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'rows':
      return (
        <div className="mw-rows">
          {b.items.map(([title, text]) => (
            <div className="mw-row" key={title}>
              <b>{title}</b>
              <p>
                <Rich text={text} />
              </p>
            </div>
          ))}
        </div>
      );
    case 'points':
      return (
        <div className="mw-points">
          {b.items.map(([title, text]) => (
            <div className="mw-pt" key={title}>
              <b>{title}</b>
              <p>
                <Rich text={text} />
              </p>
            </div>
          ))}
        </div>
      );
    case 'case':
      return (
        <div className="mw-case">
          <figure>
            {b.href ? (
              <a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={b.alt}>
                <img src={b.src} alt={b.alt} loading="lazy" />
              </a>
            ) : (
              <img src={b.src} alt={b.alt} loading="lazy" />
            )}
          </figure>
          <div>
            <h3>{b.title}</h3>
            <p>
              <Rich text={b.x} />
            </p>
          </div>
        </div>
      );
    case 'checklist':
      return (
        <ul className="mw-check">
          {b.items.map(([q, hint]) => (
            <li key={q}>
              <div>
                <b>{q}</b>
                <span>{hint}</span>
              </div>
            </li>
          ))}
        </ul>
      );
    case 'tip':
      return (
        <div className="mw-tip">
          <span className="k">{b.label}</span>
          <p>
            <Rich text={b.x} />
          </p>
        </div>
      );
    default:
      return null;
  }
}

export default function Post() {
  return (
    <div className="mw-post">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="mw-progress" aria-hidden="true" />

      <div className="mw-grid">
        <div className="mw-lead">
          <span className="k">In short</span>
          <p>{lead}</p>
        </div>

        <div className="mw-intro">
          {intro.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </div>

        <nav className="mw-toc" aria-label="In this article">
          <span className="hd">On this page</span>
          <ol>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
            <li>
              <a href="#faqs">Frequently asked questions</a>
            </li>
          </ol>
        </nav>

        <div className="mw-body">
          {sections.map((s) => (
            <section key={s.id}>
              <h2 id={s.id} className="mw-h2">
                {s.title}
              </h2>
              {s.blocks.map((b, k) => (
                <Block key={k} b={b} />
              ))}
            </section>
          ))}

          <h2 id="faqs" className="mw-h2">
            Frequently asked questions
          </h2>
          <div className="mw-faqs">
            {faqs.map(([q, a]) => (
              <details className="mw-faq" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>

          <div className="mw-cta">
            <h3>Planning a new website or upgrading an old one?</h3>
            <p>
              The WebLaunchPro team can help you pick the right approach for your goals and budget. Tell us about your
              business and we will start with a free discussion.
            </p>
            <div className="mw-btns">
              <a className="mw-btn p" href="/contact-us/">
                Get a free quote
              </a>
              <a className="mw-btn s" href="https://wa.me/919302770758" target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}