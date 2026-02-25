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
          <Link to="/blog" className="text-white/80 hover:text-white duration-300">Blog</Link>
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

const BlogHero = () => (
  <section className="relative py-32 flex items-center justify-center overflow-hidden bg-slate-900">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-900 to-slate-900" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-2000" />
      <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1920&h=800&fit=crop&auto=format" alt="Abstract tech" className="absolute inset-0 w-full h-full object-cover opacity-20" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/1920x800/1a1a2e/eaeaea?text=Image'; }} />
    </div>
    <div className="container mx-auto px-4 md:px-6 text-center z-10">
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-tight mb-6">Strategic Insights in AI and Automation</h1>
      <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">Expert analysis, implementation guides, and industry trends from the forefront of intelligent automation.</p>
    </div>
  </section>
);

const FeaturedArticle = () => {
  const [featured] = useState({
    title: 'The 2024 Enterprise AI Implementation Roadmap',
    excerpt: 'A comprehensive framework for deploying artificial intelligence across Fortune 500 organizations, including ROI projections, risk mitigation strategies, and success metrics.',
    category: 'AI Strategy',
    readTime: '18 min read',
    date: 'March 15, 2024',
    img: 'photo-1518770660439-4636190af475',
    author: 'Sarah Chen',
    authorRole: 'Chief AI Strategist'
  });
  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden border border-white/10">
            <img src={`https://images.unsplash.com/${featured.img}?w=800&h=600&fit=crop&auto=format`} alt={featured.title} className="w-full h-full object-cover" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image'; }} />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="px-3 py-1 rounded-full bg-indigo-600/20 text-indigo-300 text-sm">{featured.category}</span>
              <span className="text-white/60 text-sm">{featured.readTime}</span>
              <span className="text-white/60 text-sm">{featured.date}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{featured.title}</h2>
            <p className="text-white/70 mb-6">{featured.excerpt}</p>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-full bg-slate-700 flex items-center justify-center"><Icon name="User" className="text-white/60" size={24} /></div>
              <div>
                <div className="text-white font-semibold">{featured.author}</div>
                <div className="text-white/60 text-sm">{featured.authorRole}</div>
              </div>
            </div>
            <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 active:scale-95 duration-300">Read Article</button>
          </div>
        </div>
      </div>
    </section>
  );
};

const ArticleGrid = ({ articles }) => (
  <section className="py-24 bg-slate-900">
    <div className="container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map(a => (
          <article key={a.id} className="group rounded-2xl overflow-hidden bg-slate-800/50 border border-white/10 hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-600/20 hover:-translate-y-2 duration-300">
            <div className="h-48 overflow-hidden">
              <img src={`https://images.unsplash.com/${a.img}?w=800&h=600&fit=crop&auto=format`} alt={a.title} className="w-full h-full object-cover group-hover:scale-105 duration-500" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image'; }} />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-2 py-1 rounded-full bg-indigo-600/20 text-indigo-300 text-xs">{a.category}</span>
                <span className="text-white/60 text-xs">{a.readTime}</span>
                <span className="text-white/60 text-xs">{a.date}</span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-indigo-300 duration-300">{a.title}</h3>
              <p className="text-white/60 mb-4 text-sm line-clamp-3">{a.excerpt}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center"><Icon name="User" className="text-white/60" size={16} /></div>
                  <div className="text-white/80 text-sm">{a.author}</div>
                </div>
                <button className="text-indigo-400 hover:text-indigo-300 duration-300 flex items-center gap-1">
                  Read <Icon name="ArrowRight" size={16} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const CategoryFilter = ({ categories, selected, setSelected }) => (
  <section className="py-12 bg-slate-950 border-t border-b border-white/10">
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-wrap gap-3 justify-center">
        <button onClick={() => setSelected('all')} className={`px-4 py-2 rounded-full duration-300 ${selected === 'all' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white/70 hover:bg-slate-700'}`}>All Articles</button>
        {categories.map(c => (
          <button key={c} onClick={() => setSelected(c)} className={`px-4 py-2 rounded-full duration-300 ${selected === c ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-white/70 hover:bg-slate-700'}`}>
            {c}
          </button>
        ))}
      </div>
    </div>
  </section>
);

export default function Blog() {
  const [articles] = useState([
    { id: 1, title: 'Enterprise Process Automation: A Complete Implementation Guide', excerpt: 'Step-by-step framework for deploying RPA across Fortune 500 organizations with measurable ROI.', category: 'Process Automation', readTime: '22 min read', date: 'March 18, 2024', img: 'photo-1551288049-bebda4e38f71', author: 'Michael Roberts' },
    { id: 2, title: 'Digital Transformation Metrics That Actually Matter', excerpt: 'Beyond vanity metrics: the KPIs that demonstrate real digital transformation success.', category: 'Digital Transformation', readTime: '15 min read', date: 'March 16, 2024', img: 'photo-1460925895917-afdab827c52f', author: 'Lisa Wang' },
    { id: 3, title: 'AI Strategy for Enterprise: Building Your 2024 Roadmap', excerpt: 'Comprehensive guide to developing an AI strategy that aligns with business objectives and delivers ROI.', category: 'AI Strategy', readTime: '25 min read', date: 'March 14, 2024', img: 'photo-1518770660439-4636190af475', author: 'David Kim' },
    { id: 4, title: 'Customer Service Automation: From Chatbots to Full Resolution', excerpt: 'How leading companies achieve 80% automation in customer support without sacrificing quality.', category: 'Implementation Guides', readTime: '19 min read', date: 'March 12, 2024', img: 'photo-1552664730-d307ca884978', author: 'Sarah Johnson' },
    { id: 5, title: 'Supply Chain Intelligence: Predictive Analytics in Action', excerpt: 'Real-world applications of AI in supply chain optimization and demand forecasting.', category: 'AI Strategy', readTime: '17 min read', date: 'March 10, 2024', img: 'photo-1472851294608-062f824d29cc', author: 'Robert Chen' },
    { id: 6, title: 'Change Management for Automation Projects', excerpt: 'Proven strategies for managing organizational change during large-scale automation initiatives.', category: 'Digital Transformation', readTime: '20 min read', date: 'March 8, 2024', img: 'photo-1522071820081-009f0129c71c', author: 'Emma Davis' },
  ]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const categories = ['AI Strategy', 'Process Automation', 'Digital Transformation', 'Implementation Guides'];
  const filtered = selectedCategory === 'all' ? articles : articles.filter(a => a.category === selectedCategory);
  useEffect(() => {
    // TODO: connect API endpoint using src/config/api.js
    // fetch(`${API_BASE_URL}${API_ENDPOINTS.ARTICLES}`).then(r=>r.json()).then(setArticles);
  }, []);
  return (
    <div className="bg-slate-950">
      <Header />
      <BlogHero />
      <FeaturedArticle />
      <CategoryFilter categories={categories} selected={selectedCategory} setSelected={setSelectedCategory} />
      <ArticleGrid articles={filtered} />
      <Footer />
    </div>
  );
}