import type { VerifiedPortfolioProfile } from "@/types/portfolio";

/**
 * Strictly verified profile data sourced from C:\Users\akhil\.gemini\antigravity\scratch\akhil-heritage-express.
 * Items requested for the new platform that were not present in the existing files are explicitly
 * marked `verificationStatus: "placeholder_needs_confirmation"` so nothing unverified is fabricated.
 */
export const VERIFIED_PORTFOLIO: VerifiedPortfolioProfile = {
  fullName: "Akhil Thattaruparambil Jayan",
  shortName: "Akhil T J",
  headline:
    "Museologist | Archaeological & Heritage Research | Exhibitions & Collections | Conservation",
  location: "Thrissur, Kerala, India",
  portraitImage: "/images/akhil-portrait.jpg",
  contact: {
    email: "akhiltj03@gmail.com",
    phone: "+91 8921001494",
    linkedinUrl: "https://www.linkedin.com/in/akhiltjmuseologist",
    instagramHandle: "@museoexplorer.in",
    instagramUrl: "https://www.instagram.com/museoexplorer.in",
  },
  biography: [
    "Museologist and heritage researcher with an MA in Museology (6th position) and Individual Member of the International Council of Museums (ICOM).",
    "Leads projects from concept to delivery across exhibition development, collections documentation, conservation of tangible cultural heritage across materials, and archaeological research on early historic Kerala, including green archaeology.",
    "Plans projects within defined budgets, coordinates volunteers and fundraising, and combines curatorial work with graphic design, 3D visualisation and video content for public audiences.",
  ],
  downloadableCv: {
    pdfPublicPath: null,
    placeholderNote:
      "Prepared from Akhil T J's 2-page PDF CV (updated 2026). Use the printable CV preview above to save or print a PDF copy.",
    verificationStatus: "verified",
  },
  education: [
    {
      id: "ma-museology",
      degree: "MA Museology",
      period: "June 2024 to April 2026",
      institution: "Sree Sankaracharya University of Sanskrit (Centre for Museum Studies)",
      location: "Kalady, Kerala",
      gradeOrRank: "MA Museology, 6th position (Grade A-)",
      thesisTitle:
        "From Theory to Practice: The Emergence of Professional Pathways and Employability in Contemporary Heritage Practices.",
      highlights: [
        "Fieldwork at Keralam Museum of History and Heritage.",
        "Fieldwork at Kerala Council for Historical Research (KCHR).",
      ],
      verificationStatus: "verified",
    },
    {
      id: "ba-history",
      degree: "BA History",
      period: "August 2020 to March 2023",
      institution: "Mahatma Gandhi University",
      location: "Kottayam, Kerala",
      gradeOrRank: "Grade B+",
      thesisTitle:
        "A Study on History and Livelihood of People with Reference to Athirappilly Grama Panchayath.",
      highlights: [
        "Undergraduate historical and community livelihood field research in Athirappilly.",
      ],
      verificationStatus: "verified",
    },
  ],
  experience: [
    {
      id: "pama-research-associate",
      role: "Research Associate (Freelance)",
      period: "October 2026 to present",
      organisation:
        "PAMA Institute for the Advancement of Transdisciplinary Archaeological Sciences",
      location: "Ernakulam, Kerala",
      sector: "museum_archaeology",
      highlights: [
        "Research early historic material (3rd century BCE to 5th century CE) related to Pattanam, Ernakulam district.",
        "Research the establishment of green archaeology and its relevance to early historic Kerala.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "assf-conservation-intern",
      role: "Project Intern, Art Conservation",
      period: "July 2026 to present",
      organisation: "Acharya Shanti Sagar Foundation (ASSF)",
      location: "Bengaluru, Karnataka",
      sector: "heritage_conservation",
      highlights: [
        "Assist with examination, documentation and treatment of artworks under professional technical guidance.",
        "Research conservation materials and techniques; prepare project materials, tools and work areas.",
        "Use digital tools to maintain conservation records and support project documentation.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "deccan-college-intern",
      role: "Museum Intern",
      period: "January 2025 to February 2025",
      organisation: "Deccan College Archaeology Museum",
      location: "Pune, Maharashtra",
      sector: "museum_archaeology",
      highlights: [
        "Catalogued and documented archaeological and historical collections, supporting exhibition planning.",
        "Wrote interpretive content for the Art and Architecture gallery and supported visitor engagement.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "indusind-sales-intern",
      role: "Sales and Marketing Intern",
      period: "August 2026 to September 2026",
      organisation: "IndusInd Bank",
      location: "Chalakudy, Kerala",
      sector: "technical_commercial",
      highlights: [
        "Supported lead generation, customer acquisition and product promotion.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "seagull-technical-associate",
      role: "Technical Associate (Freelance)",
      period: "June 2020 to present",
      organisation: "Seagull Security Systems & Networking",
      location: "Thrissur, Kerala",
      sector: "technical_commercial",
      highlights: [
        "Installed and maintained CCTV and networking systems; carried out troubleshooting and optimisation.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "incheon-kia-cs",
      role: "Customer Service Executive",
      period: "October 2023 to January 2024",
      organisation: "Incheon Kia",
      location: "Aluva, Kerala",
      sector: "technical_commercial",
      highlights: [
        "Handled customer support, technical assistance and account-related service in a fast-paced environment.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "allset-bpo-cs",
      role: "Customer Care Executive",
      period: "May 2023 to September 2023",
      organisation: "Allset Business Solutions (BPO)",
      location: "Chennai, Tamil Nadu",
      sector: "technical_commercial",
      highlights: [
        "Provided customer care and technical support; assisted with account management and financial analysis.",
        "Built communication and problem-solving skills through daily customer support and technical assistance.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "zomato-delivery",
      role: "Delivery Partner (Part-time)",
      period: "July 2020 to January 2025",
      organisation: "Zomato",
      location: "Chalakudy, Kerala",
      sector: "technical_commercial",
      highlights: [
        "Completed app-based deliveries on time, maintaining order accuracy and customer communication.",
      ],
      verificationStatus: "verified",
    },
  ],
  assfManuscriptPlaceholder: {
    verifiedRoleSummary:
      "Project Intern in Art Conservation at Acharya Shanti Sagar Foundation (ASSF), Bengaluru (July 2026 to present), with conservation practice across paintings, paper and manuscripts.",
    confirmationNote:
      "Pending confirmation: specific ASSF manuscript collection details, script types, and approved case-study photographs will be published here once cleared.",
    verificationStatus: "placeholder_needs_confirmation",
  },
  projects: [
    {
      id: "vazhachal-forest-museum",
      title: "Vazhachal Forest Museum",
      period: "Ongoing",
      organisation: "Vazhachal Forest Division",
      location: "Thrissur District, Kerala",
      category: "museum_project",
      summary:
        "Took over the project to convert an information centre into a natural history museum with nine volunteers.",
      highlights: [
        "Produced the project proposal and a 20-chapter detailed project report (DPR) covering exhibit programming, biophilic design, audiovisual systems, revenue framework and phased implementation.",
        "Seeking departmental approval for the project from the Range Officer, Charpa Range.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "evolution-early-human-exhibition",
      title: "Academic Exhibition: Evolution of Early Human Technology and Culture",
      period: "June 2025 to January 2026",
      organisation: "Sree Sankaracharya University of Sanskrit (Centre for Museum Studies)",
      location: "Kalady, Kerala",
      category: "exhibition",
      summary:
        "Developed an exhibition narrative spanning the Palaeolithic to Early Historic periods, translating archaeological research into accessible content.",
      highlights: [
        "Developed the exhibition independently, from start to finish.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "utuppum-utalum-exhibition",
      title: "Exhibition Lead: Uṭuppum Uṭalum (Dressed-Up Bodies in Kerala)",
      period: "December 2024 to March 2025",
      organisation: "Sree Sankaracharya University of Sanskrit (Centre for Museum Studies)",
      location: "Kalady, Kerala",
      category: "exhibition",
      summary:
        "Led an annual thematic exhibition on dress, adornment and material heritage, from concept to installation.",
      highlights: [
        "Contributed to all interpretive content and produced the print and digital design suite.",
        "Coordinated logistics, volunteers and fundraising within a five-day installation window.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "university-museum-workshop",
      title: 'National Level Workshop: "Crafting the Ideas of University Museum"',
      period: "22 to 23 January 2026",
      organisation: "Sree Sankaracharya University of Sanskrit (Centre for Museum Studies)",
      location: "Kalady, Kerala",
      category: "workshop",
      summary:
        "Co-organised the two-day national-level workshop held at the university's Language Block.",
      highlights: [
        "Created the workshop flyers, flex banner and participation certificates.",
      ],
      verificationStatus: "verified",
    },
    {
      id: "museoexplorer-digital",
      title: "Content Creator: Digital Museum Content (@museoexplorer.in)",
      period: "Ongoing",
      organisation: "@museoexplorer.in",
      location: "Digital and public outreach",
      category: "digital_outreach",
      summary:
        "Create museum-focused educational content, including short-form reels and YouTube videos, to raise public awareness of heritage.",
      highlights: [
        "Public heritage storytelling across short-form and long-form video formats.",
      ],
      verificationStatus: "verified",
    },
  ],
  publications: [
    {
      id: "pub-ma-dissertation",
      title:
        "From Theory to Practice: The Emergence of Professional Pathways and Employability in Contemporary Heritage Practices",
      kind: "report_dissertation",
      venueOrContext: "MA Museology Dissertation, Sree Sankaracharya University of Sanskrit",
      yearOrStatus: "2026",
      note: "Master's dissertation title completed during MA Museology.",
      verificationStatus: "verified",
    },
    {
      id: "pub-vazhachal-dpr",
      title:
        "Vazhachal Forest Museum 20-chapter detailed project report (DPR)",
      kind: "report_dissertation",
      venueOrContext: "Vazhachal Forest Division, Thrissur District",
      yearOrStatus: "Ongoing proposal",
      note: "Institutional planning report prepared for Charpa Range.",
      verificationStatus: "verified",
    },
    {
      id: "pub-ba-project",
      title:
        "A Study on History and Livelihood of People with Reference to Athirappilly Grama Panchayath",
      kind: "report_dissertation",
      venueOrContext: "BA History Undergraduate Project, Mahatma Gandhi University",
      yearOrStatus: "2023",
      note: "Undergraduate historical project report.",
      verificationStatus: "verified",
    },
    {
      id: "pub-placeholder-articles",
      title: "Additional Published Articles, Essays and Exhibition Catalogues",
      kind: "journal_article",
      venueOrContext: "Peer-reviewed journals, edited volumes, or gallery catalogues",
      yearOrStatus: "Pending addition",
      note: "Space reserved for bibliographic citations, DOIs, or PDF links once confirmed.",
      verificationStatus: "placeholder_needs_confirmation",
    },
  ],
  photography: [
    {
      id: "photo-portrait-icom",
      title: "27th ICOM General Conference Portrait",
      location: "Dubai World Trade Centre, United Arab Emirates",
      subject: "Conference portrait of Akhil T J",
      imageSrc: "/images/akhil-portrait.jpg",
      verificationStatus: "verified",
    },
    {
      id: "photo-gallery-placeholder",
      title: "Museum, Fieldwork and Conservation Photography Series",
      location: "Kerala, Pune and Bengaluru",
      subject: "Placeholder awaiting original fieldwork, exhibition and conservation photographs from Akhil T J.",
      imageSrc: null,
      verificationStatus: "placeholder_needs_confirmation",
    },
  ],
  skills: [
    {
      id: "museum-heritage",
      label: "Museum & Heritage",
      items: [
        "Collections management and documentation",
        "Exhibition development, programming and delivery",
        "Gallery interpretation",
        "Community engagement and outreach",
        "Museum accessibility",
        "Archaeological and historical collections",
      ],
    },
    {
      id: "management",
      label: "Management",
      items: [
        "Project planning and coordination",
        "Exhibition leadership",
        "Budget and revenue planning",
        "Fundraising and partnership building",
        "Government liaison",
        "Proposal and project report writing",
        "Volunteer coordination",
      ],
    },
    {
      id: "conservation",
      label: "Conservation",
      items: [
        "Preventive and remedial care of tangible cultural heritage (paintings, paper and manuscripts, textiles, metals, ceramics and glass, wood, archaeological and natural history objects)",
        "Conservation records",
        "Research into materials and techniques",
      ],
    },
    {
      id: "digital-creative",
      label: "Digital Heritage & Creative",
      items: [
        "Digitisation and digital documentation",
        "3D visualisation",
        "Print and digital design",
        "Photography and video editing",
        "Digital storytelling, social media and YouTube content",
        "AI-assisted research",
      ],
    },
    {
      id: "research-writing",
      label: "Research, Publication & Interpretation",
      items: [
        "Primary and secondary source research",
        "Dissertation and field research",
        "Catalogue production",
        "Interpretive and academic writing",
      ],
    },
    {
      id: "tools-software",
      label: "Tools & Software",
      items: [
        "Microsoft Office (including Excel for budgeting)",
        "Google Workspace",
        "Collections database software",
        "Adobe Photoshop, Illustrator, InDesign & Canva",
        "Three.js (interactive 3D)",
        "Python with Pillow",
        "ChatGPT & Claude",
      ],
    },
  ],
  achievements: [
    "MA Museology, 6th position (Grade A-), Sree Sankaracharya University of Sanskrit, Kalady (2024 to 2026).",
    "Individual Member of the International Council of Museums (ICOM) (February 2025 to present).",
    "Attended the 27th ICOM General Conference at Dubai World Trade Centre, UAE (11 to 17 November 2025), inaugural MEASA General Conference.",
    "Authored 20-chapter detailed project report (DPR) for the Vazhachal Forest Museum.",
  ],
  memberships: [
    {
      id: "icom-conference-2025",
      title: "27th ICOM General Conference Attendee",
      period: "11 to 17 November 2025",
      organisation: "International Council of Museums (ICOM)",
      location: "Dubai World Trade Centre, United Arab Emirates",
      summary:
        'Attended the conference on "The Future of Museums in Rapidly Changing Communities", the inaugural ICOM General Conference in the Middle East, Africa, and South Asia (MEASA) region.',
      verificationStatus: "verified",
    },
    {
      id: "icom-member",
      title: "Individual Member",
      period: "February 2025 to present",
      organisation: "International Council of Museums (ICOM)",
      summary:
        "Networked with museum professionals and shared information within the international ICOM community.",
      verificationStatus: "verified",
    },
    {
      id: "nss-volunteer",
      title: "Student Volunteer",
      period: "June 2018 to present",
      organisation: "National Service Scheme (NSS)",
      summary:
        "Volunteer in community-service activities, including regular and virtual NSS camps.",
      verificationStatus: "verified",
    },
  ],
  languages: [
    { language: "Malayalam", level: "Mother tongue" },
    { language: "English", level: "C1" },
    { language: "Hindi", level: "B1" },
    { language: "French", level: "B1" },
    { language: "German", level: "B1" },
    { language: "Tamil", level: "B1" },
  ],
};
