import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { Share2, Settings, List, Bookmark, Edit3, Image, Check, CheckCircle, Save, X } from 'lucide-react';

export const ProfileView: React.FC = () => {
  const { posts, userProfile, updateProfile, jumpToPostInHome } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'posts' | 'saved'>('posts');
  const [showEditModal, setShowEditModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // Edit State form
  const [newName, setNewName] = useState(userProfile.name);
  const [newUsername, setNewUsername] = useState(userProfile.username);
  const [newBio, setNewBio] = useState(userProfile.bio);
  const [newAvatar, setNewAvatar] = useState(userProfile.avatar);

  // Filter posts created by the current user
  const userPosts = posts.filter(post => post.author.username === userProfile.username);

  // Filter posts saved/bookmarked by the user
  const savedPosts = posts.filter(post => post.isSaved);

  const handleShareProfile = () => {
    const fakeProfileUrl = `${window.location.origin}/profile/${userProfile.username}`;
    navigator.clipboard.writeText(fakeProfileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      name: newName,
      username: newUsername,
      bio: newBio,
      avatar: newAvatar
    });
    setShowEditModal(false);
  };

  const activeDisplayPosts = activeSubTab === 'posts' ? userPosts : savedPosts;

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8 max-w-4xl mx-auto pb-24">
      
      {/* Profile Header Row */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-xl font-bold font-mono tracking-wider uppercase text-gray-400">
          Profile
        </h1>
        <div className="flex gap-2.5">
          <button 
            onClick={handleShareProfile}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors relative cursor-pointer"
            title="Share Profile"
          >
            <Share2 size={18} />
            {copied && (
              <span className="absolute -bottom-8 right-0 bg-purple-600 text-white text-[10px] font-mono px-2 py-0.5 rounded shadow">
                Copied!
              </span>
            )}
          </button>
          <button className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer">
            <Settings size={18} />
          </button>
        </div>
      </div>

      {/* Main Profile Info Section */}
      <div className="flex flex-col items-center text-center space-y-4 mb-10">
        <div className="relative">
          {/* Avatar Ring */}
          <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 shadow-xl">
            <img 
              src={userProfile.avatar} 
              alt={userProfile.name} 
              className="w-full h-full object-cover rounded-full bg-black border-2 border-black"
            />
          </div>
          {userProfile.verified && (
            <span className="absolute bottom-1 right-1 bg-purple-500 p-1.5 rounded-full text-white flex items-center justify-center ring-4 ring-black">
              <CheckCircle size={10} className="stroke-white fill-white" />
            </span>
          )}
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center justify-center gap-1.5">
            {userProfile.name}
          </h2>
          <span className="text-sm text-gray-400 font-mono">@{userProfile.username}</span>
        </div>

        <p className="max-w-md text-sm text-gray-300 leading-relaxed px-4">
          {userProfile.bio}
        </p>

        {/* Counts Row */}
        <div className="flex justify-center items-center gap-8 py-3 px-6 bg-white/5 rounded-2xl border border-white/5 font-mono text-center">
          <div>
            <div className="text-base font-bold text-white">{userPosts.length}</div>
            <div className="text-[10px] text-gray-400 uppercase mt-0.5">Posts</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div>
            <div className="text-base font-bold text-white">{userProfile.followersCount}</div>
            <div className="text-[10px] text-gray-400 uppercase mt-0.5">Followers</div>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div>
            <div className="text-base font-bold text-white">{userProfile.followingCount}</div>
            <div className="text-[10px] text-gray-400 uppercase mt-0.5">Following</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 w-full max-w-sm pt-2">
          <button 
            onClick={() => {
              setNewName(userProfile.name);
              setNewUsername(userProfile.username);
              setNewBio(userProfile.bio);
              setNewAvatar(userProfile.avatar);
              setShowEditModal(true);
            }}
            className="flex-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:opacity-90 text-white font-semibold rounded-xl py-2.5 text-xs transition-opacity flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-purple-500/25"
          >
            <Edit3 size={12} />
            Edit Profile
          </button>
          
          <button 
            onClick={handleShareProfile}
            className="flex-1 bg-white/5 hover:bg-white/10 text-gray-200 hover:text-white font-semibold rounded-xl py-2.5 text-xs border border-white/10 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Share2 size={12} />
            Share Profile
          </button>
        </div>
      </div>

      {/* Sub-tab Selection */}
      <div className="flex justify-center mb-6">
        <div className="flex bg-zinc-900 p-1.5 rounded-full border border-white/5 w-full max-w-md font-mono">
          <button 
            onClick={() => setActiveSubTab('posts')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'posts' 
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <List size={14} />
            Posts
          </button>
          <button 
            onClick={() => setActiveSubTab('saved')}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'saved' 
                ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Bookmark size={14} />
            Saved
          </button>
        </div>
      </div>

      {/* Profile Articles Grid - Image 3 columns Layout style */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {activeDisplayPosts.length > 0 ? (
          activeDisplayPosts.map((post) => (
            <div 
              key={post.id}
              onClick={() => jumpToPostInHome(post.id)}
              className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group border border-white/5 transition-transform duration-200 hover:scale-[1.02]"
            >
              <img 
                src={post.coverImage} 
                alt={post.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              {/* Cover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              {/* Overlay Text details */}
              <div className="absolute bottom-0 left-0 right-0 p-3.5 space-y-1">
                <span className="text-[8px] bg-purple-500/20 border border-purple-500/35 text-purple-300 font-mono px-2 py-0.5 rounded-full inline-block">
                  #{post.tags[0] || 'general'}
                </span>
                <h4 className="text-xs font-semibold text-white line-clamp-2 leading-tight">
                  {post.title}
                </h4>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center text-gray-500 font-mono">
            <Bookmark size={36} className="mx-auto mb-2 opacity-35" />
            <p className="text-sm">
              {activeSubTab === 'posts' 
                ? "No published stories yet." 
                : "You haven't bookmarked any stories yet."}
            </p>
          </div>
        )}
      </div>

      {/* Edit Profile Modal Dialog Box */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-neutral-900 border border-white/10 rounded-3xl p-6 w-full max-w-md shadow-2xl relative">
            <button 
              onClick={() => setShowEditModal(false)}
              className="absolute top-4 right-4 p-1 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
            >
              <X size={18} />
            </button>

            <h3 className="text-lg font-bold text-white mb-5">Edit User Profile</h3>

            <form onSubmit={handleSaveProfile} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block text-gray-400 font-semibold mb-1.5 uppercase tracking-wider text-[10px]">
                  Display Name
                </label>
                <input 
                  type="text" 
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
                  placeholder="e.g. Sarah Mitchell"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-400 font-semibold mb-1.5 uppercase tracking-wider text-[10px]">
                  Handle Username
                </label>
                <input 
                  type="text" 
                  value={newUsername}
                  onChange={(e) => setNewUsername(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors"
                  placeholder="e.g. sarahwrites"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-400 font-semibold mb-1.5 uppercase tracking-wider text-[10px]">
                  Avatar Image URL
                </label>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    value={newAvatar}
                    onChange={(e) => setNewAvatar(e.target.value)}
                    className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors overflow-ellipsis"
                    placeholder="https://..."
                  />
                  <button 
                    type="button"
                    onClick={() => {
                      // Generate a random high-quality girl avatar
                      const idx = Math.floor(Math.random() * 50) + 10;
                      setNewAvatar(`https://images.unsplash.com/photo-${1500000000000 + idx * 123456}?auto=format&fit=crop&w=150&q=80`);
                    }}
                    className="bg-purple-900/50 hover:bg-purple-800 text-purple-300 rounded-xl px-3 border border-purple-500/20 font-sans font-semibold shrink-0 cursor-pointer"
                  >
                    Random
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-gray-400 font-semibold mb-1.5 uppercase tracking-wider text-[10px]">
                  Biography / Bio
                </label>
                <textarea 
                  value={newBio}
                  onChange={(e) => setNewBio(e.target.value)}
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:ring-1 focus:ring-purple-500 transition-colors max-h-32"
                  placeholder="Tell your readers about yourself..."
                />
              </div>

              <div className="flex gap-2.5 pt-2 font-sans font-semibold">
                <button 
                  type="button" 
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl py-2.5 text-xs border border-white/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white rounded-xl py-2.5 text-xs shadow-md shadow-pink-500/10 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save size={12} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
