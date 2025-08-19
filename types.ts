

export interface User {
  name: string;
  avatarUrl: string;
  isSubscribed: boolean;
  email: string;
  demographics?: {
    country: string;
    birthYear: number;
  };
  favoriteGames?: string[];
  favoriteTeams?: string[];
}

export enum TournamentStatus {
  UPCOMING = 'Upcoming',
  LIVE = 'Live',
  COMPLETED = 'Completed',
}

export interface Tournament {
  id: string;
  name: string;
  game: string;
  gameCoverUrl: string;
  prizePool: number;
  participants: number;
  maxParticipants: number;
  startDate: string;
  status: TournamentStatus;
}

export enum InventoryCategory {
  DRINK = 'Drink',
  SNACK = 'Snack',
  MEAL = 'Meal',
  MERCH = 'Merchandise',
  GAMETIME = 'Game Time',
}

export interface InventoryItem {
  id: string;
  name:string;
  category: InventoryCategory;
  price: number;
  stock: number | 'N/A';
  imageUrl: string;
}

export interface CartItem {
    item: InventoryItem;
    quantity: number;
}

export enum TaskStatus {
    TODO = 'To Do',
    IN_PROGRESS = 'In Progress',
    DONE = 'Done',
}

export interface ProjectTask {
    id: string;
    title: string;
    description: string;
    status: TaskStatus;
    assignee: { name: string, avatarUrl: string };
    dueDate: string;
}

export interface NewsArticle {
    id: string;
    title: string;
    source: string;
    publishedAt: string;
    imageUrl: string;
    category: 'eSports' | 'Sports';
    game?: string; // e.g., 'Valorant', 'Cricket'
}

export interface LeaderboardEntry {
    rank: number;
    player: {
        name: string;
        avatarUrl: string;
    };
    points: number;
    country: string;
}

export interface Game {
    id: string;
    name: string;
    imageUrl: string;
}

export interface Sponsor {
    id: string;
    name: string;
    logoUrl: string;
    description: string;
    tier: 'Platinum' | 'Gold' | 'Silver';
}