
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import { ArrowLeft, Calendar, Share2, ChevronRight, User, Clock, Bookmark, ThumbsUp, MessageSquare } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const Article = () => {
  const { slug } = useParams();
  
  useEffect(() => {
    // Scroll to top when article loads
    window.scrollTo(0, 0);
  }, [slug]);
  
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
        <Helmet>
          <title>Article Not Found | BloxValue</title>
          <meta name="description" content="The article you're looking for doesn't exist or has been moved." />
          <meta name="robots" content="noindex, nofollow" />
        </Helmet>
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

  // Calculate estimated reading time
  const wordCount = article.content.split(' ').length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200)); // Avg reading speed: 200 words per minute
  
  // Extract a clean description from the excerpt or first paragraph
  const cleanDescription = article.excerpt || article.content.replace(/<[^>]*>/g, '').substring(0, 160);

  // Create keywords from the title and content
  const keywords = `${article.title}, Blox Fruits, value calculator, ${article.slug.replace(/-/g, ', ')}`;

  return (
    <div className="min-h-screen bg-black text-white">
      <Helmet>
        <title>{article.title} | BloxValue - Blox Fruits Value Calculator</title>
        <meta name="description" content={cleanDescription} />
        <meta name="keywords" content={keywords} />
        <meta name="author" content={article.author} />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={cleanDescription} />
        <meta property="og:image" content={article.image} />
        <meta property="og:url" content={`https://bloxvalue.com/articles/${article.slug}`} />
        <meta property="og:type" content="article" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={cleanDescription} />
        <meta name="twitter:image" content={article.image} />
        
        {/* Article Specific Metadata */}
        <meta property="article:published_time" content={new Date(article.date).toISOString()} />
        <meta property="article:author" content={article.author} />
        <meta property="article:section" content="Blox Fruits" />
        <meta property="article:tag" content={article.slug.replace(/-/g, ',')} />
        
        {/* Canonical URL */}
        <link rel="canonical" href={`https://bloxvalue.com/articles/${article.slug}`} />
      </Helmet>
      
      <Header onTabChange={() => {}} activeTab="" />
      
      <main className="pt-20 pb-16 animate-fade-in">
        {/* Breadcrumb Navigation */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center text-sm text-gray-400">
            <Link to="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <ChevronRight size={14} className="mx-2" />
            <Link to="/articles" className="hover:text-blue-400 transition-colors">Articles</Link>
            <ChevronRight size={14} className="mx-2" />
            <span className="text-gray-300 truncate max-w-[200px]">{article.title}</span>
          </div>
        </div>
        
        {/* Hero Image with Gradient Overlay */}
        <div className="relative w-full h-72 md:h-[450px] mb-8">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent z-10"></div>
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover"
          />
          
          {/* Hero Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 z-20 container mx-auto px-4 pb-6 md:pb-10">
            <div className="max-w-4xl">
              {/* Article Meta */}
              <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-300">
                <div className="flex items-center">
                  <User size={16} className="mr-2 text-blue-400" />
                  <span>{article.author}</span>
                </div>
                <div className="flex items-center">
                  <Calendar size={16} className="mr-2 text-blue-400" />
                  <span>{article.date}</span>
                </div>
                <div className="flex items-center">
                  <Clock size={16} className="mr-2 text-blue-400" />
                  <span>{readingTime} min read</span>
                </div>
              </div>
              
              {/* Article Title */}
              <h1 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight tracking-tight">{article.title}</h1>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4">
          {/* Article Content with Sidebar Layout */}
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
            {/* Main Content */}
            <div className="md:w-2/3">
              {/* Back to Home Link */}
              <Link to="/" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-6">
                <ArrowLeft size={16} className="mr-2" />
                Back to Home
              </Link>
              
              {/* Article Body with improved typography */}
              <div className="article-content prose prose-invert prose-lg max-w-none">
                <style>
                  {`
                  .article-content h2 {
                    margin-top: 2rem;
                    margin-bottom: 1.25rem;
                    font-size: 1.75rem;
                    line-height: 1.3;
                    font-weight: 700;
                    letter-spacing: -0.01em;
                    color: white;
                  }
                  .article-content h3 {
                    margin-top: 1.75rem;
                    margin-bottom: 1rem;
                    font-size: 1.5rem;
                    line-height: 1.4;
                    font-weight: 600;
                    letter-spacing: -0.01em;
                    color: #f3f4f6;
                  }
                  .article-content p {
                    margin-bottom: 1.5rem;
                    line-height: 1.8;
                    font-size: 1.125rem;
                    color: #d1d5db;
                  }
                  .article-content ul {
                    margin-top: 1rem;
                    margin-bottom: 1.5rem;
                    padding-left: 1.5rem;
                  }
                  .article-content li {
                    margin-bottom: 0.75rem;
                    line-height: 1.7;
                  }
                  .article-content strong {
                    color: #e5e7eb;
                    font-weight: 600;
                  }
                  `}
                </style>
                <div dangerouslySetInnerHTML={{ __html: article.content }}></div>
              </div>
              
              {/* Article Actions */}
              <div className="flex items-center justify-between mt-12 pt-6 border-t border-gray-800">
                <div className="flex space-x-4">
                  <button className="flex items-center text-gray-400 hover:text-blue-400 transition-colors">
                    <ThumbsUp size={20} className="mr-2" />
                    <span>Like</span>
                  </button>
                  <button className="flex items-center text-gray-400 hover:text-blue-400 transition-colors">
                    <MessageSquare size={20} className="mr-2" />
                    <span>Comment</span>
                  </button>
                </div>
                <div className="flex space-x-4">
                  <button className="flex items-center text-gray-400 hover:text-blue-400 transition-colors">
                    <Bookmark size={20} className="mr-2" />
                    <span>Save</span>
                  </button>
                  <button className="flex items-center text-gray-400 hover:text-blue-400 transition-colors">
                    <Share2 size={20} className="mr-2" />
                    <span>Share</span>
                  </button>
                </div>
              </div>
            </div>
            
            {/* Sidebar */}
            <div className="md:w-1/3">
              <div className="glass-card p-6 rounded-lg sticky top-24">
                <h3 className="text-xl font-bold mb-4 border-b border-gray-800 pb-3">Popular Articles</h3>
                <div className="space-y-4">
                  {allArticles
                    .filter(a => a.slug !== article.slug)
                    .slice(0, 3)
                    .map(relatedArticle => (
                      <Link 
                        key={relatedArticle.id} 
                        to={`/articles/${relatedArticle.slug}`} 
                        className="flex gap-3 group"
                      >
                        <img 
                          src={relatedArticle.image} 
                          alt={relatedArticle.title}
                          className="w-20 h-20 object-cover rounded-lg flex-shrink-0" 
                        />
                        <div>
                          <h4 className="font-medium text-white mb-1 group-hover:text-blue-400 transition-colors">{relatedArticle.title}</h4>
                          <p className="text-xs text-gray-400">{relatedArticle.date}</p>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Related Articles Section */}
          <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800">
            <h3 className="text-2xl font-bold mb-6">You Might Also Like</h3>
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
                    <div className="relative">
                      <img 
                        src={relatedArticle.image} 
                        alt={relatedArticle.title}
                        className="w-full h-48 object-cover" 
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                        <p className="text-sm text-gray-300">{relatedArticle.date}</p>
                      </div>
                    </div>
                    <div className="p-5">
                      <h4 className="font-bold text-xl text-white mb-2 line-clamp-2">{relatedArticle.title}</h4>
                      <p className="text-gray-400 mb-4 line-clamp-2">{relatedArticle.excerpt}</p>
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
      </main>
    </div>
  );
};

export default Article;
