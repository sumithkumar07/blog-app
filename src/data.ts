import { Post, UserProfile, TrendingTopic } from './types';

export const currentUser: UserProfile = {
  name: "Sarah Mitchell",
  username: "sarahwrites",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
  bio: "Travel writer & photographer 🌍 Sharing stories from around the world",
  followersCount: "12.5K",
  followingCount: "342",
  postsCount: 2,
  verified: true
};

export const defaultPosts: Post[] = [
  {
    id: "nepal-mountains",
    title: "Finding Serenity in the Mountains of Nepal",
    coverImage: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Sarah Mitchell",
      username: "sarahwrites",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
      verified: true
    },
    blocks: [
      {
        id: "block-1",
        type: "subheading",
        text: "The Journey Begins"
      },
      {
        id: "block-2",
        type: "paragraph",
        text: "After months of planning, I finally embarked on my trek through the Annapurna Circuit. The moment I stepped off the plane in Kathmandu, I knew this journey would change my perspective on life forever."
      },
      {
        id: "block-3",
        type: "quote",
        text: "The mountains are calling and I must go.",
        author: "John Muir"
      },
      {
        id: "block-4",
        type: "paragraph",
        text: "Each day brought new challenges and breathtaking views. The locals welcomed us with warm smiles and hot tea, sharing stories of their lives in these remote villages. It reminded me that happiness isn't about having everything, but appreciating what you have."
      }
    ],
    likes: 3400,
    commentsCount: 0,
    shares: 234,
    views: 45600,
    tags: ["travel", "nepal", "mountains", "adventure"],
    createdAt: "May 25, 2026",
    isLiked: false,
    isSaved: false,
    comments: []
  },
  {
    id: "grandma-pasta",
    title: "My Grandmother's Secret Pasta Recipe",
    coverImage: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Maria Garcia",
      username: "mariacooks",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=250&q=80",
      verified: true
    },
    blocks: [
      {
        id: "block-p1",
        type: "subheading",
        text: "Passing Down Tradtions"
      },
      {
        id: "block-p2",
        type: "paragraph",
        text: "Every Sunday afternoon, my home overflows with the rich aroma of slow-simmering tomatoes, roasted garlic, and freshly chopped sweet basil. This isn't just a recipe; it's a sacred ritual passed down through four generations of our family."
      },
      {
        id: "block-p3",
        type: "quote",
        text: "Food is not just eating energy. It's an experience, a connection, a memory.",
        author: "Nonna Maria"
      },
      {
        id: "block-p4",
        type: "paragraph",
        text: "The absolute secret lies in caramelizing the onion-garlic paste at a low temperature for forty minutes before adding the crushed San Marzano tomatoes. Doing so extracts the natural sugars, forming a velvety texture that wraps each noodle perfectly."
      }
    ],
    likes: 8200,
    commentsCount: 14,
    shares: 612,
    views: 92300,
    tags: ["food", "recipe"],
    createdAt: "May 28, 2026",
    isLiked: false,
    isSaved: true,
    comments: [
      {
        id: "c-1",
        authorName: "Sarah Mitchell",
        authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=250&q=80",
        text: "Tried this last night and it was mind-blowing! The caramelized onions are a total game changer.",
        createdAt: "1 day ago"
      }
    ]
  },
  {
    id: "redesigning-life",
    title: "Redesigning My Life: A Visual Journey",
    coverImage: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Emma Taylor",
      username: "emmatdesign",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80",
      verified: true
    },
    blocks: [
      {
        id: "block-r1",
        type: "subheading",
        text: "Leaving the Corporate Grind"
      },
      {
        id: "block-r2",
        type: "paragraph",
        text: "After eight years of working sixty-hour weeks at a corporate design agency, I realized I was spending all my creative energy building someone else's dreams. I had to pivot, strip away the clutter, and redesign my schedule around genuine passion projects."
      },
      {
        id: "block-r3",
        type: "quote",
        text: "Design is not just what it looks like and feels like. Design is how it works.",
        author: "Steve Jobs"
      },
      {
        id: "block-r4",
        type: "paragraph",
        text: "Now, my days are split between fine art drawing and exploring interactive design. Imposing constraints has ironically unlocked a level of expressive freedom I haven't original felt since art school. Here's a brief breakdown of my wellness routine."
      }
    ],
    likes: 6800,
    commentsCount: 8,
    shares: 441,
    views: 71200,
    tags: ["art", "design"],
    createdAt: "May 27, 2026",
    isLiked: false,
    isSaved: false,
    comments: []
  },
  {
    id: "future-of-ai",
    title: "The Future of AI: What We Got Wrong",
    coverImage: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Alex Dev",
      username: "alextech",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80",
      verified: false
    },
    blocks: [
      {
        id: "ai-1",
        type: "subheading",
        text: "Expectation vs. Reality"
      },
      {
        id: "ai-2",
        type: "paragraph",
        text: "We expected AI to replace repetitive manual labor first while leaving complex creative domains exclusively to human beings. Instead, generative systems have hyper-matured in writing, painting, and coding, while pure robotic hands are still struggling with basic laundry folding."
      },
      {
        id: "ai-3",
        type: "quote",
        text: "The best way to predict the future is to invent it.",
        author: "Alan Kay"
      },
      {
        id: "ai-4",
        type: "paragraph",
        text: "Moving forward, the real competitive edge won't belong to those who can code or write solo, but to coordinators who can command complex orchestration streams seamlessly."
      }
    ],
    likes: 5700,
    commentsCount: 32,
    shares: 940,
    views: 78900,
    tags: ["technology", "ai"],
    createdAt: "May 24, 2026",
    isLiked: false,
    isSaved: false,
    comments: []
  },
  {
    id: "tokyo-cafes",
    title: "Hidden Cafes in Tokyo You Need to Visit",
    coverImage: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "Kenji Sato",
      username: "kenjikun",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
      verified: true
    },
    blocks: [
      {
        id: "cafe-1",
        type: "subheading",
        text: "A Sanctuary in the Bustle"
      },
      {
        id: "cafe-2",
        type: "paragraph",
        text: "Tokyo is famous for bustling intersections and neon light towers, but beneath the surface lies a quiet world of retro kissaten and modern micro-roasters. My favorite spot, hidden behind a sliding wooden screen in Shimokitazawa, fits only four guests."
      },
      {
        id: "cafe-3",
        type: "quote",
        text: "We brew coffee not just to wake up, but to slow down.",
        author: "Shimokita Roasters"
      },
      {
        id: "cafe-4",
        type: "paragraph",
        text: "Sitting there listening to jazz vinyl records while drinking hand-dripped Single Origin Ethiopian light roast in handmade ceramic cups is a spiritual escape from the digital frenzy."
      }
    ],
    likes: 5400,
    commentsCount: 19,
    shares: 312,
    views: 64500,
    tags: ["travel", "tokyo"],
    createdAt: "May 22, 2026",
    isLiked: false,
    isSaved: false,
    comments: []
  },
  {
    id: "meditation-insights",
    title: "30 Days of Meditation: What I Learned",
    coverImage: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
    author: {
      name: "James Wilson",
      username: "jamesy",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80",
      verified: false
    },
    blocks: [
      {
        id: "med-1",
        type: "subheading",
        text: "Facing the Noise Inside"
      },
      {
        id: "med-2",
        type: "paragraph",
        text: "We constant seek external distractions—checking messages, scrolling news sites, playing background podcasts. When I sat for twenty minutes every single morning in silent introspection, I discovered just how loud and chaotic the undirected mind actually gets."
      },
      {
        id: "med-3",
        type: "quote",
        text: "You should sit in meditation for twenty minutes every day — unless you're too busy; then you should sit for an hour.",
        author: "Zen Proverb"
      },
      {
        id: "med-4",
        type: "paragraph",
        text: "By day fifteen, the heavy dust started to settle. I found that meditation isn't about stopping your thoughts, but becoming the calm observer who lets them float past like high-attitude clouds."
      }
    ],
    likes: 4600,
    commentsCount: 6,
    shares: 112,
    views: 56700,
    tags: ["mindfulness", "meditation"],
    createdAt: "May 20, 2026",
    isLiked: false,
    isSaved: false,
    comments: []
  }
];

export const trendingTopics: TrendingTopic[] = [
  { rank: 1, tag: "travel", postsCount: "53K posts" },
  { rank: 2, tag: "technology", postsCount: "38K posts" },
  { rank: 3, tag: "food", postsCount: "27K posts" },
  { rank: 4, tag: "wellness", postsCount: "56K posts" },
  { rank: 5, tag: "art", postsCount: "28K posts" },
  { rank: 6, tag: "design", postsCount: "11K posts" },
  { rank: 7, tag: "lifestyle", postsCount: "47K posts" },
  { rank: 8, tag: "adventure", postsCount: "48K posts" }
];
