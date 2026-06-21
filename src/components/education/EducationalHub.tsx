'use client';

import React, { useState, useMemo } from 'react';
import { BookOpen, Search, Clock, ArrowRight, Heart, RefreshCw, HelpCircle } from 'lucide-react';

interface EducationalHubProps {
  highContrast: boolean;
}

interface Article {
  id: string;
  title: string;
  category: 'science' | 'guides' | 'news';
  readTime: string;
  snippet: string;
  content: string;
  date: string;
  likes: number;
}

const articlesData: Article[] = [
  {
    id: '1',
    title: 'Understanding the Greenhouse Effect & Global Warming',
    category: 'science',
    readTime: '6 min read',
    snippet: 'A fundamental overview of how greenhouse gases trap solar radiation in the atmosphere and drive global temperature rises.',
    content: 'Global warming is driven by the greenhouse effect. Earth absorbs sunlight and radiates heat. Gases like CO2, methane (CH4), and nitrous oxide (N2O) trap this thermal radiation, warming the surface. Human activities, especially burning fossil fuels and deforestation, have increased atmospheric CO2 from 280 ppm in pre-industrial times to over 420 ppm today, causing climate disruptions.',
    date: 'June 5, 2026',
    likes: 342
  },
  {
    id: '2',
    title: 'A Practical Guide to Home Energy Efficiency',
    category: 'guides',
    readTime: '5 min read',
    snippet: 'Simple and cost-effective steps to insulate your home, upgrade lighting, and reduce your electrical grid footprint.',
    content: 'Improving home efficiency is the fastest way to save carbon and money. 1) Replace incandescent bulbs with LEDs to save 75% energy. 2) Insulate attics and seal drafty doors to reduce heating loads. 3) Unplug vampire electronics (chargers, consoles) when not in use. 4) Use cold water washes for laundry to reduce water-heating energy by 90%.',
    date: 'May 28, 2026',
    likes: 189
  },
  {
    id: '3',
    title: 'Carbon Offsets: Truth vs. Myth',
    category: 'science',
    readTime: '8 min read',
    snippet: 'Do carbon credits and tree planting projects actually offset emissions? Let\'s examine the data.',
    content: 'Carbon offsetting allows individuals and companies to invest in environmental projects to balance their carbon footprint. While reforestation is helpful, trees take decades to mature and absorb carbon. True progress requires reducing absolute emissions first. Offsetting should only be used as a final fallback for unavoidable emissions.',
    date: 'May 12, 2026',
    likes: 275
  },
  {
    id: '4',
    title: 'Transitioning to a Circular, Zero-Waste Household',
    category: 'guides',
    readTime: '7 min read',
    snippet: 'How to transition away from single-use plastics and embrace composting, recycling, and sustainable sourcing.',
    content: 'A zero-waste lifestyle minimizes landfill inputs. Focus on the 5 Rs: Refuse (say no to single-use plastics), Reduce (buy only what you need), Reuse (switch to containers), Recycle (sort metal and paper), and Rot (compost food waste). Organic food waste in landfills decays into methane, a greenhouse gas 25x more potent than CO2.',
    date: 'April 20, 2026',
    likes: 412
  },
  {
    id: '5',
    title: 'Global Solar Capacity Tripled in Record-Breaking Year',
    category: 'news',
    readTime: '3 min read',
    snippet: 'Renewable energy reports reveal unprecedented growth in global solar installations, outpacing fossil fuels.',
    content: 'According to the International Energy Agency (IEA), global solar photovoltaic capacity saw a 300% surge over the last 12 months, driven by falling module costs and supportive climate policies. Solar energy is now the cheapest source of new electricity generation in over 90% of countries worldwide, accelerating grid decarbonization.',
    date: 'June 7, 2026',
    likes: 567
  },
  {
    id: '6',
    title: 'New Oceans Treaty Enters Force Protecting Marine Habitats',
    category: 'news',
    readTime: '4 min read',
    snippet: 'United Nations delegates ratify historic legislation establishing marine sanctuaries across international waters.',
    content: 'The High Seas Treaty has been officially ratified by 60 nations, allowing the UN to establish vast ecological sanctuaries in international waters. These areas will protect marine biodiversity, which plays a critical role in regulating global climate by absorbing over 30% of anthropogenic CO2 emissions and excess heat.',
    date: 'May 30, 2026',
    likes: 298
  }
];

export default function EducationalHub({ highContrast }: EducationalHubProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'science' | 'guides' | 'news'>('all');
  const [expandedArticle, setExpandedArticle] = useState<string | null>(null);
  const [likesCount, setLikesCount] = useState<Record<string, number>>({});

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikesCount(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + 1
    }));
  };

  const filteredArticles = useMemo(() => {
    return articlesData.filter(article => {
      const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
      const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            article.snippet.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 space-y-8">
      {/* Title */}
      <div className="flex justify-between items-end flex-wrap gap-4">
        <div>
          <h2 className={`text-3xl font-extrabold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
            Sustainability Knowledge Hub
          </h2>
          <p className={`text-sm mt-0.5 ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
            Explore climate science, home carbon saving guides, and global environmental news.
          </p>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </span>
          <input
            type="text"
            placeholder="Search articles & guides..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`pl-9 pr-4 py-2 w-full text-sm rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 border ${
              highContrast 
                ? 'bg-black border-white text-white placeholder-zinc-500' 
                : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400'
            }`}
            aria-label="Search articles"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-1.5 w-full md:w-auto overflow-x-auto" aria-label="Article Categories">
          {[
            { id: 'all', label: 'All Articles' },
            { id: 'science', label: 'Climate Science' },
            { id: 'guides', label: 'Eco Guides' },
            { id: 'news', label: 'Environmental News' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id as any);
                setExpandedArticle(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer border ${
                selectedCategory === cat.id
                  ? highContrast
                    ? 'bg-zinc-800 border-white text-white'
                    : 'bg-emerald-600 border-emerald-600 text-white font-extrabold shadow-sm'
                  : highContrast
                    ? 'border-zinc-800 text-zinc-300 hover:border-white'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Expanded Article Modal/View */}
      {expandedArticle ? (
        (() => {
          const article = articlesData.find(a => a.id === expandedArticle)!;
          const currentLikes = (likesCount[article.id] !== undefined) 
            ? likesCount[article.id] + article.likes 
            : article.likes;

          return (
            <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 animate-fade-in ${
              highContrast ? 'border-2 border-white bg-black text-white' : 'bg-white border-slate-100 shadow-sm'
            }`}>
              <button
                onClick={() => setExpandedArticle(null)}
                className={`text-xs font-bold hover:underline mb-2 cursor-pointer ${
                  highContrast ? 'text-zinc-300 hover:text-white' : 'text-emerald-600 hover:text-emerald-700'
                }`}
              >
                &larr; Back to articles list
              </button>

              <div className="space-y-3">
                <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold">
                  <span className="capitalize px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-bold">
                    {article.category === 'science' ? 'Climate Science' : article.category === 'guides' ? 'Eco Guide' : 'News'}
                  </span>
                  <span>{article.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {article.readTime}
                  </span>
                </div>
                <h3 className={`text-2xl sm:text-3xl font-extrabold font-display ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                  {article.title}
                </h3>
              </div>

              <div className={`h-[1px] ${highContrast ? 'bg-white' : 'bg-slate-100'}`} />

              <p className={`text-sm sm:text-base leading-relaxed whitespace-pre-line ${
                highContrast ? 'text-zinc-200' : 'text-slate-700'
              }`}>
                {article.content}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                <button
                  onClick={(e) => handleLike(article.id, e)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer border ${
                    highContrast
                      ? 'border-white hover:bg-zinc-800 text-white'
                      : 'border-slate-200 text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-100'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${likesCount[article.id] ? 'fill-red-500 text-red-500' : ''}`} />
                  Helpful ({currentLikes})
                </button>

                <button
                  onClick={() => setExpandedArticle(null)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl ${
                    highContrast 
                      ? 'border border-white hover:bg-white hover:text-black text-white' 
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }`}
                >
                  Finish Reading
                </button>
              </div>
            </div>
          );
        })()
      ) : (
        /* Articles Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article) => {
            const currentLikes = (likesCount[article.id] !== undefined) 
              ? likesCount[article.id] + article.likes 
              : article.likes;

            return (
              <div
                key={article.id}
                onClick={() => setExpandedArticle(article.id)}
                className={`eco-card rounded-2xl p-5 border flex flex-col justify-between h-64 cursor-pointer transition-all ${
                  highContrast 
                    ? 'border-2 border-zinc-800 hover:border-white bg-black text-white' 
                    : 'bg-white border-slate-100 shadow-sm hover:shadow-md'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-semibold">
                    <span className={`capitalize px-2 py-0.5 rounded-md font-bold ${
                      highContrast 
                        ? 'border border-white' 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {article.category === 'science' ? 'Science' : article.category === 'guides' ? 'Guide' : 'News'}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold leading-snug line-clamp-2 ${highContrast ? 'text-white' : 'text-slate-800'}`}>
                    {article.title}
                  </h3>

                  <p className={`text-xs line-clamp-3 leading-relaxed ${highContrast ? 'text-zinc-300' : 'text-slate-500'}`}>
                    {article.snippet}
                  </p>
                </div>

                <div className="pt-4 flex items-center justify-between border-t border-slate-50">
                  <span className={`text-[10px] font-semibold ${highContrast ? 'text-zinc-400' : 'text-slate-400'}`}>
                    {article.date} • {currentLikes} likes
                  </span>
                  
                  <span className={`text-xs font-bold flex items-center gap-1 ${
                    highContrast ? 'text-white' : 'text-emerald-600 hover:text-emerald-700'
                  }`}>
                    Read Article
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            );
          })}

          {filteredArticles.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-400 flex flex-col items-center justify-center gap-2">
              <BookOpen className="h-8 w-8 text-slate-300" />
              <p className="text-sm font-semibold">No articles found matching your search query.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
