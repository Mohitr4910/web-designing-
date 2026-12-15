import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import hero from '../../../assets/website-design/website-redesign-hero.webp';

const faqs = [
  {
    "q": "How long does a website redesign take?",
    "a": "A simple site with a few pages can usually be redesigned in about a week once the content is ready. Larger sites take longer. We confirm the timeline in the written quote."
  },
  {
    "q": "Will I lose my content or my visitors?",
    "a": "No, that is what we plan to avoid. We list your existing pages, carry across the content you want to keep and set up redirects where a page address changes."
  },
  {
    "q": "Will my website go offline during the redesign?",
    "a": "We work on the new version separately and switch over when it is tested, so your current site stays available until then."
  },
  {
    "q": "Can you redesign my site without changing the platform?",
    "a": "Sometimes. We check this in the review. A WordPress site can often be redesigned in place. An old or heavily patched site may be cheaper and safer to rebuild, and we will explain why."
  },
  {
    "q": "Do I need to write new content?",
    "a": "Not always. We can reuse what you have, tidy it up and shorten it. If you want new text, we help you structure it, and you check the facts."
  },
  {
    "q": "Can I edit the website myself afterwards?",
    "a": "Yes, if we build it on WordPress. For other builds, tell us how often you will make changes so we can plan simple ways to update it."
  }
];

export const meta = {
  title: 'Website Redesign',
  order: 5,
  icon: 'refresh-cw',
  fullPage: true,
  shortDescription: 'Redesign for sites that look dated, load slowly or confuse visitors, built with React, Django or WordPress.',
  metaTitle: 'Website Redesign Services | WebLaunch Pro',
  metaDescription: 'Website redesign for sites that look dated, load slowly or confuse visitors. Built with React, Django or WordPress. Ask for a written website redesign quote.',
  faqs,
  updated: '2026-12-15'
};

const WA = 'https://wa.me/919302770758';
const MAIL = 'mohitrahangdale67890@gmail.com';
const QUOTE = '/contact-us/?service=Website%20Redesign';

const signs = [
  "It looks old next to the websites of your competitors.",
  "Text is tiny or buttons are hard to tap on a phone.",
  "Pages take a long time to open.",
  "Visitors cannot quickly find what you do or how to contact you.",
  "Your business has changed (new services, new branding), but the site has not.",
  "Forms, links or pages are broken, or you cannot update the content easily.",
];
const levels = [
  ["Refresh", "A new look and cleaner layout on the same pages and structure. Suitable when your content and structure are fine but the design feels old."],
  ["Revamping a website", "Revamping a website goes further: we reorganise the pages, rewrite or shorten sections, improve the mobile layout and speed up loading. Suitable when visitors struggle to find things."],
  ["Full rebuild", "A new build on newer technology, with your content moved across. Suitable when the old site is too slow, too broken or too hard to maintain to be worth patching."],
];
const includes = [
  ["A review of your current site", "We go through your pages, the mobile view, the forms and the speed, and tell you what is worth keeping and what should change.", "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-5-5"],
  ["A mobile-first layout", "Most visitors arrive on a phone, so we design the small screen first and then adapt it for larger screens.", "M8 3h8v18H8zM11 18h2"],
  ["A clearer page structure", "We reorganise menus and sections so that visitors can find your main services and contact details within a few seconds.", "M4 5h16M4 12h10M4 19h16"],
  ["Faster loading", "We compress images, keep the code light and remove what the page does not need.", "M13 2L4 14h7l-1 8 9-12h-7z"],
  ["Working forms and contact options", "Enquiry forms, call buttons and WhatsApp links are tested so that messages actually reach you.", "M4 5h16v14H4zM4 9l8 5 8-5"],
];
const steps = [
  ["Review your current site", "We study your site and talk to you about what is not working and what you want to achieve."],
  ["Agree the goal and scope", "We decide which pages are included, how deep the change should be and what you need to provide."],
  ["Plan the structure and content", "We prepare the page list and a content plan, and note what stays, what changes and what is removed."],
  ["Review the new design", "You see the new layout before the full build, so changes happen early and cost less."],
  ["Build and move your content", "We build the pages and carry across the content you want to keep."],
  ["Test everything", "We check links, forms, mobile screens and loading speed before anything goes live."],
  ["Launch and check", "We take a backup before the switch, publish the new site and check the live pages again."],
];
const tech = [
  ["React", "We build with React when you want a fast, modern site."],
  ["Django", "We use Django when the site needs a back end, such as stored enquiries or an admin area."],
  ["WordPress", "We use WordPress when you want to edit text and images yourself afterwards. If your current site is already on WordPress, we check whether it can be redesigned in place or whether a rebuild is the better choice."],
];
const questions = [
  "Can I see live websites you have built or redesigned?",
  "Will you review my current site before giving a price?",
  "What will happen to my existing pages, content and page addresses?",
  "What exactly is included in the quote, and what costs extra?",
  "Who owns the domain, the hosting account and the code?",
  "Who do I contact if something breaks after launch?",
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
    <div className="wde">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header className="hero">
        <img className="hero-img" src={hero} width="1672" height="941" loading="eager" fetchpriority="high"
          alt="Website redesign: a laptop showing a modern website, with a shopping bag, shoe, headphones and phone floating around it" />
        <div className="wrap hero-in">
          <h1><em>Website Redesign Services</em> That Fix What Is Holding Your Current Site Back</h1>
          <p className="hero-p">Websites age quickly. The design starts to look dated, pages load slowly on phones, and the way visitors find things no longer matches how your work looks today. If you have been thinking, “I need to redesign my website”, this page explains what a redesign involves, when it is worth doing and how we work.</p>
          <div className="hero-btn">
            <Link className="btn primary" to={QUOTE}>Request a Redesign Quote</Link>
            <a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
              <FaWhatsapp aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <section className="sec">
        <div className="wrap center">
          <p className="narrow lead">WebLaunch Pro provides website redesign services for companies, shops, clinics, institutions and professionals who already have a site and want it to work better. We review your current site, keep what works, rebuild what does not and launch the new version carefully, using React, Django or WordPress.</p>
          <H2 a="What is" b="website redesign?" />
          <p className="narrow">Website redesign means improving the look, layout, content structure and code of a site that already exists, so that it is clearer, faster and easier to use on a phone. Sometimes that is a fresh look on the same pages. Sometimes it is a deeper change to the structure or the technology underneath.</p>
          <p className="narrow">A site redesign is different from building a new website, because you are starting with something real: existing pages, visitors, content and page addresses. A good redesign protects what already works while fixing what does not.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center"><H2 a="Signs your website" b="needs a redesign" /></div>
          <ul className="ticks two">{signs.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="note">If only one or two of these apply, a smaller fix may be enough, and we will tell you so honestly.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center">
            <H2 a="Redesign, revamping a website" b="or a full rebuild?" />
            <p className="narrow">These words are used loosely, so it helps to know the three levels of change. The right one depends on your goal, your budget and the condition of your current site.</p>
          </div>
          <ul className="grid3">
            {levels.map(([t, d]) => (
              <li className="card" key={t}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center"><H2 a="What a website redesign" b="includes" /></div>
          <ul className="services">
            {includes.map(([t, d, path]) => (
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
          <div className="center"><H2 a="Our website" b="redesign process" /></div>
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

      <section className="sec tint">
        <div className="wrap">
          <ul className="grid3 texts">
            <li className="card">
              <h2>Redesigning your company website</h2>
              <p>If you want to redesign your company website, the biggest gains usually come from clarity, not decoration: what you do, who it is for, proof that you do it well and an easy way to get in touch. Many company sites grow page by page over the years and end up repeating themselves. A redesign is a chance to cut that down to what visitors actually need.</p>
            </li>
            <li className="card">
              <h2>AI website redesign: can a tool do it for you?</h2>
              <p>AI tools can suggest layouts and draft text quickly, and they are useful for ideas. They cannot see how your business works, test the site on real phones, check that your forms deliver enquiries or protect your existing page addresses. If you have tried an AI website redesign tool and liked a result, share it with us as a reference. We use ideas like that and check everything by hand.</p>
            </li>
            <li className="card">
              <h2>Keeping what already works</h2>
              <p>A redesign can harm the traffic you already have if page addresses change or useful content disappears. We list your existing pages and keep their addresses the same wherever possible. Where an address has to change, we set up a redirect so that old links still reach the right page. We do not offer search ranking services and do not promise rankings, but we take care not to break what you already have.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center"><H2 a="Technology" b="we use" /></div>
          <ul className="grid3">
            {tech.map(([t, d]) => (
              <li className="card" key={t}><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="cost">
            <H2 a="How much does a" b="website redesign cost?" />
            <p>The website redesign cost depends on how many pages you have, how deep the change is (a refresh costs less than a rebuild), how much content needs writing or moving, and whether you need extra features such as a back end. A five-page site and a fifty-page site are very different jobs. After reviewing your current site, we prepare a written website redesign quote that shows what is included and what is not, so you know before you pay. Ask about the domain and hosting as well, so you can plan the whole cost.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center">
            <H2 a="How to choose" b="a web redesign company or a website redesign expert" />
            <p>Whoever you pick, these questions help. We are happy to answer them in writing too.</p>
          </div>
          <ul className="ticks two">{questions.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <ul className="grid3 texts">
            <li className="card">
              <h2>Looking for website redesign near me?</h2>
              <p>If you search for website redesign near me, you probably want to meet someone face to face. We are based in Bhopal and meet clients in person. We also work by phone, WhatsApp, email and video call, so distance is not a problem.</p>
            </li>
            <li className="card">
              <h2>What to prepare</h2>
              <p>Share your current website address, a short list of what you like and dislike about it, your logo and brand files, any new photos or content, and examples of sites you admire. Tell us your main goal, such as more enquiries, a more modern look or easier updating. Please do not send passwords by chat or email. If we need access to your site, we will explain a safe way to share it.</p>
            </li>
            <li className="card">
              <h2>What a redesign can and cannot do</h2>
              <p>A redesign can make your site clearer, faster and easier to use on a phone. It cannot bring visitors by itself, fix a weak offer or guarantee enquiries or search rankings. Results depend on your offer, your market and the traffic you receive, so we do not promise numbers. What we promise is a careful, tested redesign that you understand.</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Get your" b="website redesign quote" />
            <p className="narrow">Send us your website address and tell us what bothers you most about it. We will review it and suggest a practical next step, with no obligation to proceed.</p>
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
.wde{--tint:#F1FCFE;--cyan:#CBF2FC;--teal-dark:#307080;--orange:#FF7A00;--ember:#C23D00;--peach:#FFF2DF;--dark:#23292E;--navy:#182038;--line:#E3EEF2;
  font:500 17px/1.7 Montserrat,system-ui,sans-serif;color:#4A5560;background:#fff;overflow-x:clip}
.wde *{box-sizing:border-box}
.wde h1,.wde h2,.wde h3{color:var(--dark);font-weight:800;margin:0}
.wde h1,.wde h2{letter-spacing:-.02em;line-height:1.12;margin-bottom:22px}
.wde h1{font-size:clamp(1.9rem,6.5vw,3rem)}
.wde h2{font-size:clamp(1.65rem,3vw,2.5rem)}
.wde h3{font-size:1.12rem;line-height:1.35;margin-bottom:8px}
.wde h1 em,.wde h2 em{font-style:normal;color:var(--orange)}
.wde p{margin:0 0 16px}
.wde ul,.wde ol{list-style:none;padding:0;margin:28px 0}
.wde a:not(.btn){color:var(--teal-dark);font-weight:700;overflow-wrap:anywhere}
.wde .wrap{max-width:1232px;margin:auto;padding:0 16px}
.wde .sec{padding:52px 0}
.wde .tint{background:var(--tint)}
.wde .center{text-align:center}
.wde .narrow{max-width:830px;margin-inline:auto}
.wde .lead{margin-bottom:52px;font-size:1.08rem;color:var(--dark)}

.wde .btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.wde .btn{display:inline-block;border:2px solid transparent;border-radius:99px;padding:12px 26px;font-weight:700;text-decoration:none;text-align:center}
.wde .primary{background:var(--orange);color:#fff}
.wde .secondary{border-color:var(--dark);color:var(--dark)}

/* Hero: image on top on phones; full-width background image with text on the left on desktop */
.wde .hero{position:relative;background:linear-gradient(180deg,#FFF2DF 0,#fff 100%)}
.wde .hero-img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;object-position:75% center}
.wde .hero-in{position:relative;display:flex;flex-direction:column;align-items:flex-start;padding-top:24px;padding-bottom:40px}
.wde .hero h1{max-width:18ch}
.wde .hero h1 em{color:var(--ember)}
.wde .hero-p{max-width:620px;color:var(--navy)}
.wde .hero-btn{display:flex;align-items:center;gap:16px}
.wde .hero-btn a.wa{position:relative;display:grid;place-items:center;width:54px;height:54px;flex:none;border-radius:50%;background:linear-gradient(145deg,#2BD96B,#12A84A);color:#fff;font-size:30px;box-shadow:0 8px 20px rgba(18,168,74,.35);transition:transform .2s}
.wde .hero-btn a.wa:hover{transform:translateY(-3px) scale(1.06)}
.wde .hero-btn a.wa::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #25D366;animation:wde-pulse 2s ease-out infinite;pointer-events:none}
@keyframes wde-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(1.5);opacity:0}}

.wde .services,.wde .steps,.wde .grid3{display:grid;gap:22px;grid-template-columns:1fr}
.wde .card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:28px;box-shadow:0 12px 30px rgba(24,32,56,.06)}
.wde .card p{margin:0}
.wde .card h2{font-size:1.3rem;line-height:1.25;margin-bottom:14px}
.wde .texts .card{box-shadow:none}
.wde .icon{display:grid;place-items:center;width:60px;height:60px;border-radius:18px;background:var(--peach);margin-bottom:18px}
.wde .icon svg{width:30px;height:30px;fill:none;stroke:var(--orange);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.wde .badge{display:block;font-size:2.6rem;line-height:1;color:var(--orange);margin-bottom:12px}

.wde .ticks{display:grid;gap:14px;grid-template-columns:1fr}
.wde .ticks li{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px 16px 56px;color:var(--dark)}
.wde .ticks li::before{content:"✓";position:absolute;left:18px;top:18px;width:24px;height:24px;border-radius:50%;background:var(--orange);color:#fff;font-weight:800;font-size:13px;line-height:24px;text-align:center}
.wde .note{background:var(--peach);border-radius:16px;padding:18px 22px;color:var(--dark);text-align:center;margin:0}

.wde .panel{border-radius:32px;padding:44px 22px;background:linear-gradient(120deg,var(--cyan),var(--tint))}
.wde .panel p:last-of-type{margin-bottom:22px}

.wde .cost{background:var(--navy);color:#E8EEF6;border-radius:32px;padding:40px 24px}
.wde .cost h2{color:#fff}
.wde .cost p:last-child{margin:0}

.wde .faq{max-width:830px;margin:28px auto 0}
.wde .faq-item{background:#fff;border:1px solid var(--line);border-radius:16px;margin-bottom:12px;padding:0 20px}
.wde .faq h3{margin:0;font-size:1.02rem}
.wde .faq button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:18px 0;background:none;border:0;cursor:pointer;text-align:left;font-family:inherit;font-size:inherit;font-weight:800;color:var(--dark)}
.wde .chev{flex:0 0 10px;height:10px;margin-right:4px;border:solid var(--orange);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .2s}
.wde [aria-expanded="true"] .chev{transform:rotate(225deg)}

.wde a:focus-visible,.wde button:focus-visible{outline:3px solid var(--navy);outline-offset:3px}

@media(min-width:700px){
  .wde .services,.wde .steps,.wde .ticks.two{grid-template-columns:1fr 1fr}
  .wde .services li:last-child,.wde .steps li:last-child{grid-column:1/-1}
}
@media(min-width:1024px){
  .wde .sec{padding:84px 0}
  .wde .hero{width:100%;height:max(70vh,600px);height:max(70dvh,600px);overflow:hidden}
  .wde .hero-img{position:absolute;inset:0;width:100%;height:100%;aspect-ratio:auto;object-position:right center}
  .wde .hero-in{height:100%;justify-content:center;padding-top:0;padding-bottom:0}
  .wde .hero h1{font-size:clamp(1.9rem,2.8vw,2.6rem);max-width:18ch}
  .wde .hero-p{max-width:480px;font-size:15px;line-height:1.6}
  .wde .steps,.wde .grid3{grid-template-columns:repeat(3,1fr)}
  .wde .services{grid-template-columns:repeat(6,1fr)}
  .wde .services li{grid-column:span 2}
  .wde .services li:nth-child(n+4){grid-column:span 3}
  .wde .cost{padding:56px 72px}
}
@media(prefers-reduced-motion:reduce){.wde *{transition:none!important}.wde .hero-btn a.wa::after{animation:none;opacity:0}}
`;