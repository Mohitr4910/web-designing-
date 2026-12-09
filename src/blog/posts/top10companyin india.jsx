export const meta = {
  slug: 'top-10-web-design-companies-in-india',
  title: 'Top 10 Web Design Companies in India (2026 List)',
  excerpt:
    'A 2026 list of ten website design and development companies in India across different cities and budgets, with what each one does best and how to choose the right one.',
  date: '2026-12-09', // YYYY-MM-DD
  category: 'Web Development',
  tags: [
    'Web Design Company in India',
    'Website Development Company',
    'Best Web Design Company',
    'Top 10 List',
    'Web Design 2026',
  ],
  // FEATURED IMAGE: yaha apni featured image ka path lagao
  // (public folder me image rakho, naam me space ya special character mat rakho)
  image: '/Top 10 Web Design Companies in India.webp',
  readingTime: 8,
  metaTitle: 'Top 10 Web Design Companies in India (2026 List) | WebLaunch-Pro',
  metaDescription:
    'Looking for the best web design company in India? See the top 10 web design companies in India for 2026, with services, location and what each does best.',
};

/*
  Block types used inside each section:
  { t:'p', x:'text' }                          (text supports [link](url) and **bold**)
  { t:'h3', x:'sub heading' }
  { t:'ul', items:[ 'text' | ['Bold label', 'text'] ] }
  { t:'table', head:[...], rows:[[...]] }
  { t:'callout', kind:'problem'|'cost', ic:'!', label:'The problem', x:'text' }
  { t:'sol', x:'The solution' }                (green label shown above a ul)
  { t:'tip', label:'Key takeaway', x:'text' }   (dark highlight card)
  { t:'steps', items:[['Title','text']] }       (numbered step cards)
  { t:'flags', items:['text'] }                 (red warning cards)
  { t:'qs', items:['text'] }                    (numbered question cards)
*/

const lead = `Here are ten website design and development companies in India, spread across different cities and budgets, with a short note on what each one does best. WebLaunch-Pro (Bhopal) is placed at number one and explained in detail, followed by Debut Infotech, Mallow Technologies, TeQ Mavens, PTI WebTech, Binstellar Technologies, Bluebash, Redlio Labs, Tenet and LTIMindtree. Whichever company you pick, check live portfolios, a written quote and recent client work first.`;

const intro = [
  `Your website is often the first thing a customer sees before calling, visiting or buying, so choosing the right web design company in India matters more than most people think. A good partner gives you a fast, mobile-friendly, SEO-friendly website that turns visitors into enquiries. A weak one gives you a slow, template-looking site that nobody trusts.`,
  `India has thousands of agencies, from small studios to large IT firms. To save you hours of research, this list brings together ten companies across different cities and budgets.`,
];

const checksTitle = 'What to look for in a web design company in India';
const checks = [
  ['Custom design', 'Matches your brand, not a copy-paste template'],
  ['Responsive layout', 'Works on phones, tablets and desktops'],
  ['SEO-friendly build', 'Clean code, fast loading, good Core Web Vitals'],
  ['Clear process', 'Fixed written pricing and a realistic timeline'],
  ['Post-launch support', 'Backups, security updates and someone who picks up the phone'],
];

const others = [
  ['Debut Infotech', 'Mohali', 'Focuses on full-stack web applications, AI-augmented tools and blockchain.'],
  ['Mallow Technologies', 'Karur, Tamil Nadu', 'Offers custom web development with cross-functional design, QA and DevOps teams.'],
  ['TeQ Mavens', 'Panchkula', 'Builds scalable web and SaaS products with agile delivery.'],
  ['PTI WebTech', 'Jaipur', 'Provides web and mobile application development for global clients.'],
  ['Binstellar Technologies', 'Ahmedabad', 'Develops web apps, mobile apps and enterprise software.'],
  ['Bluebash', 'Mohali', 'Focuses on web development, cloud solutions and AI across healthcare, e-commerce and ed-tech.'],
  ['Redlio Labs', 'Ahmedabad', 'Specializes in custom enterprise software, ERPs and dedicated development teams.'],
  ['Tenet', 'Noida', 'Combines UI/UX design, web development and growth marketing.'],
  ['LTIMindtree', 'Major IT firm', 'A major Indian IT services firm offering large-scale web development, digital engineering and cloud solutions.'],
];

// n = step number badge
const sections = [
  {
    id: 'quick-overview',
    title: 'Quick Overview: Top 10 Web Design Companies in India',
    blocks: [
      {
        t: 'callout',
        kind: 'cost',
        ic: '!',
        label: 'Disclosure',
        x: `This list is published by WebLaunch-Pro, so we have placed ourselves at number one and explained why in detail. The other nine companies are listed with a short summary of their focus and location. Always check portfolios, written quotes and recent client work before you hire anyone.`,
      },
      {
        t: 'table',
        head: ['#', 'Company', 'Based in', 'Known for'],
        rows: [
          ['1', 'WebLaunch-Pro', 'Bhopal', 'Custom, SEO-friendly websites for startups and SMEs'],
          ['2', 'Debut Infotech', 'Mohali', 'Full-stack web apps, AI tools, blockchain'],
          ['3', 'Mallow Technologies', 'Karur, Tamil Nadu', 'Custom web development, QA, DevOps teams'],
          ['4', 'TeQ Mavens', 'Panchkula', 'Scalable web and SaaS products'],
          ['5', 'PTI WebTech', 'Jaipur', 'Web and mobile apps for global clients'],
          ['6', 'Binstellar Technologies', 'Ahmedabad', 'Web apps, mobile apps, enterprise software'],
          ['7', 'Bluebash', 'Mohali', 'Web, cloud and AI for healthcare, e-commerce, ed-tech'],
          ['8', 'Redlio Labs', 'Ahmedabad', 'Enterprise software, ERPs, dedicated teams'],
          ['9', 'Tenet', 'Noida', 'UI/UX, web development, growth marketing'],
          ['10', 'LTIMindtree', 'Major IT firm', 'Large-scale web, digital engineering, cloud'],
        ],
      },
    ],
  },
  {
    id: 'webLaunch-pro-best-for-startups-and-small-businesses',
    n: '01',
    title: 'WebLaunch-Pro: Best Website Design and Development Company for Startups and Small Businesses',
    blocks: [
      { t: 'p', x: `**Based in:** Bhopal, Madhya Pradesh (serving clients across India) | **Website:** [weblaunchpro.in](https://weblaunchpro.in/)` },
      {
        t: 'p',
        x: `WebLaunch-Pro is a website design and full-stack development company that helps startups, small businesses and growing brands get found online. The team handles the complete journey in one place: planning, UI/UX design, frontend and backend development, SEO-friendly setup, deployment and ongoing maintenance. You work with one team from idea to launch, so nothing gets lost between a designer, a developer and a hosting provider.`,
      },
      { t: 'h3', x: 'Website design and development services' },
      {
        t: 'ul',
        items: [
          'Custom website design and business or corporate websites',
          'E-commerce website development and multi-vendor marketplaces',
          'WordPress and Shopify development',
          'Website redesign services',
          'Website maintenance and support (security updates, backups, uptime monitoring)',
          'Content writing and logo design to complete your brand identity',
        ],
      },
      { t: 'h3', x: 'A clear 7-step web design process' },
      {
        t: 'p',
        x: `Requirement discussion, website planning, wireframing, UI/UX design, responsive layout design, review and feedback, and final design approval. You are involved at every stage, so the final design looks professional and matches your brand before any code is written.`,
      },
      { t: 'h3', x: 'An 8-step development process' },
      {
        t: 'p',
        x: `After design approval, the team moves through requirement analysis, technical planning, frontend development, backend development, database integration, functional and responsive testing, deployment and maintenance. Testing covers cross-browser checks, forms, payment gateways and Core Web Vitals before launch.`,
      },
      { t: 'h3', x: 'Technology stack' },
      {
        t: 'p',
        x: `HTML5 and CSS3, JavaScript (ES6+), React.js, PHP 8.2+, MySQL/MariaDB, WordPress, Node.js and Vite, Tailwind CSS, and Razorpay or Stripe payment gateways. These are proven, modern tools that keep websites fast, secure and easy to maintain.`,
      },
      { t: 'h3', x: 'Why WebLaunch-Pro is number 1 on this list' },
      {
        t: 'ul',
        items: [
          ['100% mobile-responsive design', 'on every website, tested on Chrome, Safari, Edge, Firefox and mobile browsers.'],
          ['Transparent fixed pricing,', 'with an itemised proposal and timeline within 24 hours of your enquiry.'],
          ['Fast delivery:', 'typical turnaround of 7 to 10 days for standard business websites.'],
          ['Free SSL and cloud hosting setup,', 'plus secure development practices (CSRF protection, secure headers, prepared statements).'],
          ['SEO-ready code', 'with optimised images, minified assets and caching for better Core Web Vitals.'],
          ['1 year of support', 'with direct phone and WhatsApp access, not a ticket queue.'],
          ['Founder-led work:', 'projects are built by founder Mohit Rahangdale, so you talk to the person who writes the code.'],
        ],
      },
      { t: 'h3', x: 'Sample projects' },
      {
        t: 'p',
        x: `The portfolio includes a responsive sweets business website (React.js), a full-stack flight booking platform (React, Django REST Framework, MySQL, JWT and Razorpay), a doctor appointment system, and an e-commerce store with email OTP verification and online payments. You can see them on the [portfolio page](https://weblaunchpro.in/portfolio/).`,
      },
      {
        t: 'tip',
        label: 'Best for',
        x: `Startups, local businesses and growing brands that want a custom, SEO-friendly website at an honest price, with a team that stays available after launch.`,
      },
      { t: 'p', x: `**Contact:** +91 93027 70758 (call or WhatsApp) | [Get a free quote](https://weblaunchpro.in/contact-us/)` },
    ],
  },
  ...others.map(([name, city, focus], i) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    n: String(i + 2).padStart(2, '0'),
    title: name,
    blocks: [
      { t: 'p', x: `**Based in:** ${city}` },
      { t: 'p', x: focus },
    ],
  })),
  {
    id: 'how-to-choose-the-best-web-design-company-in-india',
    title: 'How to Choose the Best Web Design Company in India for Your Business',
    blocks: [
      {
        t: 'p',
        x: `The right choice depends on your size and goal. A large IT firm suits complex enterprise platforms, while a focused website development company in India is usually the better fit for a business website, an online store or a WordPress site.`,
      },
      {
        t: 'p',
        x: `Want the full guide? Read our detailed blog: [How to Choose the Right Website Development Company for Your Business](https://weblaunchpro.in/blog/how-to-choose-website-development-company/).`,
      },
      { t: 'p', x: `Use this short checklist:` },
      {
        t: 'ul',
        items: [
          'Ask for live websites, not just screenshots, and open them on your phone.',
          'Get a written quote that lists exactly what is included (design, pages, hosting, SSL, support).',
          'Confirm the delivery timeline and who owns the source code and domain.',
          'Check that the site will be SEO-friendly and fast, with good Core Web Vitals.',
          'Ask what happens after launch: updates, backups and support.',
        ],
      },
      {
        t: 'p',
        x: `If you are in Madhya Pradesh, you can also look at a local partner: WebLaunch-Pro offers [website development in Bhopal](https://weblaunchpro.in/website-development-company-in-bhopal/) for businesses that prefer a team nearby.`,
      },
    ],
  },
  {
    id: 'conclusion',
    title: 'Conclusion',
    blocks: [
      {
        t: 'tip',
        label: 'In short',
        x: `These are ten solid options from our list of the top 10 web design companies in India, covering everything from startup-friendly agencies to large IT firms. Shortlist two or three, compare their work and quotes, and pick the team that explains things clearly and supports you after launch.`,
      },
    ],
  },
];

const faqs = [
  ['Which is the best web design company in India?', 'There is no single answer, because it depends on your budget, project type and timeline. Large firms suit enterprise work, while specialist agencies like WebLaunch-Pro suit startups and small businesses that need a custom, affordable, SEO-friendly website.'],
  ['How much does a website cost in India?', 'Cost depends on the number of pages, features and whether you need e-commerce or custom functionality. Always ask for an itemised written quote so there are no hidden costs.'],
  ['How long does it take to build a website?', 'A standard business website can take around 7 to 10 days with a focused team, while custom web applications and large stores take longer.'],
  ['Should I choose WordPress or a custom-coded website?', 'WordPress is quick and easy to manage for content-led sites. A custom React or PHP build is better when you need special features, higher speed or full control.'],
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
   DESIGN: clean "Hostinger-style" blog post
   Brand purple (#673de6), white canvas, soft lavender surfaces, DM Sans
------------------------------------------------------------------- */
const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&display=swap');

.wl-post{
  --ac:#673de6; --ac-d:#5025d1; --ac-soft:#f4f0ff; --ac-line:#e3dafc;
  --dark:#2f1c6a; --ink:#1d1e20; --body:#3d3b52; --muted:#727586;
  --line:#e8e9ee; --card:#f8f7fc; --ok:#00b090;
  --bad:#d13438; --bad-soft:#fff5f5; --bad-line:#fbd5d5;
  --warn:#b7791f; --warn-soft:#fffaf0; --warn-line:#f6e2b3;
  --ok-d:#007a64; --ok-soft:#e8f8f4; --ok-line:#b9ece0;
  --font:'DM Sans',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
  font-family:var(--font); color:var(--ink); background:#fff;
  font-size:1.0625rem; line-height:1.8; -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility;
  max-width:100%; overflow-wrap:break-word}
.wl-post *{box-sizing:border-box}
.wl-post p{font-family:var(--font) !important; color:var(--body) !important; line-height:1.85 !important; margin:0 0 20px !important; font-size:1.0625rem !important}
.wl-post strong{color:var(--ink) !important; font-weight:700}
.wl-post a{color:var(--ac) !important; font-weight:600; text-decoration:underline; text-decoration-thickness:1.5px; text-underline-offset:3px; text-decoration-color:rgba(103,61,230,.35); transition:text-decoration-color .2s, color .2s}
.wl-post a:hover{color:var(--ac-d) !important; text-decoration-color:var(--ac)}
.wl-post ::selection{background:var(--ac); color:#fff}

/* reading progress bar (scroll-driven, no JS) */
.wl-progress{position:fixed; top:0; left:0; width:100%; height:4px; z-index:9999; transform-origin:0 50%; transform:scaleX(0); background:linear-gradient(90deg,#8b66ff,var(--ac)); pointer-events:none}
@supports (animation-timeline:scroll()){
  .wl-progress{animation:wlprog linear both; animation-timeline:scroll(root)}
  @keyframes wlprog{to{transform:scaleX(1)}}
}

/* ---------- QUICK ANSWER (lead) ---------- */
.wl-lead{position:relative; margin:0 0 30px; padding:30px 32px 10px; border-radius:26px; overflow:hidden;
  background:linear-gradient(135deg,#f1ecff 0%,#faf8ff 60%,#fff 100%); border:1px solid var(--ac-line)}
.wl-lead::before{content:""; position:absolute; left:0; top:0; bottom:0; width:6px; background:linear-gradient(180deg,#8b66ff,var(--ac))}
.wl-lead .k{display:inline-flex; align-items:center; gap:8px; margin:0 0 14px; padding:6px 14px; border-radius:999px; background:var(--ac); color:#fff; font-size:.74rem; font-weight:800; letter-spacing:.12em; text-transform:uppercase}
.wl-post .wl-lead p{font-size:1.2rem !important; line-height:1.7 !important; color:var(--ink) !important; font-weight:500; letter-spacing:-.01em; margin:0 0 20px !important}

/* ---------- WHAT TO LOOK FOR ---------- */
.wl-checks{margin:0 0 36px}
.wl-checks .hd{display:block; margin:0 0 14px; color:var(--muted); font-size:.8rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase}
.wl-checks .grid{display:grid; gap:14px; grid-template-columns:repeat(auto-fit,minmax(180px,1fr))}
.wl-chk{position:relative; padding:20px 18px 18px; border-radius:20px; background:#fff; border:1px solid var(--line); box-shadow:0 18px 36px -30px rgba(47,28,106,.5); transition:transform .25s, border-color .25s, box-shadow .25s}
.wl-chk:hover{transform:translateY(-4px); border-color:var(--ac-line); box-shadow:0 24px 40px -26px rgba(103,61,230,.45)}
.wl-chk .no{display:grid; place-items:center; width:34px; height:34px; margin:0 0 14px; border-radius:11px; background:var(--ac-soft); color:var(--ac); font-size:.85rem; font-weight:800; letter-spacing:.04em}
.wl-chk b{display:block; margin:0 0 4px; color:var(--ink); font-size:1rem; font-weight:700; line-height:1.3; letter-spacing:-.01em}
.wl-chk span.d{display:block; color:var(--muted); font-size:.88rem; line-height:1.5}
@media (max-width:900px){.wl-checks .grid{grid-template-columns:repeat(2,minmax(0,1fr))}}

/* ---------- TABLE OF CONTENTS ---------- */
.wl-top{display:block; margin:36px 0 56px}
.wl-box{border-radius:24px; padding:30px 32px; background:var(--ac-soft); border:1px solid var(--ac-line)}
.wl-post .wl-box h3{margin:0 0 16px !important; padding:0 !important; border:0 !important; font-family:var(--font) !important; font-size:1.2rem !important; font-weight:700 !important; letter-spacing:-.02em; color:var(--ink) !important}
.wl-post .wl-box ol{margin:0 !important; padding:0 !important; list-style:none !important}
.wl-toc{counter-reset:toc; display:grid; gap:2px 36px; grid-template-columns:minmax(0,1fr)}
@media (min-width:760px){.wl-toc{grid-template-columns:repeat(2,minmax(0,1fr))}}
.wl-post .wl-toc li{margin:0 !important; padding:0 !important; list-style:none !important}
.wl-toc li::before{display:none !important}
.wl-post .wl-toc a{counter-increment:toc; display:flex; align-items:center; gap:14px; padding:10px 0; color:var(--ink) !important; font-weight:500; font-size:.99rem; line-height:1.4; text-decoration:none !important; transition:color .2s, transform .2s}
.wl-toc a::before{content:counter(toc,decimal-leading-zero); flex:none; min-width:24px; color:var(--ac); font-size:.82rem; font-weight:800; letter-spacing:.06em}
.wl-post .wl-toc a:hover{color:var(--ac) !important; transform:translateX(3px)}
.wl-toc a:focus-visible{outline:2px solid var(--ac); outline-offset:3px; border-radius:6px}

/* ---------- SECTION HEADINGS ---------- */
.wl-post h2.wl-h{display:block; margin:72px 0 24px !important; padding:0 !important; border:0 !important; scroll-margin-top:100px;
  font-family:var(--font) !important; font-size:clamp(1.55rem,3vw,2.1rem) !important; line-height:1.22 !important; font-weight:800 !important; letter-spacing:-.03em; color:var(--ink) !important; position:relative}
.wl-post h2.wl-h::before,.wl-post h2.wl-h::after{content:none !important}
.wl-post h2.wl-h > span.n{display:grid; place-items:center; width:48px; height:48px; margin:0 0 16px; border-radius:15px; background:linear-gradient(135deg,#8b66ff,var(--ac)); color:#fff !important; font-size:1rem; font-weight:800; letter-spacing:.04em; box-shadow:0 14px 26px -12px rgba(103,61,230,.75)}
.wl-post h2.wl-h > span.t{display:block}
.wl-post h2.wl-h.plain{display:block; padding-left:20px !important}
.wl-post h2.wl-h.plain::before{content:"" !important; position:absolute; left:0; top:.14em; bottom:.14em; width:6px; border-radius:6px; background:var(--ac)}

/* ---------- SUB HEADING ---------- */
.wl-post h3.wl-h3{display:flex; align-items:center; gap:12px; margin:40px 0 14px !important; padding:0 !important; border:0 !important; font-family:var(--font) !important; font-size:1.35rem !important; line-height:1.3 !important; font-weight:700 !important; letter-spacing:-.02em; color:var(--ink) !important}
.wl-post h3.wl-h3::before{content:""; flex:none; width:10px; height:10px; border-radius:50%; background:var(--ac); box-shadow:0 0 0 5px var(--ac-soft)}

/* ---------- IN-ARTICLE IMAGE ---------- */
.wl-fig{margin:6px 0 26px; padding:0; border-radius:24px; overflow:hidden; border:1px solid var(--line); background:var(--card); box-shadow:0 24px 50px -34px rgba(47,28,106,.55)}
.wl-fig img{display:block; width:100% !important; height:auto !important; max-height:none !important; object-fit:cover; transition:transform .5s}
.wl-post .wl-fig a{display:block; text-decoration:none !important; cursor:pointer; overflow:hidden}
.wl-post .wl-fig a:hover img{transform:scale(1.03)}
.wl-post .wl-fig a:focus-visible{outline:3px solid var(--ac); outline-offset:-3px}

/* ---------- PROBLEM / COST CALLOUTS ---------- */
.wl-co{display:flex; gap:16px; align-items:flex-start; margin:0 0 14px; padding:22px 24px; border-radius:22px; border:1px solid}
.wl-co .ic{flex:none; display:grid; place-items:center; width:40px; height:40px; border-radius:13px; font-size:1.05rem; font-weight:800}
.wl-co .bd{min-width:0}
.wl-co .lb{display:block; margin:2px 0 6px; font-size:.76rem; font-weight:800; letter-spacing:.12em; text-transform:uppercase}
.wl-post .wl-co p{margin:0 !important; font-size:1.02rem !important; line-height:1.75 !important}
.wl-co.problem{background:var(--bad-soft); border-color:var(--bad-line)}
.wl-co.problem .ic{background:#fde3e3; color:var(--bad)}
.wl-co.problem .lb{color:var(--bad)}
.wl-co.cost{background:var(--warn-soft); border-color:var(--warn-line)}
.wl-co.cost .ic{background:#fdefc9; color:var(--warn)}
.wl-co.cost .lb{color:var(--warn)}

/* ---------- SOLUTION LABEL ---------- */
.wl-sol{display:flex; align-items:center; gap:12px; margin:30px 0 16px; color:var(--ink); font-size:1.15rem; font-weight:800; letter-spacing:-.02em}
.wl-sol::before{content:"✓"; flex:none; display:grid; place-items:center; width:30px; height:30px; border-radius:10px; background:var(--ok); color:#fff; font-size:.85rem; font-weight:800}
.wl-sol::after{content:""; flex:1; height:1px; background:var(--line)}

/* ---------- LISTS ---------- */
.wl-post ul.wl-list{margin:0 0 26px !important; padding:0 !important; list-style:none !important; display:grid; gap:12px}
.wl-post ul.wl-list li{position:relative; list-style:none !important; margin:0 !important; padding:2px 0 2px 38px !important; color:var(--body) !important; line-height:1.7 !important}
.wl-post ul.wl-list li::marker{content:"" !important}
.wl-post ul.wl-list li::before{content:"✓" !important; position:absolute; left:0; top:3px; width:26px; height:26px; border-radius:50%; background:var(--ac-soft); color:var(--ac); font-size:.75rem; font-weight:800; display:grid; place-items:center; border:1px solid var(--ac-line)}

/* ---------- KEY TAKEAWAY ---------- */
.wl-tip{position:relative; margin:10px 0 28px; padding:26px 30px; border-radius:24px; overflow:hidden; background:radial-gradient(110% 160% at 100% 0%,rgba(130,92,255,.55),transparent 60%),var(--dark)}
.wl-tip .k{display:inline-block; margin:0 0 10px; color:#cbbcff; font-size:.74rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase}
.wl-post .wl-tip p{position:relative; margin:0 !important; color:#fff !important; font-size:1.1rem !important; line-height:1.7 !important; font-weight:500}

/* ---------- STEP CARDS ---------- */
.wl-post ol.wl-steps{margin:0 0 28px !important; padding:0 !important; list-style:none !important; display:grid; gap:14px; counter-reset:st}
.wl-step{position:relative; display:flex; gap:18px; align-items:flex-start; padding:22px 24px; border-radius:22px; background:#fff; border:1px solid var(--line); box-shadow:0 18px 38px -32px rgba(47,28,106,.5); transition:border-color .25s, transform .25s, box-shadow .25s}
.wl-step:hover{border-color:var(--ac-line); transform:translateX(4px); box-shadow:0 22px 40px -28px rgba(103,61,230,.45)}
.wl-step .num{flex:none; display:grid; place-items:center; width:46px; height:46px; border-radius:15px; background:linear-gradient(135deg,#8b66ff,var(--ac)); color:#fff; font-size:1.05rem; font-weight:800; box-shadow:0 12px 22px -12px rgba(103,61,230,.7)}
.wl-step b{display:block; margin:0 0 4px; color:var(--ink); font-size:1.08rem; font-weight:700; letter-spacing:-.015em; line-height:1.35}
.wl-post .wl-step p{margin:0 !important; font-size:1rem !important; line-height:1.7 !important}

/* ---------- QUESTIONS ---------- */
.wl-post ol.wl-qs{margin:0 0 28px !important; padding:0 !important; list-style:none !important; display:grid; gap:12px; grid-template-columns:repeat(2,minmax(0,1fr)); counter-reset:q}
.wl-qs li{display:flex; align-items:flex-start; gap:14px; margin:0 !important; padding:16px 18px !important; border-radius:18px; background:var(--card); border:1px solid var(--line); color:var(--ink) !important; font-weight:500; line-height:1.55 !important; list-style:none !important; transition:border-color .2s, background .2s}
.wl-qs li:hover{background:var(--ac-soft); border-color:var(--ac-line)}
.wl-qs li::before{counter-increment:q; content:counter(q); flex:none; display:grid; place-items:center; width:30px; height:30px; border-radius:10px; background:#fff; color:var(--ac); border:1px solid var(--ac-line); font-size:.85rem; font-weight:800}
.wl-qs li:last-child:nth-child(odd){grid-column:1 / -1}

/* ---------- RED FLAGS ---------- */
.wl-post ul.wl-flags{margin:0 0 28px !important; padding:0 !important; list-style:none !important; display:grid; gap:12px; grid-template-columns:repeat(2,minmax(0,1fr))}
.wl-flags li{display:flex; align-items:flex-start; gap:14px; margin:0 !important; padding:16px 18px !important; border-radius:18px; background:var(--bad-soft); border:1px solid var(--bad-line); color:var(--ink) !important; font-weight:500; line-height:1.55 !important; list-style:none !important}
.wl-flags li::before{content:"✕"; flex:none; display:grid; place-items:center; width:28px; height:28px; border-radius:50%; background:var(--bad); color:#fff; font-size:.72rem; font-weight:800}

/* ---------- TABLE ---------- */
.wl-tablewrap{overflow-x:auto; margin:14px 0 28px; border:1px solid var(--line); border-radius:22px; box-shadow:0 18px 40px -30px rgba(47,28,106,.45); -webkit-overflow-scrolling:touch}
.wl-table{width:100%; border-collapse:separate; border-spacing:0; min-width:640px; background:#fff}
.wl-table th,.wl-table td{padding:18px 22px; text-align:left; border-bottom:1px solid var(--line); font-size:.98rem; line-height:1.5; vertical-align:top}
.wl-table th{background:var(--dark); color:#fff !important; font-weight:700; font-size:.92rem; letter-spacing:.02em}
.wl-table td{color:var(--body) !important}
.wl-table td:first-child{font-weight:700; color:var(--ink) !important; background:var(--card)}
.wl-table tbody tr:hover td{background:var(--ac-soft)}
.wl-table tr:last-child td{border-bottom:0}

/* ---------- FAQ ---------- */
.wl-faq{border:1px solid var(--line); border-radius:18px; background:#fff; margin:0 0 12px; overflow:hidden; transition:border-color .2s, box-shadow .2s}
.wl-faq:hover{border-color:var(--ac-line)}
.wl-faq summary{cursor:pointer; list-style:none; position:relative; padding:22px 66px 22px 24px; font-weight:700; font-size:1.05rem; color:var(--ink) !important; line-height:1.45; letter-spacing:-.01em}
.wl-faq summary::-webkit-details-marker{display:none}
.wl-faq summary:focus-visible{outline:2px solid var(--ac); outline-offset:-2px}
.wl-faq summary::after{content:"+" !important; position:absolute; right:20px; top:50%; transform:translateY(-50%); width:34px; height:34px; border-radius:50%; background:var(--ac-soft); color:var(--ac); display:grid; place-items:center; font-size:1.4rem; font-weight:500; line-height:1; transition:background .2s, color .2s, transform .25s}
.wl-faq[open]{border-color:var(--ac-line); box-shadow:0 18px 36px -28px rgba(103,61,230,.6)}
.wl-faq[open] summary{color:var(--ac) !important}
.wl-faq[open] summary::after{background:var(--ac); color:#fff; transform:translateY(-50%) rotate(45deg)}
.wl-post .wl-faq p{padding:0 24px; margin:0 0 22px !important; font-size:1.02rem !important}

/* ---------- CTA ---------- */
.wl-cta{position:relative; margin:72px 0 8px; padding:clamp(36px,6vw,64px) clamp(24px,5vw,56px); border-radius:30px; text-align:center; overflow:hidden; background:radial-gradient(110% 130% at 100% 0%,rgba(130,92,255,.75),transparent 55%),radial-gradient(90% 120% at 0% 100%,rgba(103,61,230,.6),transparent 55%),var(--dark)}
.wl-cta::before{content:""; position:absolute; inset:0; background-image:radial-gradient(rgba(255,255,255,.14) 1px,transparent 1px); background-size:22px 22px; -webkit-mask-image:linear-gradient(180deg,transparent,#000 45%,transparent); mask-image:linear-gradient(180deg,transparent,#000 45%,transparent)}
.wl-post .wl-cta h3{position:relative; margin:0 0 14px !important; padding:0 !important; border:0 !important; display:block; font-family:var(--font) !important; color:#fff !important; font-size:clamp(1.7rem,4vw,2.5rem) !important; line-height:1.15 !important; font-weight:800 !important; letter-spacing:-.035em}
.wl-post .wl-cta h3::before{display:none}
.wl-post .wl-cta p{position:relative; color:#ddd6fb !important; max-width:620px; margin:0 auto !important; font-size:1.1rem !important}
.wl-pts{position:relative; display:flex; flex-wrap:wrap; gap:10px; justify-content:center; margin:26px 0 0; padding:0; list-style:none}
.wl-pts li{display:inline-flex; align-items:center; gap:8px; padding:8px 16px; border-radius:999px; background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.22); color:#fff; font-size:.9rem; font-weight:600}
.wl-pts li::before{content:"✓"; color:#7ff0d3; font-weight:800}

.wl-btns{position:relative; display:flex; flex-wrap:wrap; gap:14px; justify-content:center; margin-top:30px}
.wl-post a.wl-btn{display:inline-flex; align-items:center; justify-content:center; min-height:54px; padding:14px 32px; border-radius:14px; font-size:1rem; font-weight:700; text-decoration:none !important; transition:transform .2s, box-shadow .2s, background .2s}
.wl-post a.wl-btn:hover{transform:translateY(-3px)}
.wl-post a.wl-btn:focus-visible{outline:3px solid #fff; outline-offset:3px}
.wl-post a.wl-btn.p{background:#fff; color:var(--ac-d) !important; box-shadow:0 16px 30px -14px rgba(255,255,255,.6)}
.wl-post a.wl-btn.s{background:rgba(255,255,255,.1); color:#fff !important; border:1.5px solid rgba(255,255,255,.4)}
.wl-post a.wl-btn.s:hover{background:rgba(255,255,255,.2)}

@media (prefers-reduced-motion:reduce){
  .wl-post *{transition:none !important}
  .wl-progress{animation:none !important; display:none}
}

/* ---------- TABLET / MOBILE ---------- */
@media (max-width:760px){
  .wl-post ol.wl-qs,.wl-post ul.wl-flags{grid-template-columns:minmax(0,1fr)}
  .wl-qs li:last-child:nth-child(odd){grid-column:auto}
}
@media (max-width:540px){
  .wl-post{font-size:1rem}
  .wl-post p{font-size:1rem !important}
  .wl-post .wl-lead p{font-size:1.08rem !important}
  .wl-lead{padding:24px 20px 6px; border-radius:22px}
  .wl-checks .grid{grid-template-columns:minmax(0,1fr)}
  .wl-post h2.wl-h{margin-top:56px !important}
  .wl-box{padding:22px 18px; border-radius:20px}
  .wl-co{padding:18px 16px; gap:12px}
  .wl-step{padding:18px 16px; gap:14px}
  .wl-tip{padding:22px 20px; border-radius:20px}
  .wl-cta{border-radius:24px}
  .wl-post a.wl-btn{width:100%}
  .wl-faq summary{padding:18px 56px 18px 18px; font-size:1rem}
  .wl-post .wl-faq p{padding:0 18px}
  .wl-table th,.wl-table td{padding:14px 16px}
}

/* FEATURED IMAGE FIX: image crop na ho, poori dikhe. Ye apne aap meta.image ke naam se kaam karta hai, naam badlo to yaha kuch badalna nahi hai */
${imgSel.join(',')}{width:100% !important; height:auto !important; max-height:none !important; aspect-ratio:auto !important; object-fit:contain !important; border-radius:22px}
${imgSel.map((q) => `*:has(> ${q})`).join(',')}{height:auto !important; max-height:none !important; aspect-ratio:auto !important}
`;

/* Renders [text](url) links and **bold** inside a string */
function Rich({ text }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const external = !link[2].includes('weblaunchpro.in');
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
      return <h3 className="wl-h3">{b.x}</h3>;
    case 'img':
      return (
        <figure className="wl-fig">
          {b.href ? (
            <a href={b.href} target="_blank" rel="noopener noreferrer" aria-label={b.alt}>
              <img src={b.src} alt={b.alt} loading="lazy" />
            </a>
          ) : (
            <img src={b.src} alt={b.alt} loading="lazy" />
          )}
        </figure>
      );
    case 'callout':
      return (
        <div className={`wl-co ${b.kind}`}>
          <span className="ic" aria-hidden="true">{b.ic}</span>
          <div className="bd">
            <span className="lb">{b.label}</span>
            <p>
              <Rich text={b.x} />
            </p>
          </div>
        </div>
      );
    case 'sol':
      return <div className="wl-sol">{b.x}</div>;
    case 'tip':
      return (
        <div className="wl-tip">
          <span className="k">{b.label}</span>
          <p>
            <Rich text={b.x} />
          </p>
        </div>
      );
    case 'steps':
      return (
        <ol className="wl-steps">
          {b.items.map(([title, text], i) => (
            <li className="wl-step" key={i}>
              <span className="num" aria-hidden="true">{i + 1}</span>
              <div>
                <b>{title}</b>
                <p>
                  <Rich text={text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case 'qs':
      return (
        <ol className="wl-qs">
          {b.items.map((q, i) => (
            <li key={i}>{q}</li>
          ))}
        </ol>
      );
    case 'flags':
      return (
        <ul className="wl-flags">
          {b.items.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      );
    case 'ul':
      return (
        <ul className="wl-list">
          {b.items.map((it, i) => (
            <Item key={i} it={it} />
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="wl-tablewrap">
          <table className="wl-table">
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((c, j) => (
                    <td key={j}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

export default function Post() {
  return (
    <div className="wl-post">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="wl-progress" aria-hidden="true" />

      <div className="wl-lead">
        <span className="k">Quick answer</span>
        <p>{lead}</p>
      </div>

      {intro.map((t, i) => (
        <p key={i}>{t}</p>
      ))}

      <div className="wl-checks">
        <span className="hd">{checksTitle}</span>
        <div className="grid">
          {checks.map(([t, d], i) => (
            <div className="wl-chk" key={t}>
              <span className="no">{String(i + 1).padStart(2, '0')}</span>
              <b>{t}</b>
              <span className="d">{d}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="wl-top">
        <nav className="wl-box" aria-label="In this article">
          <h3>In This Article</h3>
          <ol className="wl-toc">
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
      </div>

      {sections.map((s) => (
        <section key={s.id}>
          <h2 id={s.id} className={s.n ? 'wl-h' : 'wl-h plain'}>
            {s.n && <span className="n">{s.n}</span>}
            <span className="t">{s.title}</span>
          </h2>
          {s.blocks.map((b, k) => (
            <Block key={k} b={b} />
          ))}
        </section>
      ))}

      <h2 id="faqs" className="wl-h plain">Frequently asked questions</h2>
      {faqs.map(([q, a]) => (
        <details className="wl-faq" key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}

      <div className="wl-cta">
        <h3>Want a website from a top web design company in India?</h3>
        <p>
          Tell WebLaunch-Pro about your business and get a clear, itemised quote and timeline within 24 hours.
        </p>
        <ul className="wl-pts">
          <li>Custom website design</li>
          <li>E-commerce and WordPress</li>
          <li>SEO-friendly development</li>
        </ul>
        <div className="wl-btns">
          <a className="wl-btn p" href="/contact-us/">Get Your Free Quote</a>
          <a className="wl-btn s" href="https://wa.me/919302770758" target="_blank" rel="noopener noreferrer">
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
}