import React from 'react';
import { AppProvider, useApp } from './AppContext';
import { HomeReader } from './components/HomeReader';
import { DiscoverFeed } from './components/DiscoverFeed';
import { ProfileView } from './components/ProfileView';
import { CreatePostView } from './components/CreatePostView';
import { Home, TrendingUp, User, Plus } from 'lucide-react';

function MainAppContent() {
  const { activeTab, setActiveTab, isCreateOpen, setIsCreateOpen } = useApp();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-between font-sans selection:bg-purple-600/30 selection:text-white">
      {/* Main Container */}
      <main className="flex-1 w-full bg-black">
        {isCreateOpen ? (
          <CreatePostView />
        ) : (
          <>
            {activeTab === 'home' && <HomeReader />}
            {activeTab === 'trending' && <DiscoverFeed />}
            {activeTab === 'profile' && <ProfileView />}
          </>
        )}
      </main>

      {/* Floating/Bottom Tab Navigation Bar - Matches styling from Mockups exactly */}
      <nav className="fixed bottom-0 left-0 right-0 bg-zinc-950/90 backdrop-blur-md border-t border-white/5 py-2.5 px-6 z-30 select-none">
        <div className="max-w-md mx-auto flex items-center justify-between">
          
          {/* Home Tab */}
          <button
            onClick={() => {
              setActiveTab('home');
              setIsCreateOpen(false);
            }}
            className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
              activeTab === 'home' && !isCreateOpen
                ? 'text-white scale-102 font-bold'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Home size={18} className={activeTab === 'home' && !isCreateOpen ? "text-purple-400" : ""} />
            <span className="text-[10px] font-mono font-medium">Home</span>
          </button>

          {/* Trending Tab */}
          <button
            onClick={() => {
              setActiveTab('trending');
              setIsCreateOpen(false);
            }}
            className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
              activeTab === 'trending' && !isCreateOpen
                ? 'text-white scale-102 font-bold'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <TrendingUp size={18} className={activeTab === 'trending' && !isCreateOpen ? "text-purple-400" : ""} />
            <span className="text-[10px] font-mono font-medium">Trending</span>
          </button>

          {/* Plus Create Tab (Center Circle layout) */}
          <div className="relative -top-4 shrink-0">
            <button
              onClick={() => setIsCreateOpen(true)}
              className={`w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 via-purple-500 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20 active:scale-95 transition-all hover:opacity-90 ring-4 ring-black cursor-pointer`}
              title="Create Post"
            >
              <Plus size={22} className="stroke-white font-extrabold" />
            </button>
          </div>

          {/* Profile Tab */}
          <button
            onClick={() => {
              setActiveTab('profile');
              setIsCreateOpen(false);
            }}
            className={`flex flex-col items-center gap-1 transition-all cursor-pointer ${
              activeTab === 'profile' && !isCreateOpen
                ? 'text-white scale-102 font-bold'
                : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <User size={18} className={activeTab === 'profile' && !isCreateOpen ? "text-purple-400" : ""} />
            <span className="text-[10px] font-mono font-medium">Profile</span>
          </button>

        </div>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
