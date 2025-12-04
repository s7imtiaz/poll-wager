export const MOCK_USER = {
  id: 'u1',
  name: 'Alex Rivera',
  handle: '@arivera',
  avatar: 'https://i.pravatar.cc/150?u=u1',
  balance: 1000,
};

export const MOCK_POLLS = [
  {
    id: 'p1',
    creator: {
      name: 'Sarah Chen',
      handle: '@schen_dev',
      avatar: 'https://i.pravatar.cc/150?u=schen',
    },
    question: 'Will Bitcoin hit $100k by the end of 2024?',
    createdAt: '2h ago',
    endsAt: 'Dec 31, 2024',
    totalPool: 5000,
    options: [
      { id: 'o1', text: 'Yes', votes: 120, odds: 2.5 },
      { id: 'o2', text: 'No', votes: 85, odds: 1.8 },
    ],
  },
  {
    id: 'p2',
    creator: {
      name: 'Tech Daily',
      handle: '@techdaily',
      avatar: 'https://i.pravatar.cc/150?u=tech',
    },
    question: 'Which framework will be most popular in 2025?',
    createdAt: '4h ago',
    endsAt: 'Jan 1, 2025',
    totalPool: 3200,
    options: [
      { id: 'o1', text: 'React', votes: 300, odds: 1.5 },
      { id: 'o2', text: 'Vue', votes: 150, odds: 3.0 },
      { id: 'o3', text: 'Svelte', votes: 100, odds: 4.5 },
      { id: 'o4', text: 'Angular', votes: 50, odds: 8.0 },
    ],
  },
];
