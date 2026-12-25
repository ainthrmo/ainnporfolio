export const PROFILE = {
  name: "Aindra Moh",
  title: "Product Builder",
  location: "Myanmar",
  statement:
    "I explore problems, shape ideas, and build thoughtful digital experiences.",
  focusSummary: ["Product Thinking", "UX/UI Design", "Frontend Development"],
  photoUrl: "/images/profile.jpg",
  // Set to your organization or initiative name when ready
  volunteeringIn: "",
  formspreeEndpoint: "", // Optional https://formspree.io/f/xxxxxx endpoint; falls back to mailto:
};

export const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "what-i-do", label: "What I Do" },
  { id: "about", label: "About" },
  { id: "process", label: "Process" },
  { id: "contact", label: "Contact" },
];

export const FEATURED_PROJECTS = [
  {
    index: "01",
    title: "MOSS MENU",
    category: "Digital menu product for restaurants",
    statusLabel: "Live MVP · Pilot Preparation",
    liveUrl: "https://getmossqr.com",
    liveLabel: "getmossqr.com",
    role: "Solo Product Builder — Product Thinking, UX/UI Design, Frontend & MVP Build",
    stack: "Next.js · React · Supabase · Vercel",
    flow: ["Scan QR", "Browse Menu", "View Dish Details", "Decide with Confidence"],
    overview:
      "A managed QR digital menu product built for restaurants, cafés, and hotels—helping diners explore dishes clearly on their phones while removing menu reprint friction for owners.",
    problem:
      "Traditional paper menus make unfamiliar dishes difficult for guests to picture and require repeated reprinting whenever prices, descriptions, or daily specials change. At the same time, complex self-serve dashboards often create setup friction for busy restaurant owners.",
    decisions: [
      "Designed a direct table flow with no app download—guests scan a QR code and browse immediately in Burmese or English.",
      "Created two distinct menu layouts: Classic (photo-led for visual dish discovery) and Editorial (clean, text-focused typography).",
      "Chose a low-friction managed onboarding approach where restaurants share their existing paper or PDF menu and receive a ready-to-review digital version, paired with instant price and item updates.",
    ],
    outcome:
      "Live MVP deployed at getmossqr.com. Currently preparing a small controlled pilot with local restaurants and testing reliable, VPN-free access across Myanmar networks.",
  },
];

export const FOCUS_AREAS = [
  {
    index: "01",
    title: "Product Thinking",
    description:
      "Exploring why a product should exist before jumping into features. I focus on understanding the real problem, clarifying user needs and practical constraints, and shaping an honest first version.",
    deliverables: "Problem framing · User flows · Practical MVP scope",
  },
  {
    index: "02",
    title: "UX/UI Design",
    description:
      "Organizing complex information into calm layouts, readable typography, and clear visual hierarchy so people can understand a product quickly and use it without friction.",
    deliverables: "Information architecture · Interface systems · Mobile-first layouts",
  },
  {
    index: "03",
    title: "Frontend Development",
    description:
      "Turning ideas and interface designs into responsive, accessible web applications using React, semantic HTML, and CSS—while steadily growing my full-stack foundation through hands-on building.",
    deliverables: "React & JavaScript · Semantic HTML & CSS · Responsive UI",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    name: "Understand",
    description:
      "Observe the real context, listen to where friction happens, and clarify constraints before assuming a solution.",
  },
  {
    step: "02",
    name: "Define",
    description:
      "Narrow the scope down to the essential user flow, key tradeoffs, and what a useful first version needs to do.",
  },
  {
    step: "03",
    name: "Design",
    description:
      "Structure hierarchy, spacing, and straightforward interactions that stay clear across mobile and desktop.",
  },
  {
    step: "04",
    name: "Build",
    description:
      "Write clean, responsive frontend code, test in real-world conditions, and iterate from honest feedback.",
  },
];

export const CONTACT_LINKS = {
  email: "ainthrmo@gmail.com",
  phoneDisplay: "+95 9 969 069 005",
  phoneRaw: "+959969069005",
  whatsappUrl: "https://wa.me/959969069005",
  telegramHandle: "@ainthrmo",
  telegramUrl: "https://t.me/ainthrmo",
  social: [
    { label: "GitHub", url: "https://github.com/ainthrmo" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/aindra-moh-741851412/",
    },
    { label: "Instagram", url: "https://www.instagram.com/ainthrmo/" },
  ],
};
