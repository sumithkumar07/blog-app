import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Send, X, Check, ChevronDown } from 'lucide-react';

export const HomeReader: React.FC = () => {
  const { posts, activePostId, setActivePostId, likePost, savePost, addComment } = useApp();
  const [activeCommentsPostId, setActiveCommentsPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState('');
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);

  // Dynamic references to each post element for automatic scrolling
  const postRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    if (activePostId && postRefs.current[activePostId]) {
      // Smoothly scroll the targeted post container into view on mount or tab change.
      setTimeout(() => {
        postRefs.current[activePostId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, [activePostId]);

  const formatCount = (num: number): string => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const handleShare = (postId: string) => {
    const fakeUrl = `${window.location.origin}/post/${postId}`;
    navigator.clipboard.writeText(fakeUrl);
    setCopiedPostId(postId);
    setTimeout(() => setCopiedPostId(null), 2000);
  };

  const handleCommentSubmit = (e: React.FormEvent, postId: string) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    addComment(postId, commentInput);
    setCommentInput('');
  };

  if (posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-gray-400 font-mono">
        <p>No stories published yet. Be the first to publish!</p>
      </div>
    );
  }

  // Get comments list for the active details drawer
  const commentPost = posts.find(p => p.id === activeCommentsPostId);

  return (
    <div className="min-h-screen bg-black text-white pb-32">
      
      {/* Continuous Vertical Feed */}
      <div className="space-y-16 max-w-4xl mx-auto px-4 pt-4">
        
        {posts.map((post, index) => {
          const isCopied = copiedPostId === post.id;
          
          return (
            <div 
              key={post.id}
              ref={el => { postRefs.current[post.id] = el; }}
              className="relative rounded-3xl overflow-hidden bg-neutral-950 border border-white/5 shadow-2xl transition-all duration-300 scroll-mt-6"
            >
              {/* Cover Image Header Section */}
              <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden">
                <img 
                  src={post.coverImage} 
                  alt={post.title} 
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image Cover Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Author Info Section overlaid inside Cover (Image 1 style) */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                  <div className="flex items-center gap-3 bg-black/30 backdrop-blur-md py-1.5 px-3 rounded-full border border-white/10">
                    <div className="relative">
                      <img 
                        src={post.author.avatar} 
                        alt={post.author.name} 
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-purple-500/50"
                        referrerPolicy="no-referrer"
                      />
                      {post.author.verified && (
                        <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-purple-500 rounded-full flex items-center justify-center ring-1 ring-black">
                          <span className="text-[6px] text-white">✓</span>
                        </span>
                      )}
                    </div>
                    <div className="leading-tight">
                      <h4 className="font-semibold text-xs text-white">{post.author.name}</h4>
                      <span className="text-[10px] text-gray-400 font-mono">@{post.author.username}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] bg-black/40 backdrop-blur-sm text-gray-400 font-mono px-2 py-1 rounded-full border border-white/5">
                      {post.createdAt}
                    </span>
                    <button className="text-gray-400 hover:text-white p-1.5 rounded-full bg-black/30 backdrop-blur-md border border-white/10 hover:bg-white/5 cursor-pointer">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </div>

                {/* Massive Typography overlay just like Image 1 */}
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-white drop-shadow-md">
                    {post.title}
                  </h1>
                </div>
              </div>

              {/* Main Text Content Blocks (Vertical Down scroll) */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Loop through each PostBlock with pristine elegant layouts */}
                <div className="space-y-5 text-gray-300 leading-relaxed text-sm sm:text-base">
                  {post.blocks.map((block) => {
                    switch (block.type) {
                      case 'subheading':
                        return (
                          <h3 key={block.id} className="text-lg sm:text-xl font-bold text-white tracking-tight pt-1">
                            {block.text}
                          </h3>
                        );
                      case 'paragraph':
                        return (
                          <p key={block.id} className="text-neutral-300 font-light">
                            {block.text}
                          </p>
                        );
                      case 'quote':
                        return (
                          <div key={block.id} className="my-6 border-l-4 border-purple-500 pl-4 py-2 italic text-gray-200 bg-purple-500/5 rounded-r-lg">
                            <p className="text-base sm:text-lg font-serif">“{block.text}”</p>
                            {block.author && (
                              <cite className="block text-xs text-purple-400 mt-2 font-mono not-italic">— {block.author}</cite>
                            )}
                          </div>
                        );
                      case 'image':
                        return (
                          <div key={block.id} className="my-6 rounded-2xl overflow-hidden border border-white/5 shadow-md">
                            <img 
                              src={block.url} 
                              alt={block.caption || "Story illustration"} 
                              className="w-full h-auto object-cover max-h-[400px]" 
                              referrerPolicy="no-referrer"
                            />
                            {block.caption && (
                              <p className="bg-neutral-900/80 text-center text-xs text-gray-400 py-2 font-mono border-t border-white/5">
                                {block.caption}
                              </p>
                            )}
                          </div>
                        );
                      default:
                        return null;
                    }
                  })}
                </div>

                {/* Tag Chips under content block */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/5">
                  {post.tags.map(tag => (
                    <span 
                      key={tag} 
                      className="text-xs bg-zinc-900 hover:bg-zinc-800 text-gray-400 hover:text-white px-3 py-1 rounded-full border border-white/5 font-mono transition-colors cursor-pointer"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>

              </div>

              {/* Immersive Action Bar / Post Footer exact design of Image 1 */}
              <div className="px-6 py-4 bg-neutral-950/40 border-t border-white/5 flex justify-between items-center font-mono">
                <div className="flex items-center gap-6 w-full justify-between sm:justify-start sm:gap-10">
                  
                  {/* Likes Engagement Link */}
                  <button 
                    onClick={() => likePost(post.id)}
                    className="flex items-center gap-2 hover:opacity-80 transition-all cursor-pointer"
                    id={`like-btn-${post.id}`}
                  >
                    <Heart 
                      size={18} 
                      className={`transition-colors ${post.isLiked ? 'fill-pink-500 text-pink-500' : 'text-gray-400'}`} 
                    />
                    <span className={`text-xs ${post.isLiked ? 'text-pink-500 font-bold' : 'text-gray-400'}`}>
                      {formatCount(post.likes)}
                    </span>
                  </button>

                  {/* Comments Overlay Drawer Trigger */}
                  <button 
                    onClick={() => setActiveCommentsPostId(post.id)}
                    className="flex items-center gap-2 hover:opacity-80 transition-all cursor-pointer"
                    id={`cmt-btn-${post.id}`}
                  >
                    <MessageCircle size={18} className="text-gray-400" />
                    <span className="text-xs text-gray-400">
                      {post.commentsCount}
                    </span>
                  </button>

                  {/* Copy Link Share Trigger */}
                  <button 
                    onClick={() => handleShare(post.id)}
                    className="flex items-center gap-2 hover:opacity-80 transition-all relative cursor-pointer"
                    id={`share-btn-${post.id}`}
                  >
                    <Share2 size={18} className={isCopied ? "text-purple-400" : "text-gray-400"} />
                    <span className="text-xs text-gray-400">
                      {isCopied ? 'Copied' : formatCount(post.shares || 234)}
                    </span>
                  </button>

                  {/* Desktop alignment spacer */}
                  <div className="flex-1 hidden sm:block" />

                  {/* Bookmark/Save action on the right */}
                  <button 
                    onClick={() => savePost(post.id)}
                    className="flex items-center gap-2 hover:opacity-80 transition-all cursor-pointer"
                    id={`save-btn-${post.id}`}
                  >
                    <Bookmark 
                      size={18} 
                      className={`transition-colors ${post.isSaved ? 'fill-purple-500 text-purple-500' : 'text-gray-400'}`} 
                    />
                    <span className="hidden sm:inline text-xs text-gray-400">
                      {post.isSaved ? 'Saved' : 'Save'}
                    </span>
                  </button>

                </div>
              </div>

              {/* Scroll down hints in-between posts */}
              {index < posts.length - 1 && (
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[9px] text-gray-500 font-mono tracking-widest flex items-center gap-1 select-none pointer-events-none opacity-50 bg-black/40 py-1 px-3.5 rounded-full backdrop-blur-sm border border-white/5">
                  <span>KEEP SCROLLING</span>
                  <ChevronDown size={10} className="animate-bounce" />
                </div>
              )}

            </div>
          );
        })}

        {/* Footer bounce cue */}
        <div className="flex flex-col items-center py-6 text-gray-600 text-xs gap-1.5">
          <span className="text-purple-500/55 animate-bounce font-mono">✦</span>
          <p className="font-mono tracking-wider uppercase text-[9px]">You've reached the end of the story garden</p>
        </div>

      </div>

      {/* Dynamic Overlay drawer for comments, rendered contextually based on activeCommentsPostId */}
      <AnimatePresence>
        {activeCommentsPostId && commentPost && (
          <div className="fixed inset-0 bg-black/8 w-full backdrop-blur-sm z-50 flex items-end justify-center">
            {/* Overlay backdrop closer */}
            <div className="absolute inset-0" onClick={() => setActiveCommentsPostId(null)} />

            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-xl bg-neutral-900 border-t border-white/10 rounded-t-3xl p-6 z-10 max-h-[75vh] flex flex-col"
            >
              {/* Comment Header */}
              <div className="flex justify-between items-center mb-5 pb-3 border-b border-white/5">
                <div>
                  <h3 className="text-base font-bold text-white">Comments ({commentPost.commentsCount})</h3>
                  <span className="text-[10px] text-gray-400 font-mono italic">for {commentPost.title}</span>
                </div>
                <button 
                  onClick={() => setActiveCommentsPostId(null)}
                  className="p-1 px-2.5 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white text-xs font-mono uppercase cursor-pointer"
                >
                  Close
                </button>
              </div>

              {/* Scrollable list of comments */}
              <div className="flex-1 overflow-y-auto space-y-4 pr-1 scrollbar-none">
                {commentPost.comments && commentPost.comments.length > 0 ? (
                  commentPost.comments.map((cmt) => (
                    <div key={cmt.id} className="flex gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                      <img 
                        src={cmt.authorAvatar} 
                        alt={cmt.authorName} 
                        className="w-8 h-8 rounded-full object-cover shrink-0" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-white">{cmt.authorName}</span>
                          <span className="text-[10px] text-gray-500 font-mono">{cmt.createdAt}</span>
                        </div>
                        <p className="text-xs text-neutral-300 leading-normal">{cmt.text}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="h-40 flex flex-col items-center justify-center text-gray-500 font-mono">
                    <MessageCircle size={24} className="mb-2 opacity-30" />
                    <p className="text-xs">No comments here yet.</p>
                  </div>
                )}
              </div>

              {/* Submission comment input */}
              <form onSubmit={(e) => handleCommentSubmit(e, commentPost.id)} className="mt-4 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Share your thoughts publicly..." 
                  value={commentInput}
                  onChange={(e) => setCommentInput(e.target.value)}
                  className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors placeholder:text-gray-500 font-mono"
                  required
                />
                <button 
                  type="submit"
                  disabled={!commentInput.trim()}
                  className="bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white rounded-xl px-4 text-xs font-bold transition-all cursor-pointer flex items-center justify-center"
                >
                  Send
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
