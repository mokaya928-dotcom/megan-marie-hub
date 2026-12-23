/**
 * Creator Hub Production Configuration
 * Edit this single file to spin up a custom site for any new model in minutes.
 * When deployed with the Cloudflare Worker + KV backend, values saved in /admin
 * automatically override these defaults live without redeploying.
 */
window.CREATOR_CONFIG = {
  /**
   * Accent preset: "onlyfans" | "minimal" | "rose" | "champagne" | "crimson" | "violet" | "ice"
   */
  theme: "onlyfans",

  /**
   * Real privacy friendly analytics (leave blank until client domain is live).
   */
  analytics: {
    cloudflareBeaconToken: "",
    plausibleDomain: "",
    useWorkerTracking: true,
  },

  /**
   * A/B Split Testing (50/50 split with automatic utm_content tracking)
   * Preview either variant anytime by adding ?ab=a or ?ab=b to the URL.
   */
  abTest: {
    enabled: true,
    variants: {
      A: {
        label: "Evening Mirror",
        heroImage: "assets/photo-6.jpg",
        heroPosition: "center 18%",
        cta: "See What's Inside",
      },
      B: {
        label: "Studio Close Up",
        heroImage: "assets/photo-4.jpg",
        heroPosition: "center 24%",
        cta: "Explore Full Collections",
      },
    },
  },

  profile: {
    name: "Megan Marie",
    handle: "@megmariiee",
    verified: true,
    badgeText: "Official Page",
    tagline: "My private corner for behind the scenes sets, late night Q&As, and everything I do not post on my main feed 👀",
    heroImage: "assets/photo-6.jpg",
    heroPosition: "center 18%",
  },

  /**
   * Step 1 Opening Gate (shown before entering the main page)
   */
  entryGate: {
    enabled: true,
    photo: "",
    buttonText: "I'm 18+, continue",
    reportLabel: "Report",
    reportUrl: "report.html",
    privacyLabel: "Privacy",
    privacyUrl: "privacy.html",
  },

  spotlight: {
    id: "onlyfans",
    platform: "OnlyFans",
    badge: "VIP MEMBERSHIP",
    title: "My Private Page",
    handle: "@Megmariiee",
    description: "Full photo collections, personal updates, and direct 1-on-1 messages.",
    highlights: ["Weekly drops", "Direct chat", "@Megmariiee"],
    cta: "See What's Inside",
    url: "https://onlyfans.com/Megmariiee",
    vaultTeaser: "assets/photo-10.jpg",
    icon: "onlyfans",
  },

  /**
   * Own Your Audience: VIP Backup List (Email capture or external Telegram/Wishlist link)
   * mode: "email" opens the built in VIP email capture sheet (saves to Cloudflare KV + CSV export)
   * mode: "link" opens the provided url (for example a Telegram channel or Throne wishlist)
   */
  audienceChannel: {
    enabled: true,
    mode: "email",
    platform: "Private VIP List",
    note: "Join free for first access to new shoots and my direct links.",
    cta: "Get Early Access",
    url: "",
    icon: "telegram",
  },

  /**
   * Supported official icons:
   * "onlyfans", "fansly", "instagram", "snapchat", "x", "tiktok", "telegram", "tip"
   */
  socials: [
    {
      id: "instagram",
      platform: "Instagram",
      handle: "@theofficialmeganmarie",
      note: "Daily stories & outfit checks",
      url: "https://www.instagram.com/theofficialmeganmarie",
      icon: "instagram",
    },
    {
      id: "snapchat",
      platform: "Snapchat",
      handle: "@meganmmariiee",
      note: "Random late night snaps",
      url: "https://www.snapchat.com/@meganmmariiee",
      icon: "snapchat",
    },
    {
      id: "x",
      platform: "X",
      handle: "@Themegmariiee",
      note: "Unfiltered thoughts & previews",
      url: "https://x.com/Themegmariiee",
      icon: "x",
    },
    {
      id: "tiktok",
      platform: "TikTok",
      handle: "@Meggyeggo",
      note: "Short clips & daily trends",
      url: "https://www.tiktok.com/@Meggyeggo",
      icon: "tiktok",
      active: true,
    },
    {
      id: "reddit",
      platform: "Reddit",
      handle: "u/megmariiee",
      note: "Community posts & previews",
      url: "https://www.reddit.com/",
      icon: "reddit",
      active: false,
    },
    {
      id: "telegram",
      platform: "Telegram",
      handle: "@megmariiee",
      note: "Direct channel drops & alerts",
      url: "https://t.me/",
      icon: "telegram",
      active: false,
    },
  ],

  gallery: [
    { src: "assets/photo-7.jpg", alt: "After Hours", pos: "center 18%" },
    { src: "assets/photo-4.jpg", alt: "Golden Hour", pos: "center 28%" },
    { src: "assets/photo-10.jpg", alt: "Late Night", pos: "center 20%" },
    { src: "assets/photo-2.jpg", alt: "Behind the Scenes", pos: "center 22%" },
    { src: "assets/photo-8.jpg", alt: "Going Out", pos: "center 18%" },
    { src: "assets/photo-1.jpg", alt: "Studio Look", pos: "center 28%" },
  ],

  legal: {
    contactUrl: "https://www.instagram.com/theofficialmeganmarie",
    contactLabel: "Contact",
  },
};
