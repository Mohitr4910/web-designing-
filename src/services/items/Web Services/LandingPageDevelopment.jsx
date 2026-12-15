import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import LandingHero from '../../../components/LandingHero';
import dream from '../../../assets/landing-page/dream.webp';
import analytics from '../../../assets/landing-page/analytics.webp';

const faqs = [
  {
    "q": "Is a landing page the same as a website?",
    "a": "No. A website has many pages and explains your whole business. A landing page is one focused page for one offer and one action. Many businesses use both."
  },
  {
    "q": "How long does landing page development take?",
    "a": "If your content and images are ready, we can usually deliver a landing page in one day. If we also help prepare the content, it takes about two days. A page with extra features, such as a back end to store enquiries, can take longer, and we confirm the timeline in the written quote."
  },
  {
    "q": "Can you run my ads as well?",
    "a": "No. We build the page and make it ready for traffic. If you run ads yourself or through a marketer, we can match the page to the message of the ad."
  },
  {
    "q": "Where will my enquiries go?",
    "a": "To your email, phone or WhatsApp, depending on what you choose. With a Django build, they can also be stored in an admin area."
  },
  {
    "q": "Can I edit the page myself later?",
    "a": "Yes, if we build it on WordPress. For other builds, tell us how often you will make changes so we can plan for it."
  },
  {
    "q": "Will you write the content for my page?",
    "a": "We help you structure it and edit your notes into clear text. You should always check the facts, because you know your offer best."
  }
];

export const meta = {
  title: 'Landing Page Development',
  order: 4,
  icon: 'code',
  fullPage: true,
  shortDescription: 'One focused page for one goal: enquiries, bookings or sign-ups, built to load quickly on a phone.',
  metaTitle: 'Landing Page Development Services | WebLaunch Pro',
  metaDescription: 'Landing page development for one clear goal: enquiries, bookings or sign-ups. Built with React, Django or WordPress. Get a written quote from WebLaunch Pro.',
  faqs,
  updated: '2026-12-15'
};

const WA = 'https://wa.me/919302770758';
const MAIL = 'mohitrahangdale67890@gmail.com';
const QUOTE = '/contact-us/?service=Landing%20Page%20Development';

const needs = [
  "You run Google Ads or social media ads and want visitors to reach a page that repeats the message of the ad. A Google Ads landing page that matches the ad usually feels more trustworthy than a general home page.",
  "You run digital marketing campaigns, yourself or through a marketer, and need one clear destination for them. A digital marketing landing page keeps every ad and message pointing to the same offer.",
  "You are launching a new service, course, batch or product.",
  "You are promoting an offer or a free consultation and want enquiries for it alone.",
  "You want one clean link to share on WhatsApp, a visiting card or a QR code.",
];
const types = [
  ["Product and ecommerce landing page", "A product landing page shows one product with clear photos, the price, key details and a buy or enquiry button. An ecommerce landing page sends visitors straight to the product or order step, without making them search your store.", "M3 4h2l2.5 11h10L20 7H6.5M9 20h.01M17 20h.01"],
  ["Real estate landing page", "A real estate landing page presents one project or property with photos, location, key details and a site-visit enquiry form.", "M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6"],
  ["Restaurant landing page", "A restaurant landing page can carry an offer, a short menu, the address, opening hours and a call or table-booking button.", "M7 3v18M4 3v5a3 3 0 006 0V3M17 3c-2 1-3 4-3 8h3v10"],
  ["Event landing page", "An event landing page gives the date, venue, a short agenda and a registration form, so that people can sign up in a minute.", "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5"],
  ["App landing page", "An app landing page, including a mobile app landing page, explains what the app does, shows screenshots and links to the download.", "M7 2h10v20H7zM11 18h2"],
];
const habits = [
  ["A clear headline and offer", "Within a few seconds, a visitor should know what you offer, who it is for and what to do next. We help you write a headline in plain words, without exaggeration."],
  ["Proof that is real", "Past work, genuine client feedback and honest facts about your process build trust. We include only proof you can stand behind. If you do not have reviews yet, we do not invent them."],
  ["Short, scannable content", "Most visitors skim. We use short sections, simple headings and a logical order: the problem, your solution, how it works and what happens after they contact you."],
  ["One main action", "A form, a call button or a WhatsApp link. We keep the form short, because every extra field makes it less likely that someone will finish it."],
  ["Speed and mobile layout", "Most visitors arrive on a phone. We design for the small screen first, compress images and keep the code light so the page opens quickly."],
  ["Trust details", "Contact details, a privacy note near the form and a clear statement of what happens after the visitor submits it. These small things help people feel safe sharing their number."],
];
const steps = [
  ["Define the goal", "We agree on the one action you want, who the visitor is and where the traffic will come from."],
  ["Plan the content", "We prepare a section-by-section outline and tell you which details and images we need from you."],
  ["Review the layout", "You check the structure and the look before the full build, so changes happen early."],
  ["Build the page", "We build the responsive page and connect the form so enquiries reach you directly."],
  ["Test everything", "We test the form, the buttons, the mobile screens and the loading speed. If you have an analytics account, we can add its tracking code."],
  ["Launch and hand over", "We publish the page, check that it works on the live address and explain how to read your enquiries."],
];
const work = [
  ["B.Tech admissions landing page", "saminstitution.com", "https://saminstitution.com", "is a single page for the B.Tech programmes. It has a free counselling form near the top, programme cards, a comparison table, fee and hostel details, FAQs and WhatsApp and call buttons."],
  ["BAMS admissions landing page", "admission.sam-ayurveda.in", "https://admission.sam-ayurveda.in", "is a single page for the BAMS programme. It answers questions separately for students and parents, explains the admission process and eligibility, and has an enquiry form, a callback pop-up and phone and WhatsApp buttons."],
];
const tech = [
  ["React", "We build with React when you want a fast, modern page."],
  ["Django", "We use Django when you want enquiries stored in a database, with an admin area where you can view them."],
  ["WordPress", "A WordPress landing page suits you if you want to edit text and images yourself later."],
];
const questions = [
  "Can I see live pages you have built, and who was the client?",
  "What exactly is included in the quote, and what costs extra?",
  "Who owns the domain, the hosting account and the code?",
  "How long will it take, and what do you need from me to finish on time?",
  "Who do I contact if something breaks after launch?",
];
const prepare = [
  "Your offer in one or two lines",
  "Your phone number and email",
  "Your logo",
  "Any photos you want to use",
  "A few reasons why people choose you",
  "Examples of pages you like",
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
    <div className="lpd">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header>
        <LandingHero>
          <h1><em>Landing Page Development</em> Built Around One Goal: Getting Visitors to Act</h1>
          <p>A landing page is a single page built for one purpose: to get a visitor to take one action, such as calling you, filling a form, booking a slot or downloading something. Visitors usually arrive after clicking an advertisement, a message or a link, so the page has only a few seconds to show them they are in the right place.</p>
          <div className="hero-btn">
            <Link className="btn primary" to={QUOTE}>Discuss Your Landing Page</Link>
            <a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
              <FaWhatsapp aria-hidden="true" />
            </a>
          </div>
        </LandingHero>
      </header>

      <section className="sec">
        <div className="wrap center">
          <p className="narrow lead">WebLaunch Pro provides landing page development services. We plan the page around your one goal, structure the content with you, build it to load quickly on a phone and test the form before it goes live. We build with React, Django or WordPress, whichever suits your goal.</p>
        </div>
        <div className="wrap split what">
          <div>
            <H2 a="What is" b="a landing page?" />
            <p>Many people search for what a landing page is, because the term is used loosely. In simple words, it is a standalone page you send people to for one specific offer. A normal website has menus, many pages and many choices. A landing page removes those distractions. It usually has the offer, a few supporting details and one clear next step.</p>
            <p>A website landing page does not replace your full website. They work together: your website explains who you are and everything you offer, and the landing page handles one offer or one campaign.</p>
          </div>
          <img className="shot" src={dream} alt="Sample single page website design shown on a screen" loading="lazy" />
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center"><H2 a="When do you need" b="a landing page?" /></div>
          <ul className="ticks two">{needs.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="note">To be clear, we build the page. We do not manage ad campaigns or marketing budgets. If you run ads, we make sure the page is ready for that traffic.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center">
            <H2 a="Landing pages for" b="different kinds of offers" />
            <p className="narrow">The best structure depends on what you are offering. These are the types we are asked about most.</p>
          </div>
          <ul className="grid six">
            {types.map(([t, d, path]) => (
              <li className="card" key={t}>
                <span className="icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d={path} /></svg></span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="What good landing pages" b="have in common" />
            <p className="narrow">When you study good landing pages, or landing page examples that work well, the same habits repeat. The best landing pages are not the most decorated. They are the clearest. We do not copy another company's page. We use these habits to build a page made for your offer.</p>
          </div>
          <ul className="grid three">
            {habits.map(([t, d]) => (
              <li className="card habit" key={t}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center">
            <H2 a="Building a landing page:" b="how we work" />
            <p className="narrow">When your content and images are ready, we can usually finish a landing page in one day. If we also help prepare the content, it takes about two days. Pages with extra features can take longer, and we confirm the timeline in the written quote.</p>
          </div>
          <ol className="grid three">
            {steps.map(([t, d], i) => (
              <li className="card" key={t}>
                <h3><span className="badge">{i + 1}.</span> {t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="Landing pages" b="we have built" />
            <p className="narrow">You can open two of our landing pages live. Both are admission pages for SAM Global University in Bhopal, and each is built around one action: an enquiry or a counselling request.</p>
          </div>
          <ul className="grid two">
            {work.map(([t, domain, url, d]) => (
              <li className="card work" key={url}>
                <div className="bar" aria-hidden="true"><i /><i /><i /><span>{domain}</span></div>
                <div className="work-body">
                  <h3>{t}</h3>
                  <p><a href={url} target="_blank" rel="noopener noreferrer">{domain}</a> {d}</p>
                  <a className="btn secondary" href={url} target="_blank" rel="noopener noreferrer">View Live Page</a>
                </div>
              </li>
            ))}
          </ul>
          <p className="note">Open them on your phone as well as a computer, so you can judge the speed and the layout yourself.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center">
            <H2 a="Landing page optimisation:" b="what we do and what we do not" />
            <p className="narrow">Landing page optimisation means different things to different people.</p>
          </div>
          <div className="split">
          <img className="shot" src={analytics} alt="Illustration of a website analytics dashboard" loading="lazy" />
          <div className="grid">
            <div className="card yes">
              <h3>What we do</h3>
              <p>On the technical side, we compress images, keep the code light, check that the form and buttons work and test the mobile screens.</p>
            </div>
            <div className="card no">
              <h3>What we do not do</h3>
              <p>We do not run A/B testing programmes or manage your ad budget. If you work with a marketer, we are happy to make changes to the page based on what they learn.</p>
            </div>
          </div>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap center">
          <H2 a="Technology" b="we build with" />
          <ul className="grid three">
            {tech.map(([t, d]) => (
              <li className="card" key={t}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
          <p className="note">We recommend one after hearing your needs, and we tell you if a simpler option will do.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Landing page maker, free landing page" b="or a developer?" />
            <p className="narrow">A landing page maker or an AI generator is fine for a quick test. A free page from a builder can also work while you check whether an offer attracts interest.</p>
            <p className="narrow">A landing page developer becomes useful when you want a layout made for your offer, faster loading, control over your own domain and form data you can keep. If a ready-made tool is enough for your goal, we will tell you honestly.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="How to choose" b="a landing page developer or one of the landing page companies" />
            <p className="narrow">When you compare landing page companies and freelancers, these questions help. We are happy to answer them in writing too.</p>
          </div>
          <ul className="ticks two">{questions.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="cost">
            <H2 a="How much does" b="a landing page cost?" />
            <p>The landing page cost depends on how many sections the page needs, how much original design and writing help you need, the form and its connections, and any extras such as a back end to store enquiries. A simple one-section page needs less work than a longer page with several features.</p>
            <p>We share a written scope and quote once we understand your requirements, so you know what is included before you pay. Ask about the domain and hosting too, so you can plan the whole cost.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="What a landing page" b="can and cannot do" />
          </div>
          <div className="grid two">
            <div className="card yes">
              <h3>What it can do</h3>
              <p>A landing page can make your offer clearer and the next step easier. What we promise is a clear, fast, tested page that you understand.</p>
            </div>
            <div className="card no">
              <h3>What it cannot do</h3>
              <p>It cannot fix a weak offer, an unsuitable price or ads that reach the wrong people. Results depend on your offer, your traffic and your market, so we do not promise a number of enquiries or sales.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap center">
          <H2 a="What to" b="prepare" />
          <p className="narrow">Before creating a landing page, gather these. A rough list is enough. We help with the rest.</p>
          <ul className="chips">{prepare.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Talk about" b="your landing page" />
            <p className="narrow">A short message about your offer is enough to begin. We can meet in Bhopal or work with you by phone, WhatsApp, email or a video call. Tell us your goal and we will suggest a practical next step, with no obligation to proceed.</p>
            <p>Call or WhatsApp: <a href={WA}>+91 93027 70758</a><br />Email: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
            <div className="btns">
              <Link className="btn primary" to={QUOTE}>Get a Quote</Link>
              <Link className="btn secondary" to="/contact-us/">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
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
.lpd{--tint:#F1FCFE;--cyan:#CBF2FC;--teal-dark:#307080;--orange:#FF7A00;--peach:#FFF2DF;--dark:#23292E;--navy:#182038;--line:#E3EEF2;
  font:500 17px/1.7 Montserrat,system-ui,sans-serif;color:#4A5560;background:#fff;overflow-x:clip}
.lpd *{box-sizing:border-box}
.lpd h1,.lpd h2,.lpd h3{color:var(--dark);font-weight:800;margin:0}
.lpd h1,.lpd h2{letter-spacing:-.02em;line-height:1.15;margin-bottom:22px}
.lpd h2{font-size:clamp(1.65rem,3vw,2.5rem)}
.lpd h3{font-size:1.12rem;line-height:1.35;margin-bottom:8px}
.lpd h1 em,.lpd h2 em{font-style:normal;color:var(--orange)}
.lpd p{margin:0 0 16px}
.lpd ul,.lpd ol{list-style:none;padding:0;margin:28px 0}
.lpd a:not(.btn){color:var(--teal-dark);font-weight:700;overflow-wrap:anywhere}
.lpd .wrap{max-width:1232px;margin:auto;padding:0 16px}
.lpd .sec{padding:52px 0}
.lpd .tint{background:var(--tint)}
.lpd .center{text-align:center}
.lpd .narrow{max-width:830px;margin-inline:auto}
.lpd .lead{margin-bottom:52px;font-size:1.08rem;color:var(--dark)}

.lpd .btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.lpd .btn{display:inline-block;border:2px solid transparent;border-radius:99px;padding:12px 26px;font-weight:700;text-decoration:none;text-align:center}
.lpd .primary{background:var(--orange);color:#fff}
.lpd .secondary{border-color:var(--dark);color:var(--dark)}

/* Hero */
.lpd .wlh{font-family:inherit}
.lpd .wlh-txt h1,.lpd .wlh-txt p{color:#182038}
.lpd .wlh-txt h1 em{color:#1F3687}
.lpd .wlh-txt h1{font-size:clamp(1.5rem,2.4vw,2.6rem)}
@media(min-width:1101px) and (max-width:1350px){.lpd .wlh .wlh-txt p{font-size:13.5px;line-height:1.55;margin-bottom:14px}.lpd .wlh .wlh-txt h1{margin-bottom:10px}}
.lpd .hero-btn{display:flex;align-items:center;gap:16px}
@media(max-width:1100px){.lpd .hero-btn{justify-content:center}}
.lpd .hero-btn a.wa{position:relative;display:grid;place-items:center;width:54px;height:54px;flex:none;border-radius:50%;background:linear-gradient(145deg,#2BD96B,#12A84A);color:#fff;font-size:30px;box-shadow:0 8px 20px rgba(18,168,74,.35);transition:transform .2s}
.lpd .hero-btn a.wa:hover{transform:translateY(-3px) scale(1.06)}
.lpd .hero-btn a.wa::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #25D366;animation:lpd-pulse 2s ease-out infinite;pointer-events:none}
@keyframes lpd-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(1.5);opacity:0}}

.lpd .grid{display:grid;gap:22px;grid-template-columns:1fr;margin:28px 0;text-align:left}
.lpd .card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:28px;box-shadow:0 12px 30px rgba(24,32,56,.06)}
.lpd .card p{margin:0}
.lpd .icon{display:grid;place-items:center;width:60px;height:60px;border-radius:18px;background:var(--peach);margin-bottom:18px}
.lpd .icon svg{width:30px;height:30px;fill:none;stroke:var(--orange);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.lpd .badge{display:block;font-size:2.6rem;line-height:1;color:var(--orange);margin-bottom:12px}
.lpd .habit{border-top:4px solid var(--orange)}
.lpd .yes{border-left:5px solid #12A84A}
.lpd .no{border-left:5px solid var(--orange)}

.lpd .split{display:grid;gap:28px;align-items:center;margin-top:28px}
.lpd .split .grid{grid-template-columns:1fr;margin:0}
.lpd .shot{display:block;width:100%;max-width:480px;height:auto;margin:auto;filter:drop-shadow(0 16px 28px rgba(24,32,56,.18))}
.lpd .work{padding:0;overflow:hidden}
.lpd .bar{display:flex;align-items:center;gap:7px;background:var(--navy);padding:13px 18px}
.lpd .bar i{width:10px;height:10px;border-radius:50%;background:#5B6585}
.lpd .bar span{margin-left:8px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:.85rem;color:#E8EEF6}
.lpd .work-body{padding:26px 28px 28px}
.lpd .work-body .btn{margin-top:20px}

.lpd .ticks{display:grid;gap:14px;grid-template-columns:1fr}
.lpd .ticks li{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px 16px 56px;color:var(--dark)}
.lpd .ticks li::before{content:"✓";position:absolute;left:18px;top:18px;width:24px;height:24px;border-radius:50%;background:var(--orange);color:#fff;font-weight:800;font-size:13px;line-height:24px;text-align:center}
.lpd .note{background:var(--peach);border-radius:16px;padding:18px 22px;color:var(--dark);text-align:center;margin:0}
.lpd .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-bottom:0}
.lpd .chips li{background:var(--tint);border:1px solid var(--cyan);border-radius:99px;padding:10px 20px;color:var(--dark);font-weight:700}

.lpd .panel{border-radius:32px;padding:44px 22px;background:linear-gradient(120deg,var(--cyan),var(--tint))}
.lpd .panel p:last-child{margin-bottom:0}
.lpd .cost{background:var(--navy);color:#E8EEF6;border-radius:32px;padding:40px 24px}
.lpd .cost h2{color:#fff}
.lpd .cost p:last-child{margin:0}

.lpd .faq{max-width:830px;margin:28px auto 0}
.lpd .faq-item{background:#fff;border:1px solid var(--line);border-radius:16px;margin-bottom:12px;padding:0 20px}
.lpd .faq h3{margin:0;font-size:1.02rem}
.lpd .faq button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:18px 0;background:none;border:0;cursor:pointer;text-align:left;font-family:inherit;font-size:inherit;font-weight:800;color:var(--dark)}
.lpd .chev{flex:0 0 10px;height:10px;margin-right:4px;border:solid var(--orange);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .2s}
.lpd [aria-expanded="true"] .chev{transform:rotate(225deg)}

.lpd a:focus-visible,.lpd button:focus-visible{outline:3px solid var(--navy);outline-offset:3px}

@media(min-width:700px){
  .lpd .grid,.lpd .ticks.two{grid-template-columns:1fr 1fr}
  .lpd .ticks li:last-child:nth-child(odd),.lpd .grid.six li:last-child:nth-child(odd),.lpd .grid.three li:last-child:nth-child(odd){grid-column:1/-1}
}
@media(min-width:1024px){
  .lpd .sec{padding:84px 0}
  .lpd .split{grid-template-columns:1fr 1fr;gap:56px}
  .lpd .grid.three{grid-template-columns:repeat(3,1fr)}
  .lpd .grid.three li:last-child:nth-child(odd){grid-column:auto}
  .lpd .grid.six{grid-template-columns:repeat(6,1fr)}
  .lpd .grid.six li{grid-column:span 2}
  .lpd .grid.six li:nth-child(n+4),.lpd .grid.six li:last-child:nth-child(odd){grid-column:span 3}
  .lpd .cost{padding:56px 72px}
}
@media(max-width:480px){.lpd .panel a[href^="mailto:"]{font-size:.85rem}}
@media(max-width:600px){.lpd .hero-btn{gap:10px}.lpd .hero-btn .btn{padding:8px 16px;font-size:13.5px;white-space:nowrap}.lpd .hero-btn a.wa{width:42px;height:42px;font-size:23px}}
/* Mobile: "What is" me image heading ke niche */
@media(max-width:1023px){
  .lpd .what{gap:16px}
  .lpd .what>div{display:contents}
  .lpd .what h2{order:1;margin:0}
  .lpd .what .shot{order:2;max-width:420px}
  .lpd .what p{order:3;margin:0}
}
@media(prefers-reduced-motion:reduce){.lpd *{transition:none!important}.lpd .hero-btn a.wa::after{animation:none;opacity:0}}
`;
