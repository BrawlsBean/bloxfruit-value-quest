import React from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import { ArrowLeft, Calendar, Share2, ChevronRight } from 'lucide-react';

const Article = () => {
  const { slug } = useParams();
  
  // This would normally come from an API or database
  // For demo purposes, we'll use hardcoded articles matching slugs from HomePage and FAQ
  const allArticles = [
    {
      id: 1,
      title: "Best Fruits for PvP in 2023",
      date: "Oct 15, 2023",
      excerpt: "Discover which fruits dominate the PvP scene this season.",
      content: `
        <p>In the fast-paced world of Blox Fruits PvP, having the right fruit can make all the difference between victory and defeat. This guide breaks down the top performers for competitive play in the current meta.</p>
        
        <h2>S-Tier Fruits</h2>
        <p>These fruits offer exceptional damage output, mobility, and utility, making them the most sought-after options for serious PvP players:</p>
        <ul>
          <li><strong>Dragon:</strong> Unmatched area damage and transformation abilities</li>
          <li><strong>Venom:</strong> Poison damage over time and excellent area control</li>
          <li><strong>Shadow:</strong> Great mobility and control abilities</li>
        </ul>
        
        <h2>A-Tier Fruits</h2>
        <p>While not quite as dominant as S-tier options, these fruits are still extremely viable in the right hands:</p>
        <ul>
          <li><strong>Buddha:</strong> Excellent defensive capabilities with transformation</li>
          <li><strong>Rumble:</strong> Strong ranged options and area denial</li>
          <li><strong>Dough:</strong> Good mix of offense and utility</li>
        </ul>
        
        <h2>Best Beginner PvP Fruits</h2>
        <p>If you're just starting out in PvP, these fruits offer a good balance of power and ease of use:</p>
        <ul>
          <li><strong>Light:</strong> Excellent mobility and decent damage</li>
          <li><strong>Ice:</strong> Good crowd control abilities</li>
          <li><strong>Flame:</strong> Straightforward damage output</li>
        </ul>
        
        <p>Remember that player skill ultimately matters more than fruit selection. A master with a B-tier fruit will usually defeat a novice with an S-tier fruit. Practice your combos, learn the movement techniques, and develop your situation awareness to truly excel in PvP.</p>
      `,
      image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "best-fruits-pvp-2023",
      author: "Fruit Master"
    },
    {
      id: 2,
      title: "Trading Guide for Beginners",
      date: "May 28, 2023",
      excerpt: "Everything you need to know about fruit trading in Blox Fruits.",
      content: `
        <p>Trading in Blox Fruits can be intimidating for newcomers, but with the right knowledge, you can avoid getting scammed and make trades that benefit you. This guide covers everything you need to know to get started.</p>
        
        <h2>Understanding Fruit Values</h2>
        <p>Before making any trades, it's crucial to understand the relative value of different fruits:</p>
        <ul>
          <li>Permanent fruits (gamepass) are generally worth more than obtainable fruits</li>
          <li>Limited fruits that are no longer available have high value due to scarcity</li>
          <li>Legendary and Mythical rarities typically command higher trade value</li>
          <li>Meta fruits used in PvP or grinding often have inflated values</li>
        </ul>
        
        <h2>Finding Trade Partners</h2>
        <p>There are several reliable ways to find trading partners:</p>
        <ul>
          <li>Official Blox Fruits Discord server trading channels</li>
          <li>Trading servers in-game (filter by trading in the server browser)</li>
          <li>Trading communities on social media platforms</li>
        </ul>
        
        <h2>Avoiding Scams</h2>
        <p>Unfortunately, scammers are common in trading. Protect yourself by:</p>
        <ul>
          <li>Never trading for promises of "later payment"</li>
          <li>Using trusted middlemen for complex trades</li>
          <li>Taking screenshots of agreed terms before trading</li>
          <li>If a deal seems too good to be true, it probably is</li>
        </ul>
        
        <p>Remember to regularly check updated value lists to ensure you're making fair trades. Values fluctuate over time as the meta shifts and new fruits are introduced to the game.</p>
      `,
      image: "https://images.unsplash.com/photo-1523540939399-141cbff6a8d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "trading-guide-beginners",
      author: "Trade Expert"
    },
    // Add more articles matching the slugs from both HomePage and FAQ
    {
      id: 3,
      title: "New Fruit: Stats and Value Analysis",
      date: "May 10, 2023",
      excerpt: "An in-depth look at the latest fruit addition to the game.",
      content: `<p>Detailed analysis of the new fruit coming soon...</p>`,
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
      slug: "new-fruit-stats-analysis",
      author: "Value Analyst"
    },
    {
      id: 4,
      title: "Understanding Value Changes in the Latest Update",
      date: "June 15, 2023",
      excerpt: "Learn how the recent game update has impacted fruit values across all rarities.",
      content: `<p>Analysis of value changes coming soon...</p>`,
      image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "value-changes-latest-update",
      author: "Update Tracker"
    },
    {
      id: 5,
      title: "Top 10 Most Valuable Fruits This Season",
      date: "May 28, 2023",
      excerpt: "Discover which fruits are currently worth the most and why traders are seeking them.",
      content: `<p>Top 10 fruits ranking coming soon...</p>`,
      image: "https://images.unsplash.com/photo-1523540939399-141cbff6a8d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      slug: "top-10-valuable-fruits",
      author: "Fruit Ranker"
    },
    {
      id: 6,
      title: "Common Trading Mistakes to Avoid",
      date: "May 10, 2023",
      excerpt: "Learn about the most common pitfalls new traders encounter and how to avoid them.",
      content: `<p>Common trading mistakes explanation coming soon...</p>`,
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80",
      slug: "common-trading-mistakes",
      author: "Trading Pro"
    }
  ];

  const article = allArticles.find(article => article.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-black text-white">
        <Header onTabChange={() => {}} activeTab="" />
        <div className="container mx-auto px-4 pt-32 pb-16">
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
            <p className="mb-6">The article you're looking for doesn't exist or has been moved.</p>
            <Link to="/" className="interactive-button">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Header onTabChange={() => {}} activeTab="" />
      
      <main className="pt-24 pb-16 animate-fade-in">
        {/* Hero Image */}
        <div className="relative w-full h-64 md:h-96">
          <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10"></div>
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="container mx-auto px-4 -mt-20 relative z-20">
          {/* Article Content */}
          <div className="max-w-4xl mx-auto">
            <Link to="/" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6">
              <ArrowLeft size={16} className="mr-2" />
              Back to Home
            </Link>
            
            <h1 className="text-3xl md:text-5xl font-bold mb-4">{article.title}</h1>
            
            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center text-gray-400">
                <Calendar size={16} className="mr-2" />
                {article.date}
              </div>
              <div className="text-gray-400">By {article.author}</div>
              <button className="ml-auto text-gray-400 hover:text-white">
                <Share2 size={20} />
              </button>
            </div>
            
            <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: article.content }}></div>
            
            <div className="mt-12 pt-8 border-t border-gray-800">
              <h3 className="text-xl font-bold mb-6">Related Articles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {allArticles
                  .filter(a => a.slug !== article.slug)
                  .slice(0, 3)
                  .map(relatedArticle => (
                    <Link 
                      key={relatedArticle.id} 
                      to={`/articles/${relatedArticle.slug}`} 
                      className="glass-card overflow-hidden rounded-lg card-hover block"
                    >
                      <img 
                        src={relatedArticle.image} 
                        alt={relatedArticle.title}
                        className="w-full h-36 object-cover" 
                      />
                      <div className="p-4">
                        <h4 className="font-bold text-white mb-2">{relatedArticle.title}</h4>
                        <div className="text-blue-400 text-sm flex items-center">
                          Read More
                          <ChevronRight size={14} className="ml-1" />
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Article;
