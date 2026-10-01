export interface Series {
  id: string;
  title: string;
  author: string;
  studio: string;
  synopsis: string;
  coverUrl: string | number;
  bannerUrl: string | number;
  genres: string[];
  tags: string[];
  ratingAvg: number;
  ratingCount: number;
  viewCount: string;
  status: 'ongoing' | 'completed';
  chapterCount: number;
  readerCount?: string;
}

export interface Chapter {
  id: string;
  seriesId: string;
  number: number;
  title: string;
  publishedAt: string;
  pageCount: number;
  isDownloaded: boolean;
}

export interface Category {
  id: string;
  name: string;
  titleCount: number;
  imageUrl: string;
}

export interface UserProfile {
  id: string;
  username: string;
  email?: string;
  bio?: string;
  avatarUrl: string;
  tier: string;
  memberSince: string;
  isPremium: boolean;
  stats: {
    comicsRead: number;
    readingTimeHours: number;
    streakDays: number;
  };
}

export interface LibraryItem {
  seriesId: string;
  currentChapter: number;
  progress: number; // 0-100
  status: 'reading' | 'completed' | 'plan-to-read';
  isDownloaded: boolean;
  downloadedChapters: number;
}

export interface PopularSearch {
  id: string;
  rank: number;
  query: string;
  trending: 'up' | 'new';
}

export interface ContinueReadingItem {
  seriesId: string;
  title: string;
  coverUrl: string | number;
  currentChapter: number;
  progress: number;
}

export interface ReaderPage {
  pageNumber: number;
  imageUrl: string;
  chapterId: string;
}
