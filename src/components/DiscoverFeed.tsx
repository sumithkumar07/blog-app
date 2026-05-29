import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { trendingTopics } from '../data';
import { Sparkles, Flame, Eye, Heart, Search, Calendar, Award, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export const DiscoverFeed: React.FC = () => {
  const { posts, jumpToPostInHome } = useApp();
  const [activeFilter, setActiveFilter] = useState<'hot' | 'trending' | 'new' | 'top'>('hot');
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Sorter / Filter logic based on tab and topics
  const getFilteredPosts = () => {
    let list = [...posts];

    // Filter by search query if any
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      list = list.filter(p => 
        p.title.toLowerCase().includes(query) || 
        p.author.name.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query))
      );
    }

    // Filter by Bento tag if selected
    if (selectedTopic) {
      list = list.filter(p => p.tags.includes(selectedTopic.toLowerCase()));
    }

    // Sort by filter tab
    if (activeFilter === 'hot') {
      // Sort by high engagement ratios or view numbers
      return list.sort((a, b) => b.views - a.views);
    } else if (activeFilter === 'trending') {
      return list.sort((a, b) => (b.likes + b.shares) - (a.likes + a.shares));
    } else if (activeFilter === 'new') {
      // Put default/custom posts first or reverse index
      return list;
    } else if (activeFilter === 'top') {
      return list.sort((a, b) => b.likes - a.likes);
    }
    return list;
  };

  const filteredPosts = getFilteredPosts();

  // Pick Rank 1 and Rank 2 items based on views for fidelity matching Image 2
  const topRank1 = posts.find(p => p.id === 'grandma-pasta') || posts[1];
  const topRank2 = posts.find(p => p.id === 'redesigning-life') || posts[2];

  const formatViews = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  return (
    <div className="min-h-screen bg-black text-white px-2 sm:px-4 py-8 max-w-7xl mx-auto pb-24">
      
      {/* Search Input proxy */}
      <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-neutral-100 to-neutral-400 bg-clip-text text-transparent">
            Discover
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Explore what's trending right now
          </p>
        </div>

        {/* Live Search bar */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Search stories, topics, authors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all font-mono"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white text-[10px] font-mono"
            >
              CLEAR
            </button>
          )}
        </div>
      </div>

      {/* Filter capsules style matches mockup */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none font-mono">
        <button
          onClick={() => { setActiveFilter('hot'); setSelectedTopic(null); }}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeFilter === 'hot' && !selectedTopic
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg shadow-pink-500/10'
              : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Flame size={12} />
          Hot
        </button>

        <button
          onClick={() => { setActiveFilter('trending'); setSelectedTopic(null); }}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeFilter === 'trending' && !selectedTopic
              ? 'bg-white/10 text-white border border-white/10'
              : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
          }`}
        >
          <TrendingUp size={12} />
          Trending
        </button>

        <button
          onClick={() => { setActiveFilter('new'); setSelectedTopic(null); }}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeFilter === 'new' && !selectedTopic
              ? 'bg-white/10 text-white border border-white/10'
              : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Sparkles size={12} />
          New
        </button>

        <button
          onClick={() => { setActiveFilter('top'); setSelectedTopic(null); }}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
            activeFilter === 'top' && !selectedTopic
              ? 'bg-white/10 text-white border border-white/10'
              : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
          }`}
        >
          <Award size={12} />
          Top
        </button>

        {selectedTopic && (
          <span className="bg-purple-900/50 text-purple-300 border border-purple-500/20 px-3 py-1.5 rounded-full text-xs flex items-center gap-2 font-semibold">
            Tag: #{selectedTopic}
            <button onClick={() => setSelectedTopic(null)} className="hover:text-white text-xs shrink-0 cursor-pointer">×</button>
          </span>
        )}
      </div>

      {/* Main Highlights Grid: Rank #1 and #2 - Image 2 style */}
      {!selectedTopic && !searchQuery && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Rank #1 Card */}
          {topRank1 && (
            <div 
              onClick={() => jumpToPostInHome(topRank1.id)}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer group border border-white/10 transition-transform duration-300 hover:scale-[1.01] shadow-xl shadow-black/80"
            >
              <img 
                src={topRank1.coverImage} 
                alt={topRank1.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-1" />
              
              {/* Rank Badge #1 */}
              <div className="absolute top-4 right-4 bg-amber-500 text-black font-extrabold w-8 h-8 rounded-full flex items-center justify-center text-xs shadow-md z-10 font-mono ring-4 ring-black/40">
                #1
              </div>

              {/* Card Footer info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10 space-y-2">
                <div className="flex items-center gap-2">
                  <img src={topRank1.author.avatar} alt={topRank1.author.name} className="w-5 h-5 rounded-full object-cover ring-1 ring-white/35" />
                  <span className="text-xs text-gray-200 font-medium">{topRank1.author.name}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white line-clamp-2 leading-snug">
                  {topRank1.title}
                </h2>
                <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1 font-mono">
                  <div className="flex gap-2">
                    {topRank1.tags.slice(0, 2).map(t => <span key={t}>#{t}</span>)}
                  </div>
                  <div>
                    <span>{formatViews(topRank1.likes)} likes</span>
                    <span className="mx-1.5">•</span>
                    <span>{formatViews(topRank1.views)} views</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Rank #2 Card */}
          {topRank2 && (
            <div 
              onClick={() => jumpToPostInHome(topRank2.id)}
              className="relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer group border border-white/10 transition-transform duration-300 hover:scale-[1.01] shadow-xl shadow-black/80"
            >
              <img 
                src={topRank2.coverImage} 
                alt={topRank2.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-1" />
              
              {/* Rank Badge #2 */}
              <div className="absolute top-4 right-4 bg-orange-600 text-white font-extrabold w-8 h-8 rounded-full flex items-center justify-center text-xs shadow-md z-10 font-mono ring-4 ring-black/40">
                #2
              </div>

              {/* Card Footer info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10 space-y-2">
                <div className="flex items-center gap-2">
                  <img src={topRank2.author.avatar} alt={topRank2.author.name} className="w-5 h-5 rounded-full object-cover ring-1 ring-white/35" />
                  <span className="text-xs text-gray-200 font-medium">{topRank2.author.name}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white line-clamp-2 leading-snug">
                  {topRank2.title}
                </h2>
                <div className="flex items-center justify-between text-[11px] text-gray-400 pt-1 font-mono">
                  <div className="flex gap-2">
                    {topRank2.tags.slice(0, 2).map(t => <span key={t}>#{t}</span>)}
                  </div>
                  <div>
                    <span>{formatViews(topRank2.likes)} likes</span>
                    <span className="mx-1.5">•</span>
                    <span>{formatViews(topRank2.views)} views</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Grid List of remaining stories */}
      <h3 className="text-base font-bold font-mono tracking-wider text-gray-400 mb-4 uppercase">
        {selectedTopic || searchQuery ? `Search Results (${filteredPosts.length})` : "Trending Feed"}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredPosts.map((post) => (
          <div 
            key={post.id}
            onClick={() => jumpToPostInHome(post.id)}
            className="bg-zinc-900/40 border border-white/5 rounded-2xl overflow-hidden cursor-pointer group hover:border-white/10 transition-all duration-200 flex flex-col justify-between"
          >
            <div className="relative aspect-video w-full">
              <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <img src={post.author.avatar} alt={post.author.name} className="w-4 h-4 rounded-full object-cover" />
                  <span className="text-[11px] text-gray-400">{post.author.name}</span>
                </div>
                <h4 className="text-sm font-bold text-white line-clamp-2 leading-normal group-hover:text-purple-400 transition-colors">
                  {post.title}
                </h4>
              </div>

              <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono">
                <div className="flex gap-1">
                  {post.tags.slice(0, 2).map(t => <span key={t}>#{t}</span>)}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="flex items-center gap-0.5"><Heart size={10} />{formatViews(post.likes)}</span>
                  <span>•</span>
                  <span className="flex items-center gap-0.5"><Eye size={10} />{formatViews(post.views)}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bento Grid layout of "Trending Topics" - matching Image 2 perfectly */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-white tracking-tight mb-6">
          Trending Topics
        </h2>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 font-mono">
          {trendingTopics.map((topic) => (
            <div 
              key={topic.tag}
              onClick={() => setSelectedTopic(topic.tag)}
              className={`p-4 rounded-2xl cursor-pointer border transition-all duration-200 flex flex-col justify-between h-24 ${
                selectedTopic?.toLowerCase() === topic.tag.toLowerCase()
                  ? 'bg-purple-950/50 border-purple-500/50 text-white' 
                  : 'bg-zinc-900/40 border-white/5 text-gray-300 hover:border-white/10 hover:bg-zinc-800/40'
              }`}
            >
              <div className="text-[10px] text-gray-500 font-semibold uppercase">
                #{topic.rank} Trending
              </div>
              <div>
                <div className="text-sm font-bold text-white tracking-wide capitalize">
                  {topic.tag}
                </div>
                <div className="text-[11px] text-gray-400 mt-1">
                  {topic.postsCount}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
