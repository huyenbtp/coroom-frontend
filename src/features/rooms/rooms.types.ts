export interface Room {
  id: string;
  title: string;
  price: number;
  area: number;
  district: string;
  city: string;
  cover: string;
  createdAt: string;
  landlordName: string;
  landlordAvatarUrl?: string;
  saved: boolean;
}

