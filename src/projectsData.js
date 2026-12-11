/*
 * PROJECT DETAILS
 * ---------------
 * The order of this list is the order shown in the carousel.
 * All text below is placeholder content - replace it with your real details.
 *
 *  status : "completed" | "upcoming"
 *  links  : leave "" if you don't have a link yet (shows a disabled button)
 */
const projects = [
    {
  slug: "sparkle-26",
  title: "SPARKLE'26 – Technical Symposium Platform",
  category: "Web Development",
  year: "2026",
  status: "completed",
  image: "/projects/sparkle26-neon-tech-fest-poster-portrait.webp",
  tagline: "Full-stack registration and event management platform for a national level technical symposium.",
  overview:
    "A full-stack platform for SPARKLE'26. Participants can explore events, register, pay via UPI and get a QR ticket by email. It also covers payment approval, attendance check-in and a separate scorecard app for judges.",
  role: "Full Stack Developer",
  timeline: "4 weeks",
  tech: [
    "React 18",
    "Vite",
    "React Router",
    "Three.js",
    "Java 17",
    "Spring Boot",
    "PostgreSQL (Supabase)",
    "Docker",
    "Hostinger",
  ],
  features: [
    "Event listing, detail pages and online registration",
    "UPI QR payment with UTR submission and admin approval",
    "Email tickets with QR codes",
    "Attendance check-in and on-spot registration",
    "Judge scorecard app with Excel export",
    "3D particle visuals using Three.js",
  ],
  links: { live: "https://sparkle.drmgrdu.ac.in/" },
  },
  {
  slug: "tharan-sneaker-store",
  title: "THARAN – Premium Sneaker Store",
  category: "Web Development",
  year: "2026",
  status: "completed",
  image: "/projects/premium-sneaker-step-up-stand-out-portrait.webp", 
  tagline: "Move Different – a dark, streetwear-style sneaker store landing page.",
  overview:
    "A responsive sneaker brand website built with React and Vite. It has a cinematic dark theme, bold typography, an auto-sliding hero and a product lineup with a bag counter.",
  role: "Designer & Developer",
  timeline: "1 Week",
  tech: ["React 18", "Vite", "JavaScript", "CSS3", "Lucide React"],
  features: [
    "Auto-rotating hero slider with manual controls",
    "Product name, colour and price that update with each slide",
    "Product grid with an add-to-bag counter",
    "Responsive layout with a mobile menu",
    "CSS animations and hover effects",
  ],
  links: {
    live: "https://sneaker-website-six.vercel.app/",
    github: "https://github.com/tharanpandi07/sneaker-website",
  },
},
  {
  slug: "coffe-shop",
  title: "COFFE. – Premium Coffee Shop Website",
  category: "Web Development",
  year: "2026",
  status: "completed",
  image: "/projects/premium-coffee-shop-poster-portrait.webp", // site screenshot podu
  tagline: "A little slower, a lot better – a cinematic coffee shop website.",
  overview:
    "A responsive café website built with React and Vite, with a background video hero, a filterable coffee menu, a gallery and a contact form.",
  role: "Designer & Developer",
  timeline: "1 Week", // evlo naal aachu
  tech: ["React 19", "Vite", "JavaScript", "CSS3", "Framer Motion", "Lucide React"],
  features: [
    "Full-screen video hero with animated text",
    "Menu filtering by Hot Coffee, Cold Coffee and Tea",
    "Gallery and Our Story sections",
    "Contact form that opens a pre-filled email",
    "Branded loading screen",
    "Responsive layout with a mobile menu",
  ],
  links: {
    live: "https://coffee-shop-website-swart-one.vercel.app/",
    github: "https://github.com/tharanpandi07/coffee-shop-website",
  },
},
 {
  slug: "smart-talent-exposure",
  title: "Smart Talent Exposure",
  category: "Web Development",
  year: "2026",
  status: "completed",
  image: "/projects/smart-talent-show-management-banner-portrait.webp", // repo screenshots folder la irundhu onnu eduthuko
  tagline: "A platform for students to showcase their talents, see their team and join events.",
  overview:
    "A full-stack student talent platform built for the IT department flow. Students log in, choose a talent, view their team, register for events and share their participation on a talent feed.",
  role: "Full Stack Developer", // team project na un part ku mathu
  timeline: "4 weeks", 
  tech: ["React 18", "Vite", "React Router", "Axios", "Java 17", "Spring Boot 3", "MySQL"],
  features: [
    "Login with register number and mobile number",
    "Department, talent category and talent selection",
    "My Team view",
    "Upcoming events with details and registration",
    "Talent feed with photo uploads and likes",
    "Student profile page",
  ],
  links: {
    live: "",
    github: "https://github.com/tharanpandi07/Smart-Talent-Show-Management",
  },
},
  {
  slug: "self-drive-car-rental",
  title: "Self Drive Car Rental",
  category: "Web Development",
  year: "2026",
  status: "completed", // backend innum pannala na "in-progress"
  image: "/projects/luxury-car-rental-drive-your-dream-portrait.webp", // site screenshot podu
  tagline: "A simple booking page for self-drive car rentals.",
  overview:
    "A React frontend for a self-drive car rental service. Users can view Hatchback, Sedan and SUV options with per-day pricing and submit a booking form that sends the details to an API.",
  role: "Full Stack Developer",
  timeline: "4 weeks", // evlo naal aachu
  tech: ["React 18", "JavaScript", "CSS3", "Axios", "Create React App"],
  features: [
    "Car cards with per-day pricing",
    "Booking form with name, contact, pickup location and car choice",
    "Booking request sent to a REST API using Axios",
    "Success and failure alerts",
  ],
  links: {
    live: "",
    github: "https://github.com/tharanpandi07/Car-Dashoard-forntend",
  },
},
  {
    slug: "blood-bank-management-system",
    title: "Blood Bank Management System",
    category: "Web Application",
    year: "2026",
    status: "upcoming",
    image: "/projects/blood-bank-management-system-poster-portrait.webp",
    tagline: "Connecting blood donors, hospitals and patients faster.",
    overview:
      "A web application to manage donors, blood stock and requests for a blood bank. It will help hospitals find the right blood group quickly and help donors know when they are needed.",
    role: "Full Stack Developer",
    timeline: "In planning",
    tech: ["React.js", "Java", "Spring Boot", "MySQL"],
    features: [
      "Donor registration and eligibility tracking",
      "Live blood stock by group",
      "Hospital request and approval flow",
    ],
    links: { live: "", github: "" },
  },
  {
    slug: "parkmate-ar",
    title: "ParkMate AR",
    category: "AR Application",
    year: "2026",
    status: "upcoming",
    image: "/projects/parkmate-ar-poster-portrait.svg", // replace with your real poster
    tagline: "An AR-assisted parking finder that guides you to a free slot.",
    overview:
      "An augmented-reality parking concept that shows drivers which slots are free and guides them to the nearest one. Slot availability will come from REST APIs.",
    role: "Full Stack Developer",
    timeline: "In planning",
    tech: ["Java", "REST API", "AR", "JavaScript"],
    features: [
      "Live slot availability",
      "AR arrow guidance to the nearest free slot",
      "REST API for slot data",
    ],
    links: { live: "", github: "" },
  },
];

export default projects;
