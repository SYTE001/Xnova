export const SITE_CONFIG = {
  author: {
    name: "Alif Bayu Y.",
    role: "Web Designer & Frontend Developer",
    location: "Indonesia",
    shortBio: "I’m Alif, a web designer who enjoys shaping ideas into clear, responsive interfaces. I focus on layout, visual hierarchy, usability, and the details that make a website feel considered. I’m continuing to develop my frontend skills through hands-on projects.",
    headline: "EXPLORE MY WORK",
    descriptor: "I design and build responsive web experiences with a focus on clear UI and practical details."
  },
  
  contact: {
    email: "bayualif828@gmail.com",
    github: "https://github.com/SYTE001",
    linkedin: "",
    x: ""
  },

  skills: [
    "Landing Page Design",
    "Web UI Design",
    "Responsive Design",
    "Research & Analysis",
    "Frontend Fundamentals"
  ],

  tools: [
    "Figma",
    "Semantic HTML5",
    "Modern CSS & Layouts",
    "JavaScript (ESNext)",
    "Git & Version Control"
  ],

  projects: [
    {
      id: "agency-os",
      title: "Agency OS",
      status: "Active Mission // Featured",
      summary: "An all-in-one operational system for TikTok Shop agencies to manage creator rosters, brand briefs, LIVE studio schedules, and commission payouts in one interface instead of scattered spreadsheets.",
      role: "Web UI Design & Frontend Implementation",
      tags: ["Semantic HTML", "Tailwind CSS", "Responsive UI", "Design System"],
      liveUrl: "https://agency-ruby-alpha.vercel.app/",
      caseStudyUrl: "/agency-os.html",
      previewImage: "/src/assets/agency-os-card.webp",
      previewAlt: "Agency OS — Operational system for TikTok Shop agencies",
      isLive: true
    },
    {
      id: "gmusic",
      title: "GMusic",
      status: "Active Mission // Featured",
      category: "Offline-First Music Player",
      summary: "An offline-first personal music player designed around music ownership, synchronized lyrics, and a seamless listening experience across web and desktop.",
      role: "Product Design & Full-Stack Development",
      focus: "Local-first architecture, music playback, synchronized lyrics, and user experience",
      platform: "Web, PWA & Windows Desktop",
      tags: ["React", "TypeScript", "Tailwind CSS", "Zustand", "IndexedDB", "Tauri"],
      liveUrl: "https://gmusic-tawny.vercel.app/",
      caseStudyUrl: "/gmusic.html",
      previewImage: "/src/assets/gmusic-library.webp",
      previewAlt: "GMusic library with imported tracks, a playlist sidebar, and playback controls",
      isLive: true
    },
    {
      id: "project-03",
      title: "Project 03",
      status: "Coming Soon",
      summary: "Deep space frontend experiment in progress.",
      isLive: false
    }
  ]
};
