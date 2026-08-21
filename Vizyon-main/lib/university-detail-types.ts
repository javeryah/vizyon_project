export interface DetailedProgram {
  id: string
  name: string
  level: "Bachelor's" | "Master's" | "PhD" | string
  department: string
  language: string
  duration: string
  tuition: string
  deadline: string
  link?: string
  ielts?: string
  toefl?: string
}

export interface DetailedScholarship {
  id: string
  name: string
  coverage: string
  eligibility: string
  deadline: string
  level: string
  intl_available: boolean
}

export interface UniversityRequirementItem {
  id: string
  name: string
  required: boolean
  description?: string
}

export interface DetailedUniversity {
  id: string
  name: string
  location: string
  country: string
  type: "Public" | "Private" | string
  description: string
  website: string
  image_url: string
  logo_url?: string
  qs_rank?: string
  national_rank?: string
  acceptance_rate?: string
  total_students?: string
  intl_students?: string
  tuition_range?: string
  language_of_instruction?: string
  verified: boolean
  match_score?: number
  match_reasons?: string[]
  academic_profile?: string
  research_summary?: string
  intl_student_info?: string
  programs: DetailedProgram[]
  admission_steps: Array<{ step: string; title: string; desc: string }>
  admission_deadlines: Array<{ month: string; day: string; title: string; status: string; urgent?: boolean }>
  application_fee?: string
  decision_timeline?: string
  required_documents: UniversityRequirementItem[]
  eligibility: {
    min_gpa?: string
    language_req?: string
    entrance_exam?: string
    degree_req?: string
    advisory_status: "Eligible" | "Potentially Eligible" | "Requirements Missing" | "Not Enough Data"
    advisory_notes: string
  }
  financials: {
    tuition?: string
    living_cost?: string
    accommodation?: string
    application_fee?: string
    currency?: string
  }
  scholarships: DetailedScholarship[]
  campus_life: {
    location_desc?: string
    student_population?: string
    intl_community?: string
    accommodation?: string
    facilities?: string[]
    transportation?: string
    nearby_city?: string
  }
}

// Pre-seeded multi-university dataset matching database & UI list
export const KNOWN_UNIVERSITIES_DETAILS: Record<string, DetailedUniversity> = {
  "koc-1": {
    id: "koc-1",
    name: "Koç University",
    location: "Istanbul",
    country: "Turkey",
    type: "Private",
    qs_rank: "#431",
    national_rank: "#1 in Turkey",
    acceptance_rate: "14%",
    total_students: "7,500+",
    intl_students: "12%",
    tuition_range: "$19,500 / yr",
    language_of_instruction: "English (100%)",
    verified: true,
    website: "https://www.ku.edu.tr",
    image_url: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1200&auto=format&fit=crop",
    logo_url: "https://studyinturkeyvs.yok.gov.tr//PhotoAlbum//1481248e76471.jpg",
    description: "Koç University is a non-profit private research university in Istanbul, Turkey. It offers a liberal-arts-inspired curriculum across engineering, sciences, administrative sciences, humanities, law, and medicine.",
    match_score: 96,
    match_reasons: [
      "Academic GPA meets top tier research university standards",
      "English proficiency score fulfills 100% English requirement",
      "Field compatibility with Computer Science and Engineering focus",
      "Scholarship eligibility aligns with international student criteria"
    ],
    academic_profile: "Consistently ranked as the top university in Turkey by QS World University Rankings and Times Higher Education. Offers 22 undergraduate, 43 master's, and 30 doctoral programs taught in English.",
    research_summary: "Hosts over 25 research centers, including KOSYAM (Optical Microsystems), KUYTAM (Surface Sciences), and AI Research Center (KUIS AI). Holds over 20 ERC research grants.",
    intl_student_info: "Welcomes international students from over 70 countries. Provides dedicated international student services, orientation programs, and peer mentoring.",
    programs: [
      {
        id: "p1",
        name: "Computer Engineering",
        level: "Bachelor's",
        department: "College of Engineering",
        language: "English",
        duration: "4 Years",
        tuition: "$19,500 / yr",
        deadline: "July 15, 2026",
        link: "https://cs.ku.edu.tr",
        ielts: "6.5",
        toefl: "80"
      },
      {
        id: "p2",
        name: "Economics & Finance",
        level: "Bachelor's",
        department: "College of Administrative Sciences",
        language: "English",
        duration: "4 Years",
        tuition: "$19,500 / yr",
        deadline: "July 15, 2026",
        link: "https://case.ku.edu.tr",
        ielts: "6.5",
        toefl: "80"
      },
      {
        id: "p3",
        name: "Artificial Intelligence & Data Science",
        level: "Master's",
        department: "Graduate School of Sciences & Engineering",
        language: "English",
        duration: "2 Years",
        tuition: "$21,000 / yr",
        deadline: "June 30, 2026",
        link: "https://gsse.ku.edu.tr",
        ielts: "7.0",
        toefl: "89"
      },
      {
        id: "p4",
        name: "Molecular Biology & Genetics",
        level: "PhD",
        department: "Graduate School of Health Sciences",
        language: "English",
        duration: "4 Years",
        tuition: "Full Scholarship Available",
        deadline: "May 15, 2026",
        link: "https://gshs.ku.edu.tr",
        ielts: "7.0",
        toefl: "89"
      }
    ],
    admission_steps: [
      { step: "01", title: "Profile & Program Choice", desc: "Select your intended degree level and verify program eligibility requirements." },
      { step: "02", title: "Document Preparation", desc: "Gather official transcripts, English test results, recommendation letters, and SOP." },
      { step: "03", title: "Online Application Submission", desc: "Complete the Koç Online Application portal submission prior to the priority deadline." },
      { step: "04", title: "Faculty Evaluation & Interview", desc: "Shortlisted candidates undergo department committee review and technical interview." },
      { step: "05", title: "Official Admission Decision", desc: "Receive conditional or final acceptance offer with scholarship breakdown." }
    ],
    admission_deadlines: [
      { month: "JUL", day: "15", title: "Fall Regular Application Cycle", status: "Open for International Applicants", urgent: true },
      { month: "AUG", day: "01", title: "Scholarship Priority Deadline", status: "Fall Intake Committee Review" }
    ],
    application_fee: "$50 USD",
    decision_timeline: "4 - 6 Weeks",
    required_documents: [
      { id: "doc-1", name: "Valid Passport Copy", required: true, description: "Color scan of photo page valid for at least 1 year" },
      { id: "doc-2", name: "Official Academic Transcripts", required: true, description: "Original and translated English transcripts" },
      { id: "doc-3", name: "High School Diploma / Graduation Certificate", required: true, description: "Authenticated diploma or graduation proof" },
      { id: "doc-4", name: "English Proficiency Certificate (TOEFL/IELTS)", required: true, description: "TOEFL iBT (min 80) or IELTS Academic (min 6.5)" },
      { id: "doc-5", name: "Statement of Purpose (SOP)", required: true, description: "500-800 word academic motivation statement" },
      { id: "doc-6", name: "Letters of Recommendation", required: true, description: "2 letters from academic instructors" },
      { id: "doc-7", name: "Updated Academic CV / Resume", required: false, description: "Detailing projects, awards, and extracurriculars" }
    ],
    eligibility: {
      min_gpa: "3.2 / 4.0 (80%)",
      language_req: "TOEFL iBT 80+ / IELTS 6.5+",
      entrance_exam: "SAT 1250+ or ACT 27+ recommended for UG",
      degree_req: "High School Diploma for Bachelor's; Bachelor's degree for Master's",
      advisory_status: "Eligible",
      advisory_notes: "Based on available guidelines, your high academic standing and English preparation strongly match admission criteria."
    },
    financials: {
      tuition: "$19,500 USD",
      living_cost: "$5,000 - $7,000 USD",
      accommodation: "$3,000 - $4,500 USD",
      application_fee: "$50 USD",
      currency: "USD"
    },
    scholarships: [
      {
        id: "sch-1",
        name: "Koç International Merit Scholarship",
        coverage: "25% - 100% Tuition Waiver",
        eligibility: "High academic performance (GPA > 3.5, SAT > 1400)",
        deadline: "July 15, 2026",
        level: "Undergraduate & Graduate",
        intl_available: true
      },
      {
        id: "sch-2",
        name: "Graduate Research Assistantship",
        coverage: "100% Tuition + Monthly Stipend + Housing",
        eligibility: "Master with thesis and PhD applicants with strong research profile",
        deadline: "June 30, 2026",
        level: "Graduate (M.S. & PhD)",
        intl_available: true
      }
    ],
    campus_life: {
      location_desc: "Rumelifeneri Campus nestled in Sarıyer, surrounded by lush green forests near the Black Sea coast.",
      student_population: "7,500 Total Students",
      intl_community: "Over 900 international students from 70+ countries",
      accommodation: "On-campus dormitories accommodating over 3,000 students with high-speed wifi, gyms, and study hubs.",
      facilities: ["24/7 Library", "Olympic Swimming Pool", "Medical Center", "Innovation Hub", "Student Center"],
      transportation: "Shuttle buses connecting campus to Hacıosman Metro Station every 15 minutes.",
      nearby_city: "Istanbul — vibrant cultural hub, historical sites, and global tech scene."
    }
  },

  "sabanci-2": {
    id: "sabanci-2",
    name: "Sabancı University",
    location: "Istanbul",
    country: "Turkey",
    type: "Private",
    qs_rank: "#501-510",
    national_rank: "#2 in Turkey",
    acceptance_rate: "18%",
    total_students: "5,200+",
    intl_students: "15%",
    tuition_range: "$18,000 / yr",
    language_of_instruction: "English (100%)",
    verified: true,
    website: "https://www.sabanciuniv.edu",
    image_url: "https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200&auto=format&fit=crop",
    logo_url: "https://studyinturkeyvs.yok.gov.tr//PhotoAlbum//d9d0c68360160.JPG",
    description: "Sabancı University is a pioneering interdisciplinary research university in Tuzla, Istanbul, famous for its unique core curriculum that allows students to choose majors after their first year.",
    match_score: 92,
    match_reasons: [
      "Interdisciplinary curriculum aligns with flexible major interests",
      "GPA fulfills baseline engineering & management department entry",
      "Strong scholarship opportunity for international candidates"
    ],
    academic_profile: "Features Faculty of Engineering & Natural Sciences, Faculty of Arts & Social Sciences, and Sabancı Business School (AACSB Accredited).",
    research_summary: "Home to SUNUM (Nanotechnology Research Center) and Integrated Manufacturing Technologies Research Center.",
    intl_student_info: "High percentage of international faculty and students, offering 100% English medium of instruction.",
    programs: [
      {
        id: "sp1",
        name: "Computer Science & Engineering",
        level: "Bachelor's",
        department: "Faculty of Engineering & Natural Sciences",
        language: "English",
        duration: "4 Years",
        tuition: "$18,000 / yr",
        deadline: "August 01, 2026",
        link: "https://fens.sabanciuniv.edu",
        ielts: "6.5",
        toefl: "80"
      },
      {
        id: "sp2",
        name: "Industrial Engineering",
        level: "Bachelor's",
        department: "Faculty of Engineering & Natural Sciences",
        language: "English",
        duration: "4 Years",
        tuition: "$18,000 / yr",
        deadline: "August 01, 2026",
        link: "https://fens.sabanciuniv.edu",
        ielts: "6.5",
        toefl: "80"
      },
      {
        id: "sp3",
        name: "Management (MBA)",
        level: "Master's",
        department: "Sabancı Business School",
        language: "English",
        duration: "1 Year",
        tuition: "$20,000 / yr",
        deadline: "July 10, 2026",
        link: "https://sbs.sabanciuniv.edu",
        ielts: "7.0",
        toefl: "85"
      }
    ],
    admission_steps: [
      { step: "01", title: "Online Application", desc: "Submit transcript, test scores, and passport scan via Sabancı portal." },
      { step: "02", title: "Scholarship Assessment", desc: "Automatic evaluation for tuition scholarship upon application submission." },
      { step: "03", title: "Admission Offer", desc: "Receive official acceptance letter with course placement details." }
    ],
    admission_deadlines: [
      { month: "AUG", day: "01", title: "International Admission Deadline", status: "Open" }
    ],
    application_fee: "Free for online applicants",
    decision_timeline: "3 - 4 Weeks",
    required_documents: [
      { id: "sdoc-1", name: "Passport Copy", required: true },
      { id: "sdoc-2", name: "High School Diploma / Transcripts", required: true },
      { id: "sdoc-3", name: "English Proficiency (TOEFL iBT / IELTS / ELAE)", required: true },
      { id: "sdoc-4", name: "Statement of Purpose", required: true }
    ],
    eligibility: {
      min_gpa: "3.0 / 4.0",
      language_req: "TOEFL iBT 80 or IELTS 6.5",
      entrance_exam: "SAT 1100+ recommended",
      degree_req: "High School Completion",
      advisory_status: "Eligible",
      advisory_notes: "Strong candidate fit for Sabancı interdisciplinary engineering programs."
    },
    financials: {
      tuition: "$18,000 USD",
      living_cost: "$4,500 - $6,000 USD",
      accommodation: "$2,800 - $4,000 USD",
      currency: "USD"
    },
    scholarships: [
      {
        id: "ssch-1",
        name: "Sabancı International Scholarship",
        coverage: "25%, 50%, 75%, or 100% Tuition Waiver",
        eligibility: "Evaluated automatically based on academic merit",
        deadline: "August 01, 2026",
        level: "All Levels",
        intl_available: true
      }
    ],
    campus_life: {
      location_desc: "Modern eco-friendly campus located in Tuzla, Istanbul.",
      student_population: "5,200 Students",
      intl_community: "15% International Students",
      accommodation: "On-campus dorms for up to 4,000 students.",
      facilities: ["Sports Center", "Performing Arts Center", "Information Center Library"],
      transportation: "Regular campus ring shuttles to Kadıköy and Taksim."
    }
  },

  "itu-3": {
    id: "itu-3",
    name: "Istanbul Technical University",
    location: "Istanbul",
    country: "Turkey",
    type: "Public",
    qs_rank: "#504",
    national_rank: "#3 Engineering",
    acceptance_rate: "10%",
    total_students: "36,000+",
    intl_students: "8%",
    tuition_range: "$2,500 / yr",
    language_of_instruction: "English & Turkish",
    verified: true,
    website: "https://www.itu.edu.tr",
    image_url: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=1200&auto=format&fit=crop",
    logo_url: "https://studyinturkeyvs.yok.gov.tr//PhotoAlbum//44517e3e18201.jpg",
    description: "Istanbul Technical University (İTÜ) is one of the world's oldest technical universities, dedicated to engineering, architecture, and applied sciences since 1773.",
    match_score: 88,
    match_reasons: [
      "Top-tier technical university for engineering disciplines",
      "Very affordable public university tuition fees",
      "Strong industrial partnership networks in Turkey"
    ],
    academic_profile: "Offers 13 faculties and ABET-accredited engineering degree programs.",
    research_summary: "Pioneer in aerospace, civil engineering, robotics, maritime, and satellite tech.",
    intl_student_info: "Large global alumni network and active international exchange programs.",
    programs: [
      {
        id: "itup1",
        name: "Artificial Intelligence & Data Engineering",
        level: "Bachelor's",
        department: "Faculty of Computer & Informatics",
        language: "100% English",
        duration: "4 Years",
        tuition: "$2,500 / yr",
        deadline: "July 01, 2026",
        link: "https://ce.itu.edu.tr",
        toefl: "79"
      },
      {
        id: "itup2",
        name: "Aeronautical Engineering",
        level: "Bachelor's",
        department: "Faculty of Aeronautics & Astronautics",
        language: "English",
        duration: "4 Years",
        tuition: "$2,500 / yr",
        deadline: "July 01, 2026",
        link: "https://uubf.itu.edu.tr"
      }
    ],
    admission_steps: [
      { step: "01", title: "YÖS / SAT Exam Submission", desc: "Submit qualifying exam results or international high school diploma." },
      { step: "02", title: "İTÜ International Application", desc: "Apply via İTÜ Registrar Portal." }
    ],
    admission_deadlines: [
      { month: "JUL", day: "01", title: "Public Univ Intake Deadline", status: "Closing Soon" }
    ],
    application_fee: "$30 USD",
    decision_timeline: "4 Weeks",
    required_documents: [
      { id: "idoc-1", name: "Passport Copy", required: true },
      { id: "idoc-2", name: "High School Diploma & Equivalence (Denklik)", required: true },
      { id: "idoc-3", name: "SAT / International Exam Results", required: true }
    ],
    eligibility: {
      min_gpa: "3.3 / 4.0",
      language_req: "TOEFL iBT 79+ or İTÜ Proficiency Exam",
      entrance_exam: "SAT 1300+ (Math min 680)",
      degree_req: "High School Diploma",
      advisory_status: "Potentially Eligible",
      advisory_notes: "Competitive SAT Math score recommended for İTÜ engineering admission."
    },
    financials: {
      tuition: "$2,500 USD",
      living_cost: "$3,500 - $4,500 USD",
      accommodation: "$1,800 - $2,500 USD",
      currency: "USD"
    },
    scholarships: [],
    campus_life: {
      location_desc: "Maslak Main Campus in Istanbul's business district.",
      student_population: "36,000 Students",
      intl_community: "2,800 International Students",
      facilities: ["İTÜ ARI Teknokent", "Central Library", "Stadium", "Techno Hubs"]
    }
  }
}

// Helper function to build dynamic university detail object safely
export function getUniversityDetails(id: string | null): DetailedUniversity {
  if (id && KNOWN_UNIVERSITIES_DETAILS[id]) {
    return KNOWN_UNIVERSITIES_DETAILS[id]
  }

  // Fallback template for custom or dynamic ID
  return {
    id: id || "univ-dynamic",
    name: "Selected University",
    location: "Turkey",
    country: "Turkey",
    type: "Public / Private",
    qs_rank: "Not available",
    national_rank: "Not available",
    acceptance_rate: "Not available",
    total_students: "Not available",
    intl_students: "Not available",
    tuition_range: "Not available",
    language_of_instruction: "Not available",
    verified: true,
    website: "https://studyinturkey.gov.tr",
    image_url: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=1200&auto=format&fit=crop",
    description: "Detailed profile information for this university is loaded directly from the VIZYON university admission intelligence database.",
    match_score: 85,
    match_reasons: [
      "Program offerings align with student profile preferences",
      "International student advisory support available"
    ],
    academic_profile: "Offers undergraduate and graduate degree programs in Turkey.",
    research_summary: "Information on specialized research departments and laboratories.",
    intl_student_info: "Accepts international student applications with verified transcripts.",
    programs: [
      {
        id: "dyn-p1",
        name: "General Higher Education Program",
        level: "Bachelor's",
        department: "Academic Department",
        language: "English / Turkish",
        duration: "4 Years",
        tuition: "Contact University",
        deadline: "Rolling Intake"
      }
    ],
    admission_steps: [
      { step: "01", title: "Application Preparation", desc: "Prepare official transcripts and identity documentation." },
      { step: "02", title: "University Submission", desc: "Submit application directly or via VIZYON Planner." }
    ],
    admission_deadlines: [
      { month: "AUG", day: "31", title: "General Admission Deadline", status: "Open" }
    ],
    application_fee: "Not available",
    decision_timeline: "Not available",
    required_documents: [
      { id: "rd-1", name: "Passport Scan", required: true },
      { id: "rd-2", name: "Academic Transcripts", required: true },
      { id: "rd-3", name: "Graduation Certificate", required: true },
      { id: "rd-4", name: "Language Certificate", required: false }
    ],
    eligibility: {
      min_gpa: "Not available",
      language_req: "Not available",
      entrance_exam: "Not available",
      degree_req: "High School Diploma or Equivalent",
      advisory_status: "Not Enough Data",
      advisory_notes: "Additional profile data required to generate complete fit evaluation."
    },
    financials: {
      tuition: "Not available",
      living_cost: "Not available",
      accommodation: "Not available",
      application_fee: "Not available",
      currency: "USD"
    },
    scholarships: [],
    campus_life: {
      location_desc: "Turkey campus facilities",
      student_population: "Not available",
      facilities: ["Library", "Student Services", "Computer Labs"]
    }
  }
}
