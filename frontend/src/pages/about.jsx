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

const MissionVision = () => (
  <section className="py-24 bg-slate-900">
    <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Redefining Business Efficiency Through Strategic AI Implementation</h2>
        <p className="text-white/70 mb-6">We empower organizations to transcend traditional operational limitations by architecting intelligent automation solutions that deliver measurable, sustainable competitive advantages.</p>
        <div className="space-y-4 text-white/80">
          <div className="flex items-start gap-3"><Icon name="Target" className="text-indigo-400 mt-1" size={20} /><span>Drive exponential efficiency gains across enterprise operations</span></div>
          <div className="flex items-start gap-3"><Icon name="TrendingUp" className="text-indigo-400 mt-1" size={20} /><span>Unlock new revenue streams through intelligent process optimization</span></div>
          <div className="flex items-start gap-3"><Icon name="Globe" className="text-indigo-400 mt-1" size={20} /><span>Enable global digital transformation at enterprise scale</span></div>
        </div>
      </div>
      <div className="rounded-2xl overflow-hidden border border-white/10">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&auto=format" alt="Corporate vision" className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image'; }} />
      </div>
    </div>
  </section>
);

const StrategicApproach = () => {
  const [approach] = useState([
    { step: 1, title: 'Deep Analysis', desc: 'Comprehensive audit of current processes, pain points, and opportunities.', icon: 'Search' },
    { step: 2, title: 'Custom Architecture', desc: 'Design tailored solutions aligned with strategic objectives and ROI targets.', icon: 'Map' },
    { step: 3, title: 'Agile Implementation', desc: 'Deploy in iterative phases with continuous feedback and optimization.', icon: 'Rocket' },
    { step: 4, title: 'Measurable Outcomes', desc: 'Track KPIs and deliver quantifiable business impact from day one.', icon: 'BarChart3' },
  ]);
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Strategic Approach</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">Methodical execution ensures consistent, predictable results across every engagement.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {approach.map(a => (
            <div key={a.step} className="relative rounded-2xl p-6 bg-slate-800/50 border border-white/10">
              <div className="absolute -top-4 left-6 w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">{a.step}</div>
              <div className="mt-6 mb-4 w-12 h-12 rounded-xl bg-indigo-600/20 flex items-center justify-center"><Icon name={a.icon} className="text-indigo-400" size={24} /></div>
              <h3 className="text-xl font-semibold text-white mb-2">{a.title}</h3>
              <p className="text-white/60">{a.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TechnologyStack = () => {
  const [categories] = useState([
    { title: 'AI/ML Frameworks', tech: ['TensorFlow', 'PyTorch', 'Hugging Face', 'OpenAI GPT', 'Anthropic Claude'], icon: 'Brain' },
    { title: 'Enterprise Integration', tech: ['REST APIs', 'GraphQL', 'Apache Kafka', 'PostgreSQL', 'Redis'], icon: 'Database' },
    { title: 'Scalability Architecture', tech: ['Kubernetes', 'Docker', 'AWS/GCP', 'Microservices', 'Event-Driven'], icon: 'Cloud' },
    { title: 'Monitoring & Analytics', tech: ['Prometheus', 'Grafana', 'ELK Stack', 'DataDog', 'Custom Dashboards'], icon: 'BarChart3' },
  ]);
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Technology Stack</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">Enterprise-grade technologies powering intelligent automation at scale.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map(c => (
            <div key={c.title} className="rounded-2xl p-6 bg-slate-800/50 border border-white/10">
              <div className="mb-4 w-12 h-12 rounded-xl bg-indigo-600/20 flex items-center justify-center"><Icon name={c.icon} className="text-indigo-400" size={24} /></div>
              <h3 className="text-xl font-semibold text-white mb-4">{c.title}</h3>
              <div className="space-y-2">
                {c.tech.map(t => (
                  <div key={t} className="text-sm px-3 py-1 rounded-full bg-indigo-600/20 text-indigo-300 inline-block">{t}</div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TeamPhilosophy = () => (
  <section className="py-24 bg-slate-950">
    <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
      <div className="rounded-2xl overflow-hidden border border-white/10">
        <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&auto=format" alt="Team collaboration" className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image'; }} />
      </div>
      <div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Senior Expertise, Partnership Mindset</h2>
        <p className="text-white/70 mb-6">Our team comprises industry veterans with 15+ years average experience across AI, enterprise software, and business transformation. We don't just implement technology—we become strategic partners in your growth journey.</p>
        <div className="space-y-4">
          <div className="flex items-start gap-3"><Icon name="Users" className="text-indigo-400 mt-1" size={20} /><div><div className="text-white font-semibold">Cross-Functional Teams</div><div className="text-white/60">AI researchers, software architects, and business strategists</div></div></div>
          <div className="flex items-start gap-3"><Icon name="Award" className="text-indigo-400 mt-1" size={20} /><div><div className="text-white font-semibold">Continuous Innovation</div><div className="text-white/60">R&D investment keeping clients ahead of the curve</div></div></div>
          <div className="flex items-start gap-3"><Icon name="Handshake" className="text-indigo-400 mt-1" size={20} /><div><div className="text-white font-semibold">Client Partnership</div><div className="text-white/60">Long-term relationships built on trust and results</div></div></div>
        </div>
      </div>
    </div>
  </section>
);

const OperationalPrinciples = () => {
  const [principles] = useState([
    { title: 'Excellence', desc: 'Uncompromising quality in every deliverable, exceeding industry standards.', icon: 'Star' },
    { title: 'Transparency', desc: 'Clear communication, honest assessments, and measurable outcomes.', icon: 'Eye' },
    { title: 'Agility', desc: 'Rapid adaptation to changing business needs and market conditions.', icon: 'Zap' },
    { title: 'Innovation', desc: 'Pioneering solutions that redefine what\'s possible for our clients.', icon: 'Lightbulb' },
  ]);
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Operational Principles</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">Guiding values that shape every client interaction and solution delivery.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {principles.map(p => (
            <div key={p.title} className="rounded-2xl p-6 bg-slate-800/50 border border-white/10 text-center">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-indigo-600/20 flex items-center justify-center"><Icon name={p.icon} className="text-indigo-400" size={32} /></div>
              <h3 className="text-xl font-semibold text-white mb-2">{p.title}</h3>
              <p className="text-white/60">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GlobalPresence = () => {
  const [locations] = useState([
    { city: 'San Francisco', role: 'Global HQ', timezone: 'PST', img: 'photo-1497366811353-6870744d04b2' },
    { city: 'London', role: 'EMEA HQ', timezone: 'GMT', img: 'photo-1513364776144-60967b0f800f' },
    { city: 'Singapore', role: 'APAC HQ', timezone: 'SGT', img: 'photo-1469854523086-cc02fe5d8800' },
    { city: 'Dubai', role: 'MENA HQ', timezone: 'GST', img: 'photo-1476514525535-07fb3b4ae5f1' },
  ]);
  return (
    <section className="py-24 bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Global Presence</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">Serving clients across 24 countries with regional expertise and local support.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {locations.map(l => (
            <div key={l.city} className="rounded-2xl overflow-hidden bg-slate-800/50 border border-white/10">
              <div className="h-40 overflow-hidden">
                <img src={`https://images.unsplash.com/${l.img}?w=800&h=400&fit=crop&auto=format`} alt={l.city} className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x400/1a1a2e/eaeaea?text=Image'; }} />
              </div>
              <div className="p-6">
                <div className="text-lg font-semibold text-white mb-1">{l.city}</div>
                <div className="text-sm text-indigo-400 mb-2">{l.role}</div>
                <div className="text-white/60 text-sm">{l.timezone}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function About() {
  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
  }, []);
  return (
    <div className="bg-slate-950">
      <Header />
      <MissionVision />
      <StrategicApproach />
      <TechnologyStack />
      <TeamPhilosophy />
      <OperationalPrinciples />
      <GlobalPresence />
      <Footer />
    </div>
  );
}