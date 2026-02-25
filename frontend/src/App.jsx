import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '@pages/home';
import Services from '@pages/services';
import CaseStudies from '@pages/caseStudies';
import About from '@pages/about';
import Blog from '@pages/blog';
import Contact from '@pages/contact';
import AiChatbots from '@pages/aiChatbots';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/case-studies" element={<CaseStudies />} />
      <Route path="/about" element={<About />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/services/ai-chatbots" element={<AiChatbots />} />
    </Routes>
  );
}