
import React from 'react';
import Header from '@/components/Header';
import { MessageCircleQuestion, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const FAQ = () => {
  // Store FAQ items with their open/closed state
  const [faqs, setFaqs] = useState([
    {
      id: 1,
      question: "What is Blox Fruits?",
      answer: "Blox Fruits is a popular Roblox game inspired by the anime One Piece. Players can collect various fruits with unique abilities, level up, and battle against other players or NPCs.",
      isOpen: false
    },
    {
      id: 2,
      question: "How accurate are the fruit values on BloxValue?",
      answer: "Our fruit values are regularly updated based on the current trading market. We monitor trades, gather community input, and adjust values accordingly to provide the most accurate estimates possible.",
      isOpen: false
    },
    {
      id: 3,
      question: "Why do fruit values change over time?",
      answer: "Fruit values fluctuate based on several factors including: game updates introducing new fruits, changes in fruit abilities or stats, seasonal events, and community demand/supply dynamics.",
      isOpen: false
    },
    {
      id: 4,
      question: "How does the trade calculator work?",
      answer: "Our trade calculator allows you to select fruits for both sides of a trade. It calculates the total value for each side and indicates whether the trade is fair, favorable, or unfavorable based on the value difference.",
      isOpen: false
    },
    {
      id: 5,
      question: "How often are fruit values updated?",
      answer: "We update fruit values weekly, or more frequently if there are significant game updates or market shifts that affect trading values substantially.",
      isOpen: false
    },
    {
      id: 6,
      question: "Can I suggest corrections to fruit values?",
      answer: "Yes! We welcome community input. Please use the contact form to submit your suggestions with evidence (screenshots of trades, etc.) to help us maintain accurate valuations.",
      isOpen: false
    },
    {
      id: 7,
      question: "What makes some fruits more valuable than others?",
      answer: "Fruit value is determined by factors such as: rarity (spawn rate), power in PvP and farming, awakened abilities, demand in the trading community, and whether it's limited or gamepass exclusive.",
      isOpen: false
    },
    {
      id: 8, 
      question: "How do I use the comparison feature?",
      answer: "The comparison feature allows you to select two or more fruits to compare side-by-side. Simply navigate to the Comparison tab, select the fruits you want to compare, and view their detailed stats and values.",
      isOpen: false
    }
  ]);

  const toggleFaq = (id: number) => {
    setFaqs(faqs.map(faq => 
      faq.id === id ? { ...faq, isOpen: !faq.isOpen } : faq
    ));
  };

  // Sample articles for Latest FAQ Articles section
  const faqArticles = [
    {
      id: 1,
      title: "Understanding Value Changes in the Latest Update",
      date: "June 15, 2023",
      excerpt: "Learn how the recent game update has impacted fruit values across all rarities.",
      image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80"
    },
    {
      id: 2,
      title: "Top 10 Most Valuable Fruits This Season",
      date: "May 28, 2023",
      excerpt: "Discover which fruits are currently worth the most and why traders are seeking them.",
      image: "https://images.unsplash.com/photo-1523540939399-141cbff6a8d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80"
    },
    {
      id: 3,
      title: "Common Trading Mistakes to Avoid",
      date: "May 10, 2023",
      excerpt: "Learn about the most common pitfalls new traders encounter and how to avoid them.",
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Header onTabChange={() => {}} activeTab="faq" />
      
      <main className="pt-24 animate-fade-in">
        {/* Hero Section */}
        <section className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 to-blue-900/30 z-0"></div>
          <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white flex items-center justify-center">
                <MessageCircleQuestion className="mr-3" size={40} />
                Frequently Asked Questions
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-300">
                Find answers to common questions about Blox Fruits values and trading
              </p>
            </div>
          </div>
        </section>

        {/* Main FAQ Section */}
        <section className="bg-gray-900 py-12">
          <div className="container mx-auto px-4 max-w-3xl">
            <div className="space-y-4">
              {faqs.map(faq => (
                <div key={faq.id} className="glass-card rounded-lg overflow-hidden">
                  <button 
                    className="w-full px-6 py-4 flex justify-between items-center"
                    onClick={() => toggleFaq(faq.id)}
                  >
                    <h3 className="text-lg md:text-xl font-semibold text-left text-white">{faq.question}</h3>
                    {faq.isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  <div 
                    className={cn(
                      "px-6 py-0 overflow-hidden transition-all duration-300",
                      faq.isOpen ? "py-4 max-h-80" : "max-h-0"
                    )}
                  >
                    <p className="text-gray-300">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest FAQ Articles */}
        <section className="bg-gray-800 py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-10 text-center text-white">Latest FAQ Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {faqArticles.map(article => (
                <div key={article.id} className="glass-card overflow-hidden rounded-lg card-hover">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-48 object-cover" 
                  />
                  <div className="p-6">
                    <p className="text-blue-400 text-sm mb-2">{article.date}</p>
                    <h3 className="text-xl font-bold text-white mb-2">{article.title}</h3>
                    <p className="text-gray-400 mb-4">{article.excerpt}</p>
                    <button className="text-blue-400 hover:text-blue-300 flex items-center text-sm">
                      Read More
                      <ChevronDown size={16} className="ml-1 transform rotate-270" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-gray-900 py-12">
          <div className="container mx-auto px-4 max-w-2xl text-center">
            <h2 className="text-2xl font-bold mb-6 text-white">Still have questions?</h2>
            <p className="text-gray-300 mb-8">
              If you couldn't find the answer to your question, feel free to contact us directly.
            </p>
            <button className="interactive-button bg-purple-600 hover:bg-purple-500">
              Contact Support
            </button>
          </div>
        </section>
      </main>
      
      <footer className="mt-20 bg-gray-900 border-t border-gray-800 py-8">
        <div className="container mx-auto px-4 max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Copyright */}
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center mb-4">
              <img src="/logo.png" alt="BloxValue Logo" className="h-8 mr-2" />
              <h2 className="text-xl font-semibold text-white">BloxValue</h2>
              <span className="text-xs text-gray-400 ml-2 px-2 py-1 bg-gray-800 rounded-full">v1.0</span>
            </div>
            <p className="text-sm text-gray-400">© 2023 BloxValue. All rights reserved.</p>
          </div>
          
          {/* Disclaimer */}
          <div className="text-center">
            <h3 className="text-lg font-medium text-white mb-3">Disclaimer</h3>
            <p className="text-sm text-gray-400">
              BloxValue is not affiliated with Roblox or Blox Fruits. 
              All fruit values are estimates and subject to change.
            </p>
          </div>
          
          {/* Important Links */}
          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-lg font-medium text-white mb-3">Important Links</h3>
            <ul className="text-sm text-gray-400 space-y-2">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FAQ;
