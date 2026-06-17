export type DegreeKey = "masters" | "bachelors";

export type UniversityCard = {
  name: string;
  country: string;
  countryCode: string;
  flagUrl: string;
  imageUrl: string;
  tuition: string;
  duration: string;
  intake: string;
  note: string;
};

export type CourseProgram = {
  slug: string;
  title: string;
  shortTitle: string;
  degree: DegreeKey;
  summary: string;
  whyItMatters: string[];
  countries: string[];
  universityCards: UniversityCard[];
  spotlight: string;
};

export type DegreeSummary = {
  key: DegreeKey;
  title: string;
  description: string;
  accent: string;
};

export type HeroBackdropCard = {
  country: string;
  flagUrl: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  top: string;
  left: string;
  width: string;
  rotate: string;
  delay: string;
};

export const degreeSummaries: DegreeSummary[] = [
  {
    key: "masters",
    title: "Masters",
    description:
      "For students planning postgraduate study, specializations, and stronger career outcomes abroad.",
    accent: "Postgraduate pathways",
  },
  {
    key: "bachelors",
    title: "Bachelors",
    description:
      "For students starting undergraduate education with clear subject choices and long-term goals.",
    accent: "Undergraduate pathways",
  },
];

const flag = (code: string) => `https://flagcdn.com/w80/${code}.png`;

export const coursePrograms: CourseProgram[] = [
  {
    slug: "mba",
    title: "MBA",
    shortTitle: "MBA",
    degree: "masters",
    summary:
      "The most searched business degree for students aiming at management, leadership, consulting, and entrepreneurship.",
    whyItMatters: [
      "Strong global brand value for business careers",
      "Better networking and internship opportunities",
      "Works well for candidates with experience and career clarity",
    ],
    countries: ["Canada", "Australia", "United Kingdom", "United States"],
    spotlight: "Business leadership and career acceleration",
    universityCards: [
      {
        name: "University of Toronto",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1523050854058-8df90110c9d5?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 52K - 85K",
        duration: "12-24 months",
        intake: "Fall / Winter",
        note: "Strong reputation for business analytics and consulting routes.",
      },
      {
        name: "Monash University",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1523050854058-8df90110c9d5?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 45K - 60K",
        duration: "12-18 months",
        intake: "Feb / Jul",
        note: "Great for practical management education and industry exposure.",
      },
      {
        name: "University of Manchester",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 28K - 42K",
        duration: "12 months",
        intake: "Sep",
        note: "One-year format makes it ideal for a fast return to the job market.",
      },
      {
        name: "Arizona State University",
        country: "United States",
        countryCode: "us",
        flagUrl: flag("us"),
        imageUrl:
          "https://images.unsplash.com/photo-1498243691581-b145c3f54a5b?auto=format&fit=crop&w=1200&q=80",
        tuition: "USD 45K - 65K",
        duration: "18-24 months",
        intake: "Fall / Spring",
        note: "Broad specializations and strong employability support.",
      },
    ],
  },
  {
    slug: "ms-data-science",
    title: "MS Data Science",
    shortTitle: "MSDS",
    degree: "masters",
    summary:
      "A high-demand postgraduate option for analytics, machine learning, AI, and modern decision-making roles.",
    whyItMatters: [
      "High demand across tech and business sectors",
      "Strong salary-growth potential after graduation",
      "Excellent fit for students with math, coding, or analytics background",
    ],
    countries: ["Canada", "Ireland", "United States", "Australia"],
    spotlight: "Analytics, AI, and machine learning careers",
    universityCards: [
      {
        name: "University of Waterloo",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 28K - 45K",
        duration: "12-16 months",
        intake: "Fall",
        note: "Strong technical and research environment.",
      },
      {
        name: "Trinity College Dublin",
        country: "Ireland",
        countryCode: "ie",
        flagUrl: flag("ie"),
        imageUrl:
          "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
        tuition: "EUR 22K - 34K",
        duration: "12 months",
        intake: "Sep",
        note: "Good fit for analytics roles in the EU market.",
      },
      {
        name: "University of Illinois",
        country: "United States",
        countryCode: "us",
        flagUrl: flag("us"),
        imageUrl:
          "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80",
        tuition: "USD 32K - 58K",
        duration: "12-24 months",
        intake: "Fall / Spring",
        note: "Excellent for research-driven and applied data careers.",
      },
      {
        name: "University of Melbourne",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 40K - 55K",
        duration: "12-24 months",
        intake: "Feb / Jul",
        note: "Balanced blend of theory and applied analytics.",
      },
    ],
  },
  {
    slug: "msc-computer-science",
    title: "MSc Computer Science",
    shortTitle: "MSc CS",
    degree: "masters",
    summary:
      "Ideal for students targeting software engineering, cloud, research, systems, and advanced computing roles.",
    whyItMatters: [
      "Flexible pathways across tech domains",
      "Strong option for STEM-oriented students",
      "High acceptance into research and development tracks",
    ],
    countries: ["United Kingdom", "Canada", "Germany", "Australia"],
    spotlight: "Software, systems, and advanced computing",
    universityCards: [
      {
        name: "University of Manchester",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 25K - 38K",
        duration: "12 months",
        intake: "Sep",
        note: "Fast-track curriculum with strong technical credibility.",
      },
      {
        name: "University of British Columbia",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 30K - 45K",
        duration: "12-24 months",
        intake: "Fall / Winter",
        note: "Excellent for systems and applied computing profiles.",
      },
      {
        name: "University of Sydney",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 42K - 58K",
        duration: "12-18 months",
        intake: "Feb / Jul",
        note: "Good exposure to modern software and cloud ecosystems.",
      },
      {
        name: "Technical University of Munich",
        country: "Germany",
        countryCode: "de",
        flagUrl: flag("de"),
        imageUrl:
          "https://images.unsplash.com/photo-1464207687429-7505649dae38?auto=format&fit=crop&w=1200&q=80",
        tuition: "EUR 0 - 6K",
        duration: "18-24 months",
        intake: "Winter",
        note: "Strong research value and cost-efficient pathway.",
      },
    ],
  },
  {
    slug: "mim",
    title: "MIM",
    shortTitle: "MIM",
    degree: "masters",
    summary:
      "A postgraduates-first management degree that is great for students with limited experience but strong business ambition.",
    whyItMatters: [
      "Ideal for fresh graduates and early-career applicants",
      "Usually more international and flexible than a traditional MBA",
      "Popular in Europe and business schools with global cohorts",
    ],
    countries: ["France", "United Kingdom", "Netherlands", "Canada"],
    spotlight: "Early career management and business growth",
    universityCards: [
      {
        name: "ESSEC Business School",
        country: "France",
        countryCode: "fr",
        flagUrl: flag("fr"),
        imageUrl:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
        tuition: "EUR 25K - 39K",
        duration: "12-18 months",
        intake: "Sep",
        note: "Highly global classroom with excellent brand value.",
      },
      {
        name: "King's College London",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1483951011008-c14f39d5f2d8?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 28K - 40K",
        duration: "12 months",
        intake: "Sep",
        note: "Strong option for management and strategy focus.",
      },
      {
        name: "Rotterdam School of Management",
        country: "Netherlands",
        countryCode: "nl",
        flagUrl: flag("nl"),
        imageUrl:
          "https://images.unsplash.com/photo-1486892431394-2a6b1e4f8c07?auto=format&fit=crop&w=1200&q=80",
        tuition: "EUR 18K - 28K",
        duration: "12 months",
        intake: "Sep",
        note: "Great European business network and practical learning.",
      },
      {
        name: "University of Toronto",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1523398012811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 40K - 65K",
        duration: "12-16 months",
        intake: "Fall",
        note: "Well suited for students wanting business breadth and mobility.",
      },
    ],
  },
  {
    slug: "msc-finance",
    title: "MSc Finance",
    shortTitle: "Finance",
    degree: "masters",
    summary:
      "A strong fit for students aiming at investment banking, corporate finance, financial analytics, or consulting.",
    whyItMatters: [
      "High employability in finance-heavy cities",
      "Works well with commerce, economics, or business backgrounds",
      "Useful if the student wants a specialized rather than general management route",
    ],
    countries: ["United Kingdom", "Ireland", "Singapore", "Australia"],
    spotlight: "Finance, markets, and analytical careers",
    universityCards: [
      {
        name: "London School of Economics",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1523480717984-24ddf5b3f82f?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 30K - 48K",
        duration: "12 months",
        intake: "Sep",
        note: "Finance brand power and strong employer recognition.",
      },
      {
        name: "Trinity College Dublin",
        country: "Ireland",
        countryCode: "ie",
        flagUrl: flag("ie"),
        imageUrl:
          "https://images.unsplash.com/photo-1543349689-9a4d426bee8e?auto=format&fit=crop&w=1200&q=80",
        tuition: "EUR 18K - 30K",
        duration: "12 months",
        intake: "Sep",
        note: "Strong option for a finance role in the EU market.",
      },
      {
        name: "National University of Singapore",
        country: "Singapore",
        countryCode: "sg",
        flagUrl: flag("sg"),
        imageUrl:
          "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80",
        tuition: "SGD 35K - 50K",
        duration: "12-18 months",
        intake: "Aug",
        note: "Excellent for Asia-Pacific finance careers.",
      },
      {
        name: "Monash University",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 38K - 52K",
        duration: "12-18 months",
        intake: "Feb / Jul",
        note: "Good applied finance and analytics options.",
      },
    ],
  },
  {
    slug: "mph-public-health",
    title: "MPH",
    shortTitle: "MPH",
    degree: "masters",
    summary:
      "A public health degree for students interested in healthcare systems, epidemiology, policy, and health analytics.",
    whyItMatters: [
      "Strong global relevance after the pandemic era",
      "Useful for careers in public health, policy, and research",
      "Pairs well with biology, pharmacy, and allied health profiles",
    ],
    countries: ["United States", "Canada", "United Kingdom", "Australia"],
    spotlight: "Healthcare systems, policy, and health analytics",
    universityCards: [
      {
        name: "Johns Hopkins University",
        country: "United States",
        countryCode: "us",
        flagUrl: flag("us"),
        imageUrl:
          "https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1200&q=80",
        tuition: "USD 45K - 70K",
        duration: "12-24 months",
        intake: "Fall",
        note: "Gold standard for public health education.",
      },
      {
        name: "University of Toronto",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 25K - 40K",
        duration: "12-24 months",
        intake: "Fall",
        note: "Strong research and policy environment.",
      },
      {
        name: "University of Edinburgh",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 24K - 38K",
        duration: "12 months",
        intake: "Sep",
        note: "Great fit for health systems and policy interest.",
      },
      {
        name: "University of Melbourne",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 35K - 50K",
        duration: "12-18 months",
        intake: "Feb / Jul",
        note: "Excellent for health policy and global health pathways.",
      },
    ],
  },
  {
    slug: "btech",
    title: "BTech",
    shortTitle: "BTech",
    degree: "bachelors",
    summary:
      "The most in-demand undergraduate technology path for engineering, software, electronics, and applied computing.",
    whyItMatters: [
      "Strong market demand and broad specializations",
      "Ideal for students focused on technology and engineering careers",
      "Can lead to direct roles or postgraduate study later",
    ],
    countries: ["Canada", "Australia", "United States", "United Kingdom"],
    spotlight: "Engineering, software, and applied technology",
    universityCards: [
      {
        name: "University of Waterloo",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1512699355324-f07e3106dae5?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 38K - 52K",
        duration: "4 years",
        intake: "Fall",
        note: "Excellent co-op and industry integration.",
      },
      {
        name: "Monash University",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 40K - 50K",
        duration: "4 years",
        intake: "Feb / Jul",
        note: "Strong engineering and applied science base.",
      },
      {
        name: "Purdue University",
        country: "United States",
        countryCode: "us",
        flagUrl: flag("us"),
        imageUrl:
          "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
        tuition: "USD 30K - 50K",
        duration: "4 years",
        intake: "Fall",
        note: "Highly respected for engineering and tech careers.",
      },
      {
        name: "University of Manchester",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 25K - 35K",
        duration: "3 years",
        intake: "Sep",
        note: "Great academic brand and placement credibility.",
      },
    ],
  },
  {
    slug: "bba",
    title: "BBA",
    shortTitle: "BBA",
    degree: "bachelors",
    summary:
      "A popular undergraduate business degree for management basics, business analytics, entrepreneurship, and marketing.",
    whyItMatters: [
      "Flexible foundation for future MBA or work opportunities",
      "Good for students interested in commerce and business",
      "Widely accepted by universities across key destinations",
    ],
    countries: ["Canada", "United Kingdom", "Australia", "Singapore"],
    spotlight: "Business foundations and early management careers",
    universityCards: [
      {
        name: "York University",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 26K - 38K",
        duration: "4 years",
        intake: "Fall",
        note: "Strong business school ecosystem.",
      },
      {
        name: "University of Birmingham",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 20K - 30K",
        duration: "3 years",
        intake: "Sep",
        note: "Good recognition for commerce and management pathways.",
      },
      {
        name: "Monash University",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 35K - 45K",
        duration: "3 years",
        intake: "Feb / Jul",
        note: "Practical and well-rounded business education.",
      },
      {
        name: "National University of Singapore",
        country: "Singapore",
        countryCode: "sg",
        flagUrl: flag("sg"),
        imageUrl:
          "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?auto=format&fit=crop&w=1200&q=80",
        tuition: "SGD 26K - 35K",
        duration: "3-4 years",
        intake: "Aug",
        note: "Excellent for an Asia-centric business career.",
      },
    ],
  },
  {
    slug: "bcom",
    title: "BCom",
    shortTitle: "BCom",
    degree: "bachelors",
    summary:
      "A commerce-focused undergraduate degree that works well for finance, accounting, economics, and business pathways.",
    whyItMatters: [
      "Strong fit for commerce and accounting students",
      "Useful foundation for CA, CPA, MBA, and finance pathways",
      "Balanced option for practical and academic progression",
    ],
    countries: ["Canada", "Australia", "United Kingdom", "Ireland"],
    spotlight: "Commerce, accounting, and finance basics",
    universityCards: [
      {
        name: "University of Melbourne",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 34K - 44K",
        duration: "3 years",
        intake: "Feb / Jul",
        note: "Popular for commerce and economics pathways.",
      },
      {
        name: "University of Toronto",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 25K - 35K",
        duration: "4 years",
        intake: "Fall",
        note: "Great reputation for business-related education.",
      },
      {
        name: "University of Leeds",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1483058712412-4245e9b90334?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 18K - 28K",
        duration: "3 years",
        intake: "Sep",
        note: "Good blend of business and commerce modules.",
      },
      {
        name: "University College Dublin",
        country: "Ireland",
        countryCode: "ie",
        flagUrl: flag("ie"),
        imageUrl:
          "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80",
        tuition: "EUR 18K - 26K",
        duration: "3 years",
        intake: "Sep",
        note: "Strong route for finance and commerce careers in Europe.",
      },
    ],
  },
  {
    slug: "ba",
    title: "BA",
    shortTitle: "BA",
    degree: "bachelors",
    summary:
      "A flexible humanities and social science degree for students who want communication, policy, media, languages, or design-related pathways.",
    whyItMatters: [
      "Great for students with broad interests and creative goals",
      "Works well for journalism, psychology, economics, or liberal arts",
      "Can lead to postgraduate specialization later",
    ],
    countries: ["United Kingdom", "Canada", "Australia", "Ireland"],
    spotlight: "Humanities, communication, and social sciences",
    universityCards: [
      {
        name: "University of Edinburgh",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 20K - 30K",
        duration: "3 years",
        intake: "Sep",
        note: "Excellent humanities reputation and global prestige.",
      },
      {
        name: "University of British Columbia",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1517227229422-b9c2e9c4f1b9?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 28K - 40K",
        duration: "4 years",
        intake: "Fall",
        note: "Strong liberal arts and interdisciplinary options.",
      },
      {
        name: "University of Sydney",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1493246318656-5bfd4cf9ac4d?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 32K - 45K",
        duration: "3 years",
        intake: "Feb / Jul",
        note: "Great campus life and broad BA specializations.",
      },
      {
        name: "Trinity College Dublin",
        country: "Ireland",
        countryCode: "ie",
        flagUrl: flag("ie"),
        imageUrl:
          "https://images.unsplash.com/photo-1500617589832-676f11f4a8f4?auto=format&fit=crop&w=1200&q=80",
        tuition: "EUR 18K - 28K",
        duration: "3-4 years",
        intake: "Sep",
        note: "Good for arts, communications, and social science tracks.",
      },
    ],
  },
  {
    slug: "bsc",
    title: "BSc",
    shortTitle: "BSc",
    degree: "bachelors",
    summary:
      "A science-focused undergraduate route for students interested in research, health sciences, biotechnology, or data-led study.",
    whyItMatters: [
      "Strong platform for science and research careers",
      "Useful for healthcare, labs, biotechnology, and analytics",
      "A practical path into postgraduate specialization later",
    ],
    countries: ["United States", "Canada", "Australia", "United Kingdom"],
    spotlight: "Science, research, and applied learning",
    universityCards: [
      {
        name: "University of Toronto",
        country: "Canada",
        countryCode: "ca",
        flagUrl: flag("ca"),
        imageUrl:
          "https://images.unsplash.com/photo-1498243691581-b145c3f54a5b?auto=format&fit=crop&w=1200&q=80",
        tuition: "CAD 28K - 42K",
        duration: "4 years",
        intake: "Fall",
        note: "Strong scientific research ecosystem.",
      },
      {
        name: "University of Melbourne",
        country: "Australia",
        countryCode: "au",
        flagUrl: flag("au"),
        imageUrl:
          "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1200&q=80",
        tuition: "AUD 34K - 46K",
        duration: "3 years",
        intake: "Feb / Jul",
        note: "Excellent laboratory and applied sciences options.",
      },
      {
        name: "University of Manchester",
        country: "United Kingdom",
        countryCode: "gb",
        flagUrl: flag("gb"),
        imageUrl:
          "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1200&q=80",
        tuition: "GBP 22K - 32K",
        duration: "3 years",
        intake: "Sep",
        note: "Good fit for chemistry, physics, and biology pathways.",
      },
      {
        name: "University of California, Davis",
        country: "United States",
        countryCode: "us",
        flagUrl: flag("us"),
        imageUrl:
          "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80",
        tuition: "USD 30K - 50K",
        duration: "4 years",
        intake: "Fall",
        note: "Very strong for science, pre-med, and research.",
      },
    ],
  },
  {
    slug: "mbbs",
    title: "MBBS",
    shortTitle: "MBBS",
    degree: "bachelors",
    summary:
      "A professional medical pathway for students seeking international medicine options and clinical training environments.",
    whyItMatters: [
      "High-value option for science students aiming for medicine",
      "Requires careful eligibility, budgeting, and document planning",
      "Best suited for students with clear long-term medical goals",
    ],
    countries: ["Georgia", "Philippines", "Kazakhstan", "Russia"],
    spotlight: "Medicine and clinical training",
    universityCards: [
      {
        name: "Tbilisi State Medical University",
        country: "Georgia",
        countryCode: "ge",
        flagUrl: flag("ge"),
        imageUrl:
          "https://images.unsplash.com/photo-1473091534298-04dcbce3278c?auto=format&fit=crop&w=1200&q=80",
        tuition: "USD 5K - 8K",
        duration: "6 years",
        intake: "Sep",
        note: "Popular for Indian medical aspirants.",
      },
      {
        name: "Davao Medical School",
        country: "Philippines",
        countryCode: "ph",
        flagUrl: flag("ph"),
        imageUrl:
          "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=1200&q=80",
        tuition: "USD 6K - 10K",
        duration: "5.5 years",
        intake: "Jun / Nov",
        note: "Well-known English-medium medical pathway.",
      },
      {
        name: "Kazakh National Medical University",
        country: "Kazakhstan",
        countryCode: "kz",
        flagUrl: flag("kz"),
        imageUrl:
          "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
        tuition: "USD 4K - 8K",
        duration: "6 years",
        intake: "Sep",
        note: "Value-focused option with clinical exposure.",
      },
      {
        name: "First Moscow State Medical University",
        country: "Russia",
        countryCode: "ru",
        flagUrl: flag("ru"),
        imageUrl:
          "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80",
        tuition: "USD 5K - 9K",
        duration: "6 years",
        intake: "Sep",
        note: "Long-standing reputation in medicine education.",
      },
    ],
  },
];

export const heroBackdropCards: HeroBackdropCard[] = [
  {
    country: "Canada",
    flagUrl: flag("ca"),
    title: "University of Toronto",
    subtitle: "MBA and Data Science",
    imageUrl:
      "https://images.unsplash.com/photo-1518298601546-3a2a3d4f3d7e?auto=format&fit=crop&w=1000&q=80",
    top: "4%",
    left: "58%",
    width: "22rem",
    rotate: "-8deg",
    delay: "0s",
  },
  {
    country: "Australia",
    flagUrl: flag("au"),
    title: "Monash University",
    subtitle: "BTech and MBA",
    imageUrl:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80",
    top: "28%",
    left: "68%",
    width: "20rem",
    rotate: "8deg",
    delay: "1.5s",
  },
  {
    country: "United Kingdom",
    flagUrl: flag("gb"),
    title: "Manchester",
    subtitle: "MSc and BA",
    imageUrl:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1000&q=80",
    top: "58%",
    left: "55%",
    width: "18.5rem",
    rotate: "-5deg",
    delay: "0.75s",
  },
  {
    country: "Ireland",
    flagUrl: flag("ie"),
    title: "Dublin",
    subtitle: "Finance and BCom",
    imageUrl:
      "https://images.unsplash.com/photo-1513735492246-483525079686?auto=format&fit=crop&w=1000&q=80",
    top: "74%",
    left: "72%",
    width: "19rem",
    rotate: "6deg",
    delay: "2s",
  },
];

export const courseQuickGroups = {
  masters: coursePrograms.filter((program) => program.degree === "masters"),
  bachelors: coursePrograms.filter((program) => program.degree === "bachelors"),
};

