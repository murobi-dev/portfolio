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
  bio: 'Founder and designer with 5+ years building UI/UX for crypto and fintech products. Runs Vemura Studio end-to-end, from Figma design through shipped code, using AI as a core part of build process. Founding designer at Nomos Trade.',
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

export const work = [
  {
    id: 'nomos',
    name: 'Nomos Trade',
    period: '2025 - Present',
    summary:
      'Founding designer of a prediction market trading terminal. Where I shaped the brand’s identity from the ground up. Integrating Polymarket, Gemini and Kalshi.',
  },
  {
    id: 'vemura',
    name: 'Vemura Studio',
    period: '2025 - Present',
    summary:
      'A design studio serving multiple industries across platforms, including fintech, real estates, restaurants, beauty, fashion and more.',
  },
  {
    id: 'freelance',
    name: 'Freelance Work',
    period: '2020 - Present',
    summary:
      'Worked freelance across the crypto and fintech space, clients include Glint, RWA.wtf, Cypherpunk, VPNUS VPN, Today Social and more.',
  },
]

export const socials = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/ladslausmurobi' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/ladslausx' },
  { id: 'x', label: 'X', href: 'https://x.com/0xMurobi' },
]
