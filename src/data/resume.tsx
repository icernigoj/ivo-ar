import { Icons } from "@/components/icons";
import { HomeIcon, BriefcaseIcon, RocketIcon, MusicIcon } from "lucide-react";

export const DATA = {
  name: "Iván Cernigoj",
  initials: "IC",
  url: "https://ivo.ar",
  location: "Paris, France",
  locationLink: "https://www.google.com/maps/place/Paris",
  CVLink: "/cv.pdf",
  description: "Passionate tech lead, entrepreneur and pianist.",
  summary:
    `👨‍💻 **Tech Lead & CTO** with **12+ years** building web and mobile applications that people actually use.

I enjoy working with diverse tech stacks like **React/React Native**, **Node.js**, **NestJS**, **Next.js** and **PHP/Symfony**. Lately I've been going deep on **AI integrations**: high-performance **computer vision pipelines** on CondorVision, and **LLM-powered analysis** of official bulletins on Indicadores Argentina. What really drives me is **shipping end-to-end solutions from scratch**, whether building my own products or partnering closely with clients to understand their needs.

🚀 **Right now, I'm focused on building my own products:**

- **Founding [BAUI](https://baui.ar)**: applied AI, automation and custom software for companies, from Buenos Aires. The same kind of systems I build for my own products (document reading, computer vision, agents and data pipelines), built for other companies.

- **Co-founding [CondorVision](https://condorvision.tech)**: AI-powered visual quality control for manufacturing lines. High-performance computer vision pipelines that run 24/7, turning raw camera feeds into automated defect detection and real-time production KPIs.

- **Building [Indicadores Argentina](https://indicadores.ar)**: a platform that decodes Argentina's official bulletins and consolidates the economic indicators (blue dollar, inflation, country risk, UVA calculators) that every Argentine actually needs to read the country.

🔧 **In parallel, I've been tech-leading client teams on some interesting challenges:**

- At **LCL**, I'm tech lead on a team building a complex KYB/KYC platform from scratch for one of France's major banks - orchestrating 15+ integrations with compliance databases (Banque de France, Pappers, World-Check) while ensuring code quality and regulatory compliance in a highly demanding environment.

- At **Colas**, I had the opportunity to be tech lead on a team maintaining 5 different operational applications - from supply chain management to public-facing construction site tracking. It taught me a lot about juggling multiple priorities and keeping critical systems running smoothly.

- Created the entire tech infrastructure for **FlyLooping**, a travel startup where users can book multi-city European tours with optimized flight combinations.

I'm always curious about new technologies, but I believe the best solutions come from understanding user needs first, then choosing the right tools for the job. I try to keep things pragmatic and team-oriented, focusing on delivering solutions that actually work for the people who use them.`,
  avatarUrl: "/ivan_cernigoj.jpg",
  skills: [
    {
      category: "Programming Languages",
      items: [
        "Javascript/Typescript",
        "PHP",
        "Swift",
        "Objective C",
        "Java",
        "Python",
        "C",
        "Shell Script",
      ],
    },
    {
      category: "Frameworks & Libraries",
      items: ["Node.js", "React", "React Native", "Next.js", "NestJS", "Symfony", "GraphQL", "Tailwind CSS"],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "Amazon Web Services (AWS)",
        "S3",
        "Lambda / Serverless",
        "Microsoft Azure",
        "Docker",
        "Linux",
        "Terraform",
        "GitLab",
        "GitHub Actions",
        "Fastlane",
        "Git",
      ],
    },
    {
      category: "Databases",
      items: ["PostgreSQL", "MySQL", "DynamoDB", "Redis", "SAP HANA"],
    },
    {
      category: "Other Technologies",
      items: ["Kafka", "RabbitMQ", "WebSockets", "SSE", "Microservices", "LLMs", "Sentry", "Dynatrace", "SEO", "Stripe", "PayPal", "Web Scraping", "Elasticsearch"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/work", icon: BriefcaseIcon, label: "Work" },
    { href: "/projects", icon: RocketIcon, label: "Projects" },
    { href: "/piano", icon: MusicIcon, label: "Piano" },
  ],
  contact: {
    email: "ivancerni@gmail.com",
    tel: "+33 07 66 60 24 11",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://dub.sh/ivo-github",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://dub.sh/ivo-linkedin",
        icon: Icons.linkedin,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/ivocerni",
        icon: Icons.x,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,
        navbar: false,
      },
    },
  },
  hackathons: [],
  work: [
    {
      company: "CondorVision",
      href: "https://condorvision.tech",
      badges: ["Co-Founder"],
      location: "Argentina / France",
      title: "CTO - Co-Founder",
      logoUrl: "/condorvision.png",
      start: "2024",
      end: "Current",
      description:
        "**Co-founded and built from scratch** an AI-powered visual quality control platform for manufacturing production lines.\n\n**Led the technical development** of:\n\n - **High-performance computer vision pipelines** processing live camera feeds for real-time defect detection (24/7 operation, low-latency inference)\n - **Automated AI inference layer** running on the edge next to the cameras and syncing with cloud or on-prem servers\n - **Automated quality control workflows** that flag and reject defective products without human intervention\n - **Real-time KPI dashboard** (productivity, scrap rate, throughput) used on the shop floor\n - Architecture that **scales from 1 to 100+ production lines** per customer",
      skills: [
        "Computer Vision",
        "AI/ML",
        "Real-time Inference",
        "Edge Computing",
        "High Performance",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "AWS",
      ],
    },
    {
      company: "LCL - Theodo",
      href: "https://www.lcl.fr/",
      badges: ["Freelance"],
      location: "France",
      title: "Tech Lead",
      logoUrl: "/lcl.png",
      start: "March 2025",
      end: "Current",
      description:
        "Tech lead on a team building a comprehensive **KYB/KYC process from scratch** for one of France's major retail banks.\n\n**Key achievements**:\n\n - Architected a **NestJS hexagonal architecture** ensuring maintainability and testability\n - Orchestrated **15+ integrations** with screening services and compliance databases including **Banque de France**, **Pappers**, **World-Check**, and LCL's internal banking systems\n - Established **code quality as a priority**: comprehensive test coverage, CI/CD pipelines, code reviews, and technical documentation\n - Led technical conception and architecture proposals in a highly regulated banking environment\n - Ensured **regulatory compliance** with French banking standards and AML/KYC requirements",
      skills: [
        "Node.js",
        "NestJS",
        "AWS",
        "React Native",
        "GitLab CI",
        "Kafka",
        "PostgreSQL",
      ],
    },
    {
      company: "COLAS - Theodo",
      href: "https://www.colas.com/",
      badges: ["Freelance"],
      location: "France",
      title: "Tech Lead",
      logoUrl: "/colas.jpg",
      start: "February 2024",
      end: "February 2025",
      description:
        "Led a team of developers to **maintain and evolve 5 key operational softwares**:\n\n - Management of material supply requests\n - Waste management requests\n - HR management\n - Internal communication\n - Community-facing application to follow construction sites in the neighborhood",
      skills: [
        "React",
        "PHP",
        "Symfony",
        "Node.js",
        "React Native",
        "Azure",
        "Project Management",
        "Team Leadership",
      ],
    },
    {
      company: "Didomi",
      href: "https://www.didomi.io",
      badges: [],
      location: "France",
      title: "Full Stack Developer",
      logoUrl: "/didomi.png",
      start: "June 2022",
      end: "June 2023",
      description:
        "**Responsible for designing, developing and maintaining** the CMP module in an agile environment.\n\n**Worked on both**:\n\n - Front-end backoffice (React)\n - Back-end (nodejs, Feather.js with PostgreSQL)\n\n**Key projects**:\n\n - Self-Service module\n - CMP Config Generator\n - New CMP Console frontend\n - Multi regulation support",
      skills: [
        "React",
        "Node.js",
        "Feather.js",
        "PostgreSQL",
        "TypeScript",
        "Agile",
        "REST APIs",
      ],
    },
    {
      company: "Bouygues Immobilier",
      href: "https://www.bouygues-immobilier.com/",
      badges: ["Freelance"],
      location: "France",
      title: "Full Stack Engineer & Consultant",
      logoUrl: "/bi.png",
      start: "January 2021",
      end: "June 2022",
      description:
        "**Led the design, development, and maintenance** of comprehensive software solutions, utilizing a wide range of technologies.\n\n**Role encompassed**:\n\n - Software development\n - Offering technical advice\n - Preparing detailed proposals and contracts\n\n**Key achievements**:\n\n - Developed a **React Native application** for construction phase QA and contractor anomaly assignment\n - Created a **web-based KPIs Dashboard** with real-time data integration via websockets\n - Developed a **backoffice web application** integrated with CRM and various third-party systems",
      skills: [
        "React Native",
        "Node.js",
        "WebSocket",
        "CRM Integration",
        "Technical Writing",
        "Consulting",
      ],
    },
    {
      company: "Dashlane - Theodo",
      href: "https://www.dashlane.com/",
      badges: ["Freelance"],
      location: "France",
      title: "Full Stack Engineer & Consultant",
      logoUrl: "/dashlane.jpg",
      start: "January 2021",
      end: "July 2021",
      description:
        "**Focused on designing, developing, and maintaining** the Dashlane's backoffice.\n\n**Key responsibilities**:\n\n - Handling infrastructure administration\n - Offering technical advice\n - Formulating detailed proposals for software development projects\n - Contributing to the development and enhancement of new features\n - Ensuring continuous system optimization",
      skills: [
        "Infrastructure Management",
        "System Design",
        "Technical Writing",
        "Feature Development",
        "System Optimization",
      ],
    },
    {
      company: "FlyLooping",
      href: "https://flylooping.com",
      badges: [],
      location: "France",
      title: "CTO - Full Stack Developer",
      logoUrl: "/flylooping.jpeg",
      start: "March 2018",
      end: "December 2021",
      description:
        "**Managed, designed and carried out** all FlyLooping tech projects.\n\n**Key developments**:\n\n - Website (Symfony)\n - Flight search engine (Node.js)\n - Mobile app (React Native)\n - Set up AWS infrastructure with CI/CD",
      skills: [
        "Symfony",
        "Node.js",
        "React Native",
        "AWS",
        "CI/CD",
        "System Architecture",
        "Technical Leadership",
      ],
    },
    {
      company: "VenTuring",
      href: "#",
      badges: ["Co-Founder"],
      location: "Argentina",
      title: "CTO - Full Stack Developer",
      logoUrl: "/venturing.png",
      start: "October 2015",
      end: "July 2021",
      description:
        "**Management and development** of IT projects based on various technologies (React, React Native, Symfony, Node.js, iOS, Android).\n\n**Notable projects**:\n\n - vLogistics\n - Billetera Swift\n - vPicking\n - vHumanize\n - vBrand\n - WebMed",
      skills: [
        "React",
        "React Native",
        "Symfony",
        "Node.js",
        "iOS",
        "Android",
        "Project Management",
        "Team Leadership",
      ],
    },
    {
      company: "Webnet",
      href: "https://www.webnet.fr",
      badges: [],
      location: "France",
      title: "Full Stack Developer",
      logoUrl: "/webnet.png",
      start: "May 2017",
      end: "January 2018",
      description:
        "**Design, development and support** of PHP Symfony/Drupal 8 based web applications integrated with RabbitMQ and Node.js.",
      skills: ["PHP", "Symfony", "Drupal 8", "RabbitMQ", "Node.js"],
    },
    {
      company: "Wirsolut",
      href: "#",
      badges: [],
      location: "Argentina and Mexico",
      title: "iOS - Full Stack Developer",
      logoUrl: "/wirsolut.jpeg",
      start: "October 2015",
      end: "May 2017",
      description:
        "**Design, development and support** of iOS applications for retail and entertainment industries.\n\n**Key achievement**: Developed multi-platform marketplace applications with PayPal, MercadoPago and FedEx integration.",
      skills: [
        "iOS",
        "Swift",
        "Objective-C",
        "PayPal Integration",
        "MercadoPago",
        "FedEx Integration",
      ],
    },
    {
      company: "Deloitte",
      href: "https://www2.deloitte.com",
      badges: [],
      location: "Argentina",
      title: "SAP HANA - Full Stack Developer",
      logoUrl: "/deloitte.jpeg",
      start: "October 2012",
      end: "October 2015",
      description:
        "**Design, development and support** of decision support systems and SAP HANA-based BI boards with Web and iOS native applications.\n\n**Additional responsibilities**:\n\n - Conducted SAP HANA training\n - Developed a web platform for sentimental analysis of social media data",
      skills: [
        "SAP HANA",
        "Business Intelligence",
        "iOS",
        "Web Development",
        "Training",
        "Sentiment Analysis",
      ],
    },
  ],
  education: [
    {
      school: "Universidad Tecnológica Nacional",
      href: "https://www.utn.edu.ar/es/",
      degree: "Software Engineering",
      logoUrl: "/utn.jpg",
      start: "2012",
      end: "2018",
    },
    {
      school: "Universidad Tecnológica Nacional",
      href: "https://www.utn.edu.ar/es/",
      degree: "Electronic Engineering",
      logoUrl: "/utn.jpg",
      start: "2010",
      end: "2012",
    },
    {
      school: "República Francesa High School",
      href: "https://www.linkedin.com/school/escuela-t%C3%A9cnica-n%C2%BA-28-rep%C3%BAblica-francesa/people/?originalSubdomain=ar",
      degree: "Technician in Electronics",
      logoUrl: "/rep-francesa.png",
      start: "2003",
      end: "2009",
    },
  ],
  projects: [
    {
      title: "BAUI",
      href: "https://baui.ar",
      dates: "2026 - Present",
      active: true,
      description:
        "A studio for **applied AI, automation and custom software**, based in Buenos Aires and working in Spanish, English and French.\n\n**What we build**:\n\n- **Document reading**: invoices, contracts and scans read field by field, with doubtful cases flagged for a person\n- **Computer vision** on cameras, processed on site\n- **AI agents** that query company data through MCP and APIs\n- Internal systems, portals, integrations and dashboards that hold it all together",
      technologies: [
        "LLMs",
        "AI Agents",
        "MCP",
        "Computer Vision",
        "Next.js",
        "Node.js",
        "PostgreSQL",
      ],
      links: [
        {
          type: "Website",
          href: "https://baui.ar",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/baui.png",
      video: "",
    },
    {
      title: "CondorVision",
      href: "https://condorvision.tech",
      dates: "2024 - Present",
      active: true,
      description:
        "AI-powered **automated quality control** for manufacturing production lines. The system runs **24/7** detecting defects, verifying products and optimizing production metrics in real time.\n\n**Key capabilities**:\n\n- **High-performance computer vision pipelines** with low-latency inference on live camera feeds\n- **Automated AI defect detection** and product rejection without human intervention\n- Real-time KPI dashboard (productivity, scrap rate, throughput)\n- Edge computing on the line + cloud or on-premise deployment\n- Scales from 1 to 100+ production lines",
      technologies: [
        "Computer Vision",
        "AI/ML",
        "Real-time Inference",
        "Edge Computing",
        "High Performance",
        "Next.js",
        "Node.js",
      ],
      links: [
        {
          type: "Website",
          href: "https://condorvision.tech",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/condorvision.png",
      video: "",
    },
    {
      title: "Indicadores Argentina",
      href: "https://indicadores.ar",
      dates: "2024 - Present",
      active: true,
      description:
        "A platform that **decodes Argentina's bureaucracy** and turns official data into something citizens can actually use.\n\n**What it tracks**:\n\n- Official bulletins (national, Buenos Aires province, CABA)\n- Real-time indicators: **blue dollar**, country risk, inflation\n- Economic calculators: dollar conversions, fixed-term deposits, **UVA credits**\n- Public works and tender monitoring\n- Impact-rated articles (positive / neutral / negative)",
      technologies: [
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "Web Scraping",
        "SEO",
      ],
      links: [
        {
          type: "Website",
          href: "https://indicadores.ar",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/indicadores.png",
      video: "",
    },
    {
      title: "Greenny",
      href: "#",
      dates: "2023",
      active: true,
      description:
        "Co-founded and developed from scratch a **SaaS** for companies to **measure**, **reduce** and **compensate** their CO2 footprint.\n\nIncludes a **backoffice powered by AI** to track CO2 footprint and a **mobile application** for employees to reduce and compensate their CO2 footprint.",
      technologies: [
        "Next.js",
        "Node.js",
        "React Native",
        "AWS",
        "AI integration",
      ],
      links: [
        {
          type: "Website",
          href: "https://greenny.io",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "iOS App",
          href: "https://apps.apple.com/us/app/greenny/id6451487691",
          icon: <Icons.iOS className="size-3" />,
        },
        {
          type: "Android App",
          href: "https://play.google.com/store/apps/details?id=com.greenny",
          icon: <Icons.android className="size-3" />,
        },
      ],
      image: "/greenny.webp",
      video: "",
      youtubeVideo: "https://www.youtube.com/watch?v=2kfXieH9fwI",
    },
    {
      title: "Didomi CMP Platform",
      href: "https://www.didomi.io",
      dates: "2022 - 2023",
      active: false,
      description:
        "Developed and maintained **Didomi's Consent Management Platform (CMP)** serving millions of users across Europe.\n\n**Key features built**:\n\n- Self-Service configuration module\n- Multi-regulation compliance (GDPR, CCPA, LGPD)\n- Real-time consent analytics dashboard\n- Advanced CMP configuration generator",
      technologies: [
        "React",
        "Node.js",
        "Feather.js",
        "PostgreSQL",
        "TypeScript",
        "Elasticsearch",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.didomi.io",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/didomi.png",
      video: "",
    },
    {
      title: "Colas Project Management",
      href: "#",
      dates: "2024 - Present",
      active: true,
      description:
        "Led a team of developers to **maintain and evolve 5 key operational softwares**:\n\n - Management of material supply requests\n - Waste management requests\n - HR management\n - Internal communication\n - Community-facing application to follow construction sites in the neighborhood",
      technologies: [
        "React",
        "PHP Symfony",
        "Node.js",
        "react-native",
        "Azure",
      ],
      links: [],
      image: "/colas.jpg",
      video: "",
    },
    {
      title: "FlyLooping",
      href: "https://flylooping.com",
      dates: "2018 - 2021",
      active: false,
      description:
        "Developed from scratch all **flylooping.com** software, a travel startup allowing users to book multi-city Loop tours with a single click.\n\nKey components:\n\n - **Node.js**-based flight search and optimization engine\n - Website using **Symfony framework**\n - **React Native** mobile application\n - APIs with Swagger documentation\n - Comprehensive payment solution integrating **Stripe**, **PayPal**, and **Lydia**\n - **Amadeus GDS** integration for real-time flight data\n - **AWS**-based infrastructure with CI/CD pipeline",
      technologies: ["Symfony", "Node.js", "React Native", "AWS"],
      links: [
        {
          type: "Website",
          href: "https://flylooping.com",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "iOS App",
          href: "https://apps.apple.com/app/flylooping/id1522473601",
          icon: <Icons.iOS className="size-3" />,
        },
        {
          type: "Android App",
          href: "https://play.google.com/store/apps/details?id=com.flylooping",
          icon: <Icons.android className="size-3" />,
        },
      ],
      image: "/flylooping.jpeg",
      video: "",
    },
  ],
  languages: [
    {
      name: "French",
      level: "Fluent",
      image: "/fr.svg",
    },
    {
      name: "English",
      level: "Fluent",
      image: "/us.svg",
    },
    {
      name: "Spanish",
      level: "Native",
      image: "/ar.svg",
    },
  ],
  softSkills: [
    "Project Management",
    "Scrum Master",
    "Roadmap Drafting",
    "Contract Drafting",
    "Hiring Interviews",
  ],
  hobbies: ["Piano", "Guitar", "Reading", "Biking", "Swimming", "Football"],
  piano: {
    introduction: `I started playing piano when I was 10 years old. Over the years, I've built up a repertoire spanning from **Bach** and **Mozart** to **Chopin**, **Liszt**, and **Rachmaninov**.

Music has always been a counterbalance to my work in tech - a different kind of discipline that requires patience, practice, and emotional expression. I particularly enjoy the **Romantic period** composers, with Chopin being my favorite.`,
    songs: [
      // Bach
      { title: "Prelude No. 1 in C major", composer: "J.S. Bach" },
      { title: "Prelude No. 2 in C minor", composer: "J.S. Bach" },
      // Beethoven
      { title: "Sonata No. 14 'Moonlight' (all movements)", composer: "Beethoven" },
      { title: "Sonata No. 8 'Pathétique' (all movements)", composer: "Beethoven" },
      { title: "Sonata No. 23 'Appassionata' (mov. 2 & part of 3)", composer: "Beethoven" },
      { title: "Für Elise", composer: "Beethoven" },
      // Mozart
      { title: "Fantasia in D minor K397", composer: "Mozart" },
      { title: "Sonata No. 16 in C major K545 (part of mov. 1 & 2)", composer: "Mozart" },
      { title: "Sonata No. 11 'Alla Turca' K331 (mov. 3)", composer: "Mozart" },
      // Chopin
      { title: "Grande Valse Brillante Op. 18 in E-flat major", composer: "Chopin" },
      { title: "Waltz Op. 34 No. 2 in A minor", composer: "Chopin" },
      { title: "Waltz Op. 64 No. 1 'Minute' in D-flat major", composer: "Chopin" },
      { title: "Waltz Op. 64 No. 2 in C-sharp minor", composer: "Chopin" },
      { title: "Waltz Op. 69 No. 2 in B minor", composer: "Chopin" },
      { title: "Waltz Posth. No. 14 in E minor", composer: "Chopin" },
      { title: "Waltz Posth. No. 21 in C minor", composer: "Chopin" },
      { title: "Waltz in A minor B.150", composer: "Chopin" },
      { title: "Ballade No. 1 in G minor (first part)", composer: "Chopin" },
      { title: "Etude Op. 10 No. 1 in C major", composer: "Chopin" },
      { title: "Etude Op. 10 No. 12 'Revolutionary' in C minor", composer: "Chopin" },
      { title: "Etude Op. 25 No. 1 in A-flat major", composer: "Chopin" },
      { title: "Etude Op. 25 No. 12 'Ocean' in C minor", composer: "Chopin" },
      { title: "Prelude Op. 28 No. 4 in E minor", composer: "Chopin" },
      { title: "Nocturne Op. 9 No. 1 in B-flat minor", composer: "Chopin" },
      { title: "Nocturne Op. 9 No. 2 in E-flat major", composer: "Chopin" },
      { title: "Nocturne Op. 27 No. 2 in D-flat major", composer: "Chopin" },
      { title: "Nocturne Op. 55 No. 1 in F minor", composer: "Chopin" },
      { title: "Nocturne Op. 55 No. 2 in E-flat major", composer: "Chopin" },
      { title: "Piano Concerto No. 1 in E minor (excerpts)", composer: "Chopin" },
      // Liszt
      { title: "Liebesträum No. 3", composer: "Liszt" },
      { title: "Hungarian Rhapsody No. 2", composer: "Liszt" },
      { title: "Paganini Etude No. 3 'La Campanella' (partial)", composer: "Liszt" },
      // Others
      { title: "Clair de Lune (Suite Bergamasque)", composer: "Debussy" },
      { title: "Arabesque No. 1", composer: "Debussy" },
      { title: "Le Cygne (Carnival of the Animals)", composer: "Saint-Saëns" },
      { title: "Gymnopédie No. 1", composer: "Satie" },
      { title: "Gnossiennes", composer: "Satie" },
      { title: "Etude Op. 8 No. 12 in D-sharp minor", composer: "Scriabin" },
      { title: "Prelude Op. 23 No. 5 in G minor", composer: "Rachmaninoff" },
      { title: "Prelude Op. 3 No. 2 in C-sharp minor", composer: "Rachmaninoff" },
      { title: "Piano Concerto No. 2 (excerpts)", composer: "Rachmaninoff" },
      { title: "The Man I Love", composer: "Gershwin" },
      { title: "Piano Concerto in F (excerpts)", composer: "Gershwin" },
      { title: "Libertango", composer: "Piazzolla" },
      { title: "Adiós Nonino", composer: "Piazzolla" },
      { title: "Las Cuatro Estaciones Porteñas", composer: "Piazzolla" },
      // Fun
      { title: "Himno Nacional Argentino", composer: "Traditional" },
      { title: "Super Mario Bros Main Theme", composer: "Koji Kondo" },
      { title: "Zelda's Fairy Fountain", composer: "Koji Kondo" },
    ],
    videos: [],
  },
} as const;