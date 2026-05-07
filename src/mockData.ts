import { VolleyballEvent, Post, User } from './types';

export const MOCK_EVENTS: VolleyballEvent[] = [
  {
    id: '1',
    type: 'game',
    title: 'Rachão de Domingo',
    location: { lat: -23.5505, lng: -46.6333, address: 'Parque Ibirapuera, SP' },
    startTime: '2026-03-26T14:00:00Z',
    playersCount: 8,
    maxPlayers: 12,
  },
  {
    id: '2',
    type: 'training',
    title: 'Treino de Fundamentos',
    location: { lat: -23.5615, lng: -46.6553, address: 'Avenida Paulista, SP' },
    startTime: '2026-03-26T18:30:00Z',
    playersCount: 4,
    maxPlayers: 10,
  },
  {
    id: '3',
    type: 'game',
    title: 'Vôlei de Praia Noturno',
    location: { lat: -23.5800, lng: -46.6100, address: 'Quadra de Areia, Vila Mariana' },
    startTime: '2026-03-26T20:00:00Z',
    playersCount: 2,
    maxPlayers: 4,
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'p1',
    userId: 'u1',
    userName: 'Carlos Silva',
    userAvatar: 'https://picsum.photos/seed/carlos/100/100',
    content: 'Hoje o treino foi pesado! Evoluindo no saque viagem. 🏐🔥',
    timestamp: '2026-03-26T09:00:00Z',
    likes: 12,
  },
  {
    id: 'p2',
    userId: 'u2',
    userName: 'Ana Oliveira',
    userAvatar: 'https://picsum.photos/seed/ana/100/100',
    content: 'Alguém afim de um vôlei de areia hoje à tarde no Ibirapuera?',
    timestamp: '2026-03-26T10:30:00Z',
    likes: 5,
  }
];

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Jonas G.', avatar: 'https://picsum.photos/seed/jonas/100/100', isFollowing: false, position: 'Líbero', friendsCount: 10 },
  { id: 'u2', name: 'Maria G.', avatar: 'https://picsum.photos/seed/maria/100/100', isFollowing: true, position: 'Levantadora', friendsCount: 25 },
  { id: 'u3', name: 'Carlos Silva', avatar: 'https://picsum.photos/seed/carlos/100/100', isFollowing: false, position: 'Ponteiro', friendsCount: 15 },
  { id: 'u4', name: 'Ana Oliveira', avatar: 'https://picsum.photos/seed/ana/100/100', isFollowing: true, position: 'Central', friendsCount: 30 },
];
