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
    resumeLink: "../meow/resume.pdf"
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
        { cat: "Programming", chips: ["Python (Boto3)", "Bash"] },
        { cat: "Backend / Frameworks", chips: ["Flask", "PostgreSQL"] },
        { cat: "Frontend", chips: ["HTML", "CSS", "JavaScript"] },
        { cat: "DevOps", chips: ["AWS (EC2, S3, IAM, VPC)", "Docker Compose", "Kubernetes (Minikube)", "GitHub Actions", "CI/CD", "Nginx", "UFW"] },
        { cat: "Monitoring & Tools", chips: ["Prometheus", "Grafana", "Node Exporter", "Uptime Kuma", "Git", "Linux (Ubuntu)", "Cron", "Systemd"] }
      ]
    },
    {
      id: "experience",
      title: "Projects",
      type: "items",
      visible: true,
      columns: 7,
      items: [
        { emoji: "✨", title: "Observability", date: "Nov 2023 - Jan 2025", details: ["Built backend APIs and services."] },
        { emoji: "🐾", title: "CI/CD", date: "Feb 2023 - May 2023", details: ["Built Python tools and automations."] },
        { emoji: "🎨", title: "Inventory API", date: "Apr 2020 - Dec 2022", details: ["Worked on web applications and features."] },
        { emoji: "🌱", title: "SysAdmin Box", date: "Aug 2018 - Jan 2019", details: ["Internship - learned software development."] }
      ]
    },
    {
      id: "projects",
      title: "Experience",
      type: "items",
      visible: true,
      columns: 12,
      items: [
        { emoji: "☁️", title: "SysAdmin Box", role: "— AWS & Linux Administration", date: "2026", details: ["Deployed an Amazon Linux server on AWS EC2 with Nginx.", "Automated log cleanup and S3 backups using Bash, Python, Boto3, and cron."] },
        { emoji: "🐍", title: "Inventory API", role: "— Backend & Docker", date: "2026", details: ["Built a Flask REST API connected to PostgreSQL.", "Containerized the application using Docker and Docker Compose."] },
        { emoji: "⚙️", title: "CI/CD Pipeline", role: "— Automation & Deployment", date: "2026", details: ["Implemented automated testing and deployment workflows using GitHub Actions.", "Built and published Docker images for the Inventory API."] },
        { emoji: "📊", title: "Kubernetes & Monitoring", role: "— Orchestration & Observability", date: "2026", details: ["Deployed the Inventory API, PostgreSQL, and Nginx on Minikube.", "Configured Prometheus, Grafana, Node Exporter, cAdvisor, Nginx Exporter, and Uptime Kuma alerts."] }
      ]
    },
    {
      id: "contact",
      title: "Contact & Socials",
      type: "socials",
      visible: true,
      columns: 4,
      socials: [
        { emoji: "🔗", text: "linkedin", link: "https://www.linkedin.com/in/john-lawrence-missal-3b5a8b20a/" },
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
