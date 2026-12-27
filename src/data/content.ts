// All texts and media of the page live here.
// Media files go to public/media/ and are referenced as '/media/name.webp'.
// To add a video, put the file in public/media/ and set `video: '/media/name.mp4'`.
// The image is then used as its poster.

export interface Shot {
  src: string
  alt: string
}

export interface Game {
  title: string
  status: string
  genre: string
  description: string
  details: { label: string; value: string }[]
  image: string
  video?: string
  gallery: Shot[]
}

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
      { src: '/media/game1-shot1.webp', alt: 'Character standing in a night-time courtyard' },
      { src: '/media/game1-shot2.webp', alt: 'Retro terminal listing enemy types' },
      { src: '/media/game1-shot3.webp', alt: 'Model of a run-down station building' },
    ],
  },
  {
    title: 'Project Slugger',
    status: 'In development',
    genre: 'FPS',
    description:
      'Placeholder: what the game is about, what the player does and what makes it different. Three sentences are enough.',
    details: [
      { label: 'Engine', value: 'Unity, C#' },
      { label: 'My role', value: 'Placeholder' },
      { label: 'Platform', value: 'Placeholder' },
    ],
    image: '/media/game2-cover.webp',
    video: '',
    gallery: [
      { src: '/media/game2-shot1.webp', alt: 'Arena selection map' },
      { src: '/media/game2-shot2.webp', alt: 'Inventory screen in a wooden shelter' },
      { src: '/media/game2-shot3.webp', alt: 'Low-poly penguin holding dynamite' },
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
