import buroImage from '../assests/img/Buro Matrix/1.png';
import dvcImage from '../assests/img/DVCreations/1.png';
import ishvedImage from '../assests/img/Ishved/1.png';
import vibeImage from '../assests/img/Vibe Copilot/1.png';

const portfolioData = {
  projects: [
    {
      id: 1,
      title: "Buro – Enterprise Business Management Platform",
      image: buroImage,
      bgColor: "bg-[#000000]",

      role: "Senior Front-End Developer → Project Manager",
      project_type: "Enterprise SaaS Platform",
      timeline: "2023–2024",
      live_url: "#",

      short_desc:
        "A complete CRM, HRM, Project, Document, and E-Commerce management platform developed in multi-phase execution.",

      paragraph:
        "I began as Senior Frontend Developer, handling UI module implementation, requirement gathering, team coordination, and weekly client demos. In Phase 2, I was promoted to Project Manager where I led backend & frontend coordination, sprint planning, testing cycles, and end-to-end delivery. I ensured clean execution, client satisfaction, and feature scalability.",

      key_features: [
        "CRM, HR, Project, Task & Inventory modules",
        "Requirement gathering + weekly presentations",
        "Team task assignment (backend + junior frontend)",
        "Phase-wise execution and project planning",
        "End-to-end delivery & QA",
        "Client communication and expectation handling"
      ],

      skills: [
        "Project Management",
        "Frontend Development",
        "JavaScript",
        "HTML",
        "CSS",
        "Team Leadership",
        "Module Planning"
      ],

      screenshots: []
    },
    {
      id: 2,
      title: "Deevee Creations – Kids Clothing eCommerce Store",
      image: dvcImage,
      bgColor: "bg-[#1F1F1F]",

      role: "Full-Stack WordPress Developer",
      project_type: "E-Commerce Website",
      timeline: "2024",
      live_url: "https://deeveecreations.com",

      short_desc:
        "A modern WooCommerce kids clothing store with custom login/registration, Razorpay payments, return workflow, and full responsive UI.",

      paragraph:
        "Deevee Creations is a sleek WordPress eCommerce store built using WooCommerce and custom WPCode logic. I handled full development including mobile/email login, Razorpay integration, coupon validation, child-theme customization, and CSS restructuring for long-term scalability. The shopping experience is optimized for simplicity and speed, ensuring parents can purchase kidswear with ease.",

      key_features: [
        "Custom login/registration using WPCode (email + mobile)",
        "Razorpay + Cash on Delivery checkout flow",
        "Coupon validation workflow",
        "Return request module",
        "Child theme development",
        "Optimized CSS + responsive UI"
      ],

      skills: [
        "WordPress",
        "PHP",
        "WooCommerce",
        "WPCode",
        "HTML",
        "CSS",
        "JavaScript",
        "Razorpay Integration"
      ],

      screenshots: []
    },

    {
      id: 3,
      title: "Nexgen Agritech – Multilingual AI-Based Website",
      image: ishvedImage,
      bgColor: "bg-[#141414]",

      role: "Frontend Developer & UI Lead",
      project_type: "Corporate Website",
      timeline: "2023",
      live_url: "https://nexgenagritech.ai",

      short_desc:
        "A responsive agritech website built with HTML/CSS/JS and integrated with Google Neural Machine Translation for multilingual support.",

      paragraph:
        "I handled requirement gathering, template research, client discussions, and initial UI development. The website uses multiple frontend libraries including Bootstrap, Swiper.js, AOS, LazySizes, and custom responsive CSS layers. Google NMT powers full-site multilingual translation. I also mentored junior developers and ensured UI accuracy throughout the project.",

      key_features: [
        "Real-time multilingual translation using Google NMT",
        "Full responsive UI",
        "Template research and UI customization",
        "Lazy-load optimization",
        "Smooth page animations using AOS",
        "Frontend team guidance"
      ],

      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "Bootstrap",
        "AOS",
        "Swiper.js",
        "Google NMT API",
        "LazySizes"
      ],

      screenshots: []
    },
    // {
    //   id: 4,
    //   title: "Artiquity – Artist Workshop & Venue Marketplace",
    //   image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&h=600&fit=crop",
    //   bgColor: "bg-[#222222]",

    //   role: "Frontend Mentor & Technical Guide",
    //   project_type: "Booking Marketplace",
    //   timeline: "2024",
    //   live_url: "https://www.artiquity.in/",

    //   short_desc:
    //     "A creative marketplace where artists sell workshops and venues. Mentored the devs with UI guidance, Razorpay integration, and SOS implementation.",

    //   paragraph:
    //     "In this project, I acted as the technical mentor guiding frontend developers. I assisted with UI structure, functional decision-making, debugging, Razorpay integration, SOS module implementation, and overall architectural decisions. I ensured the final output was clean, scalable, and user-friendly.",

    //   key_features: [
    //     "Workshop & venue booking system",
    //     "Razorpay payment integration",
    //     "SOS emergency module",
    //     "UI/UX guidance to frontend team",
    //     "Technical problem-solving & mentoring"
    //   ],

    //   skills: [
    //     "Frontend Mentorship",
    //     "Razorpay Integration",
    //     "HTML",
    //     "CSS",
    //     "JavaScript",
    //     "API Collaboration"
    //   ],

    //   screenshots: []
    // },
     {
      id: 4,
      title: "vibe_ai – Digital Employee Onboarding & Collaboration System",
      image: vibeImage,
      bgColor: "bg-[#111111]",

      role: "React Developer & Integration Specialist",
      project_type: "Employee Onboarding Platform",
      timeline: "2024",
      live_url: "#",

      short_desc:
        "A React-based onboarding system with SSO, Kanban, doctor consultation API, Google/Outlook integrations, and a Chrome Extension for scheduling.",

      paragraph:
        "I built the entire onboarding flow, UI structure, component architecture, SSO integration, Gmail/Outlook APIs, meeting scheduling (Google Meet & Zoom), Kanban tasking, and real-time WebSocket updates. Also developed a Chrome Extension that allows scheduling directly from Gmail. This project combined deep React engineering with complex API integrations.",

      key_features: [
        "Multi-provider SSO (Google, Outlook, GitHub, Facebook)",
        "Kanban board task management",
        "Doctor consultation scheduling via API",
        "Meeting scheduling via Google Meet & Zoom",
        "Chrome Extension for Gmail-based scheduling",
        "WebSocket realtime notifications",
        "Email + social API integrations"
      ],

      skills: [
        "React.js",
        "Context API",
        "React Router",
        "OAuth",
        "MSAL",
        "WebSocket",
        "Chrome Extensions",
        "Zoom API",
        "Google Meet API",
        "Bootstrap",
        "JavaScript"
      ],

      screenshots: []
    }
  ]
}
;

export default portfolioData;