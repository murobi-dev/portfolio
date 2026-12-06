// Every piece of copy and every outbound link lives here, so the layout files
// stay pure presentation. Swap the placeholder handles below for the real ones.

export const profile = {
  name: 'Ladslaus',
  email: 'ladslausmurobi@gmail.com',
  // Rendered as inline segments. `keep` blocks a line break inside a segment,
  // so narrow screens never strand "AI-" alone at the end of a line.
  headline: [
    { text: 'Hey, I’m Ladslaus - I’m an ' },
    { text: 'AI-Native', keep: true },
    { text: ' Product Designer & Developer.' },
  ],
  bio: 'Designer with 5+ years building UI/UX and motion for crypto and fintech products, from Figma design through shipped code, using AI as a core part of the build process. Creative director at Nomos Trade.',
  available: true,
}

// "Chat with me" opens the mail client. Point this at Cal.com, Telegram or
// anything else by changing the one value.
export const contactHref = `mailto:${profile.email}`

export const stack = [
  { id: 'figma', label: 'Figma', href: 'https://figma.com' },
  { id: 'supabase', label: 'Supabase', href: 'https://supabase.com' },
  { id: 'react', label: 'React', href: 'https://react.dev' },
  { id: 'claude', label: 'Claude', href: 'https://claude.com' },
]

// Newest first. Keep each summary to two lines at the 480px measure.
export const work = [
  {
    id: 'nomos',
    href: 'https://nomos.trade',
    name: 'Nomos Trade',
    period: '2025 - Present',
    summary:
      'Creative director of a prediction market trading terminal integrating Polymarket, Gemini and Kalshi. I shaped the brand, from the product to its motion films.',
  },
  {
    id: 'fundingpredicts',
    href: 'https://fundingpredicts.com',
    name: 'Funding Predicts',
    period: 'Aug - Sep 2026',
    summary:
      'Partner in a funded-trader program for prediction markets, where traders pass a challenge on Polymarket prices, then trade with the firm’s capital.',
  },
  {
    id: 'rwa',
    href: 'https://rwa.wtf',
    name: 'RWA.wtf',
    period: 'Jul 2026',
    summary:
      'Worked on the frontend design of RWA.wtf, a perpetuals trading terminal where traders go long or short on real-world assets.',
  },
  {
    id: 'cypherpunk',
    href: 'https://cypherpunk.com',
    name: 'Cypherpunk',
    period: 'Jun 2026',
    summary:
      'Designed the website for Cypherpunk Technologies, a Nasdaq-listed company building its treasury and privacy tech around Zcash.',
  },
  {
    id: 'freelance',
    href: 'https://www.figma.com/design/2vpMHvucfgrpu7K6yvizWc/Muro-s-Portfolio',
    name: 'Freelance Work',
    period: '2020 - Present',
    summary:
      'Worked freelance across the crypto and fintech space, clients include Glint, VPNUS VPN, Today Social and more.',
  },
]

// Films live in public/motion as 720p H.264 with the moov atom up front, so they
// start playing before the whole file arrives.
export const motion = {
  title: 'Recent motion work',
  description:
    'Short brand films I designed and animated for Nomos, from the app teaser to the launch of its community channels.',
  videos: [
    {
      id: 'nomos-app-teaser',
      title: 'Nomos app teaser',
      duration: '0:23',
      src: '/motion/nomos-app-teaser.mp4',
      poster: '/motion/nomos-app-teaser.jpg',
    },
    {
      id: 'nomos-channels',
      title: 'Nomos community channels',
      duration: '0:12',
      src: '/motion/nomos-channels.mp4',
      poster: '/motion/nomos-channels.jpg',
    },
  ],
}

export const socials = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ladslausmurobi' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/ladslausx' },
  { id: 'x', label: 'X', href: 'https://x.com/0xMurobi' },
]
