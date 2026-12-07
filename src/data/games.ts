export interface Game {
  id: string;
  title: string;
  /** One-line genre label shown above the title. */
  genre: string;
  description: string;
  /** Square store icon, under /public/games. */
  icon: string;
  /** Muted, looping 16:9 gameplay clip, under /public/games. */
  video: string;
  /** First frame shown before the clip loads, and instead of it under reduced motion. */
  poster: string;
  androidUrl: string;
  /** Short facts about the shipped game, shown as chips. */
  highlights: string[];
  tags: string[];
}

export const games: Game[] = [
  {
    id: 'arrow-unwind',
    title: 'Arrow Escape Puzzle: Unwind',
    genre: 'Arrow-escape puzzle',
    description:
      'Tap an arrow and it slides out the way its head points, but only if the path is clear. Boards grow from square to wide and tall, with a boss level every 10 levels. Every generated board is checked to be solvable, stars reward fewer mistakes, and a hint always points to a free arrow.',
    icon: '/games/arrow-unwind-icon.webp',
    video: '/games/arrow-unwind.mp4',
    poster: '/games/arrow-unwind-poster.webp',
    androidUrl:
      'https://play.google.com/store/apps/details?id=com.apposoft.arrow_escape_puzzle',
    highlights: ['Solvable-board check', 'Boss every 10 levels', 'Hints', 'Offline'],
    tags: ['Flutter', 'Flame', 'Level generation', 'Puzzle']
  },
  {
    id: 'blade-hit',
    title: 'Blade Hit: Knife Throw Arcade',
    genre: 'Hybrid-casual arcade',
    description:
      'Tap to throw a knife into a spinning target without touching a blade already stuck there. 200 stages across 8 worlds with faster spin patterns, 12 bosses that each spin their own way, 6 modes from Boss Rush to a 30-second Coin Blitz, and 10 unlockable blades with their own trails.',
    icon: '/games/blade-hit-icon.webp',
    video: '/games/blade-hit.mp4',
    poster: '/games/blade-hit-poster.webp',
    androidUrl:
      'https://play.google.com/store/apps/details?id=com.playarcade.bladehit',
    highlights: ['200 stages', '12 bosses', '6 game modes', 'Daily challenge'],
    tags: ['Flutter', 'Flame', 'Difficulty tuning', 'Arcade']
  },
  {
    id: 'pop-it',
    title: 'Pop It Fidget Toys: Antistress',
    genre: 'ASMR casual',
    description:
      'Glossy 3D silicone bubbles, rendered in Blender, with ASMR pop sounds and haptics on every press. 23 shapes, each with 5 levels and a rainbow boss board, random golden bubbles, combo rewards and 5 modes including Relax and a 30-second Time Rush.',
    icon: '/games/pop-it-icon.webp',
    video: '/games/pop-it.mp4',
    poster: '/games/pop-it-poster.webp',
    androidUrl: 'https://play.google.com/store/apps/details?id=com.apposoft.popit',
    highlights: ['23 shapes', 'Boss every 5 levels', '5 game modes', 'Haptics'],
    tags: ['Flutter', 'Flame', 'Blender', 'Casual']
  },
  {
    id: 'word-bazaar',
    title: 'Word Bazaar: Word Puzzle',
    genre: 'Word puzzle',
    description:
      'Swipe across a letter wheel to spell words and fill the crossword above it. 500 hand-built levels on a progress map, bonus words that pay out coins, hints and shuffle, a word-meaning card, plus a daily spin and daily rewards for retention.',
    icon: '/games/word-bazaar-icon.webp',
    video: '/games/word-bazaar.mp4',
    poster: '/games/word-bazaar-poster.webp',
    androidUrl:
      'https://play.google.com/store/apps/details?id=com.apposoft.wordbazaar',
    highlights: ['500 levels', 'Level map', 'Daily spin', 'Rewarded ads'],
    tags: ['Flutter', 'Flame', 'Level design', 'LiveOps']
  }
];
