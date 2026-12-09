export const meta = {
  slug: 'how-to-choose-website-development-company',
  title: 'How to Choose the Right Website Development Company for Your Business',
  excerpt:
    'The right website development company gives you a clear written quote, shows live work, commits to a realistic timeline and explains everything in plain language.',
  date: '2026-12-09', // YYYY-MM-DD
  category: 'Web Development',
  tags: [
    'Website Development Company',
    'Business Website',
    'Website Cost India',
    'Hiring Guide',
    'Web Design',
  ],
  // FEATURED IMAGE: yaha apni featured image ka path lagao
  // (public folder me image rakho, naam me space ya special character mat rakho)
  image: '/Choosing the Right Web Development Company.webp',
  readingTime: 6,
  metaTitle: 'How to Choose the Right Website Development Company for Your Business',
  metaDescription:
    'Confused about which website development company to hire? Learn how to compare pricing, check real portfolios, avoid false promises and choose a partner you can trust.',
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

const lead = `The right website development company is one that gives you a clear written quote with no hidden costs, shows live and verifiable work, commits to a realistic timeline in a signed agreement, and explains everything in plain language. Before hiring, check four things: the full price breakup, real portfolio projects you can open and test, a milestone-based delivery plan, and post-launch support terms. If a company fails on any one of these, keep looking.`;

const intro = [
  `Choosing a developer feels risky because most business owners are not technical people. You are expected to judge quality, pricing and timelines in a field you do not work in every day. That is exactly why so many businesses end up overpaying, waiting months for delivery, or launching a website that does not bring a single enquiry. Below are the four most common problems, and a practical solution for each.`,
];

const checks = [
  ['Full price breakup', 'An itemized quote with nothing hidden'],
  ['Real portfolio', 'Live projects you can open and test'],
  ['Milestone plan', 'Dates and payments tied to delivery'],
  ['Support terms', 'What is covered after launch, and for how long'],
];

// n = step number badge (kept from the "1. 2. 3." in your headings)
const sections = [
  {
    id: 'pricing-confusion-and-hidden-costs',
    n: '01',
    title: 'Pricing Confusion and Hidden Costs',
    blocks: [
      { t: 'callout', kind: 'problem', ic: '!', label: 'The problem', x: `One agency quotes ₹15,000 for a website, while another asks for ₹1,50,000. Both say they will build "a complete website," and you have no way to understand why the gap is so large.` },
      { t: 'callout', kind: 'cost', ic: '?', label: 'What usually happens', x: `The low quote often leaves out domain, hosting, SSL, extra pages, revisions or basic SEO. These show up later as "additional charges." In other cases, the site is built on a cheap, poorly coded template that slows down or breaks as your business grows.` },
      { t: 'sol', x: 'The solution' },
      {
        t: 'ul',
        items: [
          'Ask for an itemized quote covering design, development, number of pages, domain, hosting, SSL, SEO setup, revisions and support.',
          'Ask directly: "What is NOT included in this price?"',
          'Compare quotes on what you receive, not only on the final number.',
          'Make sure the domain, hosting account and source files are registered in your name.',
          'Ask what each extra page, change or feature will cost after launch.',
        ],
      },
      { t: 'tip', label: 'Key takeaway', x: `A fair price is one where you know exactly what you are paying for and what happens when you need changes later.` },
    ],
  },
  {
    id: 'big-promises-and-delivery-delays',
    n: '02',
    title: 'Big Promises and Delivery Delays',
    blocks: [
      { t: 'callout', kind: 'problem', ic: '!', label: 'The problem', x: `Before you sign, the agency promises everything: fast delivery, unlimited changes, even a top Google ranking. After the advance payment, replies slow down and deadlines keep moving.` },
      { t: 'callout', kind: 'cost', ic: '₹', label: 'What it costs you', x: `A late launch means lost leads, wasted ad budget and endless follow-up calls. Many business owners lose more money from delay than from the actual development fee.` },
      { t: 'sol', x: 'The solution' },
      {
        t: 'ul',
        items: [
          'Get a written timeline with milestones, such as design approval, development, testing and launch, each with a date.',
          'Link payments to milestones. For example, 30% advance, 40% after design approval and 30% after launch, instead of paying everything upfront.',
          'Ask who your single point of contact will be and how often you will receive progress updates.',
          'Add a clause in the agreement about what happens if the deadline is missed.',
          'Be careful with anyone who guarantees "#1 ranking on Google." No honest company can promise that.',
        ],
      },
    ],
  },
  {
    id: 'too-much-technical-jargon',
    n: '03',
    title: 'Too Much Technical Jargon',
    blocks: [
      { t: 'callout', kind: 'problem', ic: '!', label: 'The problem', x: `Developers often use terms like UI/UX, SEO-friendly, CMS, custom code, WordPress or React. You nod along without fully understanding, and that makes it impossible to judge whether the recommended technology actually suits your business.` },
      { t: 'callout', kind: 'cost', ic: '₹', label: 'What it costs you', x: `You cannot tell which technology your business truly needs and which one is being sold just to increase the bill.` },
      { t: 'sol', x: 'The solution' },
      {
        t: 'ul',
        items: [
          'A good company explains technology in terms of your business goals, not buzzwords.',
          'Ask: "Why this technology for my business, and what happens if I want to change it later?"',
          'Ask simple questions. Can I update content myself? Will the site load fast on mobile? Can I add new pages or an online store later?',
        ],
      },
      { t: 'p', x: `As a rough guide:` },
      {
        t: 'table',
        head: ['If you need...', 'A technology that often fits'],
        rows: [
          ['A business site you can edit yourself', 'WordPress or another CMS'],
          ['A highly custom, fast web application', 'Custom code (React, Node, etc.)'],
          ['An online store', 'A dedicated e-commerce platform'],
        ],
      },
      { t: 'tip', label: 'Warning sign', x: `If a developer cannot explain their choice in two or three simple sentences, treat that as a warning sign.` },
    ],
  },
  {
    id: 'portfolios-that-are-not-real',
    n: '04',
    title: 'Portfolios That Are Not Real',
    blocks: [
      { t: 'callout', kind: 'problem', ic: '!', label: 'The problem', x: `Many agencies show attractive designs that were never built, or that were created by someone else. A beautiful screenshot tells you nothing about how the website performs in real life.` },
      { t: 'callout', kind: 'cost', ic: '₹', label: 'What it costs you', x: `You hire based on looks and later discover the website is slow, insecure or difficult to use on a phone.` },
      { t: 'sol', x: 'The solution' },
      {
        t: 'ul',
        items: [
          'Ask for live website links, not just images.',
          'Open those sites on your phone and check speed, navigation and overall trust.',
          'Test them with free tools like Google PageSpeed Insights to check speed and mobile performance.',
          'Ask exactly what the agency did on each project: design, development, SEO or only a part of it.',
          'Request contact details of one or two past clients and ask about their experience.',
        ],
      },
      { t: 'tip', label: 'Key takeaway', x: `A strong website is judged by its speed, security and mobile-friendliness, not just by how it looks in a screenshot.` },
    ],
  },
  {
    id: 'simple-5-step-process-to-compare-companies',
    title: 'A Simple 5-Step Process to Compare Companies',
    blocks: [
      { t: 'p', x: `If you are shortlisting two or three agencies, follow this order:` },
      {
        t: 'steps',
        items: [
          ['Define your goal first.', 'Decide whether you need leads, online sales, bookings or just a professional presence. This keeps every quote comparable.'],
          ['Request the same details from everyone.', 'Give each company the same requirements so the quotes can be compared fairly.'],
          ['Review live work.', 'Open their projects, test them on mobile and check loading speed.'],
          ['Have one honest conversation.', 'Notice whether they listen, ask questions about your business and explain things clearly.'],
          ['Read the agreement.', 'Check ownership, payment milestones, timeline, revisions and support terms before paying anything.'],
        ],
      },
    ],
  },
  {
    id: 'questions-to-ask-before-you-hire',
    title: 'Questions to Ask Before You Hire',
    blocks: [
      {
        t: 'qs',
        items: [
          'Can you give me a detailed, itemized quote?',
          'Who owns the website, domain and source code after delivery?',
          'What is the timeline, and what happens if it is delayed?',
          'Will the website be mobile-friendly and optimized for speed?',
          'What does post-launch support include, and for how long?',
          'Can I see live projects similar to my business?',
          'What basic SEO setup is included?',
        ],
      },
    ],
  },
  {
    id: 'red-flags-to-avoid',
    title: 'Red Flags to Avoid',
    blocks: [
      {
        t: 'flags',
        items: [
          'A price far lower than every other quote, with no clear breakup',
          'Pressure to pay the full amount upfront',
          'No written agreement or timeline',
          'Guaranteed rankings or "unlimited everything"',
          'A portfolio with no live links',
          'Vague answers when you ask who will actually work on your project',
        ],
      },
    ],
  },
  {
    id: 'final-thoughts',
    title: 'Final Thoughts',
    blocks: [
      { t: 'tip', label: 'In short', x: `Choosing a website development company is a business decision, not just a design purchase. Look for transparent pricing, honest timelines, simple explanations and real, verifiable work. A company that is open about all four will usually also be a reliable partner long after your website goes live.` },
    ],
  },
];

const faqs = [
  ['How long does it take to build a business website?', 'A simple business website typically takes a few weeks, while larger or custom projects take longer. Always get a milestone-based timeline in writing.'],
  ['Should I choose the cheapest website development company?', 'Not automatically. Price matters, but hidden costs, poor quality and missing support can end up costing more. Compare what is included, not just the total.'],
  ['Do I need to pay for maintenance after launch?', 'Yes, in most cases. Websites need updates, backups and security checks. Ask upfront whether support is included and for how long.'],
  ['Is WordPress or custom development better?', 'It depends on your goals and budget. WordPress suits most business websites, while custom development suits unique features and large-scale projects.'],
  ['Can I update my website myself after it is built?', 'You should be able to. Ask whether the website comes with an easy admin panel and whether the company will train you to use it.'],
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

/* ---------- FOUR THINGS TO CHECK ---------- */
.wl-checks{margin:0 0 36px}
.wl-checks .hd{display:block; margin:0 0 14px; color:var(--muted); font-size:.8rem; font-weight:800; letter-spacing:.14em; text-transform:uppercase}
.wl-checks .grid{display:grid; gap:14px; grid-template-columns:repeat(4,minmax(0,1fr))}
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
.wl-table{width:100%; border-collapse:separate; border-spacing:0; min-width:560px; background:#fff}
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

      <div className="wl-checks">
        <span className="hd">Check these four things before you hire</span>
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

      {intro.map((t, i) => (
        <p key={i}>{t}</p>
      ))}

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
        <h3>Planning a website for your business?</h3>
        <p>
          Contact us for a free consultation and a clear, itemized quote with no hidden charges.
        </p>
        <ul className="wl-pts">
          <li>Free consultation</li>
          <li>Itemized quote</li>
          <li>No hidden charges</li>
        </ul>
        <div className="wl-btns">
          <a className="wl-btn p" href="/contact-us/">Get a Free Consultation</a>
          <a className="wl-btn s" href="https://wa.me/919302770758" target="_blank" rel="noopener noreferrer">
            WhatsApp Us
          </a>
        </div>
      </div>
    </div>
  );
}