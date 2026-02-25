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

const ContactHero = () => (
  <section className="relative py-32 flex items-center justify-center overflow-hidden bg-slate-900">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-2000" />
      <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=800&fit=crop&auto=format" alt="Business meeting" className="absolute inset-0 w-full h-full object-cover opacity-20" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x800/1a1a2e/eaeaea?text=Image'; }} />
    </div>
    <div className="container mx-auto px-4 md:px-6 text-center z-10">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-tight mb-6">Begin Your Automation Journey</h1>
      <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">Book a strategic consultation with our automation experts and discover how Emirka can transform your operations within 90 days.</p>
    </div>
  </section>
);

const ConsultationForm = () => {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', challenge: '', timeframe: '' });
  const [step, setStep] = useState(1);
  const [slots] = useState([
    { day: 'Today', times: ['2:00 PM', '2:30 PM', '3:00 PM', '4:30 PM'] },
    { day: 'Tomorrow', times: ['9:00 AM', '10:30 AM', '2:00 PM', '3:30 PM'] },
    { day: 'This Week', times: ['Mon 2:00 PM', 'Wed 10:00 AM', 'Thu 3:30 PM', 'Fri 11:00 AM'] }
  ]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else if (selectedSlot) {
      alert(`Consultation booked for ${selectedSlot}. Our team will send a calendar invite within 5 minutes.`);
      setForm({ name: '', company: '', email: '', phone: '', challenge: '', timeframe: '' });
      setSelectedSlot(null);
      setStep(1);
    }
  };
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Strategic Consultation</h2>
            <p className="text-white/70 max-w-2xl mx-auto">30-minute session with our senior automation strategists</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="rounded-2xl p-8 bg-slate-800/50 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === 1 ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-white/60'}`}>1</div>
                <div className="text-white font-semibold">Your Information</div>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name *" required className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white placeholder-white/50 border border-white/10 focus:border-indigo-500 outline-none" />
                <input name="company" value={form.company} onChange={handleChange} placeholder="Company *" required className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white placeholder-white/50 border border-white/10 focus:border-indigo-500 outline-none" />
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Business Email *" required className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white placeholder-white/50 border border-white/10 focus:border-indigo-500 outline-none" />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white placeholder-white/50 border border-white/10 focus:border-indigo-500 outline-none" />
                <textarea name="challenge" value={form.challenge} onChange={handleChange} placeholder="Describe your automation challenge *" required rows={4} className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white placeholder-white/50 border border-white/10 focus:border-indigo-500 outline-none resize-none" />
                <select name="timeframe" value={form.timeframe} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl bg-slate-900 text-white border border-white/10 focus:border-indigo-500 outline-none">
                  <option value="">Expected Timeframe *</option>
                  <option value="immediate">Immediate (within 30 days)</option>
                  <option value="quarter">Next Quarter</option>
                  <option value="year">This Year</option>
                  <option value="exploring">Just Exploring</option>
                </select>
                <button type="submit" className="w-full py-4 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 duration-300">Continue to Schedule</button>
              </form>
            </div>
            <div className="rounded-2xl p-8 bg-slate-800/50 border border-white/10">
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step === 2 ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-white/60'}`}>2</div>
                <div className="text-white font-semibold">Select Time Slot</div>
              </div>
              {step === 1 ? (
                <div className="text-center py-12 text-white/60">Complete your information to view available time slots</div>
              ) : (
                <div className="space-y-6">
                  {slots.map(s => (
                    <div key={s.day}>
                      <div className="text-white font-semibold mb-3">{s.day}</div>
                      <div className="grid grid-cols-2 gap-2">
                        {s.times.map(t => (
                          <button key={t} onClick={() => setSelectedSlot(`${s.day} ${t}`)} className={`px-3 py-2 rounded-lg text-sm duration-300 ${selectedSlot === `${s.day} ${t}` ? 'bg-indigo-600 text-white' : 'bg-slate-700 text-white/70 hover:bg-slate-600'}`}>
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  <button onClick={handleSubmit} disabled={!selectedSlot} className={`w-full py-3 rounded-xl duration-300 ${selectedSlot ? 'bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95' : 'bg-slate-700 text-white/40 cursor-not-allowed'}`}>
                    Book Consultation
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const GlobalOffices = () => {
  const [offices] = useState([
    { city: 'Almaty', country: 'Kazakhstan', role: 'Central Asia HQ', email: 'almaty@emirka.com', phone: '+7 727 123 4567', address: 'Esentai Tower, 77/7 Al-Farabi Ave', img: 'photo-1476514525535-07fb3b4ae5f1', timezone: 'UTC+6' },
    { city: 'Moscow', country: 'Russia', role: 'Eastern Europe HQ', email: 'moscow@emirka.com', phone: '+7 495 123 4567', address: 'Federation Tower, 123610 Presnenskaya Emb', img: 'photo-1513364776144-60967b0f800f', timezone: 'UTC+3' },
    { city: 'London', country: 'United Kingdom', role: 'Western Europe HQ', email: 'london@emirka.com', phone: '+44 20 7123 4567', address: 'The Shard, 32 London Bridge St', img: 'photo-1497366811353-6870744d04b2', timezone: 'UTC+0' },
  ]);
  return (
    <section className="py-24 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Global Offices</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">Regional expertise with global reach across three continents.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {offices.map(o => (
            <div key={o.city} className="rounded-2xl overflow-hidden bg-slate-800/50 border border-white/10">
              <div className="h-48 overflow-hidden">
                <img src={`https://images.unsplash.com/${o.img}?w=800&h=400&fit=crop&auto=format`} alt={o.city} className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x400/1a1a2e/eaeaea?text=Image'; }} />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-xl font-semibold text-white">{o.city}</div>
                    <div className="text-white/60">{o.country}</div>
                  </div>
                  <div className="text-sm text-indigo-400">{o.timezone}</div>
                </div>
                <div className="space-y-3 text-white/80 mb-4">
                  <div className="flex items-center gap-2"><Icon name="MapPin" size={16} /> {o.address}</div>
                  <div className="flex items-center gap-2"><Icon name="Phone" size={16} /> {o.phone}</div>
                  <div className="flex items-center gap-2"><Icon name="Mail" size={16} /> {o.email}</div>
                </div>
                <div className="text-sm text-indigo-400 mb-4">{o.role}</div>
                <button className="w-full py-2 rounded-lg border border-white/30 text-white hover:bg-white/10 active:scale-95 duration-300">Get Directions</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const IntegrationOptions = () => {
  const [options] = useState([
    { title: 'Email', desc: 'Response within 2 business hours', icon: 'Mail', action: 'hello@emirka.com' },
    { title: 'Phone', desc: 'Immediate assistance available 24/7', icon: 'Phone', action: '+1 555 123 4567' },
    { title: 'WhatsApp', desc: 'Quick questions and updates', icon: 'MessageCircle', action: '+1 555 123 4568' },
    { title: 'Teams', desc: 'Enterprise-grade video conferencing', icon: 'Video', action: 'Schedule Call' },
  ]);
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white">Multiple Ways to Connect</h2>
          <p className="text-white/70 max-w-2xl mx-auto mt-4">Choose your preferred communication method for immediate response.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {options.map(o => (
            <div key={o.title} className="rounded-2xl p-6 bg-slate-800/50 border border-white/10 text-center">
              <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-indigo-600/20 flex items-center justify-center"><Icon name={o.icon} className="text-indigo-400" size={32} /></div>
              <h3 className="text-xl font-semibold text-white mb-2">{o.title}</h3>
              <p className="text-white/60 mb-4">{o.desc}</p>
              <button className="w-full py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 duration-300">{o.action}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default function Contact() {
  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.CALENDAR}`).then(r=>r.json()).then(setSlots);
  }, []);
  return (
    <div className="bg-slate-950">
      <Header />
      <ContactHero />
      <ConsultationForm />
      <GlobalOffices />
      <IntegrationOptions />
      <Footer />
    </div>
  );
}