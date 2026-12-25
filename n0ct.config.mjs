// @ts-check

/** @satisfies {import("@n0ctanedev/starlight-n0ct").N0ctConfig} */
const config = {
  title: "N0ctane",
  description: "A portfolio of software, Linux, and interface projects.",
  favicon: "/favicon.svg",
  shareButton: true,
  versioning: false,

  sidebar: {
    topicDisplay: "collapsible",
    topics: [],
  },

  integrations: {
    basePath: false,
    announcement: false,
    kbd: false,
    llmsTxt: false,
    scrollToTop: {},
    llmActions: false,
    sidebarSwipe: false,
    linksValidator: false,
    blog: {
      prefix: "blog",
      navigation: "none",
    },
    tags: false,
    astroGallery: false,
    quiz: false,
    codeblocks: {},
    katex: false,
    mermaid: {},
    pwa: false,
  },

  starlight: {
    sidebar: [
      {
        label: "Portfolio",
        items: [
          { label: "Home", link: "/" },
          { label: "About", link: "/about/" },
          { label: "Projects", link: "/projects/" },
          { label: "Blog", link: "/blog/" },
          { label: "Contact", link: "/contact/" },
        ],
      },
    ],
    components: {
      PageTitle: "./src/components/StarlightPageTitle.astro",
      Footer: "./src/components/SiteFooter.astro",
    },
    customCss: ["./src/styles/global.css"],
    head: [
      {
        tag: "meta",
        attrs: {
          property: "og:image",
          content: "https://n0ctanedev.github.io/backgrounds/hero-dark.webp",
        },
      },
      {
        tag: "meta",
        attrs: {
          property: "og:image:alt",
          content: "A neon-lit futuristic city at night, used as the N0ctane portfolio hero artwork.",
        },
      },
      {
        tag: "meta",
        attrs: {
          name: "twitter:image",
          content: "https://n0ctanedev.github.io/backgrounds/hero-dark.webp",
        },
      },
      {
        tag: "meta",
        attrs: {
          name: "twitter:image:alt",
          content: "A neon-lit futuristic city at night, used as the N0ctane portfolio hero artwork.",
        },
      },
    ],
    pagefind: true,
  },

  footer: {
    text: "N0ctane",
    links: [
      { label: "GitHub", link: "https://github.com/n0ctanedev", newTab: true },
    ],
  },

  theme: {
    defaultTheme: "overdrive",
    themes: {
      soft: {
        label: "Soft",
        colors: {
          dark: {
            brandGradient: "linear-gradient(115deg, #91B6B1 0%, #B0A4C8 100%)",
            palette: {
              primary: "#91B6B1",
              secondary: "#B0A4C8",
              accent: "#83B9B2",
              surface: "#292B38",
              text: "#E4E5ED",
              highlight: "#3B3D4B",
              highlightText: "#F0EEF5",
              background: "#1D202B",
            },
            codePalette: {
              background: "#222431",
              foreground: "#E4E5ED",
              comment: "#9295A8",
              keyword: "#C5A6D7",
              string: "#9BC7B7",
            },
          },
          light: {
            brandGradient: "linear-gradient(115deg, #5E8882 0%, #81729D 100%)",
            palette: {
              primary: "#567E79",
              secondary: "#766A92",
              accent: "#4F8981",
              surface: "#FFFCFF",
              text: "#342F40",
              highlight: "#E8E4EE",
              highlightText: "#332C41",
              background: "#F3F0F7",
            },
            codePalette: {
              background: "#F7F3F8",
              foreground: "#342F40",
              comment: "#625E70",
              keyword: "#815D97",
              string: "#397A68",
            },
          },
        },
      },

      n0ctane: {
        label: "N0ctane",
        colors: {
          dark: {
            brandGradient: "linear-gradient(115deg, #20F5DF 0%, #A34DFF 48%, #FF8BCA 100%)",
            palette: {
              primary: "#20F5DF",
              secondary: "#B66CFF",
              accent: "#FF8BCA",
              surface: "#11182B",
              text: "#F5F3FF",
              highlight: "#32234F",
              highlightText: "#F8F2FF",
              background: "#080D1B",
            },
            codePalette: {
              background: "#101B2B",
              foreground: "#E8F1F6",
              comment: "#8C9EAF",
              keyword: "#CB8BFF",
              string: "#73D8B8",
            },
          },
          light: {
            brandGradient: "linear-gradient(115deg, #087F79 0%, #7532C6 52%, #B84786 100%)",
            palette: {
              primary: "#087F79",
              secondary: "#7532C6",
              accent: "#B84786",
              surface: "#FBFAFF",
              text: "#201733",
              highlight: "#E8DDFB",
              highlightText: "#291344",
              background: "#F2EFFB",
            },
            codePalette: {
              background: "#F2F7F8",
              foreground: "#172638",
              comment: "#536675",
              keyword: "#7845A0",
              string: "#1A7769",
            },
          },
        },
      },

      overdrive: {
        label: "Overdrive",
        colors: {
          dark: {
            brandGradient: "linear-gradient(115deg, #00F0CA 0%, #B15BFF 58%, #FF8A54 100%)",
            palette: {
              primary: "#00F0CA",
              secondary: "#B15BFF",
              accent: "#FF8A54",
              surface: "#111A2C",
              text: "#F5F8FF",
              highlight: "#163C42",
              highlightText: "#F2FFFE",
              background: "#070D19",
            },
            codePalette: {
              background: "#0D1627",
              foreground: "#F5F8FF",
              comment: "#9BA9C3",
              keyword: "#DF91FF",
              string: "#69F4C8",
            },
          },
          light: {
            brandGradient: "linear-gradient(115deg, #006B61 0%, #6C2FBD 58%, #B64F1A 100%)",
            palette: {
              primary: "#006B61",
              secondary: "#6C2FBD",
              accent: "#B64F1A",
              surface: "#FAFDFF",
              text: "#111927",
              highlight: "#D1FCF2",
              highlightText: "#082B2A",
              background: "#EEF5FC",
            },
            codePalette: {
              background: "#F2F7FC",
              foreground: "#111927",
              comment: "#5D6D82",
              keyword: "#702CAF",
              string: "#087B66",
            },
          },
        },
      },
    },
    glow: "balanced",
    contentWidth: "62rem",
  },
};

export default config;
