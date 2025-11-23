// 游戏数据配置
export interface Game {
  id: string
  name: string
  slug: string
  url: string
  thumbnail: string
  description: string
  features: string[]
  controls: {
    title: string
    description: string
  }[]
  tips: string[]
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme'
  tags: string[]
}

export const games: Game[] = [
  {
    id: 'bad-time-simulator',
    name: 'Bad Time Simulator',
    slug: 'bad-time-simulator',
    url: 'https://bad-time-simulator-compiled-eight.vercel.app/',
    thumbnail: '/images/bad-time-simulator.jpg',
    description: 'Bad Time Simulator is an intense browser-based recreation of the legendary Sans boss fight from Undertale. This game requires exceptional agility and control skills to beat Sans - one of gaming\'s most challenging final bosses.',
    features: [
      'Authentic Sans boss fight recreation',
      '24 unique attack patterns',
      'Multiple game modes',
      'Intense bullet hell gameplay',
      'Original Megalovania soundtrack'
    ],
    controls: [
      {
        title: '⬆️⬇️⬅️➡️ Arrow Keys',
        description: 'Move your soul (red heart) to dodge Sans\' deadly attacks'
      },
      {
        title: 'Z Key',
        description: 'Confirm selection / Attack'
      },
      {
        title: 'X Key',
        description: 'Cancel operation'
      },
      {
        title: 'C Key',
        description: 'Open menu'
      }
    ],
    tips: [
      'Stay calm and focus on pattern recognition',
      'Use minimal movements to dodge attacks',
      'Save healing items for critical moments',
      'Practice individual attack patterns in Practice Mode',
      'Watch for Sans\' attack telegraphs'
    ],
    difficulty: 'Extreme',
    tags: ['sans', 'undertale', 'boss fight', 'bullet hell', 'classic']
  },
  {
    id: 'bad-time-trio',
    name: 'Bad Time Trio',
    slug: 'bad-time-trio',
    url: 'https://lunianfu1986.github.io/bad-time-trio-simulator/',
    thumbnail: '/images/bad-time-trio.jpg',
    description: 'Bad Time Trio multiplies the challenge! Fight against three skeleton bosses simultaneously - Sans, Underswap Papyrus, and Storyshift Chara. Can you survive the coordinated assault from all three judges?',
    features: [
      'Fight 3 bosses at once',
      'Coordinated attack patterns',
      'Triple the challenge',
      'Unique character abilities',
      'Epic trio soundtrack'
    ],
    controls: [
      {
        title: '⬆️⬇️⬅️➡️ Arrow Keys',
        description: 'Move your soul to dodge attacks from all three bosses'
      },
      {
        title: 'Z Key',
        description: 'Confirm / Attack'
      },
      {
        title: 'X Key',
        description: 'Cancel'
      },
      {
        title: 'C Key',
        description: 'Menu'
      }
    ],
    tips: [
      'Track all three bosses simultaneously',
      'Learn each character\'s unique attack patterns',
      'Use corners strategically but carefully',
      'Focus on survival over aggressive play',
      'Watch for combination attacks'
    ],
    difficulty: 'Extreme',
    tags: ['trio', 'multi-boss', 'undertale', 'sans', 'papyrus', 'chara']
  },
  {
    id: 'fnf-undertale',
    name: 'FNF vs Undertale',
    slug: 'fnf-undertale',
    url: 'https://lunianfu1986.github.io/FNF-Undertale-Web/',
    thumbnail: '/images/fnf-undertale.jpg',
    description: 'Friday Night Funkin\' meets Undertale! Rap battle against Sans, Papyrus, and other beloved characters in this rhythm game crossover. Hit the notes to the beat and prove your musical skills!',
    features: [
      'Rhythm game mechanics',
      'Multiple Undertale characters',
      'Original songs and remixes',
      'Story mode progression',
      'Difficulty levels'
    ],
    controls: [
      {
        title: 'Arrow Keys',
        description: 'Hit notes when they reach the judgment line'
      },
      {
        title: 'WASD',
        description: 'Alternative control scheme'
      },
      {
        title: 'Enter',
        description: 'Confirm selection'
      },
      {
        title: 'ESC',
        description: 'Pause game'
      }
    ],
    tips: [
      'Watch the opponent\'s animations for timing',
      'Don\'t button mash - wait for the arrows',
      'Practice slower songs first',
      'Use headphones for better rhythm sync',
      'Keep your health bar up by hitting notes accurately'
    ],
    difficulty: 'Medium',
    tags: ['fnf', 'rhythm', 'music', 'undertale', 'rap battle']
  },
  {
    id: 'last-breath',
    name: 'Undertale Last Breath',
    slug: 'last-breath',
    url: 'https://mario1d240.github.io/undertale-last-breath-remake-bad-time-simulator/',
    thumbnail: '/images/last-breath.jpg',
    description: 'Experience the Last Breath AU where Sans refuses to give up! This emotional and challenging fight features multiple phases, each more intense than the last. Are you determined enough to reach the end?',
    features: [
      'Multi-phase epic battle',
      'Story-driven experience',
      'Unique Last Breath mechanics',
      'Emotional narrative',
      'Extended boss fight'
    ],
    controls: [
      {
        title: '⬆️⬇️⬅️➡️ Arrow Keys',
        description: 'Dodge increasingly complex attack patterns'
      },
      {
        title: 'Z Key',
        description: 'Confirm / Attack'
      },
      {
        title: 'X Key',
        description: 'Cancel'
      },
      {
        title: 'C Key',
        description: 'Menu'
      }
    ],
    tips: [
      'Prepare for multiple phases - it\'s a marathon',
      'Each phase has unique mechanics to learn',
      'Don\'t give up - the story is worth it',
      'Save healing items for later phases',
      'Pay attention to the dialogue for hints'
    ],
    difficulty: 'Extreme',
    tags: ['last breath', 'au', 'multi-phase', 'undertale', 'emotional']
  },
  {
    id: 'bullet-hell',
    name: 'Bullet Hell',
    slug: 'bullet-hell',
    url: 'https://lunianfu1986.github.io/bullet-hell/',
    thumbnail: '/images/bullet-hell.jpg',
    description: 'Pure bullet hell chaos! Test your dodging skills in this intense projectile-dodging game. Waves of bullets, lasers, and patterns will test your reflexes to their absolute limit.',
    features: [
      'Pure bullet hell gameplay',
      'Endless waves',
      'Progressive difficulty',
      'Score attack mode',
      'Minimalist design'
    ],
    controls: [
      {
        title: 'Arrow Keys',
        description: 'Move your character'
      },
      {
        title: 'Shift',
        description: 'Slow movement (focus mode)'
      },
      {
        title: 'Z',
        description: 'Shoot / Confirm'
      },
      {
        title: 'X',
        description: 'Bomb / Special'
      }
    ],
    tips: [
      'Use focus mode for precise dodging',
      'Watch for pattern gaps',
      'Stay near the bottom for better reaction time',
      'Don\'t be greedy - survival > score',
      'Learn to recognize common bullet patterns'
    ],
    difficulty: 'Hard',
    tags: ['bullet hell', 'arcade', 'survival', 'score attack']
  }
]

// 根据 slug 获取游戏
export function getGameBySlug(slug: string): Game | undefined {
  return games.find(game => game.slug === slug)
}

// 搜索游戏
export function searchGames(query: string): Game[] {
  const lowerQuery = query.toLowerCase().trim()
  if (!lowerQuery) return games
  
  return games.filter(game => 
    game.name.toLowerCase().includes(lowerQuery) ||
    game.description.toLowerCase().includes(lowerQuery) ||
    game.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  )
}

// 获取相关游戏（推荐）
export function getRelatedGames(currentGameId: string, limit: number = 4): Game[] {
  return games
    .filter(game => game.id !== currentGameId)
    .slice(0, limit)
}
