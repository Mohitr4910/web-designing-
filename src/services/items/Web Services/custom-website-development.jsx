import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import hero from '../../../assets/website-design/Custom Website Development.webp';

const faqs = [
  {
    "q": "Is custom website development more expensive than a template?",
    "a": "Usually, yes at the start, because more planning, coding and testing are involved. It is worth it only when the extra features solve a real problem for your business."
  },
  {
    "q": "Can you rebuild only one part of my existing website?",
    "a": "Often this is possible. We need to check the current code and platform first, then tell you whether adding to it or rebuilding is safer."
  },
  {
    "q": "What should I prepare before asking for a quote?",
    "a": "Write down your main goal, who will use the website, the tasks they should complete and two or three sites you like."
  },
  {
    "q": "Can my website grow later?",
    "a": "Yes, if growth is considered during planning. Tell us what you expect to add, even if you do not want it in the first version."
  },
  {
    "q": "Will I have to use a particular technology?",
    "a": "We recommend React, Django or WordPress based on your features and on who will update the site. We explain the reason for the choice before building."
  },
  {
    "q": "What if my requirements are not clear yet?",
    "a": "That is common. Describe the problem you want to solve, and we can turn it into a feature list together before anything is built."
  }
];

export const meta = {
  title: 'Custom Website Development',
  order: 3,
  icon: 'code',
  fullPage: true,
  shortDescription: 'Websites, web apps and stores planned around how your business works, with a written scope before we start.',
  metaTitle: 'Custom Website Development Services Company | WebLaunch Pro',
  metaDescription: 'Custom website development services with a written scope and clear quote. Websites, web apps and stores built in React, Django or WordPress. Talk to us.',
  faqs,
  updated: '2026-12-14'
};

const WA = 'https://wa.me/919302770758';
const MAIL = 'mohitrahangdale67890@gmail.com';
const QUOTE = '/contact-us/?service=Custom%20Website%20Development';

const needs = [
  "You need a booking, ordering or quotation flow that works your way.",
  "Different users, such as customers and staff, must see different things.",
  "Your team copies the same information between forms, sheets and messages.",
  "Your current theme or plugins limit what you can change.",
  "You expect to add features as the business grows.",
];
const services = [
  ["Custom web design and build", "Our custom web design services begin with sketches of your key screens. You approve the layout before we write the main code, and the same person who designs it also builds it.", "M3 4h18v13H3zM3 9h18M9 9v8M8 21h8"],
  ["Custom web application development", "Custom web application development is for tools people log in to: customer portals, booking systems, order trackers and admin dashboards. We define who can view, add, edit and delete information before building.", "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"],
  ["Custom WordPress development", "With custom WordPress development, you get a theme or feature shaped to your content while keeping an editor you can manage yourself. We avoid piling on plugins you do not need, because each one has to be updated.", "M4 20h4L19 9l-4-4L4 16zM13 7l4 4"],
  ["Custom ecommerce website development", "Custom ecommerce website development suits stores with special product options, delivery rules or order steps. We plan the cart, payment and order management around how you actually sell.", "M3 4h2l2.5 11h10L20 7H6.5M9 20h.01M17 20h.01"],
];
const promises = [
  ["A written scope", "Before work starts, you receive a list of pages and features, the price, and what is not included. If something is unclear, ask and we will rewrite it in plain language."],
  ["Visible progress", "We show working screens during the build, so you can correct a misunderstanding early instead of discovering it at launch."],
  ["Changes agreed first", "New ideas are normal. We explain the effect on cost and timeline, and continue only after you agree."],
  ["Clear ownership", "Before you pay an advance, we confirm in writing who holds the domain, hosting account, code and content. Third-party tools keep their own licences and charges."],
  ["No impossible promises", "We can build pages that are fast, mobile-friendly and readable by search engines. We cannot honestly guarantee a Google ranking or a certain number of sales."],
];
const steps = [
  ["Discovery", "We ask about your customers, daily tasks, current problems and budget."],
  ["Feature list and plan", "We separate what you need at launch from what can wait. This keeps the first version affordable and focused."],
  ["Screens and data", "We sketch important screens and decide what information the website must store."],
  ["Build and review", "We develop the features in stages and collect your feedback after each one."],
  ["Testing", "We try forms, user roles, payments where used, and different screen sizes. We also check what happens when someone enters wrong information."],
  ["Launch and handover", "We publish the site, check it live and explain how to use the parts you will manage."],
];
const questions = [
  "Who will actually write the code?",
  "What exactly is included in the quote?",
  "How are changes and delays handled?",
  "Will I receive the files and account access?",
  "What support is available after launch, and what does it cost?",
];

function Faq() {
  const [open, setOpen] = useState(null);
  return (
    <div className="faq">
      {faqs.map(({ q, a }, i) => (
        <div className="faq-item" key={q}>
          <h3>
            <button type="button" id={`q${i}`} aria-expanded={open === i} aria-controls={`a${i}`}
              onClick={() => setOpen(open === i ? null : i)}>
              {q}<span className="chev" aria-hidden="true" />
            </button>
          </h3>
          <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} hidden={open !== i}><p>{a}</p></div>
        </div>
      ))}
    </div>
  );
}

const H2 = ({ a, b }) => <h2><em>{a}</em> {b}</h2>;

export default function Body() {
  return (
    <div className="cwd">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header className="hero">
        <div className="wrap hero-in">
          <div className="hero-text">
            <h1><em>Custom Website Development</em> Services Made Around Your Business</h1>
            <p>Some businesses fit neatly into a ready-made theme. Many do not. You may take bookings in an unusual way, show prices that change by customer, or follow an approval step that no plugin handles. When the website cannot match how you work, you end up doing the extra work by hand.</p>
            <img className="hero-img" src={hero} width="1644" height="924" loading="eager" fetchpriority="high"
              alt="Custom website development: a developer working on a laptop with website layout, video and image blocks around him" />
            <div className="hero-btn">
              <Link className="btn primary" to={QUOTE}>Discuss Your Project</Link>
              <a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
                <FaWhatsapp aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="sec">
        <div className="wrap center">
          <p className="narrow lead">WebLaunch Pro provides custom website development for businesses that need more than a template. We start with your process, agree the features in writing and then build the site with React, Django or WordPress.</p>
          <H2 a="What is" b="custom website development?" />
          <p className="narrow">Custom web development means the pages, features and data are planned for one business: yours. A template starts with someone else's layout and asks you to adjust your content to it. A custom website starts with your customers and the tasks they need to finish.</p>
          <p className="narrow">Custom does not have to mean writing every line from zero. Good developers use proven, tested tools for common jobs such as login and security, and write new code where your business is different. That saves time and lowers risk.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="Do you really need" b="a custom website?" />
            <p className="narrow">An honest answer can save you money. A ready theme is often enough if you only need a few information pages and a contact form. A custom web site makes sense when:</p>
          </div>
          <ul className="ticks two">{needs.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="note">If none of these apply, tell us your requirement anyway and we will say if a simpler option fits better.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Custom website" b="or ready template?" />
            <p className="narrow">A template is quicker to launch and costs less at the start. It works well when your needs are common and you are happy to follow its structure. Custom work takes more planning, but the screens, fields and steps follow your business. It also means someone has to maintain the code, so ask how that will be handled.</p>
            <p className="narrow">You can mix both. For example, keep standard pages simple and spend your budget on the one feature that saves your team the most time, such as an online quotation form or a customer dashboard.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center"><H2 a="Our custom web" b="development services" /></div>
          <ul className="services">
            {services.map(([t, d, path]) => (
              <li className="card" key={t}>
                <span className="icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center">
            <H2 a="How we keep the project" b="transparent" />
            <p className="narrow">Trust comes from knowing what is happening, so this is how we want every project to run.</p>
          </div>
          <ul className="promises">
            {promises.map(([t, d]) => (
              <li className="card" key={t}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center"><H2 a="Our" b="process" /></div>
          <ol className="steps">
            {steps.map(([t, d], i) => (
              <li className="card" key={t}>
                <h3><span className="badge">{i + 1}.</span> {t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="cost">
            <H2 a="What affects the" b="cost and timeline" />
            <p>A custom project is priced on its features, so two five-page websites can cost very different amounts. The main factors are the number of user types, payment or third-party connections, the amount of data to move from an old system and how much original design is needed.</p>
            <p>A simple website usually takes about one week. Custom features and web applications take longer, and we give a timeline after the scope is clear. Our Custom Plan is quoted for your requirements. Domain, hosting and paid tools should be listed separately, so you can see the full cost.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="How to choose" b="a custom web development company" />
            <p>Ask any custom website developer or company these questions before you decide:</p>
          </div>
          <ul className="ticks two">{questions.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="note">Be careful when a quote is only one line long or every question gets an instant yes. A dependable custom web developer will explain limits and trade-offs too.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Work with a developer" b="you can speak to" />
            <p className="narrow">If you are in Bhopal, we can meet in person. Clients elsewhere can work with us by phone, WhatsApp, email or video call.</p>
            <p className="narrow">Share your idea, even if it is only a rough list. We will reply with questions, suggestions and a clear next step, with no obligation to go ahead.</p>
            <p>Call or WhatsApp: <a href={WA}>+91 93027 70758</a><br />Email: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
            <div className="btns">
              <Link className="btn primary" to={QUOTE}>Get a Custom Quote</Link>
              <Link className="btn secondary" to="/contact-us/">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center"><H2 a="Frequently" b="asked questions" /></div>
          <Faq />
        </div>
      </section>
    </div>
  );
}

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@500;700;800&display=swap");
.cwd{--tint:#F1FCFE;--cyan:#CBF2FC;--teal-dark:#307080;--orange:#FF7A00;--peach:#FFF2DF;--dark:#23292E;--navy:#182038;--line:#E3EEF2;
  font:500 17px/1.7 Montserrat,system-ui,sans-serif;color:#4A5560;background:#fff;overflow-x:clip}
.cwd *{box-sizing:border-box}
.cwd h1,.cwd h2,.cwd h3{color:var(--dark);font-weight:800;margin:0}
.cwd h1,.cwd h2{letter-spacing:-.02em;line-height:1.12;margin-bottom:22px}
.cwd h1{font-size:clamp(1.9rem,6.5vw,2.5rem)}
.cwd h2{font-size:clamp(1.65rem,3vw,2.5rem)}
.cwd h3{font-size:1.12rem;line-height:1.35;margin-bottom:8px}
.cwd h1 em,.cwd h2 em{font-style:normal;color:var(--orange)}
.cwd p{margin:0 0 16px}
.cwd ul,.cwd ol{list-style:none;padding:0;margin:28px 0}
.cwd a:not(.btn){color:var(--teal-dark);font-weight:700;overflow-wrap:anywhere}
.cwd .wrap{max-width:1232px;margin:auto;padding:0 16px}
.cwd .sec{padding:52px 0}
.cwd .tint{background:var(--tint)}
.cwd .center{text-align:center}
.cwd .narrow{max-width:830px;margin-inline:auto}
.cwd .lead{margin-bottom:52px;font-size:1.08rem;color:var(--dark)}

.cwd .btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.cwd .btn{display:inline-block;border:2px solid transparent;border-radius:99px;padding:12px 26px;font-weight:700;text-decoration:none;text-align:center}
.cwd .primary{background:var(--orange);color:#fff}
.cwd .secondary{border-color:var(--dark);color:var(--dark)}

/* Mobile hero: heading, image, text */
.cwd .hero{background:#fff}
.cwd .hero-img{order:2;display:block;width:calc(100% + 32px);max-width:none;height:auto;aspect-ratio:1044/924;object-fit:cover;object-position:right center;align-self:center;margin:-6px 0 14px}
@media(min-width:600px){.cwd .hero-img{aspect-ratio:4/3}}
@media(min-width:760px){.cwd .hero-img{aspect-ratio:1644/924}}
.cwd .hero h1,.cwd .hero p{color:var(--navy)}
.cwd .hero h1 em{color:#1F3687}
.cwd .hero-in{display:flex;flex-direction:column;padding-top:28px;padding-bottom:32px}
.cwd .hero-text{display:contents}
.cwd .hero-text h1{order:1}
.cwd .hero-text p{order:3}
.cwd .hero-btn{order:4;display:flex;align-items:center;gap:16px}
.cwd .hero-btn a.wa{position:relative;display:grid;place-items:center;width:54px;height:54px;flex:none;border-radius:50%;background:linear-gradient(145deg,#2BD96B,#12A84A);color:#fff;font-size:30px;box-shadow:0 8px 20px rgba(18,168,74,.35);transition:transform .2s}
.cwd .hero-btn a.wa:hover{transform:translateY(-3px) scale(1.06)}
.cwd .hero-btn a.wa::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #25D366;animation:cwd-pulse 2s ease-out infinite;pointer-events:none}
@keyframes cwd-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(1.5);opacity:0}}

.cwd .services,.cwd .steps,.cwd .promises{display:grid;gap:22px;grid-template-columns:1fr}
.cwd .card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:28px;box-shadow:0 12px 30px rgba(24,32,56,.06)}
.cwd .card p{margin:0}
.cwd .icon{display:grid;place-items:center;width:60px;height:60px;border-radius:18px;background:var(--peach);margin-bottom:18px}
.cwd .icon svg{width:30px;height:30px;fill:none;stroke:var(--orange);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.cwd .badge{display:block;font-size:2.6rem;line-height:1;color:var(--orange);margin-bottom:12px}

.cwd .ticks{display:grid;gap:14px;grid-template-columns:1fr}
.cwd .ticks li{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px 16px 56px;color:var(--dark)}
.cwd .ticks li::before{content:"✓";position:absolute;left:18px;top:18px;width:24px;height:24px;border-radius:50%;background:var(--orange);color:#fff;font-weight:800;font-size:13px;line-height:24px;text-align:center}
.cwd .note{background:var(--peach);border-radius:16px;padding:18px 22px;color:var(--dark);text-align:center;margin:0}

.cwd .panel{border-radius:32px;padding:44px 22px;background:linear-gradient(120deg,var(--cyan),var(--tint))}
.cwd .panel p:last-child{margin-bottom:0}

.cwd .cost{background:var(--navy);color:#E8EEF6;border-radius:32px;padding:40px 24px}
.cwd .cost h2{color:#fff}
.cwd .cost p:last-child{margin:0}

.cwd .faq{max-width:830px;margin:28px auto 0}
.cwd .faq-item{background:#fff;border:1px solid var(--line);border-radius:16px;margin-bottom:12px;padding:0 20px}
.cwd .faq h3{margin:0;font-size:1.02rem}
.cwd .faq button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:18px 0;background:none;border:0;cursor:pointer;text-align:left;font-family:inherit;font-size:inherit;font-weight:800;color:var(--dark)}
.cwd .chev{flex:0 0 10px;height:10px;margin-right:4px;border:solid var(--orange);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .2s}
.cwd [aria-expanded="true"] .chev{transform:rotate(225deg)}

.cwd a:focus-visible,.cwd button:focus-visible{outline:3px solid var(--navy);outline-offset:3px}

@media(min-width:700px){
  .cwd .services,.cwd .steps,.cwd .promises,.cwd .ticks.two{grid-template-columns:1fr 1fr}
  .cwd .promises li:last-child,.cwd .ticks li:last-child:nth-child(odd){grid-column:1/-1}
}
@media(min-width:1024px){
  .cwd .sec{padding:84px 0}
  .cwd .hero+.sec{padding-top:32px}
  .cwd .steps{grid-template-columns:repeat(3,1fr)}
  .cwd .promises{grid-template-columns:repeat(6,1fr)}
  .cwd .promises li{grid-column:span 2}
  .cwd .promises li:nth-child(n+4){grid-column:span 3}
  .cwd .cost{padding:56px 72px}
  /* Desktop: image right side, text left ke white hisse par */
  .cwd .hero{position:relative;overflow:hidden}
  .cwd .hero-img{position:absolute;top:0;right:0;width:min(72%,1180px);margin:0;aspect-ratio:1644/924}
  .cwd .hero-in{min-height:max(460px,min(40.5vw,663px));justify-content:center;padding-top:24px;padding-bottom:24px}
  .cwd .hero-text{display:block;width:40%}
  .cwd .hero-text h1,.cwd .hero-text p,.cwd .hero-btn{position:relative;z-index:1}
  .cwd .hero-text h1{font-size:clamp(1.75rem,2.7vw,2.7rem);margin-bottom:16px}
  .cwd .hero-text p{font-size:clamp(14px,1.1vw,17px);line-height:1.65;margin-bottom:20px}
}
@media(prefers-reduced-motion:reduce){.cwd *{transition:none!important}.cwd .hero-btn a.wa::after{animation:none;opacity:0}}
`;