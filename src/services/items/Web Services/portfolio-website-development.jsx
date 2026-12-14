import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import hero from '../../../assets/website-design/portfolio-website-hero.webp';

const faqs = [
  {
    "q": "Do I need a portfolio website if I already have GitHub?",
    "a": "GitHub shows your code, but most visitors do not know where to look. A portfolio website explains your best work in plain words and links to the code."
  },
  {
    "q": "How many projects should a web developer portfolio have?",
    "a": "Three to five good projects are usually enough. Choose work you can explain well, and add a link to your GitHub for the rest."
  },
  {
    "q": "Can I add new projects myself later?",
    "a": "Yes, if we plan for it. WordPress is easy for editing text and images. For other builds, tell us how often you will update the site so we can plan simple controls."
  },
  {
    "q": "Can you build a portfolio for a fresher or student?",
    "a": "Yes. A small, honest portfolio with a few well-explained projects works better than a large one with unfinished work."
  },
  {
    "q": "Will you write my project descriptions?",
    "a": "Share your notes and we can help structure and edit them. You should always check the facts, since you know the project best."
  },
  {
    "q": "Which technology is best for a developer portfolio?",
    "a": "It depends on your goal. React suits a fast, modern site, Django suits a site with a back end, and WordPress suits easy editing. We recommend one after hearing what you need."
  }
];

export const meta = {
  title: 'Portfolio Website Development',
  order: 6,
  icon: 'user',
  fullPage: true,
  shortDescription: 'Portfolio website development for web developers and freelancers. Show projects, skills and contact details clearly. Get a written quote from WebLaunch Pro.',
  metaTitle: 'Developer Portfolio Website Development | WebLaunch Pro',
  metaDescription: 'Portfolio website development for web developers and freelancers. Show projects, skills and contact details clearly. Get a written quote from WebLaunch Pro.',
  faqs,
  updated: '2026-12-14'
};

const WA = 'https://wa.me/919302770758';
const MAIL = 'mohitrahangdale67890@gmail.com';
const QUOTE = '/contact-us/?service=Portfolio%20Website%20Development';

const parts = [
  ["Projects explained with context", "For each project, say what it does, who it is for, which tools you used and what your own role was. Add a live link or a code link where possible. A short, honest description helps more than a long list of technologies.", "M3 6h6l2 2h10v11H3z"],
  ["A clear introduction", "Tell visitors who you are, what kind of work you do and what you are looking for, whether that is a job, freelance projects or an internship. Keep it short and specific.", "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6"],
  ["Skills and tools", "List the languages and frameworks you actually use. If you are still learning something, it is better to say so than to claim it.", "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"],
  ["Resume and profile links", "A downloadable resume and links to your GitHub or LinkedIn save the visitor a search. We check that every link works before launch.", "M6 3h9l4 4v14H6zM9 11h7M9 15h7"],
  ["Easy contact options", "An email address, a phone or WhatsApp link and a simple contact form are usually enough. Fewer form fields make it more likely someone will write to you.", "M3 6h18v12H3zM3 7l9 7 9-7"],
];
const ideas = [
  "Choose three to five projects instead of showing every project.",
  "Write a short case study for your strongest project: the problem, your approach and the result.",
  "Add a live demo or a code link, so visitors can check the work themselves.",
  "Put your contact option on every page.",
  "Keep the design plain enough that your projects stand out.",
];
const steps = [
  ["Understand your goal", "We discuss what you want the portfolio to do, who will read it and which projects matter most."],
  ["Plan pages and content", "We prepare a page list and a content checklist, and note what you need to provide."],
  ["Review the layout", "You check the structure and design direction before the full build."],
  ["Build and add content", "We build the pages, add your projects and connect the contact form. You confirm that every detail is accurate."],
  ["Test the website", "We check links, forms, mobile screens and loading behaviour."],
  ["Launch and explain", "We publish the site and explain how you can add new projects later."],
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
    <div className="pwd">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <header className="hero">
        <div className="wrap hero-in">
          <div className="hero-text">
            <h1><em>Developer Portfolio Website Development</em> That Helps Your Work Get Noticed</h1>
            <img className="hero-img" src={hero} width="1672" height="941" loading="eager" fetchpriority="high"
              alt="Developer portfolio website development" />
            <p>When a recruiter, client or senior developer wants to judge your work, they rarely begin with your resume. They search your name, open a link and decide quickly whether your projects are clear and worth a closer look. A well-built developer portfolio website gives them that answer in one place.</p>
            <div className="hero-btn">
              <Link className="btn primary" to={QUOTE}>Discuss Your Portfolio Website</Link>
              <a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
                <FaWhatsapp aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <section className="sec">
        <div className="wrap center">
          <p className="narrow lead">WebLaunch Pro offers portfolio website development for web developers, software developers, freelancers and students. We organise your projects, skills and contact details so a visitor understands what you do and how to reach you, then build and test the site using React, Django or WordPress.</p>
          <H2 a="What is" b="portfolio website development?" />
          <p className="narrow">Portfolio website development means planning and building a personal website that presents your work. A portfolio website for a web developer usually includes selected projects, a short introduction, your skills, a resume and a way to get in touch. The goal is not to show everything you have ever built. It is to help the right person understand your best work without searching for it.</p>
        </div>
      </section>

      <section className="sec flush">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Why a web developer portfolio" b="needs its own website" />
          <p className="narrow">Whether you call it a web dev portfolio or a developer portfolio, a GitHub profile, a LinkedIn page and a resume each show only one side of your work. A website of your own lets you decide what comes first, explain the problem behind each project and link everything together. It also gives you one address to put on your resume, proposals and social profiles.</p>
          <p className="narrow">A portfolio will not replace skill or experience, and it cannot promise a job or a client. It makes your existing work easier to understand and easier to trust.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="What a good web developer" b="portfolio includes" />
            <p className="narrow">A portfolio for a web developer works best when it is simple. The best developer portfolio websites follow this rule, and these are the parts we recommend discussing for your project.</p>
          </div>
          <ul className="services">
            {parts.map(([t, d, path]) => (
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
          <H2 a="Portfolio websites for" b="different kinds of developers" />
          <p className="narrow">A portfolio for a front end developer should show clean interfaces and responsive layouts. A full stack developer portfolio website should explain the front end, the back end and how the parts connect. A software developer portfolio website may focus on problem solving, tools and code quality. A freelance web developer portfolio needs the services you offer and a clear way for clients to contact you.</p>
          <p className="narrow">A student web developer portfolio or a beginner web developer portfolio can be small. Three well-explained projects are more useful than ten unfinished ones. We help you choose which work to show and how to describe it truthfully.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap center">
          <H2 a="Web developer portfolio examples:" b="what they have in common" />
          <p className="narrow">When you look at web developer portfolio examples that leave a good impression, a few habits repeat. The site loads quickly, the best projects come first, the text is easy to read on a phone and the contact details are easy to find. Visual effects are used carefully, so they do not hide the work.</p>
          <p className="narrow">We do not copy another developer's site. If you share two or three portfolios you like, we use them to understand the style you prefer, then design your own layout around your own projects.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="center"><H2 a="Web developer portfolio" b="ideas that work" /></div>
          <ul className="ticks two">{ideas.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="sec flush">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Built with the technology" b="that suits you" />
          <p className="narrow">A react developer portfolio website is a natural fit if you want a fast single-page style site. We can also build with Django when you want a back end, such as a blog or a project manager, and with WordPress when you want to edit text and images yourself. We suggest the option that fits your goal and your budget, and we tell you if a simpler choice will do.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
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

      <section className="sec">
        <div className="wrap center">
          <H2 a="Mobile and" b="search-friendly foundations" />
          <p className="narrow">Many people will open your link on a phone. We use responsive layouts, readable headings, descriptive page titles, clean URLs and compressed images. These help visitors and search engines understand your site. Ranking also depends on content, competition and time, so no honest developer can guarantee a position on Google.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="cost">
            <H2 a="What affects" b="cost and timeline?" />
            <p>The price depends on the number of pages, how much original design work you need, the content and any extra features such as a blog or an admin area. A simple one-page portfolio needs less work than a multi-page site with a back end. We share a written scope and quote after we understand your requirements, so you know what is included before you pay. Ask about the domain, hosting and later updates so you can plan the full cost.</p>
            <p>A simple portfolio website usually takes about one week. Extra features or delayed content can extend this.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap center">
          <H2 a="What" b="to prepare" />
          <p className="narrow">Gather your name, a short introduction, your resume, links to your best projects, screenshots if you have them, and two or three portfolios you like. A rough document is fine. If you are not sure which projects to include, we can talk it through.</p>
        </div>
      </section>

      <section className="sec flush">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Talk about your" b="portfolio website" />
          <p className="narrow">Even a short message about your work is enough to start. We can meet in Bhopal or work with you by phone, WhatsApp, email or video call. Share your goal and we will suggest a practical next step, with no obligation to proceed.</p>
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
.pwd{--tint:#F1FCFE;--cyan:#CBF2FC;--teal-dark:#307080;--orange:#FF7A00;--peach:#FFF2DF;--dark:#23292E;--navy:#182038;--line:#E3EEF2;
  font:500 17px/1.7 Montserrat,system-ui,sans-serif;color:#4A5560;background:#fff;overflow-x:clip}
.pwd *{box-sizing:border-box}
.pwd h1,.pwd h2,.pwd h3{color:var(--dark);font-weight:800;margin:0}
.pwd h1,.pwd h2{letter-spacing:-.02em;line-height:1.12;margin-bottom:22px}
.pwd h1{font-size:clamp(1.9rem,6.5vw,2.5rem)}
.pwd h2{font-size:clamp(1.65rem,3vw,2.5rem)}
.pwd h3{font-size:1.12rem;line-height:1.35;margin-bottom:8px}
.pwd h1 em,.pwd h2 em{font-style:normal;color:var(--orange)}
.pwd p{margin:0 0 16px}
.pwd ul,.pwd ol{list-style:none;padding:0;margin:28px 0}
.pwd a:not(.btn){color:var(--teal-dark);font-weight:700;overflow-wrap:anywhere}
.pwd .wrap{max-width:1232px;margin:auto;padding:0 16px}
.pwd .sec{padding:52px 0}
.pwd .tint{background:var(--tint)}
.pwd .center{text-align:center}
.pwd .narrow{max-width:830px;margin-inline:auto}
.pwd .lead{margin-bottom:52px;font-size:1.08rem;color:var(--dark)}

.pwd .btns{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
.pwd .btn{display:inline-block;border:2px solid transparent;border-radius:99px;padding:12px 26px;font-weight:700;text-decoration:none;text-align:center}
.pwd .primary{background:var(--orange);color:#fff}
.pwd .secondary{border-color:var(--dark);color:var(--dark)}

/* Mobile hero: heading, image, text */
.pwd .hero{position:relative;overflow:hidden;background:#EEFBFF}
.pwd .hero-in{padding-top:28px;padding-bottom:32px}
.pwd .hero h1,.pwd .hero p{color:var(--navy)}
.pwd .hero h1 em{color:#007585}
.pwd .hero-img{display:block;width:calc(100% + 32px);max-width:none;margin:-6px -16px 12px;height:auto;aspect-ratio:1;object-fit:cover;object-position:right center;-webkit-mask-image:linear-gradient(transparent,#000 10%,#000 92%,transparent);mask-image:linear-gradient(transparent,#000 10%,#000 92%,transparent)}
.pwd .hero-btn{display:flex;align-items:center;gap:16px}
.pwd .hero-btn a.wa{position:relative;display:grid;place-items:center;width:54px;height:54px;flex:none;border-radius:50%;background:linear-gradient(145deg,#2BD96B,#12A84A);color:#fff;font-size:30px;box-shadow:0 8px 20px rgba(18,168,74,.35);transition:transform .2s}
.pwd .hero-btn a.wa:hover{transform:translateY(-3px) scale(1.06)}
.pwd .hero-btn a.wa::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #25D366;animation:pwd-pulse 2s ease-out infinite;pointer-events:none}
@keyframes pwd-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(1.5);opacity:0}}

.pwd .services,.pwd .steps,.pwd .promises{display:grid;gap:22px;grid-template-columns:1fr}
.pwd .card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:28px;box-shadow:0 12px 30px rgba(24,32,56,.06)}
.pwd .card p{margin:0}
.pwd .icon{display:grid;place-items:center;width:60px;height:60px;border-radius:18px;background:var(--peach);margin-bottom:18px}
.pwd .icon svg{width:30px;height:30px;fill:none;stroke:var(--orange);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.pwd .badge{display:block;font-size:2.6rem;line-height:1;color:var(--orange);margin-bottom:12px}

.pwd .ticks{display:grid;gap:14px;grid-template-columns:1fr}
.pwd .ticks li{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px 16px 56px;color:var(--dark)}
.pwd .ticks li::before{content:"✓";position:absolute;left:18px;top:18px;width:24px;height:24px;border-radius:50%;background:var(--orange);color:#fff;font-weight:800;font-size:13px;line-height:24px;text-align:center}
.pwd .note{background:var(--peach);border-radius:16px;padding:18px 22px;color:var(--dark);text-align:center;margin:0}

.pwd .panel{border-radius:32px;padding:44px 22px;background:linear-gradient(120deg,var(--cyan),var(--tint))}
.pwd .panel p:last-child{margin-bottom:0}

.pwd .cost{background:var(--navy);color:#E8EEF6;border-radius:32px;padding:40px 24px}
.pwd .cost h2{color:#fff}
.pwd .cost p:last-child{margin:0}

.pwd .faq{max-width:830px;margin:28px auto 0}
.pwd .faq-item{background:#fff;border:1px solid var(--line);border-radius:16px;margin-bottom:12px;padding:0 20px}
.pwd .faq h3{margin:0;font-size:1.02rem}
.pwd .faq button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:18px 0;background:none;border:0;cursor:pointer;text-align:left;font-family:inherit;font-size:inherit;font-weight:800;color:var(--dark)}
.pwd .chev{flex:0 0 10px;height:10px;margin-right:4px;border:solid var(--orange);border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform .2s}
.pwd [aria-expanded="true"] .chev{transform:rotate(225deg)}

.pwd a:focus-visible,.pwd button:focus-visible{outline:3px solid var(--navy);outline-offset:3px}

.pwd .hero-btn .btn{min-width:0}
@media(max-width:480px){.pwd .hero-btn{gap:10px}.pwd .hero-btn .btn{padding:12px 16px;font-size:14px;white-space:nowrap}.pwd .hero-btn a.wa{width:48px;height:48px;font-size:26px}}
.pwd .hero h1{font-size:min(5.6vw,2.1rem);text-wrap:balance}
.pwd .sec.flush{padding-top:0}
.pwd .tint+.sec.flush{padding-top:52px}
@media(min-width:600px){.pwd .hero-img{aspect-ratio:16/9}}
@media(min-width:600px) and (max-width:1023px){.pwd .hero h1{max-width:580px}}
@media(min-width:700px){
  .pwd .services,.pwd .steps,.pwd .ticks.two{grid-template-columns:1fr 1fr}
  .pwd .services li:last-child,.pwd .ticks li:last-child:nth-child(odd){grid-column:1/-1}
}
@media(min-width:1024px){
  .pwd .sec{padding:84px 0}
  .pwd .sec.flush{padding-top:0}
  .pwd .tint+.sec.flush{padding-top:84px}
  .pwd .steps{grid-template-columns:repeat(3,1fr)}
  .pwd .services{grid-template-columns:repeat(6,1fr)}
  .pwd .services li{grid-column:span 2}
  .pwd .services li:nth-child(n+4){grid-column:span 3}
  .pwd .cost{padding:56px 72px}
  /* Desktop: phone image right side, text left */
  .pwd .hero{background:#BFF0FD}
  .pwd .hero-in{display:flex;flex-direction:column;justify-content:center;min-height:clamp(440px,34vw,560px);padding-top:28px;padding-bottom:28px}
  .pwd .hero-text{width:52%}
  .pwd .hero-text h1,.pwd .hero-text p,.pwd .hero-btn{position:relative;z-index:1}
  .pwd .hero-img{position:absolute;top:0;right:0;width:auto;height:100%;margin:0;aspect-ratio:1672/941;-webkit-mask-image:linear-gradient(90deg,transparent,#000 20%);mask-image:linear-gradient(90deg,transparent,#000 20%)}
  .pwd .hero h1{font-size:clamp(1.9rem,2.75vw,2.5rem)}
  .pwd .hero p{max-width:540px;font-size:clamp(15px,1.15vw,17px)}
}
@media(prefers-reduced-motion:reduce){.pwd *{transition:none!important}.pwd .hero-btn a.wa::after{animation:none;opacity:0}}
`;