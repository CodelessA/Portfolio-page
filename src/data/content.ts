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
  tech?: string
  details: { label: string; value: string }[]
  image: string
  video?: string
  gallery: ShotGroup[]
}

// A screenshot in public/media/<game>/ with its small `-thumb` version
const shot =
  (game: string) =>
  (file: string, alt: string): Shot => ({
    src: `/media/${game}/${file}.webp`,
    thumb: `/media/${game}/${file}-thumb.webp`,
    alt,
  })

const slugger = shot('slugger')
const terminal = shot('terminal')

export const profile = {
  name: 'August A.',
  role: 'Game developer',
  headline: 'Building game worlds in Unity.',
  intro:
    'In my games I aim for a good atmosphere or enjoyable gameplay, ideally both at once. My ambition is to make a game that tells one story really well.',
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
    title: 'Slugger Arena Shooter',
    status: 'In development',
    genre: 'Low-poly arena FPS',
    tagline:
      'A fast, goofy arena shooter where every map is its own little world, with its own enemies and its own boss.',
    description:
      "Fight combat pigeons in a backyard, toy soldiers on a bedroom floor and trench rats in No Man's Land. Slugger Arena Shooter is a fast first-person arena shooter with hand-themed maps, wave-based fights and bosses that have no business being this angry. Earn cash, buy bigger guns, build your character and go again.",
    about:
      'Slugger Arena Shooter is a low-poly arena FPS made in Unity 6 (URP). It features themed arenas, each with its own enemies and boss fight, a weapon shop, a perk tree and permanent bonuses for beating arenas.',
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
    title: 'Terminal',
    status: 'In development',
    genre: 'Narrative exploration',
    tagline:
      'Terminal is a narrative exploration game with deduction puzzles, set in an abandoned, snowbound world where machines keep carrying out orders that stopped making sense long ago.',
    description:
      'You play a mechanic flown in to repair yet another robot on behalf of an AI system. The job ends in an attack, and he starts to see that something is very wrong: there are no people anywhere.',
    about:
      'This is not a shooter. Combat is rare, ammunition is scarce, and your real tools are a laptop, observation and connecting the clues. The game does not hand you all the answers.',
    tech: 'Tech: Unity 6 (URP), a "doomer / lo-fi 3D" look: low-poly, heavy fog, sodium street lamps and a custom full-screen shader (posterization, dithering, film grain). Work in progress.',
    details: [
      { label: 'Engine', value: 'Unity 6 (URP)' },
      { label: 'Genre', value: 'Narrative exploration' },
      { label: 'Art style', value: 'Doomer / lo-fi 3D' },
    ],
    image: '/media/terminal/menu.webp',
    video: '/media/terminal/intro.mp4',
    gallery: [
      {
        shots: [
          terminal('menu', 'Main menu: an old computer on a desk by a window on a snowy night'),
          terminal('station','A snowbound railway station with a locomotive under a street lamp'),
          terminal('robot', 'A broken robot slumped against a lamp post in the snow'),
        ],
      },
    ],
  },
]

export const webProjects = [
  {
    title: 'Simple Calculator',
    description:
      'A calculator I first wrote entirely on my own and later polished with AI. The idea: make even harder calculations easy.',
    image: 'https://github.com/CodelessA/CSS-HTML.JS/blob/main/ProfessionalCalc.png?raw=true',
    demo: 'https://codelessa.github.io/CSS-HTML.JS/',
    code: 'https://github.com/CodelessA/CSS-HTML.JS',
  },
  {
    title: 'Retro Snake Game',
    description:
      'My take on the classic Snake, based on a freeCodeCamp tutorial. freeCodeCamp is where I learned web development.',
    image: 'https://github.com/CodelessA/Snake-game/blob/main/SnakePng.png?raw=true',
    demo: 'https://codelessa.github.io/Snake-game/',
    code: 'https://github.com/CodelessA/Snake-game',
  },
]

export const about = {
  paragraphs: [
    'I studied finance and accounting. I got interested in Unity and game development at 16, and learned C# and the Unity editor to pursue it. I also taught myself web development as a hobby. Right now I am working on a game called Slugger Arena Shooter.',
    'For my current game I use Unity and Blender in an agentic AI setup, which speeds up writing code and modelling objects from concepts. I usually create the concept art with AI as well, based on my own descriptions and sketches.',
  ],
  skills: ['Unity', 'C#', 'Blender', 'Game design', 'Photoshop', 'HTML, CSS, JavaScript'],
}
