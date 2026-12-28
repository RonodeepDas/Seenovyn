export const serviceCategories = [
  {
    id: "ai-video",
    title: "AI Video Production & Editing",
    shortTitle: "AI video",
    summary: "Video editing and production shaped around your story, format, and audience.",
    detail: "Plan, create, and refine video content with AI-assisted production and careful editing.",
    icon: "play",
  },
  {
    id: "creative-production",
    title: "Graphics & Creative Production",
    shortTitle: "Creative production",
    summary: "Graphic design, realistic AI visuals, motion graphics, and creative advertising.",
    detail: "Create visual assets that bring a brief to life, from a single graphic to a motion-led campaign.",
    icon: "spark",
  },
  {
    id: "web-development",
    title: "Website Design & Development",
    shortTitle: "Websites",
    summary: "Thoughtful websites that give your idea a clear, polished digital home.",
    detail: "Design and develop a website around your goals, content, and the experience you want visitors to have.",
    icon: "grid",
  },
  {
    id: "business-automation",
    title: "Business AI Solutions & Automation",
    shortTitle: "AI solutions",
    summary: "Explore practical ways AI and automation could improve everyday business work.",
    detail: "Map a process, identify useful opportunities, and shape a custom AI-powered solution.",
    icon: "orbit",
  },
  {
    id: "custom-project",
    title: "Custom Projects",
    shortTitle: "Something custom",
    summary: "Have a creative technology challenge that does not fit a single category?",
    detail: "Tell us what you are trying to make or solve and we can understand the brief together.",
    icon: "plus",
  },
] as const;

export type ServiceCategory = (typeof serviceCategories)[number]["id"];