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
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Material Ui",
    icon: mui,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express Js",
    icon: express,
  },
  {
    name:"Angular",
    icon: angular,
  },
  {
    name: "dotnet",
    icon: dotnet,
  },
  {
    name: "Csharp",
    icon: Csharp,
  },
  {
    name: "IIS",
    icon: iis,
  },
  {
    name: "java",
    icon: java,
  },
  {
    name: "python",
    icon: python,
  },

  // Database Technologies

  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySql",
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
    name: "git",
    icon: git,
  },
  {
    name: "AWS",
    icon: aws,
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

const experiences = [
  {
    title: "Associate Software Engineer - Trainee",
    company_name: "Outplay",
    icon: outplay_logo,
    iconBg: "#383E56",
    date: "July 2025 – Mar 2026",
    points: [
      "Architected and implemented a multi-language localization engine across Web, Android, and iOS SDKs, supporting dynamic UI rendering based on LanguageCode with an automated English fallback — enabling the product to serve international markets.",
      "Developed a cross-platform URL validation feature covering the database layer, SDK-compatible REST APIs, and a comprehensive admin dashboard to streamline moderation of user-submitted referral content across AppVirality.",
      "Engineered an iframe-compatible web interface to bridge the gap between existing Web SDKs and mobile platforms, enabling seamless integration for mobile apps using dynamic parameter-based rendering.",
      "Built a robust automated scheduling service using .NET CRON jobs to process GrowthScore contacts every 5 minutes, ensuring high-reliability, time-sensitive delivery of NPS surveys.",
      "Spearheaded recovery of a critical legacy codebase, diagnosing and resolving service failures that had halted the pipeline; successfully stabilized the system and restored the development workflow.",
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
    name: "Home Haven",
    description:
      "Home Haven is a web application that allows listing and booking rental properties. Users can list their spaces, while others can seamlessly browse, explore, and book accommodations with ease.",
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
    deployment_link: "https://home-haven-nu.vercel.app/",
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

  // in future i will add this project
  {
    name: "Snake-Ladder Game",
    description:
      " A simple, interactive two-player Snakes & Ladders game for the console, built with C# and .NET 8. Play head-to-head, roll the dice, and race to 100!",
    tags: [
      {
        name: "csharp",
        color: "blue-text-gradient",
      },
      {
        name: ".net",
        color: "green-text-gradient",
      },
    ],
    image: snake_ladder, // Using your existing logo as a placeholder
    source_code_link: "https://github.com/22rahulrai/Console-Snakes-Ladders-2player",
    // deployment_link: "https://github.com/22rahulrai/Console-Snakes-Ladders-2player",
  },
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

export { services, technologies, experiences, testimonials, projects, portfolio };
