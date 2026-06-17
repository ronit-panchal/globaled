export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type InfoCard = {
  title: string;
  description: string;
  meta?: string;
};

export type Destination = {
  slug: string;
  title: string;
  blurb: string;
  tuition: string;
  workRights: string;
  topCourses: string[];
};

export type University = {
  name: string;
  country: string;
  intake: string;
  tuition: string;
  courses: string[];
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  content: string[];
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Destinations", href: "/destinations" },
  { label: "Exams", href: "/exams" },
  { label: "Student Essentials", href: "/student-essentials" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const studentEssentials: InfoCard[] = [
  {
    title: "Education Loans",
    description:
      "Loan guidance, financial document planning, and lender coordination for a smoother visa and admissions process.",
    meta: "Banking + funding support",
  },
  {
    title: "Money Transfer",
    description:
      "Support with fee remittance, forex best practices, and safe cross-border transfer options for students and parents.",
    meta: "Transparent payment planning",
  },
  {
    title: "Accommodation",
    description:
      "Shortlists for student housing, shared stays, and arrival support near your university and city center.",
    meta: "Before and after visa",
  },
  {
    title: "Health Insurance",
    description:
      "Country-specific health cover guidance so students stay compliant and protected from day one.",
    meta: "Mandatory cover made simple",
  },
  {
    title: "Student Banking",
    description:
      "Help with student-friendly account options, local banking onboarding, and early money management planning.",
    meta: "Arrival readiness",
  },
  {
    title: "Forex Card",
    description:
      "Guidance on travel cards, currency loading, and secure spending for tuition, travel, and day-to-day needs.",
    meta: "Low-stress spending abroad",
  },
  {
    title: "SIM Card Setup",
    description:
      "Recommendations for international roaming, local SIMs, and first-week connectivity after landing.",
    meta: "Stay reachable instantly",
  },
  {
    title: "Pre-Departure Support",
    description:
      "Packing checklists, travel guidance, airport readiness, and cultural orientation before the student flies.",
    meta: "Confidence before takeoff",
  },
];

export const stats: Stat[] = [
  { value: "500+", label: "student counselling sessions handled" },
  { value: "95%", label: "document-readiness rate before submission" },
  { value: "6+", label: "top destinations actively supported" },
  { value: "1:1", label: "guided support for students and parents" },
];

export const serviceHighlights: InfoCard[] = [
  {
    title: "Personalized counselling",
    description:
      "Every student starts with a profile review covering academics, goals, budget, and destination fit.",
  },
  {
    title: "University shortlisting",
    description:
      "Balanced shortlists built around outcomes, acceptance probability, affordability, and career direction.",
  },
  {
    title: "Applications and SOP support",
    description:
      "Hands-on help with timelines, essays, document strategy, and application accuracy.",
  },
  {
    title: "Visa and financial guidance",
    description:
      "Checklist-led support for funds, insurance, visa preparation, and interview confidence.",
  },
  {
    title: "Scholarship positioning",
    description:
      "Shortlisting programs and opportunities where scholarship and value-for-money chances are stronger.",
  },
  {
    title: "Pre-departure readiness",
    description:
      "Accommodation, travel, essentials, and post-offer coordination under one support flow.",
  },
];

export const destinations: Destination[] = [
  {
    slug: "australia",
    title: "Australia",
    blurb:
      "Excellent post-study opportunities, globally respected universities, and strong student support ecosystems.",
    tuition: "INR 18L - 28L / year",
    workRights: "Post-study work options with strong employability pathways",
    topCourses: ["Business", "Data Science", "Nursing", "Engineering"],
  },
  {
    slug: "canada",
    title: "Canada",
    blurb:
      "A popular destination for value-driven education, practical learning, and long-term migration pathways.",
    tuition: "INR 16L - 26L / year",
    workRights: "Strong co-op and work-integrated learning routes",
    topCourses: ["Computer Science", "Project Management", "Healthcare", "AI"],
  },
  {
    slug: "uk",
    title: "United Kingdom",
    blurb:
      "Fast-track one-year master's programs, high academic reputation, and globally recognized credentials.",
    tuition: "INR 17L - 32L / year",
    workRights: "Graduate route with career exposure across key industries",
    topCourses: ["Finance", "Law", "Marketing", "Public Health"],
  },
  {
    slug: "usa",
    title: "United States",
    blurb:
      "Top-ranked institutions, cutting-edge research exposure, and broad specialization choices across disciplines.",
    tuition: "INR 22L - 40L / year",
    workRights: "STEM pathways with strong internship and OPT potential",
    topCourses: ["Computer Science", "Engineering", "Business Analytics", "Biotech"],
  },
  {
    slug: "ireland",
    title: "Ireland",
    blurb:
      "A high-growth destination with strong tech and pharma links, especially for postgraduate students.",
    tuition: "INR 14L - 24L / year",
    workRights: "Industry-aligned job market and attractive post-study options",
    topCourses: ["Cybersecurity", "Pharmaceutical Science", "Finance", "Cloud Computing"],
  },
  {
    slug: "new-zealand",
    title: "New Zealand",
    blurb:
      "Supportive academic environment, safe student life, and practical pathways in applied programs.",
    tuition: "INR 16L - 25L / year",
    workRights: "Balanced lifestyle with clear student support systems",
    topCourses: ["Hospitality", "Agriculture", "IT", "Construction Management"],
  },
];

export const courseCategories: InfoCard[] = [
  {
    title: "Business and Management",
    description:
      "MBA pathways, global business, digital marketing, operations, and entrepreneurship.",
  },
  {
    title: "IT and Computer Science",
    description:
      "Software engineering, cloud, cybersecurity, app development, and full-stack roles.",
  },
  {
    title: "Data Science and AI",
    description:
      "Analytics, machine learning, data engineering, and responsible AI programs.",
  },
  {
    title: "Engineering",
    description:
      "Mechanical, civil, electrical, robotics, and sustainable engineering tracks.",
  },
  {
    title: "Healthcare",
    description:
      "Public health, nursing, healthcare administration, allied health, and biomedical options.",
  },
  {
    title: "Hospitality and Tourism",
    description:
      "Operations, hotel management, event strategy, and international service careers.",
  },
  {
    title: "Arts and Design",
    description:
      "UX, communication design, media studies, animation, and visual storytelling.",
  },
];

export const examCards: InfoCard[] = [
  {
    title: "IELTS Preparation",
    description:
      "Structured coaching, readiness checks, and section-wise improvement plans for strong score outcomes.",
    meta: "Academic + General",
  },
  {
    title: "PTE Preparation",
    description:
      "Focused preparation for AI-scored formats with practice-led performance guidance.",
    meta: "Score-driven coaching",
  },
  {
    title: "Spoken English",
    description:
      "Confidence-building support for interviews, classroom readiness, and everyday communication abroad.",
    meta: "Student and parent friendly",
  },
];

export const processSteps: InfoCard[] = [
  {
    title: "Profile audit",
    description:
      "Academic history, budget, goals, and intake timing are mapped into a realistic plan.",
  },
  {
    title: "Destination fit",
    description:
      "We shortlist countries based on outcomes, affordability, and long-term student preferences.",
  },
  {
    title: "University shortlist",
    description:
      "Target, match, and safe options are structured into a balanced admissions approach.",
  },
  {
    title: "Applications and documents",
    description:
      "SOP, LOR, resume, academic paperwork, and timeline management stay coordinated in one flow.",
  },
  {
    title: "Visa and finances",
    description:
      "Funds planning, compliance, insurance, and visa preparation are handled with checklists.",
  },
  {
    title: "Departure and arrival",
    description:
      "Housing, travel, onboarding, and essentials support continue beyond the admission stage.",
  },
];

export const testimonials: InfoCard[] = [
  {
    title: "From confusion to a clear shortlist",
    description:
      "GlobalEd helped us move from random university browsing to a realistic shortlist that fit both career goals and budget.",
    meta: "Student heading to Canada",
  },
  {
    title: "Parents felt included at every step",
    description:
      "The counselling felt transparent and calm. Financial guidance and documentation support removed most of our anxiety.",
    meta: "Parent of a UK applicant",
  },
  {
    title: "Strong help with SOP and visa planning",
    description:
      "The process never felt rushed. The team kept every milestone simple, professional, and easy to track.",
    meta: "Student heading to Australia",
  },
];

export const costEstimateTable = [
  {
    country: "Australia",
    tuition: "INR 18L - 28L",
    living: "INR 10L - 14L",
    visaInsurance: "INR 2L - 3.5L",
    total: "INR 30L - 45.5L",
  },
  {
    country: "Canada",
    tuition: "INR 16L - 26L",
    living: "INR 9L - 13L",
    visaInsurance: "INR 1.5L - 3L",
    total: "INR 26.5L - 42L",
  },
  {
    country: "United Kingdom",
    tuition: "INR 17L - 32L",
    living: "INR 11L - 15L",
    visaInsurance: "INR 2L - 3L",
    total: "INR 30L - 50L",
  },
  {
    country: "Ireland",
    tuition: "INR 14L - 24L",
    living: "INR 9L - 12L",
    visaInsurance: "INR 1.5L - 2.5L",
    total: "INR 24.5L - 38.5L",
  },
];

export const universities: University[] = [
  {
    name: "University of Toronto",
    country: "Canada",
    intake: "September 2027",
    tuition: "INR 30L - 40L / year",
    courses: ["Computer Science", "Public Health", "Business"],
  },
  {
    name: "Monash University",
    country: "Australia",
    intake: "February 2027",
    tuition: "INR 24L - 34L / year",
    courses: ["Data Science", "Nursing", "Engineering"],
  },
  {
    name: "University of Manchester",
    country: "United Kingdom",
    intake: "September 2027",
    tuition: "INR 22L - 31L / year",
    courses: ["Finance", "AI", "Management"],
  },
  {
    name: "Trinity College Dublin",
    country: "Ireland",
    intake: "September 2027",
    tuition: "INR 20L - 30L / year",
    courses: ["Pharma", "Business Analytics", "Computer Science"],
  },
  {
    name: "Arizona State University",
    country: "United States",
    intake: "August 2027",
    tuition: "INR 24L - 36L / year",
    courses: ["Engineering", "Analytics", "Design"],
  },
];

export const faqs: FaqItem[] = [
  {
    question: "How early should I start my study abroad planning?",
    answer:
      "Ideally 10 to 14 months before your target intake. That gives enough time for counselling, exams, shortlisting, applications, funding, and visa preparation.",
  },
  {
    question: "Do you help with IELTS, PTE, and spoken English preparation?",
    answer:
      "Yes. GlobalEd can support students with test planning, score strategy, and preparation guidance based on the destination and university requirement.",
  },
  {
    question: "Can you help me estimate my total study abroad cost?",
    answer:
      "Yes. We can build a personalized estimate covering tuition, living expenses, insurance, and visa-related costs based on your target country and course.",
  },
  {
    question: "Do you support education loans and accommodation guidance?",
    answer:
      "Yes. Student essentials include education loan guidance, money transfer advice, accommodation planning, insurance support, and pre-departure readiness.",
  },
  {
    question: "Will my details go directly to the GlobalEd team?",
    answer:
      "Yes. Every submitted enquiry is captured for follow-up so the team can review your requirements and respond with the right next step.",
  },
  {
    question: "Do parents also get guidance during the process?",
    answer:
      "Absolutely. The counselling approach is designed to be transparent for both students and parents, especially around cost, safety, and decision clarity.",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-the-right-country-for-study-abroad",
    title: "How to choose the right country for study abroad",
    excerpt:
      "A practical framework for matching budget, course demand, post-study outcomes, and long-term career goals before selecting a destination.",
    category: "Study Abroad Strategy",
    readTime: "6 min read",
    publishedAt: "June 2026",
    content: [
      "Choosing a country is not only about popularity. Students should compare course availability, living cost, visa expectations, work rights, and post-study career paths.",
      "A strong shortlist usually balances ambition with affordability. The right destination is the one that keeps the application realistic while still supporting the student’s career direction.",
      "For a polished counselling process, start with a broad market fit review and narrow it using budget, intake timing, and desired job outcomes.",
    ],
  },
  {
    slug: "ielts-vs-pte-which-exam-should-you-take",
    title: "IELTS vs PTE: which exam should you take?",
    excerpt:
      "Compare the test format, scoring style, prep style, and university acceptance so students can decide faster with less confusion.",
    category: "Exams",
    readTime: "5 min read",
    publishedAt: "June 2026",
    content: [
      "The best exam is usually the one that aligns with the destination, the student’s comfort with test format, and the deadline for applications.",
      "IELTS is often preferred for a more traditional assessment style, while PTE can appeal to students who like a faster, computer-led format.",
      "GlobalEd can position both options with guidance around score targets, section-wise preparation, and timeline planning.",
    ],
  },
  {
    slug: "student-essentials-everyone-forgets-before-flying-abroad",
    title: "Student essentials everyone forgets before flying abroad",
    excerpt:
      "Accommodation, insurance, forex, SIM setup, and banking are the small details that prevent expensive stress after landing.",
    category: "Student Essentials",
    readTime: "4 min read",
    publishedAt: "June 2026",
    content: [
      "Once the visa is approved, students often focus only on travel. The better approach is to prepare essentials in advance so arrival feels organized.",
      "Accommodation, health cover, banking access, SIM activation, and initial money transfer planning should all be in place before departure.",
      "A blog like this builds trust because it shows the brand understands the practical side of the student journey, not just admissions.",
    ],
  },
];
