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
        <div className="text-2xl font-bold text-white">Emirka</div>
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

const Hero = () => {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900" />
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-2000" />
        <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&h=1080&fit=crop&auto=format" alt="Abstract tech" className="absolute inset-0 w-full h-full object-cover opacity-20" style={{ transform: `translateY(${offset * 0.3}px)` }} onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x1080/1a1a2e/eaeaea?text=Image'; }} />
      </div>
      <div className="container mx-auto px-4 md:px-6 text-center z-10">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-tight mb-6 animate-fade-in-up">Transform Your Business<br />Through Intelligent Automation</h1>
        <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-10 animate-fade-in-up delay-200">Emirka is the global authority in AI-driven process automation, empowering enterprises to scale faster, reduce costs, and unlock new revenue streams.</p>
        <div className="flex flex-col md:flex-row gap-4 justify-center animate-fade-in-up delay-400">
          <button className="px-8 py-4 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 duration-300 shadow-lg shadow-indigo-600/30">Book Strategic Consultation</button>
          <button className="px-8 py-4 rounded-xl border border-white/30 text-white hover:bg-white/10 active:scale-95 duration-300">Explore Our Work</button>
        </div>
      </div>
    </section>
  );
};

const WhatWeDo = () => {
  const [services, setServices] = useState([
    { id: 1, title: 'Process Automation', desc: 'Streamline operations with AI-powered workflows.', icon: 'Cpu' },
    { id: 2, title: 'Data Intelligence', desc: 'Unlock insights from your data with machine learning.', icon: 'BarChart3' },
    { id: 3, title: 'Customer Experience', desc: 'Deliver personalized journeys at scale.', icon: 'UserCheck' },
  ]);
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">What We Do</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">We architect end-to-end automation solutions that deliver measurable ROI within 90 days.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, idx) => (
            <div key={s.id} className="rounded-2xl p-8 bg-slate-800/50 border border-white/10 hover:border-indigo-500 duration-300 group">
              <div className="mb-6 w-16 h-16 rounded-xl bg-indigo-600/20 flex items-center justify-center group-hover:bg-indigo-600/40 duration-300">
                <Icon name={s.icon} className="text-indigo-400" size={32} />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-white/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Advantages = () => {
  const [advantages] = useState([
    { title: 'Proven ROI', desc: 'Average 300% ROI within first year of deployment.', icon: 'TrendingUp' },
    { title: 'Global Expertise', desc: 'Trusted by Fortune 500 across 24 countries.', icon: 'Globe' },
    { title: 'Rapid Deployment', desc: 'Production-ready solutions in under 60 days.', icon: 'Zap' },
    { title: '24/7 Support', desc: 'Dedicated success team ensuring uptime.', icon: 'Headphones' },
  ]);
  return (
    <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Our Advantages</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map(a => (
            <div key={a.title} className="text-center">
              <div className="mx-auto mb-6 w-20 h-20 rounded-full bg-indigo-600/20 flex items-center justify-center">
                <Icon name={a.icon} className="text-indigo-400" size={40} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{a.title}</h3>
              <p className="text-white/60">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const OurProcess = () => {
  const [steps] = useState([
    { step: 1, title: 'Discovery', desc: 'Deep-dive audit of your current processes.', icon: 'Search' },
    { step: 2, title: 'Strategy', desc: 'Tailored automation roadmap with KPIs.', icon: 'Map' },
    { step: 3, title: 'Implementation', desc: 'Agile deployment with zero downtime.', icon: 'Rocket' },
    { step: 4, title: 'Optimization', desc: 'Continuous improvement and scaling.', icon: 'RefreshCw' },
  ]);
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Our Process</h2>
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-indigo-500/30" />
          <div className="space-y-16">
            {steps.map((s, idx) => (
              <div key={s.step} className={`flex items-center gap-8 ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className="flex-1" />
                <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xl z-10">{s.step}</div>
                <div className="flex-1">
                  <div className="rounded-2xl p-6 bg-slate-800/50 border border-white/10">
                    <h3 className="text-2xl font-semibold text-white mb-2">{s.title}</h3>
                    <p className="text-white/60">{s.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const CaseStudiesPreview = () => {
  const [cases] = useState([
    { id: 1, title: 'Global Retail Chain', desc: 'Automated supply chain reducing costs by 42%.', img: 'photo-1551288049-bebda4e38f71', tags: ['Retail', 'Supply Chain'] },
    { id: 2, title: 'Financial Services', desc: 'KYC automation cutting onboarding time by 70%.', img: 'photo-1460925895917-afdab827c52f', tags: ['Finance', 'Compliance'] },
    { id: 3, title: 'Healthcare Network', desc: 'Patient scheduling system increasing capacity by 3x.', img: 'photo-1552664730-d307ca884978', tags: ['Healthcare', 'Scheduling'] },
  ]);
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold text-white">Case Studies</h2>
            <p className="text-white/70 max-w-2xl mt-4">Real results for real clients across industries.</p>
          </div>
          <button className="mt-6 md:mt-0 px-6 py-3 rounded-xl border border-white/30 text-white hover:bg-white/10 active:scale-95 duration-300">View All Cases</button>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map(c => (
            <div key={c.id} className="rounded-2xl overflow-hidden group bg-slate-800 border border-white/10 hover:border-indigo-500 duration-300">
              <div className="h-56 overflow-hidden">
                <img src={`https://images.unsplash.com/${c.img}?w=800&h=600&fit=crop&auto=format`} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 duration-500" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image'; }} />
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  {c.tags.map(t => <span key={t} className="text-xs px-2 py-1 rounded-full bg-indigo-600/20 text-indigo-300">{t}</span>)}
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{c.title}</h3>
                <p className="text-white/60">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const [testimonials] = useState([
    { name: 'Sarah Chen', role: 'COO, NexRetail', text: 'Emirka transformed our supply chain in 60 days. We saw ROI within the first quarter.' },
    { name: 'Marcus Johnson', role: 'CTO, FinCore', text: 'The automation strategy unlocked 3x efficiency gains. Absolutely game-changing.' },
    { name: 'Elena Rodriguez', role: 'Director, HealthPlus', text: 'Their team delivered a scalable solution that exceeded every KPI. Highly recommend.' },
  ]);
  const [active, setActive] = useState(0);
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Client Testimonials</h2>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl p-8 md:p-12 bg-slate-800/50 border border-white/10 text-center">
            <p className="text-xl md:text-2xl text-white italic mb-6">“{testimonials[active].text}”</p>
            <div className="font-semibold text-white">{testimonials[active].name}</div>
            <div className="text-white/60">{testimonials[active].role}</div>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className={`w-3 h-3 rounded-full duration-300 ${i === active ? 'bg-indigo-500' : 'bg-white/20 hover:bg-white/40'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => (
  <section className="py-24 bg-gradient-to-r from-indigo-900 to-slate-900">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Transform Your Business?</h2>
      <p className="text-white/70 max-w-2xl mx-auto mb-10">Book a strategic consultation with our automation experts and discover how Emirka can unlock exponential growth for your organization.</p>
      <button className="px-10 py-5 rounded-xl bg-white text-slate-900 hover:bg-indigo-100 active:scale-95 duration-300 shadow-lg shadow-indigo-600/30">Book Strategic Consultation</button>
    </div>
  </section>
);

export default function Home() {
  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.SERVICES}`).then(r=>r.json()).then(setServices);
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.CASESTUDIES_FEATURED}`).then(r=>r.json()).then(setCases);
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.TESTIMONIALS}`).then(r=>r.json()).then(setTestimonials);
  }, []);
  return (
    <div className="bg-slate-950">
      <Header />
      <Hero />
      <WhatWeDo />
      <Advantages />
      <OurProcess />
      <CaseStudiesPreview />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </div>
  );
}