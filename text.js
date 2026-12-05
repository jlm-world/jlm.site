// ============================================
// PORTFOLIO CONTROL PANEL
// Edit this file to manage your entire portfolio.
// Add, remove, rename, reorder, hide and style sections here.
// ============================================

const TEXT = {
  // ---------- GLOBAL APPEARANCE ----------
  settings: {
    font: "'Mulish', sans-serif",
    background: "#000",
    textColor: "#e4e4e7",
    mutedColor: "#a1a1aa",
    cardBackground: "#131514",
    borderColor: "#27272a",
    chipBackground: "#27272a",
    chipBorder: "#3f3f46",
    accentColor: "#a1a1aa",
    cardRadius: "14px",
    cardPadding: "22px",
    desktopCardPadding: "26px",
    pagePadding: "24px 16px",
    desktopPagePadding: "8px",
    sectionGap: "13px",
    desktopSectionGap: "12px",
    maxWidth: "2120px",
    labelSize: "21px",
    headingSize: "24px",
    desktopHeadingSize: "30px",
    bodySize: "13px",
    desktopBodySize: "15px",
    chipSize: "11px",
    desktopChipSize: "13px",
    fontWeight: "700",
    borderWidth: "1px",
    // Responsive layout: number of columns at each screen size.
    tabletColumns: 2,
    desktopColumns: 12
  },

  // ---------- HERO ----------
  hero: {
    visible: true,
    name: "John Lawrence Missal",
    bio: "Cloud & DevOps Enthusiast who loves clean systems, solving problems, and learning every day.",
    githubBtn: "GitHub Profile",
    resumeBtn: "Resume",
    githubLink: "https://github.com/jlm-world",
    resumeLink: "./meow/jlmresume.pdf"
  },

  // ---------- SECTIONS ----------
  // Add a section object to add a new box.
  // Remove an object to delete a box. Change order to rearrange boxes.
  // types: "skills", "items", "socials", "text", "links"
  // columns: desktop grid width from 1 to 12.
  sections: [
    {
      id: "skills",
      title: "Skills",
      type: "skills",
      visible: true,
      columns: 5,
      categories: [
  { cat: "Programming", chips: ["Python", "Bash"] },
  { cat: "Backend & Database", chips: ["Flask", "REST APIs", "PostgreSQL", "Pytest"] },
  { cat: "Frontend", chips: ["HTML", "CSS", "JavaScript"] },
  { cat: "Cloud & Linux", chips: ["AWS", "EC2", "S3", "IAM", "Linux", "Ubuntu"] },
  { cat: "Containers & CI/CD", chips: ["Docker", "Docker Compose", "Kubernetes", "Minikube", "GitHub Actions"] },
  { cat: "Web & Networking", chips: ["Nginx", "SSH", "HTTP", "Security Groups"] },
  { cat: "Monitoring & Automation", chips: ["Prometheus", "Grafana", "Cron", "Systemd"] },
  { cat: "Version Control", chips: ["Git", "GitHub"] }
]
    },
    {
      id: "experience",
      title: "Projects",
      type: "items",
      visible: true,
      columns: 7,
      items: [
  {
    emoji: "📊",
    title: "Kubernetes & Monitoring",
    role: "— Orchestration & Observability",
    date: "Kubernetes • Minikube • Docker • Prometheus • Grafana • Node Exporter • cAdvisor • Nginx Exporter",
    details: [
      "Ran containerized apps on Kubernetes: Minikube using deployments and services.
● Learned how orchestration helps manage multiple containers together.
● Set up Prometheus, Grafana, Node Exporter, cAdvisor, and Nginx Exporter to monitor the system.
● Created simple dashboards to track CPU, memory, container health, and Nginx performance so issues could be
noticed earlier.",
      "Configured health probes, HPA autoscaling, Prometheus, Grafana, exporters, and Uptime Kuma alerts."
    ]
  },
  {
    emoji: "⚙️",
    title: "CI/CD Pipeline",
    role: "— Automation & Deployment",
    date: "GitHub Actions • Docker • Docker Hub • CI/CD • Git",
    details: [
      "Built a GitHub Actions pipeline to test and build the Inventory API.",
      "Published Docker images to Docker Hub and automated deployment to AWS EC2 over SSH."
    ]
  },
  {
    emoji: "🐍",
    title: "Inventory API",
    role: "— Backend & Containerization",
    date: "Flask • Python • PostgreSQL • REST APIs • Pytest • CRUD • Docker • Docker Compose",
    details: [
      "Built a Flask REST API with CRUD operations backed by PostgreSQL.",
      "Containerized the application using Docker and Docker Compose, with automated Pytest coverage."
    ]
  },
  {
    emoji: "☁️",
    title: "SysAdmin Box",
    role: "— AWS & Linux Administration",
    date: " AWS • EC2 • Amazon Linux • Nginx • Cron • Systemd • S3 • Security Groups • SSH • UFW • IAM",
    details: [
      "Automated Linux server administration on AWS EC2 with Nginx.",
      "Implemented scheduled log cleanup and compressed S3 backups using Bash, Python, Boto3, Cron, and IAM roles."
    ]
  }
]
    },
    {
      id: "projects",
      title: "Experience",
      type: "items",
      visible: true,
      columns: 12,
      items: []
    },
    {
      id: "contact",
      title: "Contact & Socials",
      type: "socials",
      visible: true,
      columns: 4,
      socials: [
        { emoji: "🔗", text: "linkedin", link: "https://www.linkedin.com/in/johnlawrencemissal/" },
        { emoji: "✉", text: "email me", link: "mailto:johnlawrencemissal@gmail.com" },
        { emoji: "💬", text: "text me", link: "https://wa.me/917542066419" },
        { emoji: "📸", text: "instagram", link: "https://www.instagram.com/john.lawrence.missal/" },
        { emoji: "💭", text: "my blogs", link: "https://jlm.mataroa.blog/" }
      ],
      connectText: "Let's Connect!",
      connectGif: "https://media.tenor.com/PWbM1G5ybiQAAAAM/hello-kitty.gif"
    }
  ]
};

// ---------- ADDITIONAL BOX EXAMPLES ----------
// Copy one object into TEXT.sections to create another box:
//
// {
//   id: "certifications",       // unique ID
//   title: "Certifications",   // box heading
//   type: "items",
//   visible: true,
//   columns: 6,                 // desktop width: 1–12
//   items: [
//     { emoji: "🏆", title: "Certification name", date: "2026", details: ["Details here."] }
//   ]
// }
//
// Simple text box:
// {
//   id: "about",
//   title: "About Me",
//   type: "text",
//   visible: true,
//   columns: 12,
//   content: "Write your paragraph here."
// }
//
// Links box:
// {
//   id: "other-links",
//   title: "More Links",
//   type: "links",
//   visible: true,
//   columns: 6,
//   links: [{ emoji: "🔗", text: "Website", link: "https://example.com" }]
// }
