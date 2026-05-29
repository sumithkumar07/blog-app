import React, { createContext, useContext, useState, useEffect } from 'react';
import { Post, UserProfile, Comment, PostBlock } from './types';
import { defaultPosts, currentUser } from './data';

interface AppContextType {
  posts: Post[];
  userProfile: UserProfile;
  activePostId: string;
  activeTab: 'home' | 'trending' | 'profile';
  isCreateOpen: boolean;
  addPost: (title: string, coverImage: string, tags: string[], blocks: PostBlock[]) => void;
  likePost: (postId: string) => void;
  savePost: (postId: string) => void;
  addComment: (postId: string, commentText: string) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  setActivePostId: (id: string) => void;
  setActiveTab: (tab: 'home' | 'trending' | 'profile') => void;
  setIsCreateOpen: (isOpen: boolean) => void;
  jumpToPostInHome: (postId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial states from localStorage if they exist, to provide beautiful persistence.
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('social_blog_posts');
    return saved ? JSON.parse(saved) : defaultPosts;
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('social_blog_profile');
    return saved ? JSON.parse(saved) : currentUser;
  });

  const [activePostId, setActivePostId] = useState<string>(() => {
    return posts[0]?.id || "";
  });

  const [activeTab, setActiveTab] = useState<'home' | 'trending' | 'profile'>('home');
  const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('social_blog_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('social_blog_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  const addPost = (title: string, coverImage: string, tags: string[], blocks: PostBlock[]) => {
    const defaultCover = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80";
    const newPost: Post = {
      id: `post-${Date.now()}`,
      title: title || "Untitled Story",
      coverImage: coverImage || defaultCover,
      author: {
        name: userProfile.name,
        username: userProfile.username,
        avatar: userProfile.avatar,
        verified: userProfile.verified
      },
      blocks: blocks.length > 0 ? blocks : [
        { id: 'b-default', type: 'paragraph', text: 'This story is waiting for content details.' }
      ],
      likes: 0,
      commentsCount: 0,
      shares: 0,
      views: 1,
      isLiked: false,
      isSaved: false,
      tags: tags.length > 0 ? tags : ["general"],
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      comments: []
    };

    setPosts(prev => [newPost, ...prev]);
    setActivePostId(newPost.id);
    
    // Increment the user's post count
    setUserProfile(prev => ({
      ...prev,
      postsCount: prev.postsCount + 1
    }));
  };

  const likePost = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const isLiked = !post.isLiked;
        return {
          ...post,
          isLiked,
          likes: post.likes + (isLiked ? 1 : -1)
        };
      }
      return post;
    }));
  };

  const savePost = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isSaved: !post.isSaved
        };
      }
      return post;
    }));
  };

  const addComment = (postId: string, commentText: string) => {
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: `c-${Date.now()}`,
      authorName: userProfile.name,
      authorAvatar: userProfile.avatar,
      text: commentText,
      createdAt: "Just now"
    };

    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        const updatedComments = post.comments ? [...post.comments, newComment] : [newComment];
        return {
          ...post,
          comments: updatedComments,
          commentsCount: updatedComments.length
        };
      }
      return post;
    }));
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    setUserProfile(prev => ({
      ...prev,
      ...profile
    }));

    // Update the author details for all posts created by "sarahwrites"
    setPosts(prev => prev.map(post => {
      if (post.author.username === userProfile.username) {
        return {
          ...post,
          author: {
            ...post.author,
            name: profile.name || post.author.name,
            avatar: profile.avatar || post.author.avatar
          }
        };
      }
      return post;
    }));
  };

  const jumpToPostInHome = (postId: string) => {
    setActivePostId(postId);
    setActiveTab('home');
    setIsCreateOpen(false);
  };

  return (
    <AppContext.Provider value={{
      posts,
      userProfile,
      activePostId,
      activeTab,
      isCreateOpen,
      addPost,
      likePost,
      savePost,
      addComment,
      updateProfile,
      setActivePostId,
      setActiveTab,
      setIsCreateOpen,
      jumpToPostInHome
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
