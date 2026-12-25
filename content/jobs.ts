export type FieldId = "tech" | "business" | "humanities" | "law" | "medicine";

export type Job = {
  title: string;
  platform: "begun" | "handshake" | "mercor" | "micro1" | "outlier";
  field: FieldId;
  /** As advertised, in US dollars an hour unless it says otherwise. */
  pay: string;
  /** Degree, licence, place or equipment named in the listing. */
  needs?: string;
  /** The listing names India. */
  india?: true;
};

/** When each platform's list was read. Listings change daily, so refresh all of it together. */
export const jobSources: Record<Job["platform"], { seen: string; how: string }> = {
  begun: { seen: "2026-11-01", how: "from a review site, because Begun shows roles only after sign-in" },
  handshake: { seen: "2026-12-25", how: "from its public list" },
  mercor: { seen: "2026-12-25", how: "from its public list" },
  micro1: { seen: "2026-12-25", how: "from its public list" },
  outlier: { seen: "2026-12-25", how: "from its public page of past top rates" },
};

type Row = [title: string, platform: Job["platform"], pay: string, needs?: string, india?: true];
const rows: Record<FieldId, Row[]> = {
  tech: [
    ["Software engineer", "handshake", "up to $150", "Bachelor's or higher"],
    ["Senior software engineer, AI data", "handshake", "up to $60", "India. Bachelor's or higher", true],
    ["Robotics engineering expert", "handshake", "up to $47", "India. Bachelor's or higher", true],
    ["Mechanical CAD expert", "handshake", "up to $47", "India. Bachelor's or higher", true],
    ["Bioinformatics expert", "handshake", "up to $47", "India. Master's or higher", true],
    ["Mathematics expert", "handshake", "up to $47", "India. PhD", true],
    ["Physics expert", "handshake", "up to $63", "India. Master's or higher", true],
    ["Chemistry expert", "handshake", "up to $42", "India. Master's or higher", true],
    ["Machine learning expert", "handshake", "up to $75", "PhD"],
    ["Software engineering, repos and cloud", "mercor", "$40 to $140", "Must own a MacBook"],
    ["Cybersecurity and reverse engineering", "mercor", "$40 to $140", "Must own a MacBook"],
    ["Data science expert", "mercor", "$120"],
    ["Security researcher", "mercor", "$85"],
    ["Responsible AI and security specialist", "mercor", "$90 to $140"],
    ["DevOps and infrastructure engineer", "mercor", "$80 to $120"],
    ["Formal mathematics specialist, Lean or Coq", "mercor", "$80 to $130"],
    ["Open source maintainer", "mercor", "$150"],
    ["Backend engineer", "micro1", "$65 to $120"],
    ["Frontend engineer", "micro1", "$65 to $120"],
    ["Junior machine learning engineer", "micro1", "$60 to $120"],
    ["AI trainer, ML engineering", "micro1", "$60 to $120"],
    ["Cybersecurity expert", "micro1", "$60 to $120"],
    ["Cybersecurity and IT compliance specialist", "begun", "$80 to $90"],
    ["Reliability and incident lead", "begun", "$80 to $90"],
    ["Software engineering", "outlier", "up to $225"],
  ],
  business: [
    ["Accountant", "handshake", "up to $75", "Bachelor's or higher"],
    ["Management consultant", "handshake", "up to $115", "Bachelor's"],
    ["Investment banker", "handshake", "up to $175", "Bachelor's"],
    ["Marketing and sales professional", "handshake", "up to $120", "Bachelor's or higher"],
    ["Human resources professional", "handshake", "up to $75", "Bachelor's or higher"],
    ["HR and staffing expert", "mercor", "$100"],
    ["Accounting expert", "mercor", "$95"],
    ["Insurance expert", "mercor", "$95"],
    ["Sales and marketing expert", "mercor", "$60 to $70"],
    ["Business operations specialist", "mercor", "$50 to $80"],
    ["Customer service and e-commerce specialist", "mercor", "$40 to $60"],
    ["Travel and lifestyle concierge expert", "mercor", "$65"],
    ["Senior accounting expert", "micro1", "$35 to $60", "CPA or EA"],
    ["Marketing director", "micro1", "$30 to $60"],
    ["Growth marketing manager", "micro1", "$20 to $40"],
    ["Professional shopper", "micro1", "$20 to $44"],
    ["Paid video recording", "micro1", "not shown", "India. iPhone", true],
    ["Management consultant", "begun", "$70 to $100"],
    ["Financial analyst", "begun", "$70 to $100"],
    ["Finance and business", "outlier", "up to $225"],
  ],
  humanities: [
    ["Linguistics expert", "handshake", "up to $47", "India. Master's or higher", true],
    ["Linguistics expert", "handshake", "up to $80", "Master's or higher"],
    ["Bangla AI evaluation specialist", "handshake", "up to $30", "Bachelor's"],
    ["Hindi AI evaluation specialist", "handshake", "up to $30", "Bachelor's. Singapore dialect"],
    ["Tamil AI evaluation specialist", "handshake", "up to $30", "Bachelor's. Singapore dialect"],
    ["Philosophy expert", "handshake", "up to $120", "PhD"],
    ["Political science expert", "handshake", "up to $75", "PhD"],
    ["Economics expert", "handshake", "up to $75", "PhD"],
    ["Psychology expert", "handshake", "up to $55", "Master's"],
    ["Education professional", "handshake", "up to $75"],
    ["Technical writer", "handshake", "up to $100", "Bachelor's"],
    ["Higher education expert", "mercor", "$130"],
    ["Music production expert, Punjabi", "mercor", "$11 to $19"],
    ["Music production expert, Telugu", "mercor", "$11 to $19"],
    ["Music production expert, Urdu", "mercor", "$11 to $19"],
    ["Document and presentation designer", "mercor", "$70 to $120"],
    ["Video editor and post-production lead", "mercor", "$70 to $120"],
    ["Teacher", "micro1", "$20 to $80", "Based in the US or Canada"],
    ["Special education specialist", "begun", "$70 to $90"],
    ["Japanese language and culture consultant", "begun", "$100"],
    ["Creative and video", "outlier", "up to $100"],
  ],
  law: [
    ["Lawyer", "handshake", "up to $110", "JD and a law licence"],
    ["Legal professional", "handshake", "up to $150", "Bachelor's"],
    ["Litigation expert", "mercor", "$130"],
    ["Law expert", "mercor", "$120"],
    ["Antitrust and competition expert", "mercor", "$130"],
    ["Legal and compliance", "mercor", "$40 to $140", "Must own a MacBook"],
    ["Practising lawyer, writing survey", "mercor", "$120 to $150", "Korea, Spain, Germany, France or Japan"],
    ["Attorney, legal research and analysis", "micro1", "$80 to $150"],
    ["Federal civil litigation attorney", "micro1", "$150 to $250"],
    ["Mergers and acquisitions attorney", "micro1", "$90 to $130"],
    ["Junior transactional attorney", "micro1", "$70 to $90"],
    ["Venture capital attorney", "micro1", "$90 to $150"],
    ["Contracts attorney", "begun", "$90 to $100"],
    ["Trademark and copyright attorney", "begun", "$90 to $100"],
    ["Privacy and compliance analyst", "begun", "$90 to $100"],
  ],
  medicine: [
    ["Physician", "handshake", "up to $300"],
    ["Nursing expert", "handshake", "up to $50", "Bachelor's"],
    ["Pharmacist", "handshake", "up to $130", "Doctoral degree"],
    ["Dentist", "handshake", "up to $200", "Bachelor's or higher"],
    ["Veterinarian", "handshake", "up to $140", "Doctoral degree"],
    ["Sonographer", "handshake", "up to $130", "Bachelor's and RDMS"],
    ["Radiologist", "handshake", "up to $300", "MD or DO"],
    ["Public health expert", "mercor", "$130"],
    ["Clinical and health expert", "mercor", "$90 to $150"],
    ["Oncology fellow", "mercor", "$250 to $300"],
    ["Nutrition and diet annotator", "mercor", "$70"],
    ["Drug discovery specialist", "mercor", "$70 to $100"],
    ["Physical therapist or fitness writer", "mercor", "$70"],
    ["Family physician", "micro1", "$70 to $115"],
    ["Clinical psychologist", "micro1", "$50 to $70"],
    ["Medical coder", "micro1", "$50 to $70", "CCS or CIC"],
    ["Nurse practitioner or physician assistant", "micro1", "$50 to $75"],
    ["Medical writer", "micro1", "$30 to $60"],
    ["Healthcare operations consultant", "begun", "$90 to $100"],
    ["Medicine and healthcare", "outlier", "up to $675"],
  ],
};

export const jobs: Job[] = (Object.entries(rows) as [FieldId, Row[]][]).flatMap(([field, list]) =>
  list.map(([title, platform, pay, needs, india]) => ({ title, platform, field, pay, needs, india })),
);
