import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import hero from '../../../assets/website-design/website-development-hero.webp';

const faqs = [
  {
    "q": "What is the difference between a website and a web application?",
    "a": "A website mainly gives information, such as your services and contact details. A web application lets users complete tasks, such as booking, ordering or managing an account. Many businesses need a mix of both."
  },
  {
    "q": "Can you develop a site from my existing design?",
    "a": "Yes. Share your design files and we will check them, point out anything that may not work well on small screens and then build it."
  },
  {
    "q": "Will I be able to update the website myself?",
    "a": "With WordPress, you can edit text, images and posts without coding. For React or Django projects, tell us what you need to change often and we can plan an admin area for it."
  },
  {
    "q": "Do you build online stores?",
    "a": "Yes. Product pages, carts and payments are covered on our E-Commerce Website Design page."
  },
  {
    "q": "How much should I budget for a new website?",
    "a": "Our Standard plan is ₹7,999 and Premium is ₹13,999, both plus 18% GST. Larger or unusual projects get a Custom Plan quote."
  },
  {
    "q": "What do you need from me to start?",
    "a": "Your goals, a list of features, any logo or content you already have, and a few websites you like. If you do not have all of this, we can work it out together."
  },
  {
    "q": "Will my website be ready for Google?",
    "a": "We build with clear headings, page titles, meta descriptions, clean URLs and fast loading, which help search engines read your pages. Rankings also depend on your content and competition, so nobody can honestly promise a particular position."
  },
  {
    "q": "Can you add new features to my website later?",
    "a": "Usually, yes. Tell us what you want to add and share the current setup. We will check how the site was built, explain what is possible and give you a quote before starting any work."
  }
];

export const meta = {
  title: 'Website Development',
  order: 2,
  icon: 'code',
  fullPage: true,
  shortDescription: 'Website development in React, Django or WordPress: front end, back end and web apps, tested and live.',
  metaTitle: 'Website Development Services Company | WebLaunch Pro',
  metaDescription: 'Get website development services for your business: front end, back end and web apps in React, Django or WordPress. Request a free quote from WebLaunch Pro.',
  faqs,
  updated: '2026-12-14'
};

const WA = 'https://wa.me/919302770758';
const MAIL = 'mohitrahangdale67890@gmail.com';
const QUOTE = '/contact-us/?service=Website%20Development';

const services = [
  ["Front end web development", "This is everything that runs in the visitor's browser. We build menus, pages, sliders, forms and other interactive parts so they respond quickly and behave the same way across common browsers.", "M3 4h18v14H3zM3 8h18M8 21h8"],
  ["Back end web development", "This is the part your visitors never see: the server, the database and the logic. It stores enquiries, manages user accounts, processes bookings and controls who can see what.", "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01"],
  ["Full stack web development", "Full stack means front end and back end handled together. One team understands how the whole project fits, which means fewer gaps and faster fixes.", "M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5"],
  ["Web application development", "Some businesses need more than pages. A web application lets people do things: book a slot, place an order, track a request or manage records from a dashboard. We plan the user roles and screens first, then build them.", "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],
  ["Website design and development", "Starting from nothing? We handle website design and development as one project. The layout is planned with the code in mind, so what you approve is what gets built.", "M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3"],
];
const tech = [
  ["WordPress", "suits business sites and blogs where you want to change text and photos yourself."],
  ["React", "suits fast, interactive interfaces such as dashboards and booking screens."],
  ["Django", "suits projects with logins, databases and custom rules, with useful security features built in."],
];
const steps = [
  ["Requirements", "We discuss your goals, users and must-have features, then write them down so both sides agree."],
  ["Planning", "We map the pages, the data the site must store and the technology to use."],
  ["Development", "We build in stages and show you working progress, so changes can be made early."],
  ["Testing", "We check forms, links, logins, screen sizes and loading speed before anyone else sees the site."],
  ["Launch", "We connect your domain, move the site to hosting and check it again once it is live."],
  ["After launch", "If something stops working or you want a new feature, contact us and we will tell you what is involved."],
];
const factors = [
  ["Number of pages and templates.", "More unique layouts mean more work."],
  ["Features.", "Logins, payments, bookings and dashboards each need building and testing."],
  ["Content.", "Adding many products or articles takes time."],
  ["Integrations.", "Connecting payment gateways, maps or other services adds effort."],
];
const questions = [
  "Who will write the code, and can you talk to them directly?",
  "Will you own the domain, hosting account and website files?",
  "How will the site be tested before launch?",
  "What happens if something breaks later?",
  "Is the quote written, with features listed clearly?",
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
          <div id={`a${i}`} role="region" aria-labelledby={`q${i}`} hidden={open !== i}>
            <p>
              {q === "Do you build online stores?"
                ? <>Yes. Product pages, carts and payments are covered on our <Link to="/contact-us/?service=ecommerce">E-Commerce Website Design</Link> page.</>
                : a}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

const H2 = ({ a, b }) => <h2><em>{a}</em> {b}</h2>;
const Quote = () => <Link className="btn primary" to={QUOTE}>Get a Free Quote</Link>;

export default function Body() {
  return (
    <div className="wdv">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header className="hero">
        <div className="hero-in">
          <img className="hero-img" src={hero} width="1592" height="892" loading="eager" fetchpriority="high"
            alt="Website development team building a site on a large laptop with HTML, CSS and JavaScript blocks, a server and mobile screens" />
          <div className="hero-text">
            <h1><em>Website Development</em> Services Built to Work Hard for You</h1>
            <p>A website has a job to do. It should take enquiries, show your services, accept bookings or sell your products, and keep doing it while you are busy or asleep. A page that only looks nice but has a broken form or a slow checkout is costing you customers.</p>
            <div className="hero-btn">
              <Quote />
              <a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
                <FaWhatsapp aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="sec">
        <div className="wrap center">
          <p className="narrow lead">WebLaunch Pro offers website development for startups, local businesses, schools, clinics and freelancers. We turn an idea or an approved design into a working, tested, live website. You tell us what it needs to do, and we build it with React, Django or WordPress.</p>
          <H2 a="What is" b="website development?" />
          <p className="narrow">Website development is the work of making a website actually function. Design decides how a page looks. Development writes the code behind it, so that buttons respond, forms reach your inbox, users can log in and information is saved safely. Without it, a design is only a picture of a website. Not sure about the look yet? See our <Link to="/services/website-design/">Website Design</Link> page.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="Our web" b="development services" />
            <p className="narrow">Our website development services cover the full job, so you do not need to hire separate people for each part. This includes web page development services when you only need a new page added.</p>
          </div>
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
          <div className="panel center">
            <H2 a="Responsive" b="web development on every project" />
            <p className="narrow">Your visitors use phones, tablets, laptops and desktops. Responsive web development means one website that rearranges itself to suit each screen. Text stays readable, tables and images fit, and forms are easy to fill with a thumb. You do not pay for a separate mobile site, and you only update your content in one place.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap center">
          <H2 a="Technology" b="we use" />
          <p>We choose the tool after we understand the job, not before.</p>
          <ul className="grid three">
            {tech.map(([t, d]) => <li className="card tech" key={t}><p><strong>{t}</strong> {d}</p></li>)}
          </ul>
          <p className="narrow">If a simple site will do the job, we will tell you. There is no reason to pay for a complex system you will never use.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center"><H2 a="Our website" b="development process" /></div>
          <ol className="grid three steps">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="badge">{i + 1}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <p className="note">A simple site usually takes about one week. Web applications take longer, and we share a timeline once the features are clear.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <H2 a="Website development" b="cost" />
          <p>Website development cost depends on what the site has to do. These points change the price most:</p>
          <ul className="grid four">
            {factors.map(([t, d]) => <li className="card" key={t}><p><strong>{t}</strong> {d}</p></li>)}
          </ul>
          <div className="price">
            <p>Our website development packages start with the <b>Standard plan at ₹7,999 + 18% GST</b>. The <b>Premium plan is ₹13,999 + 18% GST</b>, and a <b>Custom Plan</b> is quoted around your requirements. We confirm in writing what is included. Ask about charges paid to others too, such as domain and hosting, so there are no surprises later. You can also start with a smaller first version and add features once the site is earning its keep.</p>
            <Quote />
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap split">
          <div>
            <H2 a="How to choose" b="a website development company" />
            <p>Before you hire any web development company or web development agency, ask these questions:</p>
          </div>
          <ul className="ticks">{questions.map((c) => <li key={c}>{c}</li>)}</ul>
          <p>Ask us the same things. At WebLaunch Pro, the person who designs your site also builds it, and we explain our choices in plain language. If a feature will not help your customers, we will say so.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap center">
          <H2 a="Looking for" b="web developers near you?" />
          <p className="narrow">We are happy to meet clients in Bhopal in person. Elsewhere, we work over phone, WhatsApp, email and video calls, so distance does not slow your project down.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="panel cta center">
            <H2 a="Let's build" b="your website" />
            <p className="narrow">Tell us what you want your website to do. We will reply with suggestions and a clear quote, with no obligation to go ahead.</p>
            <p>Call or WhatsApp: <a href={WA}>+91 93027 70758</a><br />Email: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
            <div className="btns"><Quote /><Link className="btn secondary" to="/contact-us/">Contact Us</Link></div>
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
.wdv{--sky:#E6FAFD;--tint:#F1FCFE;--cyan:#CBF2FC;--teal:#57BFC7;--teal-dark:#307080;--orange:#FF7A00;--peach:#FFF2DF;--dark:#23292E;--navy:#182038;--line:#E3EEF2;
  font:500 17px/1.7 Montserrat,system-ui,sans-serif;color:#4A5560;background:#fff;overflow-x:clip}
.wdv *{box-sizing:border-box}
.wdv h1,.wdv h2,.wdv h3{color:var(--dark);font-weight:800;margin:0}
.wdv h1,.wdv h2{letter-spacing:-.02em;line-height:1.1;margin-bottom:22px}
.wdv h1{font-size:clamp(2rem,7vw,2.6rem)}
.wdv h2{font-size:clamp(1.7rem,3vw,2.6rem)}
.wdv h3{font-size:1.12rem;line-height:1.35;margin-bottom:8px}
.wdv h1 em,.wdv h2 em{font-style:normal;color:var(--orange)}
.wdv p{margin:0 0 16px}
.wdv ul,.wdv ol{list-style:none;padding:0;margin:28px 0}
.wdv a:not(.btn){color:var(--teal-dark);font-weight:700;text-decoration:underline;overflow-wrap:anywhere}
.wdv .wrap{max-width:1232px;margin:auto;padding:0 16px}
.wdv .sec{padding:52px 0}
.wdv .tint{background:var(--tint)}
.wdv .center{text-align:center}
.wdv .narrow{max-width:830px;margin-inline:auto}
.wdv .lead{margin-bottom:52px;font-size:1.08rem;color:var(--dark)}

.wdv .btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.wdv .btn{display:inline-block;border:2px solid transparent;border-radius:99px;padding:12px 28px;font-weight:700;text-decoration:none}
.wdv .primary{background:var(--orange);color:#fff}
.wdv .secondary{border-color:var(--dark);color:var(--dark)}

.wdv .hero-btn{display:flex;align-items:center;gap:18px}
.wdv .hero-btn a.wa{position:relative;display:grid;place-items:center;width:54px;height:54px;flex:none;border-radius:50%;background:linear-gradient(145deg,#2BD96B,#12A84A);color:#fff;font-size:30px;box-shadow:0 8px 20px rgba(18,168,74,.35);transition:transform .2s}
.wdv .hero-btn a.wa:hover{transform:translateY(-3px) scale(1.06)}
.wdv .hero-btn a.wa::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #25D366;animation:wdv-pulse 2s ease-out infinite;pointer-events:none}
@keyframes wdv-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(1.5);opacity:0}}

/* Mobile hero: heading, image, text */
.wdv .hero{background:var(--sky)}
.wdv .hero-in{display:flex;flex-direction:column;padding:28px 16px 32px}
.wdv .hero-text{display:contents}
.wdv .hero-text h1{order:1}
.wdv .hero-img{order:2;display:block;width:100%;height:auto;max-width:340px;margin:0 auto 20px;aspect-ratio:1000/892;object-fit:cover;object-position:right center}
.wdv .hero-text p{order:3}
.wdv .hero-btn{order:4}

.wdv .grid{display:grid;gap:22px;grid-template-columns:1fr;text-align:left}
.wdv .services{display:grid;gap:22px;grid-template-columns:1fr}
.wdv .card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:28px;box-shadow:0 12px 30px rgba(24,32,56,.06)}
.wdv .card p{margin:0}
.wdv .card strong{display:block;color:var(--dark);font-weight:800}
.wdv .tech{border-top:6px solid var(--teal)}
.wdv .tech strong{font-size:1.4rem;margin-bottom:6px}
.wdv .icon{display:grid;place-items:center;width:60px;height:60px;border-radius:18px;background:var(--peach);margin-bottom:18px}
.wdv .icon svg{width:30px;height:30px;fill:none;stroke:var(--orange);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}

.wdv .panel{border-radius:32px;padding:44px 22px;background:linear-gradient(120deg,var(--cyan),var(--tint))}
.wdv .panel p:last-child{margin-bottom:0}
.wdv .cta .btns{margin-top:8px}

.wdv .steps li{border-top:3px solid var(--cyan);padding-top:20px}
.wdv .badge{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:var(--orange);color:#fff;font-weight:800;margin-bottom:14px}
.wdv .note{background:var(--peach);border-radius:16px;padding:18px 22px;color:var(--dark);text-align:center;margin:0}

.wdv .price{background:var(--navy);color:#E8EEF6;border-radius:28px;padding:32px 24px}
.wdv .price b{color:#FFC27A}
.wdv .price p{margin-bottom:22px}

.wdv .split{display:grid;gap:8px}
.wdv .ticks li{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px 16px 56px;margin-bottom:12px;color:var(--dark)}
.wdv .ticks li::before{content:"✓";position:absolute;left:18px;top:18px;width:24px;height:24px;border-radius:50%;background:var(--orange);color:#fff;font-weight:800;font-size:13px;line-height:24px;text-align:center}

.wdv .faq{max-width:830px;margin:28px auto 0}
.wdv .faq-item{background:#fff;border:1px solid var(--line);border-radius:16px;margin-bottom:12px;padding:0 20px}
.wdv .faq h3{margin:0;font-size:1.02rem}
.wdv .faq button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:18px 0;background:none;border:0;cursor:pointer;text-align:left;font-family:inherit;font-size:inherit;font-weight:800;color:var(--dark)}
.wdv .chev{flex:0 0 10px;height:10px;margin-right:4px;border:solid var(--orange);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .2s}
.wdv [aria-expanded="true"] .chev{transform:rotate(225deg)}

.wdv a:focus-visible,.wdv button:focus-visible{outline:3px solid var(--navy);outline-offset:3px}

@media(min-width:700px){
  .wdv .grid.three,.wdv .grid.four{grid-template-columns:1fr 1fr}
  .wdv .services{grid-template-columns:1fr 1fr}
  .wdv .services li:last-child{grid-column:1/-1}
}
@media(min-width:1024px){
  .wdv .sec{padding:84px 0}
  .wdv .grid.three{grid-template-columns:repeat(3,1fr)}
  .wdv .grid.four{grid-template-columns:repeat(4,1fr)}
  .wdv .services{grid-template-columns:repeat(6,1fr)}
  .wdv .services li{grid-column:span 2}
  .wdv .services li:nth-child(n+4){grid-column:span 3}
  .wdv .split{grid-template-columns:1fr 1fr;column-gap:56px;row-gap:0;align-content:center}
  .wdv .split>div{grid-column:1;align-self:end}
  .wdv .split>p{grid-column:1;align-self:start}
  .wdv .split>.ticks{grid-column:2;grid-row:1/span 2;margin:0;align-self:center}
  .wdv .price{display:flex;align-items:center;gap:32px;padding:40px}
  .wdv .price p{margin:0}
  .wdv .price .btn{flex:none}

  /* Desktop hero: image ke khaali left side par text */
  .wdv .hero-in{display:grid;align-items:center;max-width:1600px;margin:auto;padding:0}
  .wdv .hero-img{grid-area:1/1;max-width:none;margin:0;aspect-ratio:auto;height:min(520px,46vw);object-fit:contain;align-self:center}
  .wdv .hero-text{display:block;grid-area:1/1;position:relative;width:41%;margin-left:3.5%;padding:24px 0}
  .wdv .hero-text h1{font-size:clamp(2rem,3.2vw,3.2rem);margin-bottom:18px}
  .wdv .hero-text p{font-size:clamp(14px,1.2vw,17px);margin-bottom:22px}
}
@media(prefers-reduced-motion:reduce){.wdv *{transition:none!important}.wdv .hero-btn a.wa::after{animation:none;opacity:0}}
`;