const TEXT = {
  settings: {
    font: "'Muli', sans-serif",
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
    tabletColumns: 2,
    desktopColumns: 12
  },
  hero: {
    visible: true,
    name: "John Lawrence Missal",
    bio: "DevOps & Cloud — Built 4 hands-on projects covering AWS Linux servers, Dockerized APIs, CI/CD automation, and Kubernetes monitoring with Prometheus & Grafana.",
    githubBtn: `<img src="https://github.githubassets.com/assets/GitHub-Mark-ea2971cee799.png" alt="" style="width:28px;height:28px;object-fit:contain;display:block;flex:none">`,
    resumeBtn: "Resume",
    githubLink: "https://github.com/jlm-world",
    resumeLink: "./meow/jlmresume.pdf"
  },
  sections: [
    {
      id: "skills",
      title: "Skills",
      type: "skills",
      visible: true,
      columns: 4,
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
      id: "proj",
      title: "Projects | 5",
      type: "items",
      visible: true,
      columns: 8,
      items: [





        {
          emoji: "📊",
          title: "Kubernetes & Monitoring",
          role: " Observability",
          date: "Kubernetes • Minikube • Docker • Prometheus • Grafana • Node Exporter • cAdvisor • Nginx Exporter",
          details: [
            "Ran containerized apps on Kubernetes: Minikube using deployments and services.",
            "Learned how orchestration helps manage multiple containers together.",
            "Set up Prometheus, Grafana, Node Exporter, cAdvisor, and Nginx Exporter to monitor the system.",
            "Created simple dashboards to track CPU, memory, container health, and Nginx performance so issues could be noticed earlier."
          ]
        },
        {
          emoji: "⚙",
          title: "CI/CD Pipeline",
          role: " Automation & Deployment",
          date: "GitHub Actions • Docker • Docker Hub • CI/CD • Git",
          details: [
            "Built a basic CI/CD pipeline with GitHub Actions to handle build, test, and deploy steps automatically on every push.",
            "Used Docker to containerize the app and pushed images to Docker Hub for consistent deployments.",
            "Learned how automation helps avoid repeated manual work and keeps the deployment process more consistent."
          ]
        },
        {
          emoji: "🐍",
          title: "Inventory API",
          role: " Backend & Containerization",
          date: "Flask • Python • PostgreSQL • REST APIs • Pytest • CRUD • Docker • Docker Compose",
          details: [
            "Built an inventory API with Flask and PostgreSQL for complete CRUD operations: add, get, update, and delete.",
            "Added Pytest tests to check the API behaviour and catch basic issues early.",
            "Used Docker and Docker Compose to run the project consistently on any machine without setup problems."
          ]
        },

        {
          emoji: "☁",
          title: "SysAdmin Box",
          role: "AWS & Linux Administration",
          date: "AWS • EC2 • Amazon Linux • Nginx • Cron • Systemd • S3 • Security Groups • SSH • UFW • IAM",
          details: [
            "Set up a Linux server on AWS EC2 running Amazon Linux 2023 with Nginx for hosting.",
            "Used Cron and Systemd for nightly log cleanup and automatic S3 backups, so the server stayed clean and data stayed safe.",
            "Followed basic security practices with Security Groups, SSH key based access, UFW, and IAM to keep the server protected."
          ]
        },

        {
          emoji: "🌐",
          title: "JLM Portfolio",
          role: "Portfolio Site & Control Panel",
          date: "HTML • CSS • JavaScript • GitHub Pages • is-a.dev",
          details: [
            "Minimal and clean  portfolio site with control-panel system: edit TEXT in text.js to change content, no rebuild needed.",
            "Rendering engine in script.js reads TEXT and paints hero, skills, projects, and contact sections.",
            "Added page system for projects, 4 per page on PC, all on phone, with role links to each project's README."
          ]
        }
      ]
    },

     {
      id: "edu",
      title: "Education",
      type: "items",
      visible: false,
      columns: 12,
      items: []
    },

    {
      id: "exp",
      title: "Experience",
      type: "items",
      visible: false,
      columns: 12,
      items: []
    },
    {
      id: "contact",
      title: "Let's Connect! 🥰",
      type: "socials",
      visible: true,
      columns: 8,
      socials:

        [
          { icon: "https://commons.wikimedia.org/wiki/Special:FilePath/LinkedIn%20icon.svg", text: "linkedin", link: "https://www.linkedin.com/in/johnlawrencemissal/" },
          { icon: "https://commons.wikimedia.org/wiki/Special:FilePath/Gmail%20icon%20(2020).svg", text: "email me", link: "mailto:johnlawrencemissal@gmail.com" },
          { icon: "https://commons.wikimedia.org/wiki/Special:FilePath/WhatsApp.svg", text: "text me", link: "https://wa.me/917542066419" },
          { icon: "https://commons.wikimedia.org/wiki/Special:FilePath/Instagram%20logo%202022.svg", text: "instagram", link: "https://www.instagram.com/john.lawrence.missal/" },
          { icon: "https://commons.wikimedia.org/wiki/Special:FilePath/Blogger.svg", text: "my blogs", link: "https://jlm.mataroa.blog/" } , 

         { icon: "https://cdn.simpleicons.org/discord/5865F2", text: "discord", link: "https://discord.com/users/604316244455456791" }
        ]

    }
  ]
};

