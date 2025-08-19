

import { Tournament, TournamentStatus, InventoryItem, InventoryCategory, ProjectTask, TaskStatus, User, NewsArticle, LeaderboardEntry, Game, Sponsor } from '../types';

const mockUser: User = {
    name: 'Alex "Cypher" Ray',
    avatarUrl: 'https://picsum.photos/seed/user-avatar/100/100',
    isSubscribed: true,
    email: 'alex.ray@example.com',
    demographics: { country: 'USA', birthYear: 1998 },
    favoriteGames: ['Valorant', 'Apex Legends'],
    favoriteTeams: ['Sentinels', 'T1'],
};

const tournaments: Tournament[] = [
  { id: '1', name: 'Valorant Champions Tour: Stage 3', game: 'Valorant', gameCoverUrl: 'https://picsum.photos/seed/valorant/400/225', prizePool: 250000, participants: 12, maxParticipants: 16, startDate: '2024-08-15', status: TournamentStatus.UPCOMING },
  { id: '2', name: 'Apex Legends Global Series', game: 'Apex Legends', gameCoverUrl: 'https://picsum.photos/seed/apex/400/225', prizePool: 500000, participants: 20, maxParticipants: 20, startDate: '2024-07-20', status: TournamentStatus.LIVE },
  { id: '3', name: 'League of Legends: Summer Split Finals', game: 'League of Legends', gameCoverUrl: 'https://picsum.photos/seed/lol/400/225', prizePool: 100000, participants: 8, maxParticipants: 8, startDate: '2024-06-30', status: TournamentStatus.COMPLETED },
  { id: '4', name: 'Rocket League Championship Series', game: 'Rocket League', gameCoverUrl: 'https://picsum.photos/seed/rl/400/225', prizePool: 75000, participants: 32, maxParticipants: 32, startDate: '2024-08-22', status: TournamentStatus.UPCOMING },
];

const inventory: InventoryItem[] = [
    { id: 'i1', name: 'Energy Drink', category: InventoryCategory.DRINK, price: 3.50, stock: 150, imageUrl: 'https://picsum.photos/seed/energydrink/200/200' },
    { id: 'i2', name: 'Gamer Fuel Soda', category: InventoryCategory.DRINK, price: 2.75, stock: 200, imageUrl: 'https://picsum.photos/seed/soda/200/200' },
    { id: 'i3', name: 'Chips', category: InventoryCategory.SNACK, price: 2.00, stock: 80, imageUrl: 'https://picsum.photos/seed/chips/200/200' },
    { id: 'i4', name: 'Pro Gamer Burger', category: InventoryCategory.MEAL, price: 12.50, stock: 40, imageUrl: 'https://picsum.photos/seed/burger/200/200' },
    { id: 'i5', name: 'MAJH Events Hoodie', category: InventoryCategory.MERCH, price: 45.00, stock: 25, imageUrl: 'https://picsum.photos/seed/hoodie/200/200' },
    { id: 'i6', name: '1 Hour PC Time', category: InventoryCategory.GAMETIME, price: 5.00, stock: 'N/A', imageUrl: 'https://picsum.photos/seed/pc/200/200' },
    { id: 'i7', name: '5 Hour PC Time Bundle', category: InventoryCategory.GAMETIME, price: 20.00, stock: 'N/A', imageUrl: 'https://picsum.photos/seed/pc-bundle/200/200' },
    { id: 'i8', name: 'Pizza Slice', category: InventoryCategory.MEAL, price: 4.00, stock: 50, imageUrl: 'https://picsum.photos/seed/pizza/200/200' },
];

const projects: ProjectTask[] = [
    { id: 'p1', title: 'Plan Q4 Marketing Campaign', description: 'Draft social media posts and ad copy.', status: TaskStatus.TODO, assignee: { name: 'Sarah', avatarUrl: 'https://picsum.photos/seed/sarah/100/100' }, dueDate: '2024-09-01' },
    { id: 'p2', title: 'Finalize Summer Split Prize Distribution', description: 'Confirm with all winning teams and process payments.', status: TaskStatus.IN_PROGRESS, assignee: { name: 'Mike', avatarUrl: 'https://picsum.photos/seed/mike/100/100' }, dueDate: '2024-07-30' },
    { id: 'p3', title: 'Update Cafe Menu with new items', description: 'Add new burger and drink options to the POS system.', status: TaskStatus.IN_PROGRESS, assignee: { name: 'Chloe', avatarUrl: 'https://picsum.photos/seed/chloe/100/100' }, dueDate: '2024-08-05' },
    { id: 'p4', title: 'Setup new streaming equipment', description: 'Install new cameras and capture cards in the streaming booth.', status: TaskStatus.DONE, assignee: { name: 'David', avatarUrl: 'https://picsum.photos/seed/david/100/100' }, dueDate: '2024-07-15' },
    { id: 'p5', title: 'Design assets for Valorant tournament', description: 'Create overlays, banners, and social media graphics.', status: TaskStatus.TODO, assignee: { name: 'Emily', avatarUrl: 'https://picsum.photos/seed/emily/100/100' }, dueDate: '2024-08-10' },
];

const news: NewsArticle[] = [
    { id: 'n1', title: 'Sentinels win VCT Masters with a stunning comeback', source: 'eSports Insider', publishedAt: '2 hours ago', imageUrl: 'https://picsum.photos/seed/news1/400/200', category: 'eSports', game: 'Valorant' },
    { id: 'n2', 'title': 'Lakers clinch playoff spot in final season game', source: 'Sports Weekly', publishedAt: '5 hours ago', imageUrl: 'https://picsum.photos/seed/news2/400/200', category: 'Sports', game: 'Basketball' },
    { id: 'n3', 'title': 'CS:GO Major breaks viewership records', source: 'HLTV', publishedAt: '1 day ago', imageUrl: 'https://picsum.photos/seed/news3/400/200', category: 'eSports', game: 'CS:GO' },
    { id: 'n4', 'title': 'India vs. Australia: Cricket World Cup final preview', source: 'CricInfo', publishedAt: '2 days ago', imageUrl: 'https://picsum.photos/seed/news4/400/200', category: 'Sports', game: 'Cricket' },
    { id: 'n5', 'title': 'T1 dominates LCK finals, heads to Worlds as first seed', source: 'Korizon Esports', publishedAt: '3 days ago', imageUrl: 'https://picsum.photos/seed/news5/400/200', category: 'eSports', game: 'League of Legends' },
];

const leaderboard: LeaderboardEntry[] = [
    { rank: 1, player: { name: 'TenZ', avatarUrl: 'https://picsum.photos/seed/tenz/50/50' }, points: 15400, country: 'CA' },
    { rank: 2, player: { name: 's1mple', avatarUrl: 'https://picsum.photos/seed/s1mple/50/50' }, points: 14950, country: 'UA' },
    { rank: 3, player: { name: 'Faker', avatarUrl: 'https://picsum.photos/seed/faker/50/50' }, points: 14800, country: 'KR' },
    { rank: 4, player: { name: 'Bugha', avatarUrl: 'https://picsum.photos/seed/bugha/50/50' }, points: 14200, country: 'US' },
    { rank: 5, player: { name: 'Cypher', avatarUrl: 'https://picsum.photos/seed/user-avatar/50/50' }, points: 13900, country: 'US' },
];

const games: Game[] = [
    { id: 'g1', name: 'Valorant', imageUrl: 'https://picsum.photos/seed/valorant-game/200/280' },
    { id: 'g2', name: 'League of Legends', imageUrl: 'https://picsum.photos/seed/lol-game/200/280' },
    { id: 'g3', name: 'Apex Legends', imageUrl: 'https://picsum.photos/seed/apex-game/200/280' },
    { id: 'g4', name: 'CS:GO', imageUrl: 'https://picsum.photos/seed/csgo-game/200/280' },
    { id: 'g5', name: 'Fortnite', imageUrl: 'https://picsum.photos/seed/fortnite-game/200/280' },
];

const sponsors: Sponsor[] = [
    { id: 'sp1', name: 'Logitech G', logoUrl: 'https://picsum.photos/seed/logitech/200/100', description: 'Powering our players with top-tier gaming peripherals.', tier: 'Platinum' },
    { id: 'sp2', name: 'Red Bull', logoUrl: 'https://picsum.photos/seed/redbull/200/100', description: 'Giving our events and players wings.', tier: 'Gold' },
    { id: 'sp3', name: 'Secretlab', logoUrl: 'https://picsum.photos/seed/secretlab/200/100', description: 'The official gaming chair partner for ultimate comfort.', tier: 'Gold' },
    { id: 'sp4', name: 'ViewSonic', logoUrl: 'https://picsum.photos/seed/viewsonic/200/100', description: 'Providing crystal-clear, high-refresh rate monitors for our tournaments.', tier: 'Silver' },
];

const mockApi = {
  login: (email: string, pass: string): Promise<User> => new Promise(resolve => setTimeout(() => resolve(mockUser), 500)),
  fetchTournaments: (): Promise<Tournament[]> => new Promise(resolve => setTimeout(() => resolve(tournaments), 500)),
  fetchInventory: (): Promise<InventoryItem[]> => new Promise(resolve => setTimeout(() => resolve(inventory), 500)),
  fetchProjectTasks: (): Promise<ProjectTask[]> => new Promise(resolve => setTimeout(() => resolve(projects), 500)),
  fetchNews: (): Promise<NewsArticle[]> => new Promise(resolve => setTimeout(() => resolve(news), 500)),
  fetchLeaderboard: (): Promise<LeaderboardEntry[]> => new Promise(resolve => setTimeout(() => resolve(leaderboard), 500)),
  fetchGames: (): Promise<Game[]> => new Promise(resolve => setTimeout(() => resolve(games), 500)),
  fetchSponsors: (): Promise<Sponsor[]> => new Promise(resolve => setTimeout(() => resolve(sponsors), 500)),
};

export default mockApi;