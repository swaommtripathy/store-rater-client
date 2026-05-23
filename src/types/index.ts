export type UserRole = 'admin' | 'user' | 'store_owner';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'store_owner' | 'user';
}

export interface Store {
  ratings: any;
  id: number;
  name: string;
  address: string;
  city: string;
  state: string;
  averageRating: number;
}

export interface Rating {
  id: number;
  rating: number; // 1-5
  userId: number;
  storeId: number;
}