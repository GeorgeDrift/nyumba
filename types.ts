export type UserRole = 'client' | 'landowner';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface House {
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl: string;
  type: 'sale' | 'rent';
  featured?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}
