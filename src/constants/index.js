import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  Homehaven,
  python_project,
  Appvirality,
  snake_ladder,
  simple_explainer,
  tidybyte,
  typescript,
  nextjs,
  astro,
  redis,
  nginx,
  gitlab,
  postman,
  aws_ses,
  webhooks,
  razor,
  entity_framework,


  mysql,
  express,
  aws,
  mui,
  Csharp,
  angular,
  iis,
  postgresql,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,

  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
  java,
  python,
  ms_sql_server,
  dotnet,
} from '../assets'


// Import brigelabz logo separately
import bridge_logo from "../assets/company/company_logo.png";
import outplay_logo from "../assets/company/outplay-icon.svg";

import portfolio from '../assets/proj1.webp';


export const navLinks = [
  {
    id: "about",
    title: "About",

  },
  {
    id: "Resume",
    title: "Resume",

  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "DotNet Developer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React",
    icon: reactjs,
  },
  {
    name: "Next.js",
    icon: nextjs,
  },
  {
    name: "Astro",
    icon: astro,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Material UI",
    icon: mui,
  },
  {
    name: "Node.js",
    icon: nodejs,
  },
  {
    name: "Express.js",
    icon: express,
  },
  {
    name:"Angular",
    icon: angular,
  },
  {
    name: ".NET",
    icon: dotnet,
  },
  {
    name: "ASP.NET MVC / Web API",
    icon: dotnet,
  },
  {
    name: "Razor Views",
    icon: razor,
  },
  {
    name: "Entity Framework",
    icon: entity_framework,
  },
  {
    name: "C#",
    icon: Csharp,
  },
  {
    name: "IIS",
    icon: iis,
  },
  {
    name: "nginx",
    icon: nginx,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "Python",
    icon: python,
  },

  // Database Technologies

  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "MS SQL Server",
    icon: ms_sql_server,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "Redis",
    icon: redis,
  },
  {
    name: "Git",
    icon: git,
  },
  {
    name: "GitLab",
    icon: gitlab,
  },
  {
    name: "Postman",
    icon: postman,
  },
  {
    name: "AWS",
    icon: aws,
  },
  {
    name: "AWS SES",
    icon: aws_ses,
  },
  {
    name: "Webhooks",
    icon: webhooks,
  },






  //  {
  //     name: "gsap",
  //     icon: gsap,
  //   },
  //   {
  //     name: "framer",
  //     icon: framer,
  //   },
  //   {
  //     name: "Three JS",
  //     icon: threejs,
  //   },
  //   {
  //     name: "figma",
  //     icon: figma,
  //   },
  // {
  //   name: "Redux Toolkit",
  //   icon: redux,
  // },

];

// Concepts with no official logo; shown as one line under the logos
const coreSkills = [
  "REST APIs",
  "LINQ",
  "Stored Procedures",
  "Unit Testing",
  "OOP",
  "SOLID",
];

const experiences = [
  {
    title: "Associate Software Engineer",
    company_name: "Outplay | AppVirality & GrowthScore",
    icon: outplay_logo,
    iconBg: "#ffffff",
    date: "July 2025 – Present",
    points: [
      "Sole developer for two production SaaS products, AppVirality (referral platform) and GrowthScore (NPS/feedback platform), built on C#, ASP.NET MVC/Web API, EF6 and SQL Server.",
      "Migrated both products’ production (SQL Server databases, Redis, AWS SES email and DNS) to a new AWS account and region with DevOps, with zero data loss and minimal downtime.",
      "Built GrowthScore’s Order Ratings product for a delivery platform: headless REST APIs with server-to-server auth, a running-average rating engine, bulk seeding for up to 10k merchants and an analytics dashboard, covered by 61 unit and 114 smoke tests.",
      "Designed and shipped 7 public Partner Analytics REST endpoints with API/private-key auth, per-tenant scoping, throttling and pagination; passed 12/12 live contract tests.",
      "Built GrowthScore’s Connect Campaign module end-to-end: EF6 migrations, 18 REST endpoints, CSV contact import, tokenized AMP/web forms, a background email send queue and webhooks.",
      "Built an interactive Google AMP email system that lets prospects answer pre-meeting questionnaires directly inside Gmail; used across 1,800+ emails to enterprise accounts.",
      "Migrated 3 WordPress sites (developer docs, 115-post blog, 52-article help desk) to static Astro with Node.js migration pipelines, 1:1 URLs, 301 redirects and automated tests.",
    ],
  },
  {
    title: "Software Engineer - Intern",
    company_name: "BridgeLabz Solutions Pvt Ltd",
    icon: bridge_logo,
    iconBg: "#383E56",
    date: "Feb 2025 – Apr 2025",
    points: [
      "Completed an intensive .NET Fullstack Fellowship, building scalable web applications using C#, ASP.NET Core, and Entity Framework with MS SQL Server.",
      "Designed and integrated RESTful APIs with proper database normalization, stored procedures, and query optimization to ensure data integrity and performance.",
      "Applied SOLID principles and clean architecture patterns across projects, reinforced through rigorous code reviews and Git-based collaboration.",
      "Practiced Agile development methodologies across the full development lifecycle, shipping features iteratively with a team of fellow engineers.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Huzaif proved me wrong.",
    name: "MD Mustaqeem",
    designation: "Ecommerce",
    company: "QuickMart",
    image: firstTestimonial,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Huzaif does.",
    name: "Abdul Raheman",
    designation: "Ecommerce Business",
    company: "justbuyz",
    image: secondTestimonial,
  },
  {
    testimonial:
      "After Huzaif optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "James Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: thirdTestimonial,
  },
];



const projects = [
  {
    name: "Tidybyte",
    description:
      "A free, open-source disk cleaner for Windows, built with C#, .NET 10 and WPF. It shows what is filling your drive and clears the safe parts in one click. Works fully offline, and nothing is deleted until you choose.",
    tags: [
      {
        name: "csharp",
        color: "blue-text-gradient",
      },
      {
        name: ".net",
        color: "green-text-gradient",
      },
      {
        name: "wpf",
        color: "pink-text-gradient",
      },
    ],
    image: tidybyte,
    source_code_link: "https://github.com/22rahulrai/Tidybyte",
    deployment_link: "https://github.com/22rahulrai/Tidybyte/releases/latest",
  },
  {
    name: "Simple Explainer",
    description:
      "An open-source (MIT) Claude Code skill that explains code, errors and architecture in plain language, with a distinct format for each. It activates automatically on relevant questions and installs as a plugin.",
    tags: [
      {
        name: "claude-code",
        color: "blue-text-gradient",
      },
      {
        name: "plugin",
        color: "green-text-gradient",
      },
      {
        name: "markdown",
        color: "pink-text-gradient",
      },
    ],
    image: simple_explainer,
    source_code_link: "https://github.com/22rahulrai/simple-explainer",
    deployment_link: "",
  },
  {
    name: "Home Haven",
    description:
      "A full-stack MERN property booking platform where users can list their own places and book others, with REST APIs on Node.js/Express and MongoDB for storage.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "node",
        color: "white-text-gradient",
      },
      {
        name: "express",
        color: "pink-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
    ],
    image: Homehaven,
    source_code_link: "https://github.com/22rahulrai/Home-Haven",
    deployment_link: "", // demo hidden while the Render backend is down: https://home-haven-nu.vercel.app/
  },
  {
    name: "True Face",
    description:
      "A Python app for automated attendance using real-time face recognition with OpenCV and KNN. Attendance data is stored in SQLite and CSV, with voice feedback on success.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "opencv",
        color: "green-text-gradient",
      },
      {
        name: "knn",
        color: "pink-text-gradient",
      },
      {
        name: "sqlite",
        color: "white-text-gradient",
      },
    ],
    image: python_project,
    source_code_link: "https://github.com/22rahulrai/Face_Recognition_2110992016",
    deployment_link: "",
  },
  {
    name: "Algorithm Visualizer",
    description:
      "An interactive web application that visualizes various sorting and searching algorithms using real-time animations. It helps users understand how algorithms work ,dynamic visual representations of their execution.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "material-ui",
        color: "white-text-gradient",
      },
      {
        name: "visualization",
        color: "green-text-gradient",
      },
    ],
    image: "https://github.com/user-attachments/assets/a521f4ed-26ad-4e3d-b301-d7301e5a55be",
    source_code_link: "https://github.com/22rahulrai/Algorithm-Visualizer",
    deployment_link: "https://algorithm-visualizer-tau-steel.vercel.app/",
  },

  // // in future i will add this project
  // {
  //   name: "Snake-Ladder Game",
  //   description:
  //     " A simple, interactive two-player Snakes & Ladders game for the console, built with C# and .NET 8. Play head-to-head, roll the dice, and race to 100!",
  //   tags: [
  //     {
  //       name: "csharp",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: ".net",
  //       color: "green-text-gradient",
  //     },
  //   ],
  //   image: snake_ladder, // Using your existing logo as a placeholder
  //   source_code_link: "https://github.com/22rahulrai/Console-Snakes-Ladders-2player",
  //   // deployment_link: "https://github.com/22rahulrai/Console-Snakes-Ladders-2player",
  // },
  {
    name: "AppVirality Web Referral",
    description:
      "A project showcasing the integration of AppVirality’s Web Referral system and its all features using Web-SDK in real-time",
    tags: [
      {
        name: "web-sdk",
        color: "blue-text-gradient",
      },
      {
        name: "javascript",
        color: "white-text-gradient",
      },
    ],
    image: Appvirality,
    source_code_link: "https://github.com/22rahulrai/Appvirality-dummy",
    deployment_link: "https://22rahulrai.github.io/Appvirality-dummy/",
  },

];

export { services, technologies, coreSkills, experiences, testimonials, projects, portfolio };
