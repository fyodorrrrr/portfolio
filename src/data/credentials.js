export function credentialSlug(credential) {
  return credential.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const credentials = [
  {
    category: "Certifications & Training",
    title: "Data Analytics Certification",
    issuer: "Pearson VUE",
    date: "2026",
    verifyUrl: "https://www.credly.com/badges/5a84ace0-79a5-4080-b3b8-ada4255e8400/public_url",
    logo: "/assets/logo/pearson-vue.svg",
    // No scanned certificate yet, so no `image` (the modal would present a logo as the certificate).
    // `modal: true` still opens the compact details dialog; add an `image` once the scan exists.
    modal: true,
    description:
      "Earned an industry certification in core data analytics: preparing datasets, applying statistical reasoning and turning data into decisions. Verified through Credly.",
    skills: ["Data Analytics", "Statistical Reasoning"],
  },
  {
    category: "Certifications & Training",
    title: "Google AI Essentials",
    issuer: "Google · Coursera",
    date: "2026",
    verifyUrl: "https://coursera.org/verify/specialization/W8HH2G9XW45E",
    logo: "/assets/logo/google.svg",
    image: "/assets/certificates/google-ai-essentials.webp",
    description:
      "Completed Google's five-course specialization on using AI tools at work, from prompting to responsible use. Practised applying AI to improve productivity across a workflow.",
    skills: ["AI Fundamentals", "Prompting", "Responsible AI", "AI Productivity"],
    fullDate: "Nov 18, 2026",
    credentialId: "W8HH2G9XW45E",
    result: "5-course specialization",
  },
  {
    category: "Certifications & Training",
    title: "AI For Everyone",
    issuer: "DeepLearning.AI · Coursera",
    date: "2026",
    verifyUrl: "https://coursera.org/verify/ZHLETY91K1QT",
    logo: "/assets/logo/deeplearning-ai.png",
    image: "/assets/certificates/ai-for-everyone.webp",
    description:
      "Completed Andrew Ng's non-technical course on what AI can and can't do and how AI projects are run. Learned how to apply AI thoughtfully inside an organization.",
    skills: ["AI Fundamentals", "Machine Learning", "AI Strategy"],
    fullDate: "Oct 7, 2026",
    credentialId: "ZHLETY91K1QT",
  },
  {
    category: "Hackathons & Competitions",
    title: "TEAM EVERFORGE: 2nd Runner-Up — Regional Hackathon",
    issuer: "DOST Hack4AProgress",
    date: "2026",
    verifyUrl: null,
    logo: "/assets/logo/dostlogo.svg",
    image: "/assets/certificates/hack4aprogress.webp",
    modal: true,
    description:
      "Built AgriWise, a GIS and AI platform that turns scattered CALABARZON farm data into crop forecasts, market recommendations and a cited Q&A assistant. Placed 2nd Runner-Up with a team of three after a two-day build.",
    skills: ["Machine Learning", "RAG", "FastAPI", "Next.js"],
    result: "2nd Runner-Up — Regional",
    // Award placement: the row gets the green recognition highlight.
    recognition: true,
    feature: {
      label: "Read university feature",
      href: "https://lspu.edu.ph/news/everforge-earns-spot-in-regional-ai-hackathon",
    },
    related: { label: "See the AgriWise project", href: "/projects/agriwise" },
  },
  {
    category: "Hackathons & Competitions",
    title: "TEAM CODEBEARERS: 1st Runner-Up — IDOL Hackathon",
    issuer: "Meralco Power Academy · Meralco",
    date: "2026",
    verifyUrl: null,
    logo: "/assets/logo/meralco.svg",
    // An award photo, not a certificate scan, so `imageAlt` describes it honestly.
    image: "/assets/certificates/meralco-idol-hackathon.webp",
    imageAlt: "Team CodeBearers holding the IDOL Hackathon 2026 2nd place award cheque",
    modal: true,
    description:
      "Built KapitWatt, a residential demand-response platform that adapts Meralco's Interruptible Load Program for households, rewarding verified energy savings during peak demand. Placed 1st Runner-Up with a simulated pilot across seven Laguna municipalities.",
    skills: ["TypeScript", "React Native", "Cloudflare Workers", "PostgreSQL", "Demand Response"],
    result: "1st Runner-Up (2nd Place)",
    recognition: true,
    feature: {
      label: "Read university feature",
      href: "https://lspu.edu.ph/news/lspuscc-codebearers-secures-finish-in-meralco-hackathon",
    },
  },
  {
    category: "Certifications & Training",
    title: "Java Software Engineering",
    issuer: "CodeChum",
    date: "2025",
    verifyUrl: "https://lspu.codechum.com/certificates/20454",
    logo: "/assets/logo/java.svg",
    image: "/assets/certificates/codechum-java.webp",
    description:
      "Completed CodeChum's Java Software Engineering 1, covering core software engineering concepts and Java programming. Scored 408 out of 431.",
    skills: ["Java", "Software Engineering"],
    fullDate: "Dec 15, 2025",
    credentialId: "20454",
    result: "Score 408/431",
  },
  {
    category: "Certifications & Training",
    title: "Fundamentals of Python Programming",
    issuer: "Data Analytics Philippines",
    date: "2025",
    verifyUrl: null,
    logo: "/assets/logo/python.svg",
    image: "/assets/certificates/python-fundamentals.webp",
    description:
      "Completed introductory Python training covering essentials, setup, scripts and basic operations. Three hours of guided practice.",
    skills: ["Python", "Jupyter Notebooks", "Python Scripting"],
    fullDate: "Apr 5, 2025",
    credentialId: "DAPh-25-434913",
    result: "3 training hours",
  },
  {
    category: "Hackathons & Competitions",
    title: "ISITE AI Hackathon",
    issuer: "HexcorePH Labs · ISITE",
    date: "2026",
    verifyUrl: null,
    logo: "/assets/logo/n8n.svg",
    image: "/assets/certificates/isite-ai-hackathon.webp",
    description:
      "Built an n8n workflow that screens job applications straight from Gmail, using Groq-powered AI agents to parse each résumé PDF and evaluate the candidate. Approved applicants are logged to Google Sheets and every applicant gets a personalized approval or rejection email.",
    skills: ["n8n", "AI Agents", "Groq", "Workflow Automation"],
    fullDate: "Apr 30, 2026",
  },
  {
    category: "Participations & Events",
    title: "Hour of Code Campaign",
    issuer: "AI Ready ASEAN · Break The Fake Movement",
    date: "2025",
    verifyUrl: null,
    logo: "/assets/logo/ai-ready-asean.png",
    image: "/assets/certificates/hour-of-code.webp",
    description:
      "Joined the Hour of Code campaign under the AI Ready ASEAN Programme. Supported by the ASEAN Foundation and Google.org.",
    skills: ["AI Literacy", "Coding"],
    fullDate: "Sep 4, 2025",
  },
  {
    category: "Participations & Events",
    title: "AI-Powered Future: Mastering Prompt Engineering in Generative AI",
    issuer: "DICT Region V",
    date: "2025",
    verifyUrl: null,
    logo: "/assets/logo/dict.png",
    image: "/assets/certificates/prompt-engineering.webp",
    description:
      "Attended DICT Region V's session on prompt engineering and the practical use of generative AI.",
    skills: ["Prompt Engineering", "Generative AI"],
    fullDate: "Sep 6, 2025",
    credentialId: "2025-IBWEB357",
  },
  {
    category: "Participations & Events",
    title: "Graphics Design with AI-Powered Canva",
    issuer: "DICT Davao del Norte",
    date: "2025",
    verifyUrl: null,
    logo: "/assets/logo/dict.png",
    image: "/assets/certificates/ai-powered-canva.webp",
    description:
      "Attended a four-hour DICT session on graphic design with Canva's AI tools.",
    skills: ["Graphic Design", "Canva", "AI-Assisted Design"],
    fullDate: "Mar 20, 2025",
    result: "4-hour session",
  },
  
];
