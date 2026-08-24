import type { Series, Chapter, Category, UserProfile, PopularSearch, ContinueReadingItem, LibraryItem } from './types';

// Placeholder image using a colored rectangle
// In a real app these would be actual cover URLs
const PLACEHOLDER = 'https://picsum.photos/seed';

export const featuredComics: Series[] = [
  {
    id: 'valor-bound',
    title: 'Valor Bound',
    author: 'K. Yamamoto',
    studio: 'Studio Apex',
    synopsis: 'In a fractured realm where ancient beasts wage war against mankind, one young knight must uncover the secrets of a legendary sword to save his kingdom from total annihilation.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/valor_bound_cover_1787251037844.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/valor_bound_banner_1787385860892.jpg',
    genres: ['Fantasy', 'Action'],
    tags: ['Swords', 'Knights', 'Dark Fantasy'],
    ratingAvg: 4.8,
    ratingCount: 18200,
    viewCount: '850K',
    status: 'ongoing',
    chapterCount: 45,
    readerCount: '150k',
  },
];

export const trendingComics: Series[] = [
  {
    id: 'solo-leveling',
    title: 'Solo Leveling Reborn',
    author: 'Chugong',
    studio: 'Studio Redice',
    synopsis: 'In a world where hunters must battle deadly monsters to protect mankind, Sung Jinwoo—the weakest hunter of all—finds himself inside an ominous double dungeon. Will he survive the trial and gain ultimate power?',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/solo_leveling_cover_1787251065094.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/solo_leveling_banner_1787385873937.jpg',
    genres: ['Action', 'Fantasy', 'System', 'Overpowered'],
    tags: ['Webtoon', 'Level Up', 'Dungeon'],
    ratingAvg: 4.9,
    ratingCount: 23450,
    viewCount: '1.2M',
    status: 'ongoing',
    chapterCount: 150,
  },
  {
    id: 'demon-slayer-side',
    title: 'Demon Slayer Side',
    author: 'K. Gotouge',
    studio: 'Ufotable Studios',
    synopsis: 'A side story exploring the untold adventures of the Hashira before the main events of Demon Slayer.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/demon_slayer_side_cover_1787251082567.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/demon_slayer_side_banner_1787385913051.jpg',
    genres: ['Action', 'Supernatural'],
    tags: ['Demons', 'Swordsman'],
    ratingAvg: 4.8,
    ratingCount: 19800,
    viewCount: '980K',
    status: 'ongoing',
    chapterCount: 85,
  },
  {
    id: 'chainsaw-core',
    title: 'Chainsaw Core',
    author: 'T. Fujimoto',
    studio: 'MAPPA Studios',
    synopsis: 'Denji, a young man burdened by debt, merges with his pet devil Pochita to become Chainsaw Man.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/chainsaw_core_cover_1787251102442.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/chainsaw_core_banner_1787385923096.jpg',
    genres: ['Action', 'Horror', 'Comedy'],
    tags: ['Devils', 'Gore', 'Dark'],
    ratingAvg: 4.7,
    ratingCount: 15600,
    viewCount: '750K',
    status: 'ongoing',
    chapterCount: 120,
  },
  {
    id: 'tower-power',
    title: 'Tower of Power',
    author: 'SIU',
    studio: 'Telecom Animation',
    synopsis: 'A boy enters a mysterious tower to find his best friend, facing increasingly powerful adversaries on each floor.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/tower_power_cover_1787251158162.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/tower_power_banner_1787385935509.jpg',
    genres: ['Fantasy', 'Action', 'Mystery'],
    tags: ['Tower', 'Climbing', 'Overpowered'],
    ratingAvg: 4.6,
    ratingCount: 12400,
    viewCount: '620K',
    status: 'ongoing',
    chapterCount: 199,
  },
  {
    id: 'spy-secret',
    title: 'Spy Secret x Family',
    author: 'T. Endo',
    studio: 'WIT Studio',
    synopsis: 'A spy must build a fake family to execute a mission, not realizing his adopted daughter is a telepath and his wife is an assassin.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/spy_secret_cover_1787251168869.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/spy_secret_banner_1787385948310.jpg',
    genres: ['Comedy', 'Action', 'Slice of Life'],
    tags: ['Family', 'Spy', 'Comedy'],
    ratingAvg: 4.8,
    ratingCount: 21000,
    viewCount: '1.1M',
    status: 'ongoing',
    chapterCount: 66,
  },
];

export const continueReadingItems: ContinueReadingItem[] = [
  {
    seriesId: 'jujutsu-vol2',
    title: 'Jujutsu Kaisen Vol.2',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/jujutsu_vol2_cover_1787251296828.jpg',
    currentChapter: 34,
    progress: 45,
  },
  {
    seriesId: 'wind-breaker',
    title: 'Wind Breaker Ride',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/wind_breaker_cover_1787251306520.jpg',
    currentChapter: 22,
    progress: 72,
  },
  {
    seriesId: 'blue-lock',
    title: 'Blue Lock Strike',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/blue_lock_cover_1787251327445.jpg',
    currentChapter: 14,
    progress: 65,
  },
];

export const allComics: Series[] = [
  ...trendingComics,
  ...featuredComics,
  {
    id: 'jujutsu-vol2',
    title: 'Jujutsu Kaisen Vol.2',
    author: 'G. Akutami',
    studio: 'MAPPA',
    synopsis: 'Yuji Itadori joins Tokyo Jujutsu High to fight curses after swallowing a cursed finger.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/jujutsu_vol2_cover_1787251296828.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/jujutsu_vol2_banner_1787385981032.jpg',
    genres: ['Action', 'Supernatural'],
    tags: ['Curses', 'School'],
    ratingAvg: 4.9,
    ratingCount: 28000,
    viewCount: '1.5M',
    status: 'ongoing',
    chapterCount: 236,
  },
  {
    id: 'wind-breaker',
    title: 'Wind Breaker',
    author: 'Satoru Nii',
    studio: 'CloverWorks',
    synopsis: 'Haruka Sakura enters Furin High School, a school known for protecting its town, and discovers the true meaning of strength.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/wind_breaker_cover_1787251306520.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/wind_breaker_banner_1787385993288.jpg',
    genres: ['Action', 'Slice of Life'],
    tags: ['School', 'Fighting'],
    ratingAvg: 4.7,
    ratingCount: 8900,
    viewCount: '420K',
    status: 'ongoing',
    chapterCount: 45,
  },
  {
    id: 'blue-lock',
    title: 'Blue Lock Strike',
    author: 'M. Kaneshiro',
    studio: '8-Bit',
    synopsis: 'Three hundred young strikers are locked in a facility to compete for the title of Japan\'s best striker.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/blue_lock_cover_1787251327445.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/blue_lock_banner_1787386007697.jpg',
    genres: ['Sports', 'Action'],
    tags: ['Soccer', 'Competition'],
    ratingAvg: 4.6,
    ratingCount: 11200,
    viewCount: '580K',
    status: 'ongoing',
    chapterCount: 88,
  },
  {
    id: 'shadow-weaver',
    title: 'Shadow Weaver',
    author: 'Yuki Tabata',
    studio: 'Studio Pierrot',
    synopsis: 'A young mage born without magic must rely on forbidden shadow techniques to protect his kingdom.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/shadow_weaver_cover_1787251336829.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/shadow_weaver_banner_1787386020489.jpg',
    genres: ['Fantasy', 'Action'],
    tags: ['Magic', 'Dark Fantasy'],
    ratingAvg: 4.5,
    ratingCount: 7800,
    viewCount: '340K',
    status: 'ongoing',
    chapterCount: 67,
  },
  {
    id: 'night-city',
    title: 'Chainsaw Core',
    author: 'T. Fujimoto',
    studio: 'MAPPA',
    synopsis: 'In the neon-lit streets of Night City, a young mercenary must navigate corporate warfare and cybernetic enhancements.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/night_city_cover_1787251354608.jpg',
    bannerUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/night_city_banner_1787386049282.jpg',
    genres: ['Sci-Fi', 'Action'],
    tags: ['Cyberpunk', 'Futuristic'],
    ratingAvg: 4.7,
    ratingCount: 9500,
    viewCount: '450K',
    status: 'ongoing',
    chapterCount: 10,
  },
  {
    id: 'demonic-cultivation',
    title: 'Demonic Cultivation',
    author: 'Mo Xiang',
    studio: 'Tencent Animation',
    synopsis: 'A cultivator reborn into the body of a lunatic must uncover the truth behind his past life\'s demise.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/demonic_cultivation_cover_1787251364757.jpg',
    bannerUrl: `${PLACEHOLDER}/demonic-banner/800/400`,
    genres: ['Fantasy', 'Romance', 'Action'],
    tags: ['Murim', 'Cultivation', 'Regression'],
    ratingAvg: 4.6,
    ratingCount: 14300,
    viewCount: '670K',
    status: 'ongoing',
    chapterCount: 88,
  },
];

export const chapters: Chapter[] = Array.from({ length: 150 }, (_, i) => ({
  id: `solo-ch-${150 - i}`,
  seriesId: 'solo-leveling',
  number: 150 - i,
  title: i === 0 ? 'The Final Stand' : i === 1 ? 'Prelude to Chaos' : i === 2 ? 'The Shadow Army' : `Chapter ${150 - i}`,
  publishedAt: i === 0 ? 'Today' : i === 1 ? '2 days ago' : i === 2 ? '5 days ago' : `${i} days ago`,
  pageCount: 20 + Math.floor(Math.random() * 15),
  isDownloaded: i < 3,
}));

export const categories: Category[] = [
  { id: 'action', name: 'Action', titleCount: 1240, imageUrl: `${PLACEHOLDER}/action-cat/400/250` },
  { id: 'romance', name: 'Romance', titleCount: 840, imageUrl: `${PLACEHOLDER}/romance-cat/400/250` },
  { id: 'sci-fi', name: 'Sci-Fi', titleCount: 620, imageUrl: `${PLACEHOLDER}/scifi-cat/400/250` },
  { id: 'horror', name: 'Horror', titleCount: 410, imageUrl: `${PLACEHOLDER}/horror-cat/400/250` },
  { id: 'fantasy', name: 'Fantasy', titleCount: 1150, imageUrl: `${PLACEHOLDER}/fantasy-cat/400/250` },
  { id: 'comedy', name: 'Comedy', titleCount: 980, imageUrl: `${PLACEHOLDER}/comedy-cat/400/250` },
  { id: 'mystery', name: 'Mystery', titleCount: 320, imageUrl: `${PLACEHOLDER}/mystery-cat/400/250` },
  { id: 'slice-of-life', name: 'Slice of Life', titleCount: 560, imageUrl: `${PLACEHOLDER}/slice-cat/400/250` },
];

export const popularSearches: PopularSearch[] = [
  { id: '1', rank: 1, query: 'Tower of God Ch. 500', trending: 'up' },
  { id: '2', rank: 2, query: 'Doom Breaker', trending: 'up' },
  { id: '3', rank: 3, query: 'Romantic Killers', trending: 'new' },
];

export const recommendedComics: Series[] = [
  {
    id: 'gosu-master',
    title: 'Gosu Master',
    author: 'Ryu Ki-Woon',
    studio: 'Naver Webtoon',
    synopsis: 'A martial arts prodigy trained by the legendary Heavenly Destroyer seeks to avenge his master.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/gosu_master_cover_1787251386921.jpg',
    bannerUrl: `${PLACEHOLDER}/gosu-banner/800/400`,
    genres: ['Action', 'Martial Arts'],
    tags: ['Murim', 'Overpowered'],
    ratingAvg: 4.9,
    ratingCount: 16700,
    viewCount: '790K',
    status: 'ongoing',
    chapterCount: 180,
  },
  {
    id: 'omniscient-reader',
    title: 'Omniscient Reader',
    author: 'UMI',
    studio: 'Redice Studio',
    synopsis: 'When the world turns into a novel he\'s read, only Kim Dokja knows how to survive.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/omniscient_reader_cover_1787385836785.jpg',
    bannerUrl: `${PLACEHOLDER}/omniscient-banner/800/400`,
    genres: ['Action', 'Fantasy', 'Sci-Fi'],
    tags: ['Regression', 'System', 'Isekai'],
    ratingAvg: 4.8,
    ratingCount: 22100,
    viewCount: '1.0M',
    status: 'ongoing',
    chapterCount: 165,
  },
  {
    id: 'doom-breaker',
    title: 'Doom Breaker',
    author: 'Blue-Deep',
    studio: 'LINE Webtoon',
    synopsis: 'The last human warrior travels back in time to prevent the apocalypse and save mankind.',
    coverUrl: 'file:///Users/maywedadev/.gemini/antigravity-ide/brain/5f25984f-5b6b-468d-8024-789223596db3/doom_breaker_cover_1787385849885.jpg',
    bannerUrl: `${PLACEHOLDER}/doom-banner/800/400`,
    genres: ['Action', 'Fantasy'],
    tags: ['Regression', 'Swords', 'Level Up'],
    ratingAvg: 4.7,
    ratingCount: 13800,
    viewCount: '650K',
    status: 'ongoing',
    chapterCount: 140,
  },
];

export const hotSearchTags = [
  '#MURIM', '#ISEKAI', '#OTOME', '#REGRESSION',
  '#LEVEL UP', '#CYBERPUNK', '#VILLAINESS',
];

export const genreFilters = [
  'Action', 'Romance', 'Sci-Fi', 'Horror',
  'Fantasy', 'Comedy', 'Mystery', 'Slice of Life',
];

export const userProfile: UserProfile = {
  id: 'user-1',
  username: 'OTAKU_SENSEI',
  avatarUrl: `${PLACEHOLDER}/avatar/200/200`,
  tier: 'GOLD TIER',
  memberSince: '2022',
  isPremium: true,
  stats: {
    comicsRead: 142,
    readingTimeHours: 320,
    streakDays: 45,
  },
};

export const libraryItems: LibraryItem[] = [
  { seriesId: 'solo-leveling', currentChapter: 120, progress: 100, status: 'reading', isDownloaded: true, downloadedChapters: 120 },
  { seriesId: 'wind-breaker', currentChapter: 45, progress: 72, status: 'reading', isDownloaded: true, downloadedChapters: 45 },
  { seriesId: 'demonic-cultivation', currentChapter: 88, progress: 50, status: 'reading', isDownloaded: true, downloadedChapters: 88 },
  { seriesId: 'chainsaw-core', currentChapter: 10, progress: 30, status: 'reading', isDownloaded: true, downloadedChapters: 10 },
  { seriesId: 'spy-secret', currentChapter: 66, progress: 85, status: 'reading', isDownloaded: true, downloadedChapters: 66 },
  { seriesId: 'tower-power', currentChapter: 199, progress: 20, status: 'reading', isDownloaded: true, downloadedChapters: 199 },
];

export function getSeriesById(id: string): Series | undefined {
  return allComics.find((c) => c.id === id);
}

export function getChaptersForSeries(seriesId: string): Chapter[] {
  return chapters.filter((c) => c.seriesId === seriesId);
}

export function getReaderPages(seriesId: string, chapterNumber: number): { pages: { pageNumber: number; imageUrl: string; chapterId: string }[]; totalPages: number } {
  const series = allComics.find((c) => c.id === seriesId);
  const totalPages = 20 + Math.floor(Math.abs(hashCode(seriesId + chapterNumber)) % 15);
  const pages = Array.from({ length: totalPages }, (_, i) => ({
    pageNumber: i + 1,
    imageUrl: `${PLACEHOLDER}/${seriesId}-ch${chapterNumber}-p${i + 1}/800/1200`,
    chapterId: `${seriesId}-ch-${chapterNumber}`,
  }));
  return { pages, totalPages };
}

function hashCode(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}
