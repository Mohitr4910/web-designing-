import React from 'react';
import { Link } from 'react-router-dom';
import { listServices, servicePath } from '../services/registry';
import { 
  Phone, 
  Mail, 
  ShieldCheck, 
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#081c4e] text-slate-300 pt-16 pb-10 border-t border-blue-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-14 border-b border-slate-700/60">
          
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <img
                src="/favicon.webp"
                alt="WebLaunch-Pro logo"
                width="57"
                height="44"
                className="h-11 w-auto object-contain group-hover:scale-105 transition-transform"
              />
              <div>
                <span className="text-xl font-extrabold tracking-tight text-white block leading-none">
                  WebLaunch-<span className="text-blue-400">Pro</span>
                </span>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block mt-0.5">
                  Web Design & Development
                </span>
              </div>
            </Link>
            
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              We design engaging, responsive websites and develop reliable digital experiences that help businesses build a strong online presence. Dedicated exclusively to Website Design and Web Development.
            </p>

            <div className="space-y-2.5 text-xs text-slate-400 pt-2">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <a href="tel:+919302770758" className="hover:text-white transition font-medium">+91 93027 70758</a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href="mailto:mohitrahangdale67890@gmail.com" className="hover:text-white transition">mohitrahangdale67890@gmail.com</a>
              </div>
            </div>
          </div>

          {/* Col 2-3: Services (src/services/items/*.jsx se auto, ek hi list) */}
          {listServices().length > 0 && (
            <div className="space-y-3 lg:col-span-2">
              <h4 className="text-white text-sm font-bold uppercase tracking-wider">
                Our Services
              </h4>
              <ul className="space-y-2 text-[13.5px] sm:columns-2 sm:gap-8">
                {listServices().map(sv => (
                  <li key={sv.slug} className="break-inside-avoid">
                    <Link to={servicePath(sv.slug)} className="hover:text-blue-400 transition">
                      {sv.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Col 4: Quick Navigation & Legal */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-[13.5px]">
              <li><Link to="/services/" className="hover:text-blue-400 transition">All Services</Link></li>
              <li><Link to="/portfolio/" className="hover:text-blue-400 transition">Portfolio</Link></li>
              <li><Link to="/mohit-rahangdale/" className="hover:text-blue-400 transition">Meet the Founder</Link></li>
              <li><Link to="/about-us/" className="hover:text-blue-400 transition">About Our Agency</Link></li>
              <li><Link to="/blog/" className="hover:text-blue-400 transition">Engineering Blog</Link></li>
              <li><Link to="/contact-us/" className="hover:text-blue-400 transition">Contact & Support</Link></li>
              <li><Link to="/privacy-policy/" className="hover:text-blue-400 transition">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions/" className="hover:text-blue-400 transition">Terms & Conditions</Link></li>
              <li><Link to="/refund-cancellation-policy/" className="hover:text-blue-400 transition">Refund & Cancellation</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <div>
            © {currentYear} WebLaunch-Pro. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>SSL 256-Bit Encrypted</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
