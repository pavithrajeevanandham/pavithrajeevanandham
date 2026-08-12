import DatabaseIcon from "./icons/DatabaseIcon";
import ClipboardCheckIcon from "./icons/ClipboardCheckIcon";
import GlobeIcon from "./icons/GlobeIcon";
import ZapIcon from "./icons/ZapIcon";

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const PROJECTS = [
  {
    name: "amazon-web-scraper",
    desc: "A Python scraper that pulls Amazon Best Seller listings — built to practice reliable, structured data extraction at scale.",
    tags: ["Python", "Web Scraping"],
    url: "https://github.com/pavithrajeevanandham/amazon-web-scraper",
  },
  {
    name: "blogapp-backend-django",
    desc: "A backend API for a blogging app built with Django — models, routes, and data handling for a real application.",
    tags: ["Python", "Django", "REST API"],
    url: "https://github.com/pavithrajeevanandham/blogapp-backend-django",
  },
  {
    name: "netflix-eda-using-python",
    desc: "Exploratory data analysis on the Netflix catalog dataset — cleaning, transforming, and surfacing patterns in Python.",
    tags: ["Python", "Pandas", "EDA"],
    url: "https://github.com/pavithrajeevanandham/netflix-eda-using-python",
  },
  {
    name: "zomato-restaurants-data-analysis",
    desc: "SQL-driven analysis of Zomato restaurant data — querying, aggregating, and drawing insight from a real-world dataset.",
    tags: ["SQL", "Data Analysis"],
    url: "https://github.com/pavithrajeevanandham/zomato-restaurants-data-analysis",
  },
  {
    name: "customer-shopping-data",
    desc: "Customer shopping data analysis in Excel — segmenting and summarizing purchase behavior for business insight.",
    tags: ["Excel", "Data Analysis"],
    url: "https://github.com/pavithrajeevanandham/customer-shopping-data",
  },
];

export const SERVICES = [
  {
    icon: DatabaseIcon,
    title: "Data Extraction & Research",
    desc: "Pulling structured, reliable datasets out of scattered or messy sources — web, documents, internal systems — using Python, Selenium, BeautifulSoup, and Scrapy, then organizing them so they're actually usable.",
    proof: "Multi-source datasets, consistently verified",
  },
  {
    icon: ClipboardCheckIcon,
    title: "Data Entry & Quality Checking",
    desc: "Fast, accurate entry at volume, paired with a second pass for discrepancies. Built for teams that can't afford to re-check their own numbers.",
    proof: "100% accuracy on live billing operations",
  },
  {
    icon: GlobeIcon,
    title: "Website Creation",
    desc: "Clean, functional websites and internal tools — from a portfolio page to a working POS or tracking module — built with React, Django, Flask, and PostgreSQL, and made to be handed over and actually maintained.",
    proof: "Shipped features under live deadlines",
  },
  {
    icon: ZapIcon,
    title: "Process Automation",
    desc: "Turning repetitive manual work — task allocation, tracking, reporting, browser-based workflows — into a system that runs itself using Python, Puppeteer, and REST APIs, so the team spends time on the work that matters.",
    proof: "80% reduction in manual admin workload",
  },
];

export const EXPERIENCE = [
  {
    role: "Self-Employed — Freelance Developer & Data Consultant",
    org: "Self-Employed",
    period: "Jul 2024 — Present",
    points: [
      "Delivering data extraction, web scraping, and automation projects for clients using Python, Selenium, and Scrapy.",
      "Building and maintaining small business websites and internal tools with React, Django, and Flask.",
      "Handling data entry and quality-checking engagements with the same accuracy standards from full-time roles.",
    ],
  },
  {
    role: "Software Engineer",
    org: "Staan Bio-Med Engineering Pvt. Ltd.",
    period: "Jan 2024 — Jul 2024",
    points: [
      "Managed real-time billing and transaction processing for the POS module during live conferences — 100% accuracy under time pressure.",
      "Coordinated with stakeholders to gather requirements, resolve issues, and keep project status visible.",
      "Documented processes and workflows to support team training.",
    ],
  },
  {
    role: "Software Engineer",
    org: "TJ Green Energy Pvt. Ltd.",
    period: "Apr 2022 — Dec 2023",
    points: [
      "Built an internal task allocation and tracking system — cut manual admin workload by 80% and raised team accountability.",
      "Coordinated task assignments across developers, QC, and QA to keep delivery on schedule.",
      "Ran weekly training sessions for new joiners on data processing.",
      "Owned data quality verification, catching and flagging discrepancies.",
    ],
  },
  {
    role: "Data Extraction & Research Analyst",
    org: "TJ Green Energy Pvt. Ltd.",
    period: "Nov 2021 — Mar 2022",
    points: [
      "Collected, organized, and maintained large multi-source datasets for accuracy and consistency.",
      "Supported research and operations teams with reliable, quality-checked data.",
    ],
  },
];

export const SKILLS = {
  "Technical Stack": ["Python", "React", "Django", "Flask", "PostgreSQL", "REST APIs", "GitHub", "Postman"],
  "Web Scraping & Automation": ["Selenium", "BeautifulSoup", "Scrapy", "Puppeteer"],
  "Data & Quality": ["Data Entry", "Data Extraction", "Quality Verification", "Discrepancy Flagging", "Record Management"],
  "Coordination": ["Stakeholder Communication", "Task Tracking", "Team Training", "Workflow Documentation", "Scheduling"],
  "Tools": ["MS Office (Word, Excel)", "Google Workspace", "Basic CRM Tools", "Email Management"],
  "Languages": ["Tamil — Native", "English — Professional"],
};

export const CONTACT = {
  email: "pavithrajeevanandham22@gmail.com",
  phone: "+91 95973 46xxx",
  phoneHref: "+919597346xxx",
  github: "https://github.com/pavithrajeevanandham",
  linkedin: "https://in.linkedin.com/in/pavithran-jeevanantham-616271380",
  location: "Coimbatore, Tamil Nadu, IN",
};
