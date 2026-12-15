import { useEffect, useRef } from 'react';
import background from '../assets/landing-page/background.webp';
import monitor from '../assets/landing-page/monitor.webp';
import shoppro from '../assets/landing-page/shoppro.webp';
import pricing from '../assets/landing-page/pricing.webp';
import growth from '../assets/landing-page/growth.webp';
import welcome from '../assets/landing-page/welcome.webp';
import globe from '../assets/landing-page/globe.webp';
import blog from '../assets/landing-page/blog.webp';
import sale from '../assets/landing-page/sale.webp';

const CSS = `
.wlh{position:relative;overflow:hidden;background:#8ecbff url("${background}") center bottom/cover;font-family:'Segoe UI',system-ui,sans-serif}
.wlh *{box-sizing:border-box}
/* -10.5% = upar se crop, -4.5% = niche se crop */
.wlh-stage{position:relative;aspect-ratio:1672/941;container-type:inline-size;margin:-10.5% auto -4.5%}
/* background stage ke saath juda hai, isliye crop karne par computer aur floor saath rehte hain */
.wlh-stage::before{content:"";position:absolute;inset:0;background:url("${background}") center/cover}
/* sabhi images thoda niche, taaki computer floor par tika dikhe */
.wlh .wlh-stage>img{translate:0 6.2cqw}
.wlh-a,.wlh-end{position:absolute}
.wlh .wlh-c{position:absolute;height:auto;margin:0;max-width:none;filter:drop-shadow(0 .5cqw .9cqw rgba(8,48,110,.28));opacity:0;
 transform:translate(var(--x),var(--y)) scale(.15);transition:transform .6s cubic-bezier(.2,.8,.25,1) var(--d),opacity .2s linear var(--d)}
.wlh.on .wlh-c{opacity:1;transform:none}
.wlh .wlh-r{-webkit-box-reflect:below 0 linear-gradient(transparent 50%,rgba(255,255,255,.35))}
.wlh-end{opacity:0;transition:opacity .4s ease 1.4s}
.wlh.on .wlh-end{opacity:1}
/* text site ke header/container ki line se shuru hota hai */
.wlh-txt{position:absolute;left:max(5%,calc((100% - 1240px)/2));top:50%;transform:translateY(-50%);width:calc(39% - max(5%,(100% - 1240px)/2));z-index:10;color:#08275c}
.wlh .wlh-txt h1{font-size:clamp(28px,2.9vw,50px);line-height:1.15;margin:0 0 16px;color:inherit}
.wlh .wlh-txt p{font-size:clamp(14px,1.1vw,18px);line-height:1.6;margin:0 0 22px}
.wlh-btn{display:inline-block;background:#0a63e8;color:#fff!important;padding:14px 28px;border-radius:40px;text-decoration:none;font-weight:600}
.wlh-btn:focus-visible{outline:3px solid #08275c;outline-offset:3px}
/* Mobile / tablet: heading, image, button, phir text */
@media(max-width:1100px){
 .wlh{display:flex;flex-direction:column;text-align:center;background:linear-gradient(#8ecbff,#e8f4ff)}
 .wlh .wlh-txt{display:contents;color:#08275c}
 .wlh .wlh-txt>*{position:relative;z-index:1}
 .wlh .wlh-txt>h1{order:1;margin:0;padding:32px 20px 0}
 .wlh .wlh-stage{order:2;margin:-7% auto -4%}
 .wlh .wlh-txt>div{order:3;margin:4px 0 20px;padding:0 16px}
 .wlh .wlh-txt>p{order:4;max-width:720px;margin:0 auto;padding:0 20px 32px}
 .wlh-stage::before{-webkit-mask-image:linear-gradient(transparent 15%,#000 45%,#000 80%,transparent);mask-image:linear-gradient(transparent 15%,#000 45%,#000 80%,transparent)}
}
@media(max-width:820px){
 .wlh .wlh-stage{width:165%;flex:none;align-self:flex-start;margin:-23% 0 -7% -64%}
}
@media(prefers-reduced-motion:reduce){.wlh .wlh-c,.wlh .wlh-end{transition:none}}
`;

export default function HeroComponent({ children }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const s = sectionRef.current;
    if (!s) return;
    const go = () => s.classList.add('on');
    if (!('IntersectionObserver' in window)) {
      go();
      return;
    }
    let timer;
    const o = new IntersectionObserver(
      (e) => {
        if (e[0].isIntersecting) {
          timer = setTimeout(go, 500);
          o.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    o.observe(s);
    return () => {
      o.disconnect();
      clearTimeout(timer);
    };
  }, []);

  return (
    <section className="wlh" aria-label="Website designs" ref={sectionRef}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {children && <div className="wlh-txt">{children}</div>}
      <div className="wlh-stage">
        <img className="wlh-a" alt="" src={monitor} style={{ left: "56.340%", top: "16.366%", width: "39.354%", zIndex: 1 }} />
        <img className="wlh-end" alt="Headphones store page" src={shoppro} style={{ left: "56.986%", top: "17.920%", width: "37.620%", zIndex: 2 }} />
        <img className="wlh-c" alt="price" src={pricing} style={{ left: "72.010%", top: "22.317%", width: "11.543%", zIndex: 4, '--x': "5.49cqw", '--y': "-0.48cqw", '--d': "0.1s" }} />
        <img className="wlh-c" alt="grow" src={growth} style={{ left: "60.885%", top: "21.892%", width: "13.337%", zIndex: 5, '--x': "15.40cqw", '--y': "-1.79cqw", '--d': "0.2s" }} />
        <img className="wlh-c" alt="welcome" src={welcome} style={{ left: "39.593%", top: "20.404%", width: "24.761%", zIndex: 6, '--x': "31.25cqw", '--y': "-1.81cqw", '--d': "0.3s" }} />
        <img className="wlh-c wlh-r" alt="globe" src={globe} style={{ left: "83.911%", top: "46.546%", width: "16.089%", zIndex: 8, '--x': "-8.99cqw", '--y': "-13.62cqw", '--d': "0.4s" }} />
        <img className="wlh-c wlh-r" alt="blog" src={blog} style={{ left: "51.615%", top: "57.705%", width: "13.457%", zIndex: 7, '--x': "24.63cqw", '--y': "-16.57cqw", '--d': "0.7s" }} />
        <img className="wlh-c wlh-r" alt="sale" src={sale} style={{ left: "39.593%", top: "57.492%", width: "13.636%", zIndex: 7, '--x': "36.75cqw", '--y': "-16.31cqw", '--d': "0.8s" }} />
      </div>
    </section>
  );
}