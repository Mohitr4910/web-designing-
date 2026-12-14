import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import heroBg from '../../../assets/website-design/Minimal Cyan Bubble Abstract Background.webp';
import hero from '../../../assets/website-design/Teal Laptop UI Teamwork Scene.webp';
import processImg from '../../../assets/website-design/our-process.webp';

const faqs = [
    {
        "q": "Website design cost: how much should I expect to pay?",
        "a": "It depends on the number of pages, how original the design is and which features you need, such as bookings or online payments. A simple site costs much less than one with many pages and special tools. Share your requirements and we will send you a written quote."
    },
    {
        "q": "How long does it take to design a website?",
        "a": "A simple site usually takes about one week from the first call to launch. Bigger sites with extra features take longer, and we will give you a clear date once we know what you need."
    },
    {
        "q": "What is the difference between web design and web development?",
        "a": "Web design is how the site looks and how people use it: layout, colours, fonts and the path a visitor takes. Web development is the coding that makes it work. We do both, so you don't have to coordinate two different people."
    },
    {
        "q": "Will my website work properly on mobile phones?",
        "a": "Yes. Every site we make is responsive, which means it adjusts to any screen size. We test on real phones and tablets before launch, since most of your visitors will probably come from mobile."
    },
    {
        "q": "Which technology will you use to build my website?",
        "a": "We work with React, Django and WordPress. WordPress suits simple sites where you want to edit text yourself. React with Django suits fast sites with logins, payments or special features. We will suggest one after we understand your needs."
    },
    {
        "q": "I am searching for a website designer near me. Do we need to meet?",
        "a": "No. Most of our work happens over phone, WhatsApp, email and video calls, so we can work with you wherever you are. If you are in Bhopal and prefer meeting in person, we can arrange that."
    },
    {
        "q": "Will a new website help me show up on Google?",
        "a": "A good design makes it easier for Google to read your site: fast loading, mobile-friendly, clear headings and clean page titles. We set all of that up. Ranking also depends on your content and your competition, so nobody can honestly promise a position on Google."
    }
];

export const meta = {
  title: 'Website Design',
  order: 1,
  icon: 'layout',
  fullPage: true,
  shortDescription: 'Professional, mobile-friendly website design with custom layouts, fast loading and SEO-ready pages.',
  metaTitle: 'Professional Website Design Services | WebLaunch Pro',
  metaDescription: 'Get a professional, mobile-friendly website designed for your business. Custom layouts, fast loading, SEO-ready pages. Request a quote from WebLaunch Pro.',
  faqs,
  updated: '2026-12-13'
};

const WA = 'https://wa.me/919302770758';
const MAIL = 'mohitrahangdale67890@gmail.com';
const QUOTE = '/contact-us/?service=Website%20Design';

const features = [
  ["Original layouts.", "Your design is made for you. We don't copy a ready-made theme and swap in your logo.", "M4 4h16v16H4zM4 9h16M9 9v11"],
  ["Mobile-friendly pages.", "Your site works properly on phones, tablets and desktops.", "M7 2h10v20H7zM11 18h2"],
  ["Clear navigation.", "Visitors can find your services, prices and contact details without hunting for them.", "M12 2a10 10 0 100 20 10 10 0 000-20zM16 8l-2 6-6 2 2-6z"],
  ["Fast loading.", "We compress images and keep the code light, because slow sites lose visitors and rank lower on Google.", "M13 2L4 14h7l-1 8 9-12h-7z"],
  ["SEO-ready structure.", "Proper headings, page titles, meta descriptions and clean URLs from day one.", "M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5"],
  ["Contact tools.", "Enquiry form, WhatsApp button, click-to-call and Google Maps, wherever they help.", "M4 4h16v12H9l-5 4z"],
];
const steps = [
  ["We talk first.", "We ask about your business, your customers and what you want the website to do."],
  ["We plan the structure.", "We decide which pages you need, what goes on each page and how visitors move between them. We sketch the website layout and you approve it before any design starts."],
  ["We design the key pages.", "You see the homepage and main inner pages first. You tell us what to change and we revise it."],
  ["We build it.", "Once the design is approved, we turn it into a working website using React, Django or WordPress, whichever suits your project."],
  ["We test and launch.", "We check it on different phones and browsers, test every form, check the speed, and then take it live."],
  ["We stay available.", "If something breaks or you want a change after launch, you can reach us."],
];
const factors = [
  ["Number of pages.", "A five-page site and a thirty-page site are very different jobs."],
  ["How original the design is.", "A fully original design takes more time than adjusting an existing layout."],
  ["Features.", "Booking forms, online payments and login areas add work."],
];
const why = [
  ["We design and build.", "The same person who designs your site also builds it, so nothing gets lost between the design and the final site."],
  ["We explain things simply.", "A professional website designer should not hide behind technical words. If you ask a question, you get a straight answer."],
  ["We keep search in mind.", "Your site is built so Google can read and understand it."],
  ["We tell you what we think.", "If an idea won't work for your customers, we say so and suggest something better."],
];
const checks = [
  "Can a new visitor tell what you do within five seconds?",
  "Is there one clear next step on every page, like call, book or buy?",
  "Does the page show that you are real, with an address, phone number, reviews or past work?",
];

// [class, top, left, size]
const sets = {
  a: [["soft", "-8%", "-6%", 320], ["soft", "65%", "82%", 180], ["ring", "12%", "88%", 56], ["dot", "18%", "94%", 14]],
  b: [["soft", "55%", "-4%", 240], ["soft", "-10%", "72%", 380], ["ring", "80%", "90%", 48], ["dot", "85%", "14%", 14]],
  c: [["soft", "20%", "4%", 100], ["soft", "-30%", "38%", 420], ["soft", "60%", "78%", 80], ["ring", "68%", "6%", 52], ["dot", "24%", "85%", 14]],
};

function Circles({ variant = "a" }) {
  return (
    <div className="circles" aria-hidden="true">
      {sets[variant].map(([type, top, left, size], i) => (
        <span key={i} className={`c-${type}`} style={{ top, left, "--s": `${size}px` }} />
      ))}
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <div className="faq">
      {faqs.map(({ q, a }, i) => (
        <div className="faq-item" key={q}>
          <h3>
            <button id={`q${i}`} aria-expanded={open === i} aria-controls={`a${i}`}
              onClick={() => setOpen(open === i ? null : i)}>
              {q}<span className="chev" aria-hidden="true" />
            </button>
          </h3>
          <p id={`a${i}`} role="region" aria-labelledby={`q${i}`} hidden={open !== i}>{a}</p>
        </div>
      ))}
    </div>
  );
}

const P = ({ to, children }) => (
  <Link className="pill-link" to={to === 'website-development-company-in-bhopal' ? `/services/${to}/` : `/contact-us/?service=${to}`}>{children}</Link>
);
const H2 = ({ a, b }) => <h2><em>{a}</em> {b}</h2>;
const Quote = () => <Link className="btn primary" to={QUOTE}>Get a Quote</Link>;

function Section({ variant, tint, className = "", children }) {
  return (
    <section className={`sec ${tint ? "tint" : ""} ${className}`}>
      <Circles variant={variant} />
      <div className="wrap">{children}</div>
    </section>
  );
}

export default function Body() {
  return (
    <div className="wd">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
        <img className="hero-img" src={hero} width="1672" height="941" loading="eager" fetchpriority="high"
          alt="Three designers arranging website blocks on a large laptop screen" />
        <div className="hero-text">
          <span className="label">WebLaunch Pro</span>
          <h1><em>Website Design</em> Services That Bring You Real Customers</h1>
          <p>Your website is usually the first thing a customer sees of your business. If it loads slowly, looks messy on a phone or doesn't tell people what to do next, they leave. Most of them never come back.</p>
          <ul className="ticks row"><li>Mobile-friendly</li><li>Fast loading</li><li>SEO-ready</li></ul>
          <div className="btns"><Quote /><a className="btn secondary" href={WA}>Call / WhatsApp +91 93027 70758</a></div>
        </div>
      </header>

      <Section variant="a" className="center">
        <p className="narrow lead">At WebLaunch Pro, we do website design that is clean, fast and easy to use. Our web design work is built around one question: will a visitor understand what you offer and how to reach you within a few seconds? We design for shops, startups, clinics, schools and freelancers who need a website that brings in enquiries, not just one that looks good in a screenshot.</p>
        <H2 a="What is" b="website design, and why does it matter?" />
        <p className="narrow">Website design is everything a visitor sees and feels when they open your site: layout, colours, fonts, images, buttons and the way they move from page to page. Good web design makes that journey simple. Bad web design makes people stop and think, and people who have to think usually leave.</p>
      </Section>

      <Section variant="b" tint>
        <H2 a="What you" b="get with our website design services" />
        <p>Our website design services include:</p>
        <ul className="wd-grid three">
          {features.map(([t, d, path]) => (
            <li className="card" key={t}>
              <span className="icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg></span>
              <p><strong>{t}</strong> {d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section variant="c" className="center">
        <H2 a="Who we" b="design websites for" />
        <p className="narrow">We design for local shops, startups, clinics, schools, restaurants, real estate agents, travel companies and freelancers. A doctor needs easy appointment booking. A restaurant needs a menu that reads well on a phone. A startup needs to explain its product in ten seconds. We plan each design around what your customers want to do on your site.</p>
        <p className="narrow links">Need something more specific? See our pages on <P to="website-development-company-in-bhopal">Website Development</P>, <P to="custom-website-development">Custom Website Development</P>, <P to="business-website-development">Business Website Development</P>, <P to="small-business-websites">Websites for Small Businesses</P>, <P to="ecommerce">E-Commerce Website Design</P>, <P to="portfolio-websites">Portfolio Websites</P>, <P to="website-redesign">Website Redesign</P> and the <P to="react-development">React</P>, <P to="django-development">Django</P> and <P to="wordpress-development">WordPress</P> development pages.</p>
      </Section>

      <section className="sec process">
        <div className="wrap center">
          <H2 a="How we" b="design your website, step by step" />
          <p>Here is how a typical project runs, from the first call to launch day.</p>
        </div>
        <img className="process-img" src={processImg} width="1672" height="941" loading="lazy"
          alt="How we design your website: Talk, Plan, Design, Build, Launch, Support" />
        <div className="wrap">
          <p className="center">A simple site takes about one week.</p>
          <ol className="wd-grid three">
            {steps.map(([t, d], i) => <li key={t}><span className="badge" aria-hidden="true">{i + 1}</span><p><strong>{t}</strong> {d}</p></li>)}
          </ol>
        </div>
      </section>

      <Section variant="a" tint>
        <H2 a="What makes" b="a good website design?" />
        <p>People often judge a site by how it looks, but looks are only part of it. Good website design answers a few plain questions:</p>
        <ul className="ticks">
          {checks.map((c) => <li key={c}>{c}</li>)}
        </ul>
        <p>The best website design is usually simple. Simple website design puts the important things first, uses plenty of white space and sticks to two or three fonts.</p>
        <p>Modern website design is clean and calm. Every web page design should have one purpose, one message and one clear button. If you answer no to any question above, the design needs more work.</p>
      </Section>

      <Section variant="b">
        <div className="panel center">
          <Circles variant="c" />
          <H2 a="Responsive" b="web design: built for the phone first" />
          <p className="narrow">Most people will open your site on a phone before they ever see it on a computer. That is why we use responsive web design on every project. A responsive website design adjusts itself to any screen, so text stays readable, buttons are easy to tap and images don't spill off the side. We design the mobile version first and then scale it up for larger screens.</p>
        </div>
      </Section>

      <Section variant="c" tint>
        <H2 a="Website design" b="cost and packages" />
        <p>We don't believe in one fixed price for every site, because no two projects are the same. The website design cost for your project, and our website design packages, depend mainly on:</p>
        <ul className="wd-grid three">{factors.map(([t, d]) => <li className="card" key={t}><p><strong>{t}</strong> {d}</p></li>)}</ul>
        <p>If your budget is tight, say so at the start. We can begin with the pages you need most, such as Home, Services, About and Contact, and add more later. Send us your requirements and we will reply with a written quote that lists what is included. When you compare website design prices from different companies, check what each quote includes.</p>
        <Quote />
      </Section>

      <Section variant="a">
        <H2 a="Why choose" b="WebLaunch Pro as your web design company?" />
        <p>Choosing a web design company or website design company is mostly about trust. Whether it is a freelancer, a web design agency or a bigger website design agency, you should know who does the work. Here is how we work:</p>
        <ul className="wd-grid four">{why.map(([t, d], i) => <li className="card" key={t}><span className="num">0{i + 1}</span><p><strong>{t}</strong> {d}</p></li>)}</ul>
      </Section>

      <Section variant="b" tint>
        <div className="panel center">
          <Circles variant="a" />
          <H2 a="Ready to" b="start your website design project?" />
          <p className="narrow">Tell us about your business and what you want your website to do. We will get back to you with ideas and a clear quote. There is no obligation to go ahead.</p>
          <p>Call or WhatsApp: <a href="tel:+919302770758">+91 93027 70758</a><br />Email: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
          <div className="btns"><Quote /><Link className="btn secondary" to="/contact-us/">Contact Us</Link></div>
        </div>
      </Section>

      <Section variant="c">
        <H2 a="Frequently" b="asked questions about website design" />
        <FAQ />
      </Section>

    </div>
  );
}

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800&display=swap");
.wd{--cyan-1:#CBF2FC;--cyan-2:#DDF7FC;--cyan-3:#EEFCFE;--teal:#57BFC7;--teal-dark:#307080;--orange:#FF7A00;--orange-soft:#E28440;--yellow:#F5CC4C;--peach:#FFF2DF;--dark:#23292E;--navy:#182038;--body:#4A5560;--white:#FFFFFF}
.wd,.wd *{box-sizing:border-box}
.wd{font:500 17px/1.7 Montserrat,system-ui,sans-serif;color:var(--body);background:var(--white);overflow-x:clip}
.wd img{display:block;max-width:100%}
.wd h1,.wd h2{font-weight:800;line-height:1.08;letter-spacing:-.02em;color:var(--dark);margin:0 0 24px}
.wd h1{font-size:clamp(2.2rem,4.5vw,3.8rem)}
.wd h2{font-size:clamp(1.8rem,3vw,2.8rem)}
.wd h1 em,.wd h2 em{font-style:normal;color:var(--orange)}
.wd ul,.wd ol{list-style:none;padding:0;margin:24px 0}
.wd strong{display:block;color:var(--dark);font-weight:800}
.wrap{position:relative;z-index:1;max-width:1232px;margin:auto;padding:0 16px}
.sec{position:relative;overflow:hidden;padding:56px 0}
.tint{background:var(--cyan-3)}
.center{text-align:center}
.narrow{max-width:820px;margin-inline:auto}
.lead{margin-bottom:56px}

.hero{display:grid;align-items:center;gap:8px;padding:32px 16px;background-color:var(--cyan-3);background-size:cover;background-position:left center}
.hero-img{order:2;width:100%;height:auto;max-width:820px;margin:auto}
.hero-text{max-width:592px}
.label{display:inline-block;background:var(--white);color:var(--teal-dark);border-radius:99px;padding:4px 16px;font-weight:700;margin-bottom:16px}
.btns{display:flex;flex-wrap:wrap;gap:12px}
.center .btns{justify-content:center}
.btn{display:inline-block;border:2px solid transparent;border-radius:99px;padding:12px 26px;font-weight:700;text-decoration:none}
.primary{background:var(--orange);color:var(--white)}
.secondary{border-color:var(--dark);color:var(--dark)}

.ticks li{position:relative;padding-left:34px;margin-bottom:12px;text-align:left}
.ticks li::before{content:"✓";position:absolute;left:0;top:3px;width:22px;height:22px;border-radius:50%;background:var(--orange);color:var(--white);font:800 13px/22px Montserrat,sans-serif;text-align:center}
.ticks.row{display:flex;flex-wrap:wrap;gap:0 20px}

.wd-grid{display:grid;gap:24px;grid-template-columns:1fr;text-align:left}
.card{background:var(--white);border:1px solid #E6EEF2;border-radius:28px;padding:28px;box-shadow:0 12px 32px rgba(24,32,56,.07);transition:transform .2s}
.card:hover{transform:translateY(-6px)}
.card p{margin:0}
.icon{display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:var(--peach);margin-bottom:16px}
.icon svg{width:30px;fill:none;stroke:var(--orange);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.num{font-size:3.5rem;font-weight:800;line-height:1;color:var(--orange);display:block;margin-bottom:12px}
.badge{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--orange);color:var(--white);font-weight:800}
.pill-link{display:inline-block;border:2px solid var(--teal);border-radius:99px;padding:0 14px;margin:4px 0;color:var(--teal-dark);font-weight:700;text-decoration:none}
.links{line-height:2.6}
.process .process-img{width:min(960px,100%);height:auto;margin:24px auto}

.panel{position:relative;overflow:hidden;border-radius:36px;padding:48px 24px;background:linear-gradient(120deg,var(--cyan-1),var(--cyan-3))}
.panel>:not(.circles){position:relative}
.panel a:not(.btn){color:var(--navy);font-weight:700;overflow-wrap:anywhere}

.faq{max-width:820px;margin:auto}
.faq-item{border-bottom:1px solid #E6EEF2}
.faq h3{margin:0;font-size:1.05rem}
.faq button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:20px 0;background:none;border:0;cursor:pointer;text-align:left;font:800 inherit;font-family:inherit;color:var(--dark)}
.chev{flex:0 0 10px;height:10px;margin-right:8px;border:solid var(--orange);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .2s}
.faq [aria-expanded="true"] .chev{transform:rotate(225deg)}

.circles{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.circles span{position:absolute;width:var(--s);height:var(--s)}
.c-soft{border-radius:50%;background:rgba(255,255,255,.4)}
.sec:not(.tint)>.circles .c-soft{background:rgba(203,242,252,.4)}
.sec .panel .c-soft{background:rgba(255,255,255,.45)}
.c-ring{border-radius:50%;border:8px solid var(--yellow)}
.c-dot{border-radius:50%;background:#4AA3E0}

.wd a:focus-visible,.wd button:focus-visible{outline:3px solid var(--navy);outline-offset:3px}

@media(min-width:700px){.three,.four{grid-template-columns:1fr 1fr}}
@media(min-width:900px){.sec{padding:88px 0}.three{grid-template-columns:repeat(3,1fr)}.four{grid-template-columns:repeat(4,1fr)}}
@media(min-width:1024px){
  .hero{grid-template-columns:minmax(0,9fr) minmax(0,11fr);gap:24px;padding:32px max(24px,calc((100% - 1320px) / 2))}
  .hero-img{max-width:100%;max-height:520px;object-fit:contain}
  .hero-text h1{font-size:clamp(2rem,3vw,3rem);margin-bottom:16px}
  .hero-text p{font-size:16px;margin:0}
  .hero-text .ticks{margin:16px 0}
}
/* Mobile: heading, phir image, phir baaki content */
@media(max-width:1023px){
  .hero{gap:16px}
  .hero-text{display:contents}
  .hero-text>*{order:4;margin:0}
  .hero-text>.label{order:1;justify-self:start}
  .hero-text>h1{order:2}
  .hero-img{order:3}
  .wd .hero-text>.ticks{margin:0}
  .process{display:flex;flex-direction:column}
  .process>.wrap:first-of-type{display:contents}
  .process>.wrap:first-of-type>*{order:3;padding:0 16px}
  .process>.wrap:first-of-type>h2{order:1}
  .process .process-img{order:2}
  .process>.wrap:last-of-type{order:4;width:100%}
}
@media(prefers-reduced-motion:reduce){.wd *{transition:none!important}}
`;