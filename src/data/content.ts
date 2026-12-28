// All texts and media of the page live here.
// Media files go to public/media/ and are referenced as '/media/name.webp'.
// To add a video, put the file in public/media/ and set `video: '/media/name.mp4'`.
// The image is then used as its poster.

export interface Shot {
  src: string
  alt: string
  thumb?: string // smaller file for the grid; `src` is used when missing
}

export interface ShotGroup {
  name?: string // shown as a switch button when a game has more than one group
  shots: Shot[]
}

export interface Game {
  title: string
  status: string
  genre: string
  tagline?: string
  description: string
  about?: string
  details: { label: string; value: string }[]
  image: string
  video?: string
  gallery: ShotGroup[]
}

const slugger = (file: string, alt: string): Shot => ({
  src: `/media/slugger/${file}.webp`,
  thumb: `/media/slugger/${file}-thumb.webp`,
  alt,
})

export const profile = {
  name: 'August A.',
  role: 'Game developer',
  headline: 'Building game worlds in Unity.',
  intro:
    'Placeholder: one or two sentences about the games you make and what you care about when making them.',
  email: 'console.writelineaug@gmail.com',
  location: 'Bolesławiec, Poland',
  formAction: 'https://formspree.io/f/mpwyrjoq',
  links: [
    { label: 'GitHub', href: 'https://github.com/CodelessA' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100094445125244' },
  ],
}

export const hero: { image: string; video?: string } = {
  image: '/media/hero-poster.webp',
  video: '',
}

export const games: Game[] = [
  {
    title: 'Project Slugger',
    status: 'In development',
    genre: 'Low-poly arena FPS',
    tagline:
      'A fast, goofy arena shooter where every map is its own little world, with its own enemies and its own boss.',
    description:
      "Fight combat pigeons in a backyard, toy soldiers on a bedroom floor and trench rats in No Man's Land. Project Slugger is a fast first-person arena shooter with hand-themed maps, wave-based fights and bosses that have no business being this angry. Earn cash, buy bigger guns, build your character and go again.",
    about:
      'Project Slugger is a low-poly arena FPS made in Unity 6 (URP). It features themed arenas, each with its own enemies and boss fight, a weapon shop, a perk tree and permanent bonuses for beating arenas.',
    details: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Genre', value: 'Arena FPS' },
      { label: 'Art style', value: 'Low-poly' },
    ],
    image: '/media/slugger/yard-goose.webp',
    video: '/media/slugger/gameplay.mp4',
    gallery: [
      {
        name: 'Yard',
        shots: [
          slugger('yard-goose', 'Yard: the goose boss spreading its wings'),
          slugger('yard-gang', 'Yard: the goose, pigeons and an explosive barrel'),
          slugger('yard-view', 'Yard: the whole backyard arena'),
        ],
      },
      {
        name: 'Farm',
        shots: [
          slugger('farm-rooster', 'Farm: the rooster boss in front of the barn'),
          slugger('farm-sheep', 'Farm: sheep near the barn'),
          slugger('farm-view', 'Farm: the whole farm arena'),
        ],
      },
      {
        name: 'Toy Room',
        shots: [
          slugger('toyroom-teddy', 'Toy Room: the giant teddy bear and toy soldiers'),
          slugger('toyroom-army', 'Toy Room: toy soldiers and a toy tank'),
          slugger('toyroom-view', 'Toy Room: the whole bedroom floor arena'),
        ],
      },
      {
        name: 'Beaver Creek',
        shots: [
          slugger('creek-foreman', 'Beaver Creek: beaver, mushroom and stumps by a log loader'),
          slugger('creek-gang', 'Beaver Creek: enemies and a duck in flight'),
          slugger('creek-view', 'Beaver Creek: the river and the bridge'),
        ],
      },
      {
        name: "No Man's Land",
        shots: [
          slugger('trench-bigwheel', "No Man's Land: the Big Wheel war machine"),
          slugger('trench-rats', "No Man's Land: trench rats and a biplane"),
          slugger('trench-view', "No Man's Land: ruins above the trenches"),
        ],
      },
      {
        name: 'Winter Night',
        shots: [
          slugger('winter-santa', 'Winter Night: Santa and penguins by the Christmas tree'),
          slugger('winter-sleigh', 'Winter Night: the sleigh flying past the tree'),
          slugger('winter-view', 'Winter Night: the village under the northern lights'),
        ],
      },
    ],
  },
  {
    title: 'Game Title',
    status: 'In development',
    genre: 'Placeholder genre',
    description:
      'Placeholder: what the game is about, what the player does and what makes it different. Three sentences are enough.',
    details: [
      { label: 'Engine', value: 'Unity, C#' },
      { label: 'My role', value: 'Placeholder' },
      { label: 'Platform', value: 'Placeholder' },
    ],
    image: '/media/game1-cover.webp',
    video: '',
    gallery: [
      {
        shots: [
          { src: '/media/game1-shot1.webp', alt: 'Character standing in a night-time courtyard' },
          { src: '/media/game1-shot2.webp', alt: 'Retro terminal listing enemy types' },
          { src: '/media/game1-shot3.webp', alt: 'Model of a run-down station building' },
        ],
      },
    ],
  },
]

export const conceptArt: Shot[] = [
  { src: '/media/art-vortex.webp', alt: 'Concept sheet: HR-Boss Vortex' },
  { src: '/media/art-wolf.webp', alt: 'Concept sheet: mechanical wolf' },
  { src: '/media/art-tracked.webp', alt: 'Concept sheet: tracked robot' },
  { src: '/media/art-heavy.webp', alt: 'Concept sheet: humanoid heavy robot' },
  { src: '/media/art-tank.webp', alt: 'Concept sheet: main battle tank' },
  { src: '/media/art-terminal.webp', alt: 'Concept sheet: retro terminal' },
]

export const webProjects = [
  {
    title: 'Professional Calculator',
    description: 'Calculator built with HTML, CSS and JavaScript.',
    image: 'https://github.com/CodelessA/CSS-HTML.JS/blob/main/ProfessionalCalc.png?raw=true',
    demo: 'https://codelessa.github.io/CSS-HTML.JS/',
    code: 'https://github.com/CodelessA/CSS-HTML.JS',
  },
  {
    title: 'Retro Snake Game',
    description: 'My take on the classic Snake, built with HTML, CSS and JavaScript.',
    image: 'https://github.com/CodelessA/Snake-game/blob/main/SnakePng.png?raw=true',
    demo: 'https://codelessa.github.io/Snake-game/',
    code: 'https://github.com/CodelessA/Snake-game',
  },
]

export const about = {
  paragraphs: [
    'Placeholder: who you are, how you got into making games and what you are working on now.',
    'Placeholder: how you work, for example how you use AI tools, and what you do outside of gamedev.',
  ],
  skills: ['Unity', 'C#', 'Game design', 'Photoshop', 'HTML, CSS, JavaScript'],
}
