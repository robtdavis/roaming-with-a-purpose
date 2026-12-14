export type Certification = {
  category: string;
  name: string;
  image: string;
  issued?: string;
  status: "Active" | "Retired";
  note?: string;
  href?: string;
  credentialId?: string;
  verification?: string;
};

export const salesforceCertifications: Certification[] = [
  { category: "Platform", name: "Salesforce Certified Platform Development Lifecycle and Deployment Architect", issued: "Oct 2026", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MACCx&oid=00DF0000000gZsu&lastMod=1746781106000", href: "https://trailheadacademy.salesforce.com/certificate/exam-dev-lifecycle---Plat-Arch-202" },
  { category: "Platform", name: "Salesforce Certified Platform Developer II", issued: "September 6, 2026", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000M9w3J&oid=00DF0000000gZsu&lastMod=1746772244000", href: "https://trailheadacademy.salesforce.com/certificate/exam-platform-dev2---Plat-Dev-301", credentialId: "8106569", verification: "https://sforce.co/verifycerts" },
  { category: "Agentforce", name: "Salesforce Certified Agentforce Specialist", issued: "Dec 2024", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA14b&oid=00DF0000000gZsu&lastMod=1746774124000", href: "https://trailheadacademy.salesforce.com/certificate/exam-agentforce-specialist---AI-201" },
  { category: "Data 360", name: "Salesforce Certified Data 360 Consultant", issued: "Aug 2025", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000ZxOq9&oid=00DF0000000gZsu&lastMod=1772523539000", href: "https://trailheadacademy.salesforce.com/certificate/exam-data-cloud---Data-Con-101" },
  { category: "Experience", name: "Salesforce Certified Experience Cloud Consultant", issued: "Feb 2020", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAC4t&oid=00DF0000000gZsu&lastMod=1746777975000", href: "https://trailheadacademy.salesforce.com/certificate/exam-exp-cld-consultant---EX-Con-101" },
  { category: "Marketing", name: "Salesforce Certified Marketing Cloud Engagement Specialist", issued: "Aug 2020", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000gfCoD&oid=00DF0000000gZsu&lastMod=1783597648000", href: "https://trailheadacademy.salesforce.com/certificate/exam-mc-email---MC-202" },
  { category: "Platform", name: "Salesforce Certified Platform Administrator", issued: "Dec 2017", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAGlB&oid=00DF0000000gZsu&lastMod=17467806380000", href: "https://trailheadacademy.salesforce.com/certificate/exam-platform-admin---Plat-Admn-201" },
  { category: "Platform", name: "Salesforce Certified Platform Administrator II", issued: "Jun 2019", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA8Sh&oid=00DF0000000gZsu&lastMod=1746780709000", href: "https://trailheadacademy.salesforce.com/certificate/exam-platform-admin2---Plat-Admn-301" },
  { category: "Platform", name: "Salesforce Certified Platform App Builder", issued: "Jun 2017", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAEmf&oid=00DF0000000gZsu&lastMod=1746780791000", href: "https://trailheadacademy.salesforce.com/certificate/exam-app-builder---Plat-Admn-202" },
  { category: "Platform", name: "Salesforce Certified Platform Developer", issued: "Nov 2016", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA9LY&oid=00DF0000000gZsu&lastMod=1746780949000", href: "https://trailheadacademy.salesforce.com/certificate/exam-platform-dev1---Plat-Dev-201" },
  { category: "Platform", name: "Salesforce Certified Platform Data Architect", issued: "Mar 2022", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAH9N&oid=00DF0000000gZsu&lastMod=1746780867000", href: "https://trailheadacademy.salesforce.com/certificate/exam-data-architect---Plat-Arch-201" },
  { category: "Platform", name: "Salesforce Certified Platform Sharing and Visibility Architect", issued: "May 2022", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MAEwI&oid=00DF0000000gZsu&lastMod=1746781356000", href: "https://trailheadacademy.salesforce.com/certificate/exam-sharing-visibility---Plat-Arch-205" },
  { category: "Platform", name: "Salesforce Certified Application Architect", issued: "May 2022", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA3cf&oid=00DF0000000gZsu&lastMod=1746774357000", href: "https://trailheadacademy.salesforce.com/certificate/exam-app-architect---App-Arch-301" },
  { category: "Platform", name: "Salesforce Certified Platform User Experience Designer", issued: "Mar 2024", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA970&oid=00DF0000000gZsu&lastMod=1746781558000", href: "https://trailheadacademy.salesforce.com/certificate/exam-ux-designer---Plat-UX-101" },
  { category: "Platform", name: "Salesforce Certified Business Analyst", issued: "Dec 2022", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000MA5ky&oid=00DF0000000gZsu&lastMod=1746775595000", href: "https://trailheadacademy.salesforce.com/certificate/exam-business-analyst---BA-201" },
  { category: "Sales", name: "Salesforce Certified Agentforce Sales Consultant", issued: "Apr 2018", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000gfCTG&oid=00DF0000000gZsu&lastMod=1783598243000", href: "https://trailheadacademy.salesforce.com/certificate/exam-sales-consultant---Sales-Con-201" },
  { category: "Service", name: "Salesforce Certified Agentforce Service Consultant", issued: "Aug 2018", status: "Active", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000gfDCP&oid=00DF0000000gZsu&lastMod=1783597792000", href: "https://trailheadacademy.salesforce.com/certificate/exam-service-consultant---Service-Con-201" },
  { category: "Agentforce", name: "Salesforce Certified AI Associate", issued: "", status: "Retired", image: "https://drm.my.salesforce.com/servlet/servlet.ImageServer?id=015Rf00000YMdGt&oid=00DF0000000gZsu&lastMod=1770009252000", href: "https://trailhead.salesforce.com/credentials/aiassociate" },
];

export const additionalCertifications: Certification[] = [
  {
    category: "Scrum.org",
    name: "Professional Scrum Master™ I (PSM I)",
    image: "/images/certifications/professional-scrum-master-i.png",
    issued: "Dec 2026",
    status: "Active",
    note: "Lifetime certification · No renewal required",
    href: "https://www.scrum.org/assessments/professional-scrum-master-i-certification",
  },
  {
    category: "CompTIA",
    name: "CompTIA A+",
    status: "Active",
    note: "Good for Life · No renewal required",
    image: "/images/certifications/comptia-a-plus.png",
  },
  {
    category: "Microsoft",
    status: "Retired",
    name: "Microsoft Certified Desktop Support Technician (MCDST)",
    image: "/images/certifications/microsoft-desktop-support-technician.png",
  },
  {
    category: "Microsoft",
    status: "Retired",
    name: "Microsoft Certified Professional (MCP)",
    image: "/images/certifications/microsoft-certified-professional.png",
  },
  {
    category: "Microsoft",
    status: "Retired",
    name: "Microsoft Technology Associate (MTA): Database Fundamentals",
    image: "/images/certifications/microsoft-technology-associate.png",
  },
  {
    category: "Microsoft",
    status: "Retired",
    name: "Microsoft Office Specialist: Access 2003",
    image: "/images/certifications/microsoft-office-specialist.png",
  },
];

const allCertifications = [...salesforceCertifications, ...additionalCertifications];

export const certificationCount = allCertifications.length;

export const certificationSummary = [
  { label: "Active credentials", count: allCertifications.filter(({ status }) => status === "Active").length },
  { label: "Retired credentials", count: allCertifications.filter(({ status }) => status === "Retired").length },
  { label: "Salesforce", count: salesforceCertifications.length },
  ...["Microsoft", "CompTIA", "Scrum.org"].map((issuer) => ({
    label: issuer,
    count: additionalCertifications.filter(({ category }) => category === issuer).length,
  })),
];
