// Current openings shown on the homepage and the Current Openings page.
// To add a job: put the original poster in assets-src/current-openings/, run
// `node scripts/images/job-posters.mjs` (creates the -640/-800/1200px WebP copies
// in public/images/current-openings/), then add an entry here.
export interface Job {
  slug: string;
  title: string;
  company: string;
  poster: string; // base name inside /images/current-openings/
  location: string;
  salary: string;
  qualification: string;
  age: string;
  department: string;
  highlights: string[];
  posts: string[]; // choices for "Post applying for" in the candidate form
}

export const jobs: Job[] = [
  {
    slug: "private-banking-freshers",
    title: "Private Banking & Finance Jobs for Freshers",
    company: "ICICI, Axis, HDFC, Yes Bank, IDFC First & more leading banks · Direct payroll",
    poster: "new-current-opening-1",
    location: "Pan India — posting in your own state",
    salary: "₹3.5 – ₹8 lakh per annum + incentives",
    qualification: "Any graduate / MBA / BBA / BCA, 50%+ throughout",
    age: "Maximum 28 years · Male & female",
    department: "Operations / Sales",
    highlights: ["Assistant Manager", "Associate RM", "BDM", "Cashier", "PF + ESI"],
    posts: ["Assistant Manager", "Associate Relationship Manager", "Business Development Manager", "Cashier"],
  },
  {
    slug: "manufacturing-bulk-hiring",
    title: "Bulk Hiring for Freshers — Manufacturing",
    company: "Reputed manufacturing company · Direct company payroll · 2024 / 25 / 26 batch only",
    poster: "new-current-opening-2",
    location: "Gujarat, Nashik, Pune, Haryana, Bangalore, Delhi, Chennai, Baddi — open to all of India",
    salary: "₹18,000 – ₹25,000 CTC",
    qualification: "ITI / 10th / 12th / Diploma / B.Tech (any trade)",
    age: "Below 28 years · Male & female",
    department: "Production / Maintenance / Quality",
    highlights: ["PF & ESI", "Accommodation", "Canteen", "Transport", "Bonus & overtime", "Gratuity"],
    posts: ["Production", "Maintenance", "Quality"],
  },
  {
    slug: "sbi-trade-finance-deo-bst",
    title: "SBI Trade Finance Centres — Data Entry & Branch Support",
    company: "State Bank of India · Outsourced resources (off roll) · Global Trade Finance Centres (GTFCs)",
    poster: "new-current-opening-3-v2",
    location: "Hyderabad (50 posts) & Kolkata (50 posts)",
    salary: "DEO ₹25,000 gross · BST ₹30,000 gross CTC per month",
    qualification: "DEO: any graduate, good computer & English typing, 1 yr trade finance experience · BST: good communication, local language",
    age: "Male & female can apply",
    department: "Trade Finance Operations",
    highlights: ["Data Entry Operator", "Branch Support Team", "100 openings", "Hindi / English / local language"],
    posts: ["Data Entry Operator (DEO)", "Branch Support Team (BST)"],
  },
  {
    slug: "airport-security-guard",
    title: "Airport Security Guard — Hyderabad & Vizag Airports",
    company: "Urgent requirement in Andhra Pradesh · 1-month training at Bangalore campus with free food & stay",
    poster: "new-current-opening-4",
    location: "Hyderabad Airport (20 posts) & Vizag Airport (20 posts) — candidates from anywhere in India",
    salary: "₹18,500 CTC",
    qualification: "10th pass · Male: 165 cm min, 50–90 kg · Female: 152 cm min, 40–70 kg",
    age: "18 – 35 years · Male & female",
    department: "Airport Security",
    highlights: ["PF & ESI", "30 days annual leave", "Weekly off", "Gratuity", "Free bachelor accommodation", "8-hour duty"],
    posts: ["Airport Security Guard — Hyderabad Airport", "Airport Security Guard — Vizag Airport"],
  },
  {
    slug: "railway-escort-guard",
    title: "Escort Guard — Indian Railway (Urgent)",
    company: "Indian Railway · Under agency payroll · Joining tomorrow · Candidates from anywhere in India",
    poster: "new-current-opening-5",
    location: "Vijayawada (AP) 10 posts, Vizag (AP) 10 posts & Barbil (Odisha) 10 posts",
    salary: "₹20,000 CTC + free accommodation",
    qualification: "Minimum 10th pass · Good Hindi speaking",
    age: "Maximum 40 years · Male candidates only",
    department: "Railway Security",
    highlights: ["30 posts", "Free accommodation", "Joining tomorrow", "Docs: Aadhaar, 10th certificate, photo, bank passbook"],
    posts: ["Escort Guard — Vijayawada (AP)", "Escort Guard — Vizag (AP)", "Escort Guard — Barbil (Odisha)"],
  },
];

export const jobTitles = jobs.map((job) => job.title);
export const jobPosts = jobs.flatMap((job) => job.posts);
