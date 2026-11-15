export interface Roommate {
  id: string;
  name: string;
  occupation: string;
  preferences: string[];
  avatarUrl?: string;
  score: number;
  connected: boolean;
}

