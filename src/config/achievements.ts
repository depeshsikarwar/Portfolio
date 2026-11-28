import type { AchievementHighlight, CompetitivePlatform } from '@/types/portfolio';

export const ACHIEVEMENTS: AchievementHighlight[] = [
  {
    id: 'icpc-regionalist',
    title: 'ICPC REGIONALIST',
    badge: 'Competitive Programming',
    subtitle: 'International Collegiate Programming Contest',
    description:
      'Earned ICPC Regionalist recognition through algorithmic problem solving in C++ under timed contest constraints.',
    prominent: true,
  },
  {
    id: 'sih-2026',
    title: 'Smart India Hackathon 2026',
    badge: 'Internal Selection Round',
    subtitle: 'Team NIRIKSHAN',
    description:
      'Participated in the Smart India Hackathon 2026 internal selection round with Team NIRIKSHAN.',
    organization: 'Hi-Tech Institute of Engineering and Technology, Ghaziabad',
    team: 'Team NIRIKSHAN',
    prominent: false,
  },
];

export const COMPETITIVE_FOCUS = [
  'C++ Algorithmic Implementation',
  'Data Structures & Algorithms',
  'Graph, DP & Greedy Problem Solving',
  'Timed Contest Execution',
];

// Leave url and handle blank until verified profile links are provided
export const COMPETITIVE_PLATFORMS: CompetitivePlatform[] = [
  { name: 'Codeforces', url: '', handle: '' },
  { name: 'CodeChef', url: '', handle: '' },
  { name: 'LeetCode', url: '', handle: '' },
];
