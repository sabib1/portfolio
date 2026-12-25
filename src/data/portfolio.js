export const defaultProfile = {
  name: 'Sabib Sarkar',
  role: 'Full-stack engineer & creative thinker',
  location: 'India',
  intro: 'I turn complex problems into simple, thoughtful digital experiences. From the first pixel to the last line of code.',
  about: 'I’m Sabib, a full-stack engineer who cares as much about how things feel as how they work. I connect thoughtful design with solid engineering to build products that make a difference.',
  availability: 'Available for select projects',
};

export const projects = [
  {
    id: 'auramenu', number: '01', name: 'AuraMenu', type: 'Restaurant platform', category: 'Hospitality',
    tagline: 'Good food. Great digital experiences.',
    description: 'A considered restaurant workspace for digital menus, QR codes, and a better guest experience.',
    image: `${process.env.PUBLIC_URL}/assets/auramenu.png`,
    imageAlt: 'AuraMenu restaurant dashboard showing menu management, QR scans, table activity, and guest engagement analytics',
    tags: ['Digital menus', 'QR codes', 'Restaurant management'],
    challenge: 'Give restaurant teams one clear place to manage their menus, tables, and guest-facing services, without losing sight of the people they host.',
    solution: 'A focused dashboard brings menu management, table QR codes, orders, and service requests together. Clear engagement metrics make menu views and QR activity easy to understand.',
    features: ['Digital menu and QR-code management', 'Tables, orders, and service requests', 'Guest engagement overview'],
    liveUrl: 'https://auramenu.in',
  },
  {
    id: 'truecab', number: '02', name: 'TrueCab', type: 'Taxi marketplace', category: 'Mobility',
    tagline: 'Local rides. A clearer way to explore.',
    description: 'A Goa-focused taxi marketplace that brings local ride discovery, trip planning, and map-based browsing into one experience.',
    image: `${process.env.PUBLIC_URL}/assets/truecab.png`,
    imageAlt: 'TrueCab taxi marketplace with pickup and destination search, trip filters, and a map of Goa',
    tags: ['Ride discovery', 'Marketplace', 'Maps'],
    challenge: 'Make it easier for travelers to explore Goa by bringing local taxi options and practical trip details into a single, approachable interface.',
    solution: 'A location-led experience pairs a Goa map with pickup, destination, date, and time controls. Rider and vehicle preferences keep the search focused on the journey ahead.',
    features: ['Map-based ride discovery', 'Pickup, destination, and trip scheduling', 'Rider and vehicle preferences'],
  },
];

export const skillGroups = {
  Frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'HTML & CSS'],
  Backend: ['Node.js', 'Python', 'FastAPI', 'REST APIs', 'GraphQL', 'PostgreSQL'],
  'Tools & cloud': ['Git', 'Docker', 'AWS', 'MongoDB', 'Figma', 'Vercel'],
};

export const experience = [
  { id: 'senior', company: 'Independent', role: 'Senior Full-stack Engineer', period: '2026 — Now', description: 'Partnering with ambitious teams to bring digital products from early ideas to considered, production-ready experiences. Working across product strategy, interfaces, and backend architecture.' },
  { id: 'engineer', company: 'Independent', role: 'Full-stack Engineer', period: '2024 — 2025', description: 'Built responsive web applications and API services alongside a multidisciplinary design team. Helped establish a reusable component system and a more reliable delivery workflow.' },
  { id: 'developer', company: 'Independent', role: 'Frontend Developer', period: '2023 — 2024', description: 'Crafted interactive websites with an emphasis on accessibility, performance, and meticulous visual details. Collaborated closely with designers to translate ideas into polished interfaces.' },
];