export interface User {
  id: string;
  name: string;
  avatar: string;
  isFollowing: boolean;
  position?: string;
  friendsCount?: number;
}

export interface VolleyballEvent {
  id: string;
  type: 'game' | 'training';
  title: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  startTime: string;
  playersCount: number;
  maxPlayers: number;
}

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: string;
  likes: number;
}

export interface SearchHistoryItem {
  id: string;
  query: string;
  timestamp: string;
}
