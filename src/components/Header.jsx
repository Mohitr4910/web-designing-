import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight,
  Globe,
  Layout,
  Code,
  Layers
} from 'lucide-react';
import { listServices, listCategories, servicePath } from '../services/registry';

  export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [openCat, setOpenCat] = useState(null); // hover par kaunsa category flyout khula hai
  const location = useLocation();
  const categories = listCategories();
  const isActiveService = sv => location.pathname.replace(/\/+$/, '') === servicePath(sv.slug).replace(/\/+$/, '');

  // Home page par header hero ke upar transparent glass hota hai, baaki pages par pehle jaisa white.
  const isHome = location.pathname === '/';
  const hov = isHome ? 'hover:text-cyan-300' : 'hover:text-blue-600';
  const act = isHome ? 'text-cyan-300 font-semibold' : 'text-blue-600 font-semibold';
  const dl = isHome ? 'text-white' : 'text-slate-800';
  const ds = isHome ? 'text-slate-200' : 'text-slate-600';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setServicesDropdown(false);
    setOpenCat(null);
  }, [location.pathname, location.hash]);

  return (
    <header className={`w-full z-50 ${isHome ? 'fixed top-0 inset-x-0' : 'sticky top-0'} transition-all duration-200`}>
      {/* Top Bar with hotline */}
      <div className={`text-xs py-2 px-4 sm:px-8 border-b ${isHome ? 'bg-black/25 backdrop-blur-md text-slate-200 border-white/10' : 'bg-[#081c4e] text-slate-300 border-blue-900/40'}`}>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-6">
            <a href="tel:+919302770758" className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>+91 93027 70758</span>
            </a>
            <a href="mailto:mohitrahangdale67890@gmail.com" className="hidden md:flex items-center gap-1.5 hover:text-white transition">
              <Mail className="w-3.5 h-3.5 text-blue-400" />
              <span>mohitrahangdale67890@gmail.com</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href="https://wa.me/919302770758" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-medium transition"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>WhatsApp: +91 93027 70758</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`w-full transition-all duration-200 border-b ${
        isHome
          ? isScrolled
            ? 'bg-[#0f0a33]/70 backdrop-blur-xl shadow-lg shadow-black/30 border-white/15 py-3.5'
            : 'bg-white/[0.06] backdrop-blur-xl border-white/15 py-4'
          : isScrolled
            ? 'bg-white shadow-md border-slate-100 py-3.5'
            : 'bg-white/95 backdrop-blur-md border-slate-100 py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <img
              src="/favicon.webp"
              alt="WebLaunch-Pro logo"
              width="57"
              height="44"
              className="h-11 w-auto object-contain group-hover:scale-105 transition-transform"
            />
            <div>
              <span className={`text-xl font-extrabold tracking-tight block leading-none ${isHome ? 'text-white' : 'text-[#081c4e]'}`}>
                WebLaunch-<span className={isHome ? 'text-blue-400' : 'text-blue-600'}>Pro</span>
              </span>
              <span className={`text-[10px] uppercase tracking-wider font-semibold block mt-0.5 ${isHome ? 'text-slate-300' : 'text-slate-500'}`}>
                Web Design & Development
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className={`hidden lg:flex items-center gap-7 text-[14.5px] font-medium ${isHome ? 'text-slate-100' : 'text-slate-700'}`}>
            <Link to="/" className={`${hov} transition ${location.pathname === '/' ? act : ''}`}>
              Home
            </Link>
            <Link to="/about-us/" className={`${hov} transition ${location.pathname === '/about-us/' ? act : ''}`}>
              About Us
            </Link>

            {/* Services Dropdown */}
            <div 
              className="relative group py-2"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => { setServicesDropdown(false); setOpenCat(null); }}
            >
              <Link 
                to="/services/" 
                className={`flex items-center gap-1 ${hov} transition ${
                  location.pathname.startsWith('/services') ? act : ''
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:rotate-180 transition-transform duration-200" />
              </Link>

              {servicesDropdown && (
                <div className="absolute top-full left-0 w-64 text-slate-700 bg-white rounded-xl shadow-xl border border-slate-100 p-3 animate-fadeIn">
                  {/* Categories ek ke niche ek (src/services/items/<folder>/ se auto). Hover par us category ke pages ka flyout khulta hai */}
                  {categories.map(cat => (
                    <div
                      key={cat.key}
                      className="relative"
                      onMouseEnter={() => setOpenCat(cat.key)}
                    >
                      <div
                        className={`flex items-center justify-between px-3 py-2.5 rounded-lg cursor-pointer text-[14px] font-semibold transition ${
                          openCat === cat.key ? 'bg-blue-50 text-blue-600' : 'hover:bg-blue-50 hover:text-blue-600'
                        }`}
                      >
                        <span>{cat.title}</span>
                        <ChevronDown className="w-4 h-4 -rotate-90 text-slate-400" />
                      </div>

                      {openCat === cat.key && (
                        <div className="absolute top-0 left-full pl-2 z-50">
                          <div className="w-72 max-h-[70vh] overflow-y-auto bg-white rounded-xl shadow-xl border border-slate-100 p-2 animate-fadeIn">
                            {cat.services.map(sv => (
                              <Link
                                key={sv.slug}
                                to={servicePath(sv.slug)}
                                className={`block px-3 py-2 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition text-[13.5px] ${
                                  isActiveService(sv) ? 'text-blue-600 font-semibold' : ''
                                }`}
                              >
                                {sv.title}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                  <div className={`${listServices().length ? 'pt-2 mt-2 border-t border-slate-100' : ''}`}>
                    <Link
                      to="/services/"
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 hover:bg-blue-50 text-blue-600 font-semibold transition text-xs"
                    >
                      <span>View All Services</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link to="/portfolio/" className={`${hov} transition ${location.pathname === '/portfolio/' ? act : ''}`}>
              Portfolio
            </Link>
            <Link to="/blog/" className={`${hov} transition ${location.pathname.startsWith('/blog') ? act : ''}`}>
              Blog
            </Link>
            <Link to="/contact-us/" className={`${hov} transition ${location.pathname === '/contact-us/' ? act : ''}`}>
              Contact
            </Link>
          </div>

          {/* Primary CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link 
              to="/contact-us/" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-5 py-2.5 rounded-lg shadow-sm shadow-blue-500/30 flex items-center gap-2 transition hover:-translate-y-0.5"
            >
              <span>Start Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-none ${isHome ? 'text-white hover:text-cyan-300' : 'text-slate-700 hover:text-blue-600'}`}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Drawer */}
        {mobileMenuOpen && (
          <div className={`lg:hidden border-t px-6 py-6 space-y-4 max-h-[85vh] overflow-y-auto shadow-2xl ${isHome ? 'bg-[#0d0a2e]/90 backdrop-blur-xl border-white/10' : 'bg-white border-slate-100'}`}>
            <Link to="/" className={`block py-2 ${dl} font-medium`}>Home</Link>
            <Link to="/about-us/" className={`block py-2 ${dl} font-medium`}>About Us</Link>
            
            <div className={`border-t pt-3 ${isHome ? "border-white/10" : "border-slate-100"}`}>
              <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Services
              </span>
              <div className={`pl-3 space-y-1 text-sm ${ds}`}>
                {categories.map(cat => (
                  <div key={cat.key} className="pb-1">
                    {categories.length > 1 && (
                      <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-2 mb-1">{cat.title}</span>
                    )}
                    {cat.services.map(sv => (
                      <Link key={sv.slug} to={servicePath(sv.slug)} className="block py-1.5">{sv.title}</Link>
                    ))}
                  </div>
                ))}
                <Link to="/services/" className={`block py-1 font-semibold ${isHome ? 'text-cyan-300' : 'text-blue-600'}`}>View All Services →</Link>
              </div>
            </div>

            <div className={`border-t pt-3 space-y-2 ${isHome ? "border-white/10" : "border-slate-100"}`}>
              <Link to="/portfolio/" className={`block py-1 ${dl} font-medium`}>Portfolio Showcase</Link>
              <Link to="/blog/" className={`block py-1 ${dl} font-medium`}>Engineering Blog</Link>
              <Link to="/contact-us/" className={`block py-1 ${dl} font-medium`}>Contact Us</Link>
            </div>

            <div className="pt-4">
              <Link 
                to="/contact-us/" 
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}