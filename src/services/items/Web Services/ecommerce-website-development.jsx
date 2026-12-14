import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import hero from '../../../assets/website-design/Modern Online Shopping Workspace.webp';

const faqs = [
  {
    "q": "I am creating an e-commerce website for the first time. Where do I begin?",
    "a": "Start with your product list, prices, delivery areas, return rules and preferred payment method. A rough list is enough for the first discussion."
  },
  {
    "q": "Can I update products myself?",
    "a": "Yes, we can provide an admin area or WordPress editor for adding products and changing prices. Tell us what you need to manage."
  },
  {
    "q": "Can you add a store to my existing website?",
    "a": "It may be possible. We first check the current platform and code, then explain whether adding a store or rebuilding is the better choice."
  },
  {
    "q": "Will my online store rank on Google?",
    "a": "We can use clear page structure, readable URLs, titles and fast loading. Rankings also depend on content, competition and other factors, so no position is guaranteed."
  },
  {
    "q": "Is an online store secure?",
    "a": "Security needs regular care. HTTPS, careful user access, software updates and backups reduce risk. Card details should be handled by the payment provider rather than stored casually on your website. No system can be promised as completely risk-free."
  },
  {
    "q": "What happens after launch?",
    "a": "Stores need product updates, software maintenance and checks of payments and orders. Discuss who will do each task before the project begins."
  },
  {
    "q": "Can I start with only a few products?",
    "a": "Yes. A small catalogue is a sensible way to begin. Plan the categories so that you can add products later without reorganising the whole store."
  },
  {
    "q": "What should I prepare before asking for a quote?",
    "a": "Share your product count, common options, delivery areas, preferred payment methods and any store you like. Mention how you manage stock today, even if it is only a notebook or spreadsheet."
  }
];

export const meta = {
  title: 'E-Commerce Website Development',
  order: 4,
  icon: 'shopping-cart',
  fullPage: true,
  shortDescription: 'Online stores with a product catalogue, cart, payments and order management, built and tested for you.',
  metaTitle: 'E-Commerce Website Development Services | WebLaunch Pro',
  metaDescription: 'E-commerce website development services for online stores: product catalogue, cart, payments and order management. Get a clear quote from WebLaunch Pro.',
  faqs,
  updated: '2026-12-14'
};

const WA = 'https://wa.me/919302770758';
const MAIL = 'mohitrahangdale67890@gmail.com';
const QUOTE = '/contact-us/?service=E-Commerce%20Website%20Development';

const services = [
  ["Product catalogue", "We arrange products into clear categories with photos, descriptions, sizes or other options. Search and filters are added when your range needs them.", "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],
  ["Cart and checkout", "The cart shows items, quantities and charges clearly. We keep checkout short and ask only for details needed to complete and deliver the order.", "M3 4h2l2.5 11h10L20 7H6.5M9 20h.01M17 20h.01"],
  ["Payments", "We connect a suitable payment gateway, so customers can pay using the methods it supports. The provider sets its own approval rules and transaction fees, which you should check before choosing.", "M3 6h18v12H3zM3 10h18M7 15h4"],
  ["Order and stock management", "An admin area helps you add products, change prices and follow orders. We can plan stock updates and status messages around how your team works.", "M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9"],
  ["Custom e-commerce website development", "Some stores need more than a standard cart, such as made-to-order options, different prices for bulk buyers or special delivery rules. Custom e-commerce website development lets us plan these steps before writing code.", "M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"],
];
const trust = [
  "Clear product photos and honest descriptions, including size and material.",
  "The full price and delivery charge shown before payment.",
  "Easy-to-find return, refund, shipping and privacy policies.",
  "A real business name, contact number and email address.",
  "An order confirmation that says what was bought and what happens next.",
  "Genuine customer reviews only. Never publish invented ratings.",
];
const steps = [
  ["Understand your business", "We discuss your products, customers, delivery areas and current order process."],
  ["Agree the scope", "We list the pages and features for launch in writing, along with what can be added later."],
  ["Design the buying journey", "You review the path from product page to order confirmation before we build it."],
  ["Develop the store", "We build the catalogue, cart, checkout and admin features, sharing progress for feedback."],
  ["Test real situations", "We try successful and failed payments in test mode where the gateway offers it, check totals and stock, and use different screen sizes."],
  ["Launch and hand over", "We publish the store and show you how to add products and handle orders."],
];
const questions = [
  "What features are included in the quoted price?",
  "Who owns the domain, hosting account, code and product data?",
  "Which payment, delivery or software charges are separate?",
  "How are changes approved and billed?",
  "What help is available after launch?",
  "Can I add products and manage orders myself?",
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
        <div className="wrap hero-in">
          <div className="hero-text">
            <h1><em>E-Commerce Website Development</em> Services That Make Buying Easy</h1>
            <p>A shopper should be able to find a product, understand the price, pay safely and know what happens next. If any step is confusing, the cart is often left behind. A good online store removes that doubt and makes your daily order work simpler too.</p>
            <div className="hero-btn">
              <Link className="btn primary" to={QUOTE}>Discuss Your Online Store</Link>
              <a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
                <FaWhatsapp aria-hidden="true" />
              </a>
            </div>
          </div>
          <img className="hero-img" src={hero} width="1672" height="941" loading="eager" fetchpriority="high"
            alt="E-commerce website development: a business owner managing an online store on a tablet, with a laptop, phone, shopping cart and parcels" />
        </div>
      </header>

      <section className="sec">
        <div className="wrap center">
          <p className="narrow lead">WebLaunch Pro offers e-commerce website development for shops, home businesses, makers and startups that want to sell online. We plan your store around your products and your way of delivering them, then build and test it with React, Django or WordPress.</p>
          <H2 a="What is" b="e-commerce website development?" />
          <p className="narrow">E-commerce website development is the process of building a website that can sell. Along with product pages, it needs a cart, checkout, payment connection, order records and a place for you to manage stock and prices. The design gets customers in; these working parts complete the sale.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="Our e-commerce" b="development services" />
            <p className="narrow">Our e-commerce website development services can cover a new store from the first plan to launch.</p>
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
          <div className="center">
            <H2 a="What your online store" b="needs to earn trust" />
            <p>People hesitate to pay a business they do not know. These details help them decide:</p>
          </div>
          <ul className="ticks two">{trust.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="note">We build the pages; you provide accurate product details and business policies. Legal, tax and registration needs depend on your business, so confirm them with a qualified adviser.</p>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap center">
          <H2 a="Which businesses" b="is an online store useful for?" />
          <p className="narrow">A clothing seller may need size and colour options. A bakery may need delivery dates and time slots. A maker of handmade goods may take custom instructions with each order, and a wholesaler may want bulk quantities and enquiry-based pricing.</p>
          <p className="narrow">These stores all sell online, but they do not need the same features. Tell us how a typical order reaches you today, whether by phone, chat or a visit to your shop. That shows us what the website should handle and what your team can continue to manage directly.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Built for" b="mobile shoppers" />
            <p className="narrow">Many customers will browse and pay on a phone. We check that product images resize properly, buttons are easy to tap, forms are short and the cart stays easy to find. Compressed images and light pages also help the store load faster.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center"><H2 a="How we develop" b="your e-commerce website" /></div>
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
            <H2 a="E-commerce website" b="development cost" />
            <p>The cost of developing an e-commerce website depends on the features, not only the number of products. A small catalogue with simple checkout needs less work than a store with many variations, customer accounts, bulk pricing or delivery integrations.</p>
            <p>Ask for a written quote that separates development from ongoing charges such as domain, hosting, payment fees, paid tools and maintenance. We quote larger or custom stores according to their requirements. To control your first budget, launch with essential features and add others after you learn what customers use.</p>
            <p>Timeline also depends on scope. We share it after the features are agreed. Product photos, descriptions and payment account approval can affect the launch date.</p>
          </div>
        </div>
      </section>

      <section className="sec tint">
        <div className="wrap">
          <div className="center">
            <H2 a="How to choose" b="an e-commerce website development company" />
            <p>Before hiring any e-commerce web development company, ask:</p>
          </div>
          <ul className="ticks two">{questions.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="note">A trustworthy e-commerce developer should answer clearly and explain limitations. Get the important points in writing before paying an advance.</p>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="panel center">
            <H2 a="Start your" b="online store" />
            <p className="narrow">Tell us what you sell, how customers order today and what you want to improve. We will suggest a practical next step, with no obligation to proceed. We can meet in Bhopal or work with you by phone, WhatsApp, email or video call.</p>
            <p>Call or WhatsApp: <a href={WA}>+91 93027 70758</a><br />Email: <a href={`mailto:${MAIL}`}>{MAIL}</a></p>
            <div className="btns">
              <Link className="btn primary" to={QUOTE}>Get a Store Quote</Link>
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
.wde{--tint:#F1FCFE;--cyan:#CBF2FC;--teal-dark:#307080;--orange:#FF7A00;--peach:#FFF2DF;--dark:#23292E;--navy:#182038;--line:#E3EEF2;
  font:500 17px/1.7 Montserrat,system-ui,sans-serif;color:#4A5560;background:#fff;overflow-x:clip}
.wde *{box-sizing:border-box}
.wde h1,.wde h2,.wde h3{color:var(--dark);font-weight:800;margin:0}
.wde h1,.wde h2{letter-spacing:-.02em;line-height:1.12;margin-bottom:22px}
.wde h1{font-size:clamp(1.9rem,6.5vw,2.5rem)}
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

/* Mobile hero: heading, image, text */
.wde .hero{background:linear-gradient(180deg,#aed5ff 0,#a0cdfd 75%,#bcdafd 80%,#b6d7fe 100%)}
.wde .hero h1,.wde .hero h1 em,.wde .hero p{color:var(--navy)}
.wde .hero h1 em{color:#0B3FA8}
.wde .hero-in{display:flex;flex-direction:column;padding-top:28px;padding-bottom:32px}
.wde .hero-text{display:contents}
.wde .hero-text h1{order:1}
.wde .hero-img{order:2;display:block;width:calc(100% + 32px);max-width:640px;height:auto;aspect-ratio:1240/941;object-fit:cover;object-position:right center;align-self:center;margin:-8px 0 20px;-webkit-mask-image:linear-gradient(transparent,#000 12%,#000 90%,transparent);mask-image:linear-gradient(transparent,#000 12%,#000 90%,transparent)}
.wde .hero-text p{order:3}
.wde .hero-btn{order:4;display:flex;align-items:center;gap:16px}
.wde .hero-btn a.wa{position:relative;display:grid;place-items:center;width:54px;height:54px;flex:none;border-radius:50%;background:linear-gradient(145deg,#2BD96B,#12A84A);color:#fff;font-size:30px;box-shadow:0 8px 20px rgba(18,168,74,.35);transition:transform .2s}
.wde .hero-btn a.wa:hover{transform:translateY(-3px) scale(1.06)}
.wde .hero-btn a.wa::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #25D366;animation:wde-pulse 2s ease-out infinite;pointer-events:none}
@keyframes wde-pulse{from{transform:scale(1);opacity:.8}to{transform:scale(1.5);opacity:0}}

.wde .services,.wde .steps{display:grid;gap:22px;grid-template-columns:1fr}
.wde .card{background:#fff;border:1px solid var(--line);border-radius:24px;padding:28px;box-shadow:0 12px 30px rgba(24,32,56,.06)}
.wde .card p{margin:0}
.wde .icon{display:grid;place-items:center;width:60px;height:60px;border-radius:18px;background:var(--peach);margin-bottom:18px}
.wde .icon svg{width:30px;height:30px;fill:none;stroke:var(--orange);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.wde .badge{display:block;font-size:2.6rem;line-height:1;color:var(--orange);margin-bottom:12px}

.wde .ticks{display:grid;gap:14px;grid-template-columns:1fr}
.wde .ticks li{position:relative;background:#fff;border:1px solid var(--line);border-radius:16px;padding:16px 18px 16px 56px;color:var(--dark)}
.wde .ticks li::before{content:"✓";position:absolute;left:18px;top:18px;width:24px;height:24px;border-radius:50%;background:var(--orange);color:#fff;font-weight:800;font-size:13px;line-height:24px;text-align:center}
.wde .note{background:var(--peach);border-radius:16px;padding:18px 22px;color:var(--dark);text-align:center;margin:0}

.wde .panel{border-radius:32px;padding:44px 22px;background:linear-gradient(120deg,var(--cyan),var(--tint))}
.wde .panel p:last-child{margin-bottom:0}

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
  .wde .services li:last-child{grid-column:1/-1}
}
@media(min-width:1024px){
  .wde .sec{padding:84px 0}
  .wde .steps{grid-template-columns:repeat(3,1fr)}
  .wde .services{grid-template-columns:repeat(6,1fr)}
  .wde .services li{grid-column:span 2}
  .wde .services li:nth-child(n+4){grid-column:span 3}
  .wde .cost{padding:56px 72px}
  /* Desktop: image right side, text left ke khaali hisse par */
  .wde .hero{position:relative;overflow:hidden;height:min(520px,40vw);min-height:430px}
  .wde .hero-img{position:absolute;top:0;right:0;width:auto;height:100%;max-width:none;aspect-ratio:1672/941;margin:0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 22%);mask-image:linear-gradient(90deg,transparent,#000 22%)}
  .wde .hero-in{height:100%;justify-content:center;padding-top:16px;padding-bottom:16px}
  .wde .hero-text{display:block;position:relative;z-index:1;width:42%}
  .wde .hero-text h1{font-size:clamp(1.9rem,2.9vw,2.8rem);margin-bottom:16px}
  .wde .hero-text p{font-size:clamp(14px,1.15vw,17px);margin-bottom:20px}
}
@media(prefers-reduced-motion:reduce){.wde *{transition:none!important}.wde .hero-btn a.wa::after{animation:none;opacity:0}}
`;