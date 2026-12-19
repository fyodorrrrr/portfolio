// Main-page thumbnails live in public/assets/thumbnails/<slug>.png (3600x2025).
// Replace a file there to change a project's thumbnail; it is not shown on the detail page.
const thumbnail = (slug) => ({ src: `/assets/thumbnails/${slug}.png`, width: 3600, height: 2025 });

export const projects = [

{
  slug: "agriwise",
  title: "AgriWise",
  labels: ["GIS", "AI", "Decision Support"],
  caption:
    "GIS and AI-powered decision support for smarter agricultural planning. 2nd Runner-Up at DOST Hack4AProgress 2026.",

  description:
    "AgriWise combines geospatial data, agricultural forecasts, and AI-powered guidance to help farmers and agricultural stakeholders explore crop opportunities, compare markets, and make more informed planning decisions.",

  role:
    "Team of 3 · Responsible for backend development, RAG chatbot, and mobile UX",

  problem:
    "Agricultural information across CALABARZON is scattered across spreadsheets, reports, and public datasets, making it difficult for farmers and stakeholders to access localized insights. The challenge was bringing these sources together into a platform that makes forecasts, market opportunities, and agricultural guidance easier to understand and act on.",

  built: [
    "Developed a RAG-powered agricultural assistant that combines trusted forecast data with cited agricultural references. Added safeguards against unsupported figures and citations to make AI-generated guidance more reliable.",

    "Built the forecasting backend to load and validate versioned machine learning models, deliver province-level predictions, and handle missing data explicitly. Also resolved a configuration issue that prevented demand models from loading correctly.",

    "Developed an opportunity scoring system that compares demand, supply, and prices across provinces, adjusting weights when data is missing and withholding scores when comparisons would be unreliable.",

    "Built an explainable market recommendation engine that considers distance, market size, and data confidence, giving farmers ranked market options with transparent scoring breakdowns.",
  ],

  outcome:
    "Placed 2nd Runner-Up at DOST Hack4AProgress 2026, delivering a working GIS and AI-powered agricultural decision-support platform within a 2-day hackathon.",

  tech: [
    "Python",
    "GIS",
    "Machine Learning",
    "RAG",
    "React",
  ],

  thumbnail: {
    src: "/assets/works/agriwise/mapping.png?v=badge-free",
    width: 1897,
    height: 939,
  },

  gallery: [
    {
      src: "/assets/works/agriwise/mapping.png?v=badge-free",
      alt: "AgriWise mapping view showing province-level rice demand across CALABARZON and nearby markets",
      width: 1897,
      height: 939,
    },
    {
      src: "/assets/works/agriwise/dashboard.png?v=badge-free",
      alt: "AgriWise dashboard summarizing agricultural forecasts and opportunities",
      width: 1897,
      height: 943,
    },
    {
      src: "/assets/works/agriwise/forecasting.png?v=badge-free",
      alt: "AgriWise forecasting view displaying province-level price predictions",
      width: 1900,
      height: 946,
    },
  ],

  github: "#",
  demo: "#",
  featured: true,
},

{
  slug: "citer",
  title: "Citer",
  labels: ["AI Agent", "Feedback Analytics", "RAG"],
  caption:
    "Local-first customer feedback intelligence platform where every AI answer links directly back to real customer quotes.",
  description:
    "Citer turns scattered customer feedback from reviews, support tickets, surveys, and social posts into clear trend insights and citation-backed investigation briefs.",

  role:
    "Solo Project · Full-stack, Analytics, Hybrid Search, and AI Agent",

  problem:
    "Customer feedback is spread across reviews, support tickets, surveys, and social channels, making it difficult to identify emerging issues early. Most AI tools summarize feedback without showing where their conclusions come from, making it easy to overlook real trends or rely on unsupported claims.",

  built: [
    "Built a drag-and-drop CSV and JSON ingestion pipeline with automated sentiment analysis, topic grouping, and weekly trend alerts. Benchmarked a local sentiment model against an LLM and found comparable overall accuracy, keeping classification local to reduce latency and API costs.",

    "Evaluated keyword search, vector search, hybrid search, and reranking across 60 test queries. Selected hybrid search with reranking because keyword search captured exact references such as app versions and login codes, while vector search captured paraphrased customer complaints.",

    "Developed a multi-step LangGraph investigation agent in stages, progressing from basic RAG to a full verification loop. The agent queries real database statistics, refines its search when evidence is insufficient, separates observed patterns from possible explanations, and verifies every claim against cited quotes.",

    "Designed an interactive dashboard and investigation interface featuring live agent progress steps, a side-by-side citation drawer for inspecting verbatim feedback, smooth navigation transitions, and a draggable ⌘K Quick Ask overlay for running follow-ups without leaving the dashboard.",
  ],

  outcome:
    "Delivered a complete, local-first feedback intelligence platform evaluated against ~1,500 synthetic ground-truth records, reaching 0.885 NDCG@10 and 0.981 MRR@10 on hybrid search with reranking (+7.3% over vector search alone), +18.5 pts higher answer coverage over basic RAG, and 100% abstention on unanswerable queries.",

  tech: [
    "Next.js",
    "TypeScript",
    "Python",
    "FastAPI",
    "LangGraph",
    "PostgreSQL",
    "Qdrant",
    "RAG",
  ],

  thumbnail: {
    src: "/assets/works/citer/citation-drawer.png",
    width: 2940,
    height: 1614,
  },

  video: "/assets/works/citer/demo.mp4",

  gallery: [
    {
      type: "video",
      src: "/assets/works/citer/demo.mp4",
      poster: "/assets/works/citer/citation-drawer.png",
      alt: "Citer walkthrough demo showing dashboard analytics, Quick Ask, and citation-backed investigations",
      width: 1280,
      height: 720,
    },
    {
      src: "/assets/works/citer/citation-drawer.png",
      alt: "Citer investigation report with side-by-side supporting evidence drawer displaying verbatim customer quotes for a selected claim",
      width: 2940,
      height: 1614,
    },
    {
      src: "/assets/works/citer/quick-ask.png",
      alt: "Citer Command+K Quick Ask overlay showing a verified summary over the Feedback Overview dashboard and weekly volume chart",
      width: 2940,
      height: 1614,
    },
    {
      src: "/assets/works/citer/investigate.png",
      alt: "Citer completed multi-step investigation brief showing 12-step agent run, summary, and observed findings",
      width: 2940,
      height: 1612,
    },
    {
      src: "/assets/works/citer/data-import.png",
      alt: "Citer data import workspace showing 1,624 analyzed feedback records and the 3-step ingestion pipeline",
      width: 2900,
      height: 1560,
    },
  ],

  github: "https://github.com/fyodorrrrr/voicely",
  demo: "#",
  featured: true,
},

{
  slug: "optiq",
  title: "Optiq",
  labels: ["Computer Vision", "Interactive Lab", "ML"],
  caption:
    "Interactive computer vision platform for configuring algorithms, comparing real outputs, and inspecting processing pipelines.",
  description:
    "Optiq turns seven core computer vision topics—from edge detection, contrast histograms, and feature matching to eigenfaces, object detection, and segmentation—into an interactive web playground built for side-by-side experimentation.",

  role:
    "Solo Project · Full-stack, Computer Vision, Backend Systems, and Deployment",

  problem:
    "Learning computer vision usually means juggling disconnected scripts, fragile environment setups, and static diagrams, making it hard to build intuition for how parameters change an image or how competing algorithms compare. Meanwhile, most interactive demos treat algorithms as black boxes—hiding preprocessing, metrics, and code rather than letting you inspect real OpenCV and ML pipelines.",

  built: [
    "Engineered concurrency-safe image processing with rate limiting and request validation, controlling resource usage during simultaneous computer vision operations.",

    "Developed interactive computer vision pipelines for feature matching and image segmentation, enabling users to configure algorithms, compare results, and explore processing techniques.",

    "Designed lightweight and full execution modes to support live image processing and recorded ML experiments on resource-constrained hosting.",
  ],

  outcome:
    "Delivered a full-stack computer vision platform covering 7 interactive modules with 70+ automated backend tests, live OpenCV processing (including custom-compiled SURF in Docker), and recorded eigenface, custom YOLO11n, and segmentation experiments—deployed on Vercel and Render.",

  tech: [
    "React",
    "TypeScript",
    "Python",
    "FastAPI",
    "OpenCV",
    "scikit-learn",
    "YOLO11",
    "Docker",
  ],

  thumbnail: {
    src: "/assets/works/optiq/hero.png",
    width: 2940,
    height: 1616,
  },

  video: "/assets/works/optiq/demo.mp4",

  gallery: [
    {
      type: "video",
      src: "/assets/works/optiq/demo.mp4",
      poster: "/assets/works/optiq/hero.png",
      alt: "Optiq interactive computer vision platform demo walkthrough",
      width: 1280,
      height: 720,
    },
    {
      src: "/assets/works/optiq/hero.png",
      alt: "Optiq landing page featuring the pixel mascot and Computer vision, explored headline",
      width: 2940,
      height: 1616,
    },
    {
      src: "/assets/works/optiq/lab-map.png",
      alt: "Optiq interactive lab map showing Foundations and Features & recognition labs with Object detection preview",
      width: 2940,
      height: 1612,
    },
    {
      src: "/assets/works/optiq/pixel-inspector.png",
      alt: "Optiq Lab 1 workspace inspecting pixel coordinates, 9x9 neighborhood, and OpenCV RGB and BGR values",
      width: 2940,
      height: 1618,
    },
  ],

  github: "https://github.com/fyodorrrrr/optiq",
  demo: "#",
  featured: false,
},

{
  slug: "equiped",
  title: "EquipED",
  labels: ["AI Agents", "Model Evaluation", "EdTech"],
  caption: "AI-assisted evaluation of learning materials with human feedback.",
  description:
    "EquipED helps academic reviewers evaluate learning materials against institutional standards. It combines specialized AI agents with human feedback, allowing reviewers to refine evaluations and contribute to future model improvements.",

  role:
    "Team project · Responsible for the feedback pipeline, model validation, and rubric-based scoring architecture",

  problem:
    "Reviewing Self-Paced Learning Modules (SLMs) involves checking content accuracy, curriculum alignment, gender sensitivity, and intellectual property compliance. EquipED uses specialized AI agents to assist with these evaluations while keeping reviewers in control of final decisions. The challenge was turning reviewer corrections into meaningful training data without treating unreviewed AI outputs as reliable feedback.",

  built: [
    "Built a reviewer feedback pipeline that converts corrections into DPO preference pairs, using explicit human feedback for training instead of treating untouched AI evaluations as reviewer preferences.",

    "Developed a Base-vs-Adapter validation workflow using held-out reviewer corrections, enabling model comparisons that distinguish improvements, regressions, and inconclusive results.",

    "Designed configurable rubric-based scoring with source-grounded evidence, allowing institutional evaluation criteria to change without rewriting the underlying scoring logic.",
  ],

  outcome:
    "Built a workflow connecting AI-assisted evaluation, reviewer feedback, DPO training-data preparation, and model validation while keeping human reviewers responsible for final decisions.",

  tech: [
    "Python",
    "LLM Agents",
    "DPO",
    "Evaluation Pipelines",
    "Prompt Engineering",
  ],

  thumbnail: {
    src: "/assets/works/equipED/model-validation.png",
    width: 1908,
    height: 942,
  },

  gallery: [
    {
      src: "/assets/works/equipED/overview.png",
      alt: "EquipED overview of module evaluations",
      width: 1910,
      height: 941,
    },
    {
      src: "/assets/works/equipED/sme-workspace.png",
      alt: "EquipED subject-matter-expert review workspace",
      width: 1910,
      height: 948,
    },
    {
      src: "/assets/works/equipED/model-validation.png",
      alt: "EquipED model validation screen comparing base model and adapter results",
      width: 1908,
      height: 942,
    },
    {
      src: "/assets/works/equipED/sign-in.png",
      alt: "EquipED sign-in screen",
      width: 1917,
      height: 944,
    },
  ],

  github: "#",
  demo: "#",
  featured: true,
}

,

{
  slug: "sbcc-management-system",
  title: "SBCC Management System",
  shortTitle: "SBCC",
  labels: ["Management System", "Backend", "REST API"],
  caption:
    "Member management and community communication in one platform.",

  description:
    "A centralized web-based management system that helps church staff manage member information, coordinate church activities, streamline administrative tasks, and improve communication across the congregation.",

  role:
    "Team project · Responsible for backend development of member archiving, announcements, email delivery, and reminders",

  problem:
    "Managing member records, important dates, and community announcements through separate manual processes made day-to-day administration more difficult. The challenge was creating a centralized system where staff could maintain member information, communicate with specific groups, and keep track of upcoming events.",


built: [
  "Developed a soft-archive system with staff-only access, bulk operations, and transactional safeguards, preserving member history while allowing staff to manage inactive records without permanent data loss.",

  "Built an announcement and email delivery workflow with scheduled publishing, ministry-based targeting, and recipient previews, helping staff communicate with the right members more efficiently. Separated email delivery from the API layer and validated the workflow through 31 automated tests.",

  "Implemented birthday and anniversary reminders with configurable date ranges, year-rollover handling, and leap-day support, helping staff identify upcoming occasions without manually checking member records.",
],


  outcome:
    "Delivered backend features used by church staff for member management and community communication, supported by 31 automated tests covering announcement delivery and failure handling.",

  tech: [
    "Django",
    "Python",
    "PostgreSQL",
    "REST APIs",
    "pytest",
  ],

  thumbnail: {
    src: "/assets/works/sbcc/sbcc.png",
    width: 1918,
    height: 866,
  },

  gallery: [
    {
      src: "/assets/works/sbcc/sbcc.png",
      alt: "SBCC portal dashboard showing member statistics, daily verse, and recent activities",
      width: 1918,
      height: 866,
    },
    {
      src: "/assets/works/sbcc/sbcc_2.png",
      alt: "SBCC public landing page",
      width: 1892,
      height: 944,
    },
  ],

  github: "#",
  demo: "#",
  featured: true,
},

{
  slug: "haul-thrift-marketplace",
  title: "Haul",
  labels: ["Mobile App", "Marketplace", "Cross-Platform"],
  caption: "A cross-platform marketplace for preloved items.",
  description:
    "A cross-platform thrift marketplace that connects buyers and sellers through a single application, making it easier to discover secondhand items, manage listings, and complete purchases.",

  role:
    "Team project · Responsible for Flutter application architecture, Firebase integration, marketplace workflows, and access controls",

  problem:
    "Buyers and sellers have different needs in a secondhand marketplace. Buyers need an easy way to discover and purchase items, while sellers need tools to manage listings, inventory, and orders. The challenge was building a unified application that supports both experiences with consistent, secure data management.",

  built: [
    "Developed the cross-platform Flutter application with separate buyer and seller experiences, using Provider for state management and a modular structure for screens, models, and reusable widgets to keep the application maintainable as features expanded.",

    "Integrated Firebase Authentication, Cloud Firestore, and Firebase Storage to support user accounts, product listings, orders, and images, keeping marketplace data persistent and accessible across sessions and devices.",

    "Implemented role-based marketplace workflows and Firebase security rules to protect product management and order operations, ensuring users can only access or modify data they are authorized to manage.",
  ],

  outcome:
    "Delivered a Flutter marketplace with Firebase-backed authentication, persistent product and order data, and integrated buyer and seller workflows across Android, iOS, and Web.",

  tech: [
    "Flutter",
    "Dart",
    "Firebase",
    "Cloud Firestore",
    "Firebase Storage",
    "Provider",
  ],

  thumbnail: {
    src: "/assets/thumbnails/haul-thrift-shop.png?v=brand-logos-padding",
    width: 1672,
    height: 941,
  },

  gallery: [
    {
      src: "/assets/thumbnails/haul-thrift-shop.png?v=brand-logos-padding",
      alt: "Haul marketplace mockup showing product discovery, home feed, and login",
      width: 1672,
      height: 941,
    },
  ],

  github: "https://github.com/fyodorrrrr/haul-app",
  demo: "#",
  featured: false,
}
];
