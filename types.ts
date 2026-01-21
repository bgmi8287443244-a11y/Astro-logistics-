
export enum Page {
  Home = 'home',
  Horoscope = 'horoscope',
  Consultation = 'consultation',
  Palmistry = 'palmistry',
  Kundli = 'kundli',
  Chat = 'chat'
}

export interface ZodiacSign {
  name: string;
  dateRange: string;
  element: string;
  icon: string;
}

export interface Astrologer {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  price: number;
  image: string;
  status: 'online' | 'busy' | 'offline';
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}
