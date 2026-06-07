import { TEMPLATES } from './templates';

export const VIBE_THEMES = {
  modern: "Modern, clean, and minimalist using professional white/slate/emerald tones.",
  cyberpunk: "High-contrast, neon colors (pink, cyan, purple), dark backgrounds, and futuristic glowing elements.",
  glass: "Heavy use of glassmorphism, translucency, backdrop-blur, and soft organic gradients.",
  corporate: "Clean, trustworthy, structured, using blues, greys, and clear typography.",
  retro: "Inspired by 8bit or early web, with pixel-like borders or bold primary colors."
};

export const VIBE_CATEGORIES = [
  { name: 'Cards', icons: ['CreditCard', 'Layout'], suggestions: ['Product Card', 'Pricing Plan', 'Team Member Profile'] },
  { name: 'Forms', icons: ['Clipboard', 'CheckSquare'], suggestions: ['Login Form', 'Newsletter Signup', 'Contact Form'] },
  { name: 'Stats', icons: ['BarChart', 'Zap'], suggestions: ['Data Dashboard', 'KPI Grid', 'Progress Tracker'] },
  { name: 'Navigation', icons: ['Menu', 'LayoutGrid'], suggestions: ['Side Navigation', 'Top Navbar', 'Breadcrumbs'] }
];

export async function generateComponent(vibe: string, _apiKey: string, _theme: keyof typeof VIBE_THEMES = 'modern') {
  // Simple local "AI" matching
  const query = vibe.toLowerCase();
  
  // Find template that matches keywords
  const match = TEMPLATES.find(t => 
    query.split(' ').some(word => t.vibe.includes(word) || t.name.toLowerCase().includes(word))
  ) || TEMPLATES[0];

  // Return formatted result
  return {
    code: match.code,
    name: match.name,
    tags: match.tags
  };
}

export async function refineVibe(vibe: string, _apiKey: string) {
  // Mock refinement
  const boosters = ["premium", "ultra-sleek", "dynamic", "state-of-the-art", "immersive"];
  const randomBooster = boosters[Math.floor(Math.random() * boosters.length)];
  return `${randomBooster} ${vibe} with enhanced accessibility and interactive states`;
}

export async function suggestImprovements(code: string, _apiKey: string) {
  // Mock suggestions based on common patterns
  const suggestions = [
    "Add more hover states",
    "Improve color contrast",
    "Add a subtle entry animation",
    "Use a more modern font stack",
    "Optimize for mobile viewports"
  ];
  return suggestions.sort(() => 0.5 - Math.random()).slice(0, 3);
}
