export type PromptItem = {
  id: string;
  title: string;
  description: string;
  prompt: string;
};

export const prompts: PromptItem[] = [
  {
    id: "restaurant-signature-dish",
    title: "Signature Dish Hero",
    description: "Cinematic plating with premium texture detail for menus and campaigns.",
    prompt:
      "Create a high-end restaurant hero shot of a signature dish, natural side light, shallow depth of field, realistic steam, fine texture detail, editorial food styling, dark background, 4k quality."
  },
  {
    id: "lookbook-minimal-style",
    title: "Minimal Lookbook Frame",
    description: "Clean, premium fashion composition designed for brand identity feeds.",
    prompt:
      "Generate a minimal fashion lookbook scene, neutral palette, controlled studio lighting, soft shadows, confident pose, premium magazine aesthetic, highly detailed fabric textures, vertical format."
  },
  {
    id: "editorial-portrait-soft",
    title: "Editorial Portrait",
    description: "Soft contrast portrait style for campaigns and visual storytelling.",
    prompt:
      "Produce an editorial portrait with soft key light, subtle film grain, natural skin texture, calm expression, monochrome graphite palette with mint accent, luxury magazine style, photorealistic."
  },
  {
    id: "product-clean-retail",
    title: "Clean Product Studio",
    description: "Consistent product visuals for e-commerce and social ads.",
    prompt:
      "Generate a studio product photo on a smooth dark surface, controlled reflections, realistic shadow falloff, crisp edges, premium commercial style, true-to-color rendering, high sharpness."
  },
  {
    id: "restaurant-tabletop-evening",
    title: "Evening Table Scene",
    description: "Atmospheric restaurant mood for launch posts and stories.",
    prompt:
      "Create a restaurant tabletop evening scene, warm practical lights, rich contrast, elegant composition, refined color grading, cinematic depth, realistic food highlights, social-ready vertical crop."
  },
  {
    id: "brand-campaign-editorial",
    title: "Campaign Editorial Layout",
    description: "High-fashion composition for seasonal brand campaigns.",
    prompt:
      "Design an editorial campaign visual with structured composition, dramatic softbox lighting, minimalist set design, sharp styling direction, luxury brand tone, publication-ready detail."
  }
];

