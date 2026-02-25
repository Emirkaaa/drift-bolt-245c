import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between h-20">
        <Link to="/" className="text-2xl font-bold text-white">Emirka</Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-white/80 hover:text-white duration-300">Home</Link>
          <Link to="/services" className="text-white/80 hover:text-white duration-300">Services</Link>
          <Link to="/case-studies" className="text-white/80 hover:text-white duration-300">Case Studies</Link>
          <Link to="/contact" className="text-white/80 hover:text-white duration-300">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 duration-300">Book Consultation</button>
          <button className="md:hidden text-white"><Icon name="Menu" size={24} /></button>
        </div>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-white py-12">
    <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-4 gap-8">
      <div>
        <div className="text-2xl font-bold mb-2">Emirka</div>
        <p className="text-white/60">Global authority in intelligent automation.</p>
      </div>
      <div>
        <div className="font-semibold mb-2">Services</div>
        <ul className="space-y-1 text-white/60"><li>Process Automation</li><li>AI Integration</li><li>Digital Strategy</li></ul>
      </div>
      <div>
        <div className="font-semibold mb-2">Company</div>
        <ul className="space-y-1 text-white/60"><li>About</li><li>Case Studies</li><li>Careers</li></ul>
      </div>
      <div>
        <div className="font-semibold mb-2">Contact</div>
        <ul className="space-y-1 text-white/60"><li>hello@emirka.com</li><li>+1 555 123 4567</li></ul>
      </div>
    </div>
    <div className="container mx-auto px-4 md:px-6 mt-8 pt-8 border-t border-white/10 text-center text-white/40 text-sm">© {new Date().getFullYear()} Emirka. All rights reserved.</div>
  </footer>
);

const ServiceHero = () => (
  <section className="relative py-32 flex items-center justify-center overflow-hidden bg-slate-900">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-2000" />
      <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&h=800&fit=crop&auto=format" alt="Abstract tech" className="absolute inset-0 w-full h-full object-cover opacity-20" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x800/1a1a2e/eaeaea?text=Image'; }} />
    </div>
    <div className="container mx-auto px-4 md:px-6 text-center z-10">
      <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">Intelligent Automation Solutions</h1>
      <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">End-to-end services engineered to scale your operations, reduce costs, and accelerate growth.</p>
    </div>
  </section>
);

const ServiceCategories = () => {
  const [categories] = useState([
    { title: 'AI-Powered Conversations', desc: 'Human-like interactions at scale', icon: 'MessageCircle' },
    { title: 'Revenue Operations', desc: 'Automate your growth engine', icon: 'TrendingUp' },
    { title: 'System Integrations', desc: 'Seamless data flow across platforms', icon: 'Link' },
  ]);
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map(c => (
            <div key={c.title} className="rounded-2xl p-8 bg-slate-800/50 border border-white/10 hover:border-indigo-500 duration-300 text-center">
              <div className="mx-auto mb-6 w-16 h-16 rounded-xl bg-indigo-600/20 flex items-center justify-center">
                <Icon name={c.icon} className="text-indigo-400" size={32} />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">{c.title}</h3>
              <p className="text-white/60">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceGrid = () => {
  const [services] = useState([
    { title: 'AI Chatbots', desc: '24/7 customer support with human-like accuracy.', icon: 'Bot', tags: ['NLP', 'Support'] },
    { title: 'Sales Automation', desc: 'Close more deals with less manual work.', icon: 'Zap', tags: ['CRM', 'Pipeline'] },
    { title: 'CRM Integrations', desc: 'Unified customer data across every touchpoint.', icon: 'Database', tags: ['Sync', 'API'] },
    { title: 'Workflow Automation', desc: 'Eliminate repetitive tasks across departments.', icon: 'Workflow', tags: ['Efficiency', 'RPA'] },
    { title: 'AI Analytics', desc: 'Predictive insights that drive strategic decisions.', icon: 'BarChart3', tags: ['ML', 'Forecast'] },
    { title: 'Custom AI Solutions', desc: 'Tailored models built for your unique challenges.', icon: 'Cpu', tags: ['Bespoke', 'Scale'] },
  ]);
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map(s => (
            <div key={s.title} className="group rounded-2xl p-8 bg-slate-800/50 border border-white/10 hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-600/20 hover:-translate-y-2 duration-300">
              <div className="mb-6 w-16 h-16 rounded-xl bg-indigo-600/20 flex items-center justify-center group-hover:bg-indigo-600/40 duration-300">
                <Icon name={s.icon} className="text-indigo-400" size={32} />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-white/60 mb-6">{s.desc}</p>
              <div className="flex gap-2 mb-6">
                {s.tags.map(t => <span key={t} className="text-xs px-2 py-1 rounded-full bg-indigo-600/20 text-indigo-300">{t}</span>)}
              </div>
              <button className="text-indigo-400 font-medium hover:text-indigo-300 duration-300 flex items-center gap-2">
                Explore Solution <Icon name="ArrowRight" size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTABanner = () => (
  <section className="py-24 bg-gradient-to-r from-indigo-900 to-slate-900">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Automate?</h2>
      <p className="text-white/70 max-w-2xl mx-auto mb-10">Let our experts design a tailored automation roadmap for your organization.</p>
      <button className="px-10 py-5 rounded-xl bg-white text-slate-900 hover:bg-indigo-100 active:scale-95 duration-300 shadow-lg shadow-indigo-600/30">Book Strategic Consultation</button>
    </div>
  </section>
);

export default function Services() {
  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.SERVICES}`).then(r=>r.json()).then(setServices);
  }, []);
  return (
    <div className="bg-slate-950">
      <Header />
      <ServiceHero />
      <ServiceCategories />
      <ServiceGrid />
      <CTABanner />
      <Footer />
    </div>
  );
}