import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { PostBlock, BlockType } from '../types';
import { Layout, Plus, Trash2, ArrowLeft, Eye, Image as ImageIcon, Heading, Type, Quote as QuoteIcon, Check } from 'lucide-react';

export const CreatePostView: React.FC = () => {
  const { addPost, setActiveTab, setIsCreateOpen } = useApp();
  const [title, setTitle] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [blocks, setBlocks] = useState<PostBlock[]>([]);
  const [showBlockSelector, setShowBlockSelector] = useState(false);

  // Preset covers to help users create gorgeous visual articles without hunting for image links
  const coverPresets = [
    { name: "Mountains", url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80" },
    { name: "Design", url: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=800&q=80" },
    { name: "Food/Sweets", url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80" },
    { name: "Cyberpunk", url: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" }
  ];

  const handleBack = () => {
    setIsCreateOpen(false);
    setActiveTab('home');
  };

  const handleAddBlock = (type: BlockType) => {
    const newBlock: PostBlock = {
      id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      type,
      ...(type === 'subheading' && { text: '' }),
      ...(type === 'paragraph' && { text: '' }),
      ...(type === 'quote' && { text: '', author: '' }),
      ...(type === 'image' && { url: '', caption: '' }),
    } as PostBlock;

    setBlocks(prev => [...prev, newBlock]);
    setShowBlockSelector(false);
  };

  const handleUpdateBlockField = (id: string, field: string, value: string) => {
    setBlocks(prev => prev.map(bk => {
      if (bk.id === id) {
        return {
          ...bk,
          [field]: value
        };
      }
      return bk;
    }) as PostBlock[]);
  };

  const handleRemoveBlock = (id: string) => {
    setBlocks(prev => prev.filter(bk => bk.id !== id));
  };

  const handlePublish = () => {
    // Collect final tags
    const processedTags = tagsInput
      .split(',')
      .map(t => t.trim().toLowerCase())
      .filter(t => t.length > 0);

    // Call state dispatcher
    addPost(title, coverImage, processedTags, blocks);
    
    // Redirect
    setIsCreateOpen(false);
    setActiveTab('home');
  };

  const isPublishEnabled = title.trim().length > 0 && blocks.length > 0;

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8 max-w-3xl mx-auto pb-32">
      
      {/* Top Creation Header */}
      <div className="flex justify-between items-center mb-10 pb-4 border-b border-white/5">
        <button 
          onClick={handleBack}
          className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
          title="Go back"
        >
          <ArrowLeft size={18} />
        </button>

        <h1 className="text-xl font-extrabold tracking-tight">
          Create Post
        </h1>

        <button 
          onClick={handlePublish}
          disabled={!isPublishEnabled}
          className={`px-5 py-2.5 rounded-full text-xs font-bold font-mono tracking-wide transition-all shadow-md cursor-pointer ${
            isPublishEnabled 
              ? 'bg-gradient-to-r from-pink-500 to-purple-600 hover:opacity-90 text-white shadow-pink-500/10' 
              : 'bg-zinc-800 text-gray-500 cursor-not-allowed border border-white/5'
          }`}
        >
          Publish
        </button>
      </div>

      {/* Editor Body */}
      <div className="space-y-8">
        
        {/* Cover Image Group */}
        <div className="space-y-3 font-mono">
          <label className="block text-gray-400 font-bold uppercase tracking-wider text-[10px]">
            Cover Image URL
          </label>
          <input 
            type="url" 
            placeholder="https://example.com/image.jpg"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
          />

          {/* Quick preset cover buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-[9px] text-gray-500 uppercase mr-1">Quick Presets:</span>
            {coverPresets.map(preset => (
              <button
                key={preset.name}
                type="button"
                onClick={() => setCoverImage(preset.url)}
                className={`text-[10px] px-2.5 py-1 rounded-full border transition-all cursor-pointer ${
                  coverImage === preset.url
                    ? 'bg-purple-600/20 border-purple-500 font-bold text-purple-300'
                    : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/10'
                }`}
              >
                {preset.name}
              </button>
            ))}
          </div>

          {/* Preset image preview indicator */}
          {coverImage && (
            <div className="relative aspect-[21/9] w-full mt-3 rounded-xl overflow-hidden border border-white/5 shadow-inner">
              <img src={coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded text-[8px] tracking-widest text-emerald-400 uppercase font-bold flex items-center gap-1">
                <Check size={8} /> Selected Cover
              </div>
            </div>
          )}
        </div>

        {/* Story Title Input - borderless massive display heading as in Image 4 */}
        <div>
          <input 
            type="text" 
            placeholder="Your amazing title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-transparent text-white placeholder-neutral-700 text-3xl font-extrabold focus:outline-none leading-tight border-b border-transparent focus:border-white/5 pb-2 transition-all mt-3"
            required
          />
        </div>

        {/* Story Tags Input */}
        <div className="space-y-2 font-mono">
          <label className="block text-gray-400 font-bold uppercase tracking-wider text-[10px]">
            Story Tags (Comma separated)
          </label>
          <input 
            type="text" 
            placeholder="e.g. travel, mountains, adventure"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            className="w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
          />
        </div>

        {/* Active Custom Content Blocks Editor */}
        <div className="space-y-6 pt-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-gray-400">
              Story Content Blocks ({blocks.length})
            </h3>
            {blocks.length > 0 && (
              <button 
                onClick={() => setBlocks([])}
                className="text-gray-500 hover:text-rose-400 text-[10px] font-mono uppercase cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>

          {/* Map and render live blocks */}
          <div className="space-y-4">
            {blocks.map((block, index) => (
              <div 
                key={block.id} 
                className="relative bg-zinc-900/40 border border-white/5 p-4 rounded-xl flex gap-3 group transition-colors hover:border-white/10"
              >
                <div className="flex flex-col items-center gap-1 select-none font-mono text-[9px] text-gray-600 font-bold shrink-0 pt-3">
                  <span className="bg-white/5 text-gray-400 p-1.5 rounded-md mb-2">
                    {block.type === 'subheading' && <Heading size={12} />}
                    {block.type === 'paragraph' && <Type size={12} />}
                    {block.type === 'quote' && <QuoteIcon size={12} />}
                    {block.type === 'image' && <ImageIcon size={12} />}
                  </span>
                  #{index + 1}
                </div>

                {/* Sub-inputs based on Block Types */}
                <div className="flex-1 space-y-3 font-sans">
                  {block.type === 'subheading' && (
                    <input 
                      type="text" 
                      placeholder="Enter a subheading..." 
                      value={block.text}
                      onChange={(e) => handleUpdateBlockField(block.id, 'text', e.target.value)}
                      className="w-full bg-transparent text-sm font-bold text-white focus:outline-none border-b border-white/5 focus:border-purple-500 py-1"
                    />
                  )}

                  {block.type === 'paragraph' && (
                    <textarea 
                      placeholder="Write your beautiful content block here..." 
                      value={block.text}
                      onChange={(e) => handleUpdateBlockField(block.id, 'text', e.target.value)}
                      rows={3}
                      className="w-full bg-transparent text-xs text-gray-300 focus:outline-none resize-none leading-relaxed"
                    />
                  )}

                  {block.type === 'quote' && (
                    <div className="space-y-2">
                      <textarea 
                        placeholder="Quote statement text..." 
                        value={block.text}
                        onChange={(e) => handleUpdateBlockField(block.id, 'text', e.target.value)}
                        rows={2}
                        className="w-full bg-transparent text-xs text-gray-200 font-serif italic focus:outline-none resize-none border-l-2 border-purple-500 pl-2"
                      />
                      <input 
                        type="text" 
                        placeholder="Quote Author (optional)" 
                        value={block.author || ''}
                        onChange={(e) => handleUpdateBlockField(block.id, 'author', e.target.value)}
                        className="w-full bg-transparent text-[10px] font-mono text-gray-500 focus:outline-none"
                      />
                    </div>
                  )}

                  {block.type === 'image' && (
                    <div className="space-y-2">
                      <input 
                        type="url" 
                        placeholder="Image Block URL (https://...)" 
                        value={block.url}
                        onChange={(e) => handleUpdateBlockField(block.id, 'url', e.target.value)}
                        className="w-full bg-transparent text-xs text-gray-300 focus:outline-none border-b border-white/5 pb-1"
                      />
                      <input 
                        type="text" 
                        placeholder="Image Caption / Description" 
                        value={block.caption || ''}
                        onChange={(e) => handleUpdateBlockField(block.id, 'caption', e.target.value)}
                        className="w-full bg-transparent text-[10px] text-gray-500 focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                {/* Trash Button */}
                <button 
                  type="button"
                  onClick={() => handleRemoveBlock(block.id)}
                  className="p-1 px-2 rounded-lg bg-red-950/20 text-gray-500 hover:text-red-400 hover:bg-red-950/40 transition-colors shrink-0 flex items-center self-start mt-2 cursor-pointer"
                  title="Remove Block"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>

          {/* Add Content Block Button - Dotted Border frame styled as Image 4 */}
          <div className="relative">
            <button 
              type="button"
              onClick={() => setShowBlockSelector(!showBlockSelector)}
              className="w-full py-4 rounded-xl border-2 border-dashed border-white/10 hover:border-purple-500/30 bg-zinc-950 hover:bg-zinc-900 transition-all flex items-center justify-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white cursor-pointer"
            >
              <Plus size={14} className="text-purple-400" />
              Add Content Block
            </button>

            {/* Block creation popover */}
            {showBlockSelector && (
              <div className="absolute top-14 left-0 right-0 z-30 bg-zinc-900 border border-white/10 rounded-2xl p-3 grid grid-cols-2 gap-2 shadow-2xl animate-fade-in font-mono text-xs">
                <button 
                  type="button" 
                  onClick={() => handleAddBlock('subheading')}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-left cursor-pointer"
                >
                  <Heading size={14} className="text-pink-500 shrink-0" />
                  <span>Subheading</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => handleAddBlock('paragraph')}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-left cursor-pointer"
                >
                  <Type size={14} className="text-purple-400 shrink-0" />
                  <span>Paragraph</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => handleAddBlock('quote')}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-left cursor-pointer"
                >
                  <QuoteIcon size={14} className="text-amber-500 shrink-0" />
                  <span>Blockquote</span>
                </button>
                <button 
                  type="button" 
                  onClick={() => handleAddBlock('image')}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-left cursor-pointer"
                >
                  <ImageIcon size={14} className="text-emerald-500 shrink-0" />
                  <span>Image Block</span>
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Pro tip Box layout at bottom - Matches colored disclaimer inside Image 4 */}
        <div className="bg-purple-950/20 border border-purple-800/20 p-4 rounded-2xl text-xs flex gap-2 w-full">
          <span className="text-base select-none shrink-0 pt-0.5">💡</span>
          <div>
            <strong className="text-purple-300 font-sans font-semibold">Pro tip:</strong>{' '}
            <span className="text-gray-400 leading-normal font-sans">
              Mix text, images, and quotes to create engaging stories that keep readers scrolling!
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
