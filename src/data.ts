import { Project } from "./types";

export const PROJECTS: Project[] = [
  {
    id: "pbz-bank",
    title: "PBZ Bank Digital Platform",
    tagline: "Modern banking experiences across mobile and web.",
    description:
      "A digital banking ecosystem designed to streamline customer services, account management, financial transactions, and secure banking operations through both mobile and web platforms.",
    techStack: ["Flutter", "Angular", "Laravel", "MySQL", "REST APIs"],
    keyFeatures: [
      "Secure customer authentication and account management",
      "Funds transfer and transaction tracking",
      "Real-time account notifications",
      "Responsive mobile and web banking experience"
    ],
    image: "/images/pbz.png",
    role: "Lead Software Engineer",
    timeline: "10 Months"
  },
  {
    id: "2ktunes-app",
    title: "2KTunes Mobile App & Web",
    tagline: "Music streaming and artist discovery reimagined.",
    description:
      "A mobile-first music platform enabling users to discover, stream, and engage with music content while providing artists with a direct digital distribution channel.",
    techStack: ["Flutter", "Firebase", "Node.js", "Cloud Storage"],
    keyFeatures: [
      "Music streaming and playback",
      "Artist profiles and content publishing",
      "Playlist creation and management",
      "Real-time content updates"
    ],
    image: "/images/2ktunes.png",
    role: "Founder & Lead Developer",
    timeline: "6 Months"
  },
  {
    id: "safiri",
    title: "SAFIRI",
    tagline: "Unified transit routing and seat inventory management.",
    description: "A centralized travel management system designed to coordinate high-volume passenger manifests, seat tracking, and route dispatches seamlessly.",
    techStack: ["Angular", "Laravel", "MySQL", "Docker", "Tailwind CSS"],
    keyFeatures: [
      "Interactive 3D seating layout designer",
      "Mobile money gateway and card integrations",
      "Live GPS fleet routing updates via SMS alerts",
      "Analytical dashboard representing yield margins"
    ],
    image: "/images/safiri.png",
    role: "Core Systems Architect & Product Manager",
    timeline: "8 Months"
  },
  {
    id: "cargo",
    title: "Kago Logistic",
    tagline: "Sleek logistics execution and supply chain telemetry.",
    description: "An enterprise fleet operations platform facilitating cargo dispatch, cross-border manifest generation, and live fleet telemetry.",
    techStack: ["Next.js", "Express.js", "PostgreSQL", "Docker", "Framer Motion"],
    keyFeatures: [
      "Container load distribution algorithms",
      "Real-time telemetry diagnostic metrics",
      "Contactless waybill execution via scan codes",
      "Dynamic security geofencing alerts"
    ],
    image: "/images/kago.png",
    role: "Lead Backend & Infrastructure Engineer",
    timeline: "12 Months"
  },
  {
    id: "property",
    title: "Property Manager",
    tagline: "Unified residential property, tenant, and lease lifecycles.",
    description: "A streamlined cloud SaaS automating tenant lease agreements, recurring billing sequences, and maintenance requests.",
    techStack: ["React", "Node.js", "MongoDB", "Tailwind CSS", "Firebase Auth"],
    keyFeatures: [
      "Automated billing generators",
      "Centralized tenant support tracker",
      "Double-entry ledger with transparent ledger access",
      "Safe storage for lease contract custody"
    ],
    image: "/images/saka.jpg",
    role: "Sole Creator & Lead Engineer",
    timeline: "5 Months"
  },
  {
    id: "church",
    title: "Church Operations Engine",
    tagline: "Centralized administration logs and member directory.",
    description: "An organizational dashboard lowered admin latency for major active ministries, uniting accounting, broadcasts, and member communications.",
    techStack: ["Next.js", "Laravel", "MySQL", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      "Secure ledger reporting for donations",
      "Smart volunteer dispatch logs",
      "High-throughput unified SMS relays",
      "Interactive congregation and team directory"
    ],
    image: "/images/kanisasoft.png",
    role: "Co-Founder & Engineering Lead",
    timeline: "9 Months"
  },
  {
    id: "dele-unusual",
    title: "Dele Unusual",
    tagline: "Luxury fashion, identity, and digital commerce experience.",
    description:
      "A premium fashion and lifestyle platform designed to showcase collections, manage customer interactions, and deliver a modern luxury shopping experience through web and mobile channels.",
    techStack: ["Next.js", "Laravel", "MySQL", "Tailwind CSS", "Stripe"],
    keyFeatures: [
      "Luxury product catalog and showcase",
      "Secure online purchasing workflow",
      "Customer account management",
      "Mobile-optimized shopping experience"
    ],
    image: "/images/dele.png",
    role: "Lead Software Engineer & Product Designer",
    timeline: "4 Months"
  },
  {
    id: "blackfame-studios",
    title: "BlackFame Studios",
    tagline: "Creative storytelling, photography, and digital brand presence.",
    description:
      "A modern studio platform built to showcase photography, cinematography, creative productions, and premium brand experiences through an immersive digital presence.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    keyFeatures: [
      "Immersive portfolio showcase",
      "Project and gallery management",
      "Client inquiry and booking system",
      "Premium animated storytelling experience"
    ],
    image: "/images/blackfame.png",
    role: "Creative Technologist & Lead Developer",
    timeline: "3 Months"
  }
];
