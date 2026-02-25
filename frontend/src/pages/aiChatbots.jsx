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

const ProblemStatement = () => (
  <section className="py-24 bg-slate-900">
    <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Customer Support Doesn't Scale</h2>
        <p className="text-white/70 mb-6">Growing businesses face exponential support costs. Agents handle repetitive queries, peak seasons overwhelm teams, and response delays erode customer loyalty.</p>
        <ul className="space-y-3 text-white/80">
          <li className="flex items-center gap-3"><Icon name="XCircle" className="text-red-400" size={20} /> 73% of customers expect instant responses</li>
          <li className="flex items-center gap-3"><Icon name="XCircle" className="text-red-400" size={20} /> Support costs grow 40% YoY with headcount</li>
          <li className="flex items-center gap-3"><Icon name="XCircle" className="text-red-400" size={20} /> Agent turnover averages 70% annually</li>
        </ul>
      </div>
      <div className="rounded-2xl overflow-hidden border border-white/10">
        <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop&auto=format" alt="Support team overwhelmed" className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image'; }} />
      </div>
    </div>
  </section>
);

const StrategicSolution = () => (
  <section className="py-24 bg-slate-950">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">AI Chatbots That Feel Human</h2>
      <p className="text-white/70 max-w-3xl mx-auto mb-12">Emirka's conversational AI delivers instant, accurate, and personalized support—cutting response time by 80% and operational costs by 60%.</p>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="rounded-2xl p-8 bg-slate-800/50 border border-white/10">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-indigo-600/20 flex items-center justify-center"><Icon name="Clock" className="text-indigo-400" size={32} /></div>
          <div className="text-4xl font-bold text-white mb-2">80%</div>
          <div className="text-white/60">Faster Response Time</div>
        </div>
        <div className="rounded-2xl p-8 bg-slate-800/50 border border-white/10">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-indigo-600/20 flex items-center justify-center"><Icon name="DollarSign" className="text-indigo-400" size={32} /></div>
          <div className="text-4xl font-bold text-white mb-2">60%</div>
          <div className="text-white/60">Cost Reduction</div>
        </div>
        <div className="rounded-2xl p-8 bg-slate-800/50 border border-white/10">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-indigo-600/20 flex items-center justify-center"><Icon name="Smile" className="text-indigo-400" size={32} /></div>
          <div className="text-4xl font-bold text-white mb-2">24/7</div>
          <div className="text-white/60">Instant Availability</div>
        </div>
      </div>
    </div>
  </section>
);

const TechnologyOverview = () => (
  <section className="py-24 bg-slate-900">
    <div className="container mx-auto px-4 md:px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold text-white">Built on Enterprise-Grade AI</h2>
        <p className="text-white/70 max-w-2xl mx-auto mt-4">Advanced NLP architecture ensuring accuracy, security, and seamless integration.</p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="rounded-2xl p-6 bg-slate-800/50 border border-white/10">
          <Icon name="Globe" className="text-indigo-400 mb-4" size={32} />
          <h3 className="text-xl font-semibold text-white mb-2">Multi-Language</h3>
          <p className="text-white/60">Support for 40+ languages with native fluency.</p>
        </div>
        <div className="rounded-2xl p-6 bg-slate-800/50 border border-white/10">
          <Icon name="Plug" className="text-indigo-400 mb-4" size={32} />
          <h3 className="text-xl font-semibold text-white mb-2">API-First</h3>
          <p className="text-white/60">Integrate with any CRM, ERP, or custom system.</p>
        </div>
        <div className="rounded-2xl p-6 bg-slate-800/50 border border-white/10">
          <Icon name="Shield" className="text-indigo-400 mb-4" size={32} />
          <h3 className="text-xl font-semibold text-white mb-2">SOC 2 Compliant</h3>
          <p className="text-white/60">Enterprise security with end-to-end encryption.</p>
        </div>
        <div className="rounded-2xl p-6 bg-slate-800/50 border border-white/10">
          <Icon name="TrendingUp" className="text-indigo-400 mb-4" size={32} />
          <h3 className="text-xl font-semibold text-white mb-2">Self-Learning</h3>
          <p className="text-white/60">Improves accuracy over time with usage.</p>
        </div>
      </div>
    </div>
  </section>
);

const ImplementationStages = () => {
  const [stages] = useState([
    { step: 1, title: 'Analysis', duration: '2 weeks', desc: 'Audit existing support workflows and define KPIs.', icon: 'Search' },
    { step: 2, title: 'Architecture', duration: '3 weeks', desc: 'Design conversation flows and integration blueprint.', icon: 'Map' },
    { step: 3, title: 'Implementation', duration: '4 weeks', desc: 'Build, train, and deploy the AI chatbot solution.', icon: 'Rocket' },
    { step: 4, title: 'Optimization', duration: 'Ongoing', desc: 'Continuous learning and performance tuning.', icon: 'RefreshCw' },
  ]);
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Implementation Timeline</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">From discovery to deployment in under 9 weeks.</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {stages.map(s => (
            <div key={s.step} className="relative">
              <div className="mb-6 w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xl"><Icon name={s.icon} size={24} /></div>
              <div className="text-sm text-indigo-400 mb-2">{s.duration}</div>
              <h3 className="text-xl font-semibold text-white mb-2">{s.title}</h3>
              <p className="text-white/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CaseExamples = () => {
  const [cases] = useState([
    { company: 'TechRetail Pro', industry: 'E-commerce', roi: '340%', savings: '$1.2M/year', metric: '85% queries resolved by AI', img: 'photo-1472851294608-062f824d29cc' },
    { company: 'BankFlow', industry: 'Financial Services', roi: '280%', savings: '$800K/year', metric: '70% reduction in call volume', img: 'photo-1460925895917-afdab827c52f' },
    { company: 'HealthPlus', industry: 'Healthcare', roi: '420%', savings: '$2.1M/year', metric: '90% appointment scheduling automated', img: 'photo-1552664730-d307ca884978' },
  ]);
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Proven Results</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">Real ROI delivered across industries.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {cases.map(c => (
            <div key={c.company} className="rounded-2xl overflow-hidden bg-slate-800/50 border border-white/10">
              <div className="h-48 overflow-hidden">
                <img src={`https://images.unsplash.com/${c.img}?w=800&h=600&fit=crop&auto=format`} alt={c.company} className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image'; }} />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-lg font-semibold text-white">{c.company}</div>
                    <div className="text-sm text-white/60">{c.industry}</div>
                  </div>
                  <div className="text-2xl font-bold text-indigo-400">{c.roi} ROI</div>
                </div>
                <div className="space-y-2 text-white/80">
                  <div className="flex items-center gap-2"><Icon name="DollarSign" size={16} /> {c.savings} savings</div>
                  <div className="flex items-center gap-2"><Icon name="TrendingUp" size={16} /> {c.metric}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingTiers = () => {
  const [tiers] = useState([
    { name: 'Starter', price: '$2,999', period: '/month', features: ['Up to 5k conversations', 'Basic NLP', 'Email support', '1 integration'], popular: false },
    { name: 'Professional', price: '$7,999', period: '/month', features: ['Up to 25k conversations', 'Advanced NLP', 'Multi-language', '3 integrations', 'Priority support'], popular: true },
    { name: 'Enterprise', price: 'Custom', period: '', features: ['Unlimited conversations', 'Custom NLP models', 'All languages', 'Unlimited integrations', 'Dedicated success manager'], popular: false },
  ]);
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Transparent Pricing</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">Choose the plan that matches your scale and complexity.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map(t => (
            <div key={t.name} className={`relative rounded-2xl p-8 ${t.popular ? 'bg-indigo-900/50 border-2 border-indigo-500' : 'bg-slate-800/50 border border-white/10'}`}>
              {t.popular && <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-indigo-600 text-white text-sm">Most Popular</div>}
              <div className="text-center mb-8">
                <div className="text-2xl font-semibold text-white mb-2">{t.name}</div>
                <div className="flex items-baseline justify-center gap-2">
                  <div className="text-4xl font-bold text-white">{t.price}</div>
                  <div className="text-white/60">{t.period}</div>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                {t.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-white/80"><Icon name="CheckCircle" className="text-green-400" size={20} /> {f}</li>
                ))}
              </ul>
              <button className={`w-full py-3 rounded-xl ${t.popular ? 'bg-indigo-600 text-white hover:bg-indigo-500' : 'border border-white/30 text-white hover:bg-white/10'} active:scale-95 duration-300`}>Get Started</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: 'How accurate are the AI responses?', a: 'Our models achieve 95%+ accuracy using your knowledge base and continuous learning from real conversations.' },
    { q: 'Can it integrate with our existing CRM?', a: 'Yes, we support 50+ native integrations including Salesforce, HubSpot, and custom APIs.' },
    { q: 'What languages are supported?', a: '40+ languages with native fluency, including regional dialects and industry-specific terminology.' },
    { q: 'How long does implementation take?', a: 'Typical deployment is 6-8 weeks including training, testing, and go-live support.' },
  ];
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((f, i) => (
            <div key={i} className="rounded-2xl bg-slate-800/50 border border-white/10 overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full px-6 py-4 flex items-center justify-between text-left">
                <div className="text-lg font-semibold text-white">{f.q}</div>
                <Icon name={open === i ? 'ChevronUp' : 'ChevronDown'} className="text-white/60" size={24} />
              </button>
              {open === i && (
                <div className="px-6 pb-4 text-white/70">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadCapture = () => {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    alert('Thank you! Our team will contact you within 24 hours.');
    setForm({ name: '', email: '', company: '', message: '' });
  };
  return (
    <section className="py-24 bg-gradient-to-r from-indigo-900 to-slate-900">
      <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Ready to Deploy AI Chatbots?</h2>
          <p className="text-white/70 mb-8">Book a free consultation with our AI specialists. We'll analyze your current support workflow and design a custom chatbot solution tailored to your goals.</p>
          <ul className="space-y-3 text-white/80">
            <li className="flex items-center gap-3"><Icon name="CheckCircle" className="text-green-400" size={20} /> Free workflow analysis</li>
            <li className="flex items-center gap-3"><Icon name="CheckCircle" className="text-green-400" size={20} /> Custom ROI projection</li>
            <li className="flex items-center gap-3"><Icon name="CheckCircle" className="text-green-400" size={20} /> 30-day implementation plan</li>
          </ul>
        </div>
        <form onSubmit={handleSubmit} className="rounded-2xl p-8 bg-slate-800/50 border border-white/10 space-y-6">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your Name" required className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white placeholder-white/50 border border-white/10 focus:border-indigo-500 outline-none" />
          <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email Address" required className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white placeholder-white/50 border border-white/10 focus:border-indigo-500 outline-none" />
          <input name="company" value={form.company} onChange={handleChange} placeholder="Company" required className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white placeholder-white/50 border border-white/10 focus:border-indigo-500 outline-none" />
          <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us about your support challenges" rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white placeholder-white/50 border border-white/10 focus:border-indigo-500 outline-none resize-none" />
          <button type="submit" className="w-full py-4 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 duration-300">Get Free Consultation</button>
        </form>
      </div>
    </section>
  );
};

export default function AiChatbots() {
  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.CASESTUDIES_CHATBOTS}`).then(r=>r.json()).then(setCases);
  }, []);
  return (
    <div className="bg-slate-950">
      <Header />
      <ProblemStatement />
      <StrategicSolution />
      <TechnologyOverview />
      <ImplementationStages />
      <CaseExamples />
      <PricingTiers />
      <FAQ />
      <LeadCapture />
      <Footer />
    </div>
  );
}