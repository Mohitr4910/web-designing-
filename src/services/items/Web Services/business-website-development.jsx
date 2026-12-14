import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import hero from '../../../assets/website-design/business-website-hero.webp';

const faqs = [
  {
    "q": "Does a small shop need several pages?",
    "a": "Not always. One well-organised page can be a sensible start. Add separate service pages when each service needs its own clear explanation."
  },
  {
    "q": "Can I update the information myself?",
    "a": "WordPress is useful for editing text and images. For other builds, tell us what changes often so we can plan suitable controls."
  },
  {
    "q": "Can you redesign my old business website?",
    "a": "Yes. We first review what should be kept, what is out of date and whether rebuilding is necessary."
  },
  {
    "q": "Will you write the content?",
    "a": "Share what you have and discuss content help before we agree the scope. You should always check facts, prices and service claims before publishing."
  },
  {
    "q": "How will I know the website is helping?",
    "a": "Track enquiries, calls and the pages people visit. Ask new customers how they found you. These signals show what to improve, although they will not capture every visit or sale."
  },
  {
    "q": "Do I need a new website or only a few changes?",
    "a": "If the current site is secure, works on phones and is easy to update, focused changes may be enough. A rebuild makes sense when basic problems affect the whole site."
  }
];

export const meta = {
  title: 'Business Website Development',
  order: 5,
  icon: 'briefcase',
  fullPage: true,
  shortDescription: 'Clear business websites with service pages, easy enquiries and a mobile-friendly design.',
  metaTitle: 'Business Website Development Services | WebLaunch Pro',
  metaDescription: 'Business website development for clear service pages, easy enquiries and mobile visitors. Get a written scope and quote from WebLaunch Pro.',
  faqs,
  updated: '2026-12-14'
};

const WA = 'https://wa.me/919302770758';
const MAIL = 'mohitrahangdale67890@gmail.com';
const QUOTE = '/contact-us/?service=Business%20Website%20Development';

const include = [
  ["Clear service pages", "Each important service gets a simple explanation: who it is for, what is included and how to ask for it. Visitors should not have to guess.", "M6 3h9l4 4v14H6zM9 11h7M9 15h7"],
  ["Easy contact options", "We can add call buttons, WhatsApp links, a map and an enquiry form. Fewer form fields make it easier for someone to get in touch.", "M4 5h16v11H9l-5 4zM8 10h8"],
  ["About your business", "Tell visitors who you are, where you work and how you serve customers. Real photos and accurate details build more confidence than large claims.", "M4 21V9l8-6 8 6v12M9 21v-6h6v6"],
  ["Work and customer proof", "Show genuine projects, certificates or customer feedback when you have permission. We do not recommend invented testimonials, ratings or client logos.", "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"],
  ["Booking or management features", "If your team handles appointments, requests or customer records, we can discuss a login area or dashboard. These features are added only when they help your daily work.", "M4 5h16v16H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4"],
];
const steps = [
  ["Learn about your business", "We discuss your services, customers, locations and common questions."],
  ["Plan pages and features", "We prepare a page list, decide the main action and note what you need to provide."],
  ["Review the layout", "You check the structure and design direction before the full build."],
  ["Develop and add content", "We build the pages and connect forms or other agreed features. You confirm business information for accuracy."],
  ["Test the website", "We check forms, links, contact buttons, mobile screens and loading behaviour."],
  ["Launch and explain", "We publish the site and explain how agreed updates will be handled."],
];
const questions = [
  "Which pages and features are included?",
  "Who will hold the domain, hosting and website access?",
  "How are changes approved and charged?",
  "How will forms and mobile screens be tested?",
  "What support is offered after launch?",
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
    <div className="bwd">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header className="hero">
        <img className="hero-img" src={hero} width="1916" height="821" loading="eager" fetchpriority="high"
          alt="Business website development: a client reviewing a website on a tablet while a developer types on a laptop" />
        <div className="wrap hero-in">
          <div className="hero-text">
            <h1><em>Business Website Development</em> Services That Help Customers Choose You</h1>
            <p>Before people call, visit or pay, many of them look you up. They want to know what you offer, whether you serve their area and how to reach you. A clear business website answers these questions at any hour, so your first conversation can start further ahead.</p>
            <div className="hero-btn">
              <Link className="btn primary" to={QUOTE}>Discuss Your Business Website</Link>
              <a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
                <FaWhatsapp aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="sec">
        <div className="wrap center">
          <p className="narrow lead">WebLaunch Pro offers business website development for shops, service providers, consultants, institutes and growing companies. We organise your information around what customers ask, then build and test the website using React, Django or WordPress.</p>
          <H2 a="What is" b="business website development?" />
          <p className="narrow">Business website development means planning and building a website that supports how your company works. It can present services, collect enquiries, take appointment requests or show completed work. The right features depend on your goal, not on how many effects can fit on a screen.</p>
        </div>
      </section>

      <section className="sec flush">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Is building a website" b="for business worth it?" />
          <p className="narrow">It is worth it when the site solves a real need. You may want customers to understand your services before calling, find your address easily or send complete enquiries. Social media can bring attention, but your website gives you a home where you decide how information is arranged.</p>
          <p className="narrow">A website will not fix an unclear offer or guarantee sales. It works best when prices, service details and contact information are accurate and someone replies to enquiries.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="What we include" b="in a business website" />
            <p className="narrow">The final list is agreed for your project. These are the parts most businesses should consider.</p>
          </div>
          <ul className="services">
            {include.map(([t, d, path]) => (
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
        <div className="wrap center">
          <H2 a="A website for" b="different business goals" />
          <p className="narrow">A repair service may need quick calls and a clear service area. A training institute may need course information and admission enquiries. A consultant may want appointment requests, while a manufacturer may need product details and quotation forms.</p>
          <p className="narrow">Start by naming the one action you most want a visitor to take. We can then place that action clearly on relevant pages and keep the journey short.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap center">
          <H2 a="Keeping your website" b="accurate after launch" />
          <p className="narrow">An old price, a closed branch or a phone number nobody answers can lose a customer's trust quickly. Decide who in your business will check the website and how often. A short monthly check is a useful habit.</p>
          <p className="narrow">Look at contact details, opening hours, service descriptions and offers. Send a test enquiry to make sure it reaches the right inbox. When you complete new work, add it if the client agrees. Small, accurate updates keep the site useful without requiring a full redesign. Also keep your domain and hosting renewals in your calendar, so the website does not go offline because a date was missed.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center"><H2 a="Our development" b="process" /></div>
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

      <section className="sec flush">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Mobile and" b="search-friendly foundations" />
          <p className="narrow">Customers should be able to read your pages and contact you from a phone. We use responsive layouts, readable headings, descriptive page titles, clean URLs and compressed images.</p>
          <p className="narrow">These foundations help people and search engines understand the site. Ranking also depends on useful content, competition, reputation and ongoing work. No honest developer can guarantee a first-page position on Google.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="cost">
            <H2 a="What affects" b="cost and timeline?" />
            <p>The price depends on the number of pages, original design work, content and features. A simple enquiry website needs less work than a portal with logins and payments.</p>
            <p>Our Standard plan is Rs. 7,999 + 18% GST and Premium is Rs. 13,999 + 18% GST. A Custom Plan is quoted for different requirements. Check the written scope to see what your plan includes. Ask about domain, hosting, paid tools and later updates so you can budget for the full cost.</p>
            <p>A simple website usually takes about one week. Extra features or delayed content and approvals can extend this time.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center">
            <H2 a="Choosing a" b="business website development company" />
            <p>Before you appoint a business website development company, ask:</p>
          </div>
          <ul className="ticks two">{questions.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="note">Ask for answers in writing before paying an advance. Choose a team that explains technical choices in words you understand and is willing to say when a feature is unnecessary.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap center">
          <H2 a="What" b="to prepare" />
          <p className="narrow">Gather your business name, service list, contact details, address or service area, logo if available, real photos and two or three websites you like. A rough document is fine. Tell us which questions customers ask repeatedly, because those answers often make useful website content.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Talk about your" b="business website" />
          <p className="narrow">Even a short message about your services is enough to start. We can meet in Bhopal or work with you by phone, WhatsApp, email or video call. Share your goal and we will suggest a practical next step, with no obligation to proceed.</p>
            <p>Call or WhatsApp: <a href={WA}>+91 93027 70758</a><br />Email: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
            <div className="btns">
              <Link className="btn primary" to={QUOTE}>Get a Quote</Link>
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
.bwd{--tint:#F1FCFE;--cyan:#CBF2FC;--teal-dark:#307080;--orange:#FF7A00;--peach:#FFF2DF;--dark:#23292E;--navy:#182038;--line:#E3EEF2;
  font:500 17px/1.7 Montserrat,system-ui,sans-serif;color:#4A5560;background:#fff;overflow-x:clip}
.bwd *{box-sizing:border-box}
.bwd h1,.bwd h2,.bwd h3{color:var(--dark);font-weight:800;margin:0}
.bwd h1,.bwd h2{letter-spacing:-.02em;line-height:1.12;margin-bottom:22px}
.bwd h1{font-size:clamp(1.9rem,6.5vw,2.5rem)}
.bwd h2{font-size:clamp(1.65rem,3vw,2.5rem)}
.bwd h3{font-size:1.12rem;line-height:1.35;margin-bottom:8px}
.bwd h1 em,.bwd h2 em{font-style:normal;color:var(--orange)}
.bwd p{margin:0 0 16px}
.bwd ul,.bwd ol{list-style:none;padding:0;margin:28px 0}
.bwd a:not(.btn){color:var(--teal-dark);font-weight:700;overflow-wrap:anywhere}
.bwd .wrap{max-width:1232px;margin:auto;padding:0 16px}
.bwd .sec{padding:52px 0}
.bwd .tint{background:var(--tint)}
.bwd .center{text-align:center}
.bwd .narrow{max-width:830px;margin-inline:auto}
.bwd .lead{margin-bottom:52px;font-size:1.08rem;color:var(--dark)}

.bwd .btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.bwd .btn{display:inline-block;border:2px solid transparent;border-radius:99px;padding:12px 26px;font-weight:700;text-decoration:none;text-align:center}
.bwd .primary{background:var(--orange);color:#fff}
.bwd .secondary{border-color:var(--dark);color:var(--dark)}

/* Hero: image peeche, upar halka black transparent layer */
.bwd .hero{position:relative;display:flex;align-items:center;overflow:hidden;background:#0B1C26}
.bwd .hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:68% center}
/* Kaala pan kam/zyada karna ho to .6 (mobile) aur .35 (desktop) badlein */
.bwd .hero::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.6)}
.bwd .hero-in{position:relative;z-index:1;width:100%;padding-top:48px;padding-bottom:52px}
.bwd .hero h1,.bwd .hero p{color:#fff}
.bwd .hero h1 em{color:#5BD6F5}
.bwd .hero-btn{display:flex;align-items:center;gap:16px}
.bwd .hero-btn a.wa{position:relative;display:grid;place-items:center;width:54px;height:54px;flex:none;border-radius:50%;background:linear-gradient(145deg,#2BD96B,#12A84A);color:#fff;font-size:30px;box-shadow:0 8px 20px rgba(18,168,74,.35);transition:transform .2s}
.bwd .hero-btn a.wa:hover{transform:translateY(-3px) scale(1.06)}
.bwd .hero-btn a.wa::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #25D366;animation:bwd-pulse 2s ease-out infinite;pointer-events:none}
@keyframes bwd-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(1.5);opacity:0}}

.bwd .services,.bwd .steps,.bwd .promises{display:grid;gap:22px;grid-template-columns:1fr}
.bwd .card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:28px;box-shadow:0 12px 30px rgba(24,32,56,.06)}
.bwd .card p{margin:0}
.bwd .icon{display:grid;place-items:center;width:60px;height:60px;border-radius:18px;background:var(--peach);margin-bottom:18px}
.bwd .icon svg{width:30px;height:30px;fill:none;stroke:var(--orange);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.bwd .badge{display:block;font-size:2.6rem;line-height:1;color:var(--orange);margin-bottom:12px}

.bwd .ticks{display:grid;gap:14px;grid-template-columns:1fr}
.bwd .ticks li{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px 16px 56px;color:var(--dark)}
.bwd .ticks li::before{content:"✓";position:absolute;left:18px;top:18px;width:24px;height:24px;border-radius:50%;background:var(--orange);color:#fff;font-weight:800;font-size:13px;line-height:24px;text-align:center}
.bwd .note{background:var(--peach);border-radius:16px;padding:18px 22px;color:var(--dark);text-align:center;margin:0}

.bwd .panel{border-radius:32px;padding:44px 22px;background:linear-gradient(120deg,var(--cyan),var(--tint))}
.bwd .panel p:last-child{margin-bottom:0}

.bwd .cost{background:var(--navy);color:#E8EEF6;border-radius:32px;padding:40px 24px}
.bwd .cost h2{color:#fff}
.bwd .cost p:last-child{margin:0}

.bwd .faq{max-width:830px;margin:28px auto 0}
.bwd .faq-item{background:#fff;border:1px solid var(--line);border-radius:16px;margin-bottom:12px;padding:0 20px}
.bwd .faq h3{margin:0;font-size:1.02rem}
.bwd .faq button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:18px 0;background:none;border:0;cursor:pointer;text-align:left;font-family:inherit;font-size:inherit;font-weight:800;color:var(--dark)}
.bwd .chev{flex:0 0 10px;height:10px;margin-right:4px;border:solid var(--orange);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .2s}
.bwd [aria-expanded="true"] .chev{transform:rotate(225deg)}

.bwd a:focus-visible,.bwd button:focus-visible{outline:3px solid var(--navy);outline-offset:3px}

.bwd .hero-btn .btn{min-width:0}
@media(max-width:480px){.bwd .hero-btn{gap:10px}.bwd .hero-btn .btn{padding:12px 16px;font-size:14px;white-space:nowrap}.bwd .hero-btn a.wa{width:48px;height:48px;font-size:26px}}
.bwd .sec.flush{padding-top:0}
@media(min-width:700px){
  .bwd .services,.bwd .steps,.bwd .ticks.two{grid-template-columns:1fr 1fr}
  .bwd .services li:last-child,.bwd .ticks li:last-child:nth-child(odd){grid-column:1/-1}
}
@media(min-width:1024px){
  .bwd .sec{padding:84px 0}
  .bwd .sec.flush{padding-top:0}
  .bwd .steps{grid-template-columns:repeat(3,1fr)}
  .bwd .services{grid-template-columns:repeat(6,1fr)}
  .bwd .services li{grid-column:span 2}
  .bwd .services li:nth-child(n+4){grid-column:span 3}
  .bwd .cost{padding:56px 72px}
  .bwd .hero{min-height:clamp(520px,42.85vw,680px)}
  .bwd .hero-img{object-position:right 15%}
  .bwd .hero::after{background:linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,.35) 55%,rgba(0,0,0,.3))}
  .bwd .hero-text{width:44%}
  .bwd .hero h1{font-size:clamp(1.9rem,2.9vw,2.8rem)}
  .bwd .hero p{font-size:clamp(15px,1.15vw,17px)}
}
/* Hero: kam height, heading 3 line */
.bwd .hero h1{font-size:min(5.8vw,2.1rem);text-wrap:balance}
@media(min-width:600px) and (max-width:1023px){.bwd .hero h1{max-width:560px}}
.bwd .hero-in{padding-top:32px;padding-bottom:36px}
@media(min-width:1024px){
  .bwd .hero{min-height:clamp(430px,33vw,500px)}
  .bwd .hero-in{padding-top:28px;padding-bottom:28px}
  .bwd .hero-text{width:52%}
  .bwd .hero h1{font-size:clamp(1.9rem,2.75vw,2.5rem)}
  .bwd .hero p{max-width:540px}
}
@media(prefers-reduced-motion:reduce){.bwd *{transition:none!important}.bwd .hero-btn a.wa::after{animation:none;opacity:0}}
`;