export interface PortfolioProject {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  status: string;
  category: string;
  repository: string;
  website?: string;
  secondaryLink?: {
    label: string;
    href: string;
  };
  tags: string[];
}

export const projects: PortfolioProject[] = [
  {
    slug: "starlight-n0ct",
    name: "Starlight-N0ct",
    shortName: "Starlight-N0ct",
    description:
      "A visual system, theme layer, reusable component kit, and installer for Astro Starlight.",
    status: "Published toolkit",
    category: "Open-source tooling",
    repository: "https://github.com/n0ctanedev/starlight-n0ct",
    website: "https://n0ctanedev.github.io/starlight-n0ct/",
    secondaryLink: {
      label: "npm package",
      href: "https://www.npmjs.com/package/@n0ctanedev/starlight-n0ct",
    },
    tags: ["Astro", "Starlight", "Design system"],
  },
  {
    slug: "n0metry",
    name: "N0metry",
    shortName: "N0metry",
    description:
      "A modular desktop UI design ecosystem built around shared design laws, independent providers, and a composition engine.",
    status: "Design and architecture phase",
    category: "Linux desktop",
    repository: "https://github.com/n0ctanedev/n0metry-ui",
    tags: ["Linux", "Qt / QML", "Quickshell", "Design systems"],
  },
  {
    slug: "memory-n0tes",
    name: "Memory-N0tes",
    shortName: "Memory-N0tes",
    description:
      "NCERT-based Class XII revision notes for Mathematics, Physics, Chemistry, and Biology.",
    status: "Live learning resource",
    category: "Education",
    repository: "https://github.com/n0ctanedev/memory-n0tes",
    website: "https://n0ctanedev.github.io/memory-n0tes/",
    tags: ["Astro", "Starlight", "Revision notes"],
  },
  {
    slug: "n0ctos",
    name: "N0ctOS",
    shortName: "N0ctOS",
    description:
      "A simplified, opinionated Arch Linux experience with a preconfigured desktop, modular utilities, and developer-focused tooling.",
    status: "Active development",
    category: "Linux",
    repository: "https://github.com/n0ctaneteam/N0ctOS",
    website: "https://n0ctaneteam.github.io/N0ctOS/",
    tags: ["Arch Linux", "Hyprland", "Open source"],
  },
];
