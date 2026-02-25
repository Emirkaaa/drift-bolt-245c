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

const CaseStudiesHero = () => (
  <section className="relative py-32 flex items-center justify-center overflow-hidden bg-slate-900">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-2000" />
      <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&h=800&fit=crop&auto=format" alt="Business metrics" className="absolute inset-0 w-full h-full object-cover opacity-20" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x800/1a1a2e/eaeaea?text=Image'; }} />
    </div>
    <div className="container mx-auto px-4 md:px-6 text-center z-10">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-tight mb-6">Proven Results in Intelligent Automation</h1>
      <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">Real businesses, real transformation. Explore how Emirka delivers measurable impact across industries.</p>
    </div>
  </section>
);

const AnimatedCounter = ({ value, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const step = value / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [value, duration]);
  return <span>{count}{suffix}</span>;
};

const FeaturedCase = () => {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(document.getElementById('featured-case'));
    return () => observer.disconnect();
  }, []);
  return (
    <section id="featured-case" className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="rounded-3xl overflow-hidden border border-white/10 bg-slate-800/30">
          <div className="grid md:grid-cols-2 gap-12 p-8 md:p-12 items-center">
            <div>
              <div className="text-sm uppercase tracking-widest text-indigo-400 mb-4">Featured Case Study</div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Global Retail Chain Transformation</h2>
              <p className="text-white/70 mb-8">Complete supply chain automation delivering unprecedented efficiency gains and cost savings across 500+ locations.</p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-indigo-400 mb-2">{inView ? <AnimatedCounter value={300} suffix="%" /> : '0%'}</div>
                  <div className="text-white/60">Efficiency Gain</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-indigo-400 mb-2">{inView ? <AnimatedCounter value={70} suffix="%" /> : '0%'}</div>
                  <div className="text-white/60">Cost Reduction</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-indigo-400 mb-2">{inView ? <AnimatedCounter value={95} suffix="%" /> : '0%'}</div>
                  <div className="text-white/60">Accuracy</div>
                </div>
              </div>
              <button className="mt-8 px-6 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 duration-300">Read Full Case</button>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10">
              <img src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop&auto=format" alt="Retail automation" className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image'; }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CaseGrid = () => {
  const [cases] = useState([
    { company: 'FinCore Bank', industry: 'Financial Services', challenge: 'Manual KYC causing 60% drop-offs', result: '70% faster onboarding', roi: '280%', img: 'photo-1460925895917-afdab827c52f' },
    { company: 'HealthPlus Network', industry: 'Healthcare', challenge: 'Appointment scheduling bottlenecks', result: '3x capacity increase', roi: '420%', img: 'photo-1552664730-d307ca884978' },
    { company: 'Manufacturing Co', industry: 'Industrial', challenge: 'Supply chain visibility gaps', result: '95% inventory accuracy', roi: '350%', img: 'photo-1497366216548-37526070297c' },
    { company: 'E-Commerce Giant', industry: 'Retail', challenge: 'Customer support scaling issues', result: '80% cost reduction', roi: '400%', img: 'photo-1472851294608-062f824d29cc' },
    { company: 'Logistics Pro', industry: 'Transportation', challenge: 'Route optimization inefficiencies', result: '25% fuel savings', roi: '300%', img: 'photo-1469854523086-cc02fe5d8800' },
    { company: 'SaaS Platform', industry: 'Technology', challenge: 'Manual billing and invoicing', result: '99.9% accuracy', roi: '250%', img: 'photo-1518770660439-4636190af475' },
  ]);
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Success Stories</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">Every implementation delivers measurable business impact.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cases.map(c => (
            <div key={c.company} className="group rounded-2xl overflow-hidden bg-slate-800/50 border border-white/10 hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-600/20 hover:-translate-y-2 duration-300">
              <div className="h-48 overflow-hidden">
                <img src={`https://images.unsplash.com/${c.img}?w=800&h=600&fit=crop&auto=format`} alt={c.company} className="w-full h-full object-cover group-hover:scale-105 duration-500" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image'; }} />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-lg font-semibold text-white">{c.company}</div>
                    <div className="text-sm text-white/60">{c.industry}</div>
                  </div>
                  <div className="text-2xl font-bold text-indigo-400">{c.roi} ROI</div>
                </div>
                <div className="space-y-2 text-white/80 mb-4">
                  <div className="flex items-center gap-2"><Icon name="AlertCircle" size={16} /> {c.challenge}</div>
                  <div className="flex items-center gap-2"><Icon name="TrendingUp" size={16} /> {c.result}</div>
                </div>
                <button className="text-indigo-400 font-medium hover:text-indigo-300 duration-300 flex items-center gap-2">
                  Read Case Study <Icon name="ArrowRight" size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MetricsVisualization = () => {
  const [metrics] = useState([
    { label: 'Total Client ROI', value: 350, suffix: '%', desc: 'Average return on investment' },
    { label: 'Cost Reduction', value: 65, suffix: '%', desc: 'Average operational savings' },
    { label: 'Efficiency Gain', value: 4.2, suffix: 'x', desc: 'Process speed improvement' },
    { label: 'Accuracy Improvement', value: 98, suffix: '%', desc: 'Error reduction achieved' },
  ]);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.5 });
    observer.observe(document.getElementById('metrics-viz'));
    return () => observer.disconnect();
  }, []);
  return (
    <section id="metrics-viz" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Aggregate Impact</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">The combined results of 150+ enterprise implementations.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {metrics.map(m => (
            <div key={m.label} className="rounded-2xl p-8 bg-slate-800/50 border border-white/10 text-center">
              <div className="text-5xl md:text-6xl font-bold text-indigo-400 mb-4">
                {inView ? <AnimatedCounter value={m.value} suffix={m.suffix} /> : `0${m.suffix}`}
              </div>
              <div className="text-xl font-semibold text-white mb-2">{m.label}</div>
              <div className="text-white/60">{m.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function CaseStudies() {
  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.CASESTUDIES}`).then(r=>r.json()).then(setCases);
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.METRICS}`).then(r=>r.json()).then(setMetrics);
  }, []);
  return (
    <div className="bg-slate-950">
      <Header />
      <CaseStudiesHero />
      <FeaturedCase />
      <CaseGrid />
      <MetricsVisualization />
      <Footer />
    </div>
  );
}