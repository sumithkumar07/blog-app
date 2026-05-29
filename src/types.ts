export type BlockType = 'subheading' | 'paragraph' | 'quote' | 'image';

export interface BaseBlock {
  id: string;
  type: BlockType;
}

export interface SubheadingBlock extends BaseBlock {
  type: 'subheading';
  text: string;
}

export interface ParagraphBlock extends BaseBlock {
  type: 'paragraph';
  text: string;
}

export interface QuoteBlock extends BaseBlock {
  type: 'quote';
  text: string;
  author?: string;
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  url: string;
  caption?: string;
}

export type PostBlock = SubheadingBlock | ParagraphBlock | QuoteBlock | ImageBlock;

export interface Author {
  name: string;
  username: string;
  avatar: string;
  verified?: boolean;
  bio?: string;
  followers?: string;
  following?: string;
}

export interface Comment {
  id: string;
  authorName: string;
  authorAvatar: string;
  text: string;
  createdAt: string;
}

export interface Post {
  id: string;
  title: string;
  coverImage: string;
  author: Author;
  blocks: PostBlock[];
  likes: number;
  commentsCount: number;
  shares: number;
  views: number;
  isLiked?: boolean;
  isSaved?: boolean;
  tags: string[];
  createdAt: string;
  comments?: Comment[];
}

export interface TrendingTopic {
  rank: number;
  tag: string;
  postsCount: string;
}

export interface UserProfile {
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followersCount: string;
  followingCount: string;
  postsCount: number;
  verified: boolean;
}
