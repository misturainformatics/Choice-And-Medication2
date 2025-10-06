export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  specialization: string;
  education: string[];
}

export const teamMembers: TeamMember[] = [
  {
    id: "member-1",
    name: "Dr. Dawn Price",
    role: "CEO and Professional Leadr",
    image: "/images/team/sarah-johnson.jpg",
    bio: "Dr. Dawn Price is a registered independent prescribing specialist pharmacist (GPhC number 2039501). She has over 15 years senior management and clinical experience in Secondary Care Pharmacy, Substance Misuse, Clinical Justice and Specialist Mental Health Pharmacy. In addition, Dawn has extensive experience in primary care, working in community pharmacy and managing medication review clinics in general practice as well as being one of the first medicines management pharmacists (BMJ 2000).",
    specialization: "Prescribing specialist pharmacist",
    education: [
      "Ph.D. in Clinical Psychology",
      "M.Sc. in Pharmacology",
      "B.Sc. in Psychology"
    ]
  },
  {
    id: "member-2",
    name: "Anita Solanki",
    role: "Assistant Lead Content Author",
    image: "/images/team/emily-davis.jpg",
    bio: "Anita is the Assistant Lead Content Author for Choice & Medication working for Mistura Enterprise Ltd. Anita has extensive mental health pharmacy and clinical educator experience from NHS and academia. Anita was the Mental Health Training Programme Director within the School of Pharmacy and Medicines Optimisation in Health Education England providing mental health medicines expertise on regional and national healthcare work streams. She was a former council member on the College of Mental Health Pharmacy and continues to be a credentialed member of CMHP. Anita joined us in July 2024 and is responsible for developing inclusive patient information about mental health conditions and treatment options to support informed decision-making.",
    specialization: "Mental health pharmacy and clinical educator ",
    education: [
      "Ph.D. in Clinical Psychology", 
      "M.Sc. in Pharmacology",
      "B.Sc. in Psychology"
    ]
  },
  {
    id: "member-3",
    name: "Hazel",
    role: "Content Team",
    image: "/images/team/michael-wilson.jpg",
    bio: "Hazel is an Advanced Clinical Pharmacist (Medicines Information), for Tees, Esk and Wear Valleys NHS Foundation Trust, based at Roseberry Park Hospital, Middlesbrough. Hazel joined us in April 2022 and is our 'Radar', keeping us up-to-date with developments.",
    specialization: "Advanced clinical pharmacist",
    education: [
      "Ph.D. in Clinical Psychology",
      "M.Sc. in Pharmacology",
      "B.Sc. in Psychology"
    ]
  },
  {
    id: "member-4",
    name: "Amanda Parkinson",
    role: "Clinical Lead",
    image: "/images/team/jessica-brown.jpg",
    bio: "Amanda has extensive mental health pharmacy experience, having worked as a Lead Pharmacist for Fylde Coast and Morecambe Bay within Lancashire and South Cumbria NHS Foundation Trust for 20 years. As an independent pharmacist prescriber (IP), she worked with the tertiary PTSD service for 13 years and then, following retirement from the Trust, continued to work as an IP within Lancaster Medical Practice. She has now retired from the NHS. Amanda is a former council member and Registrar for the College of Mental Health Pharmacy and continues to be a credentialed member of the CMHP. Amanda joined us in April 2024 and is responsible for the ongoing rolling review of patient information about mental health conditions and treatment options. ",
    specialization: "Mental health pharmacy expert",
    education: [
      "Ph.D. in Clinical Psychology",
      "M.Sc. in Pharmacology",
      "B.Sc. in Psychology"
    ]
  },
  {
    id: "member-5",
    name: "James Lee",
    role: "Content Team",
    image: "/images/team/jessica-brown.jpg",
    bio: "James is the lead perinatal mental health pharmacist at Devon Partnership NHS Trust and credentialed member of the CMHP. He has worked in mental health since 2012 covering a range of adult, older peoples and specialist inpatient and community teams. He has been covering perinatal services since 2016 and helped set up Jasmine Lodge, the Mother and Baby Unit in Exeter which he covered as an clinical pharmacist. He also was part of the NICE guideline committee for ‘NG181 Rehabilitation for adults with complex psychosis’. James is also an independent pharmacist prescriber and teaches the perinatal mental health module on the Psych 2 CMHP course.",
    specialization: "Perinatal mental health pharmacist ",
    education: [
      "Ph.D. in Clinical Psychology",
      "M.Sc. in Pharmacology",
      "B.Sc. in Psychology"
    ]
  },
  {
    id: "member-6",
    name: "Professor Steve Bazire",
    role: "Honorary Consultant",
    image: "/images/team/jessica-brown.jpg",
    bio: "Professor Stephen Bazire BPharm, DipPsychPharm, FRPharmS, FCMHP, GHP Gold Medal 2012, MBE is an Honorary Professor, School of Pharmacy, University of East Anglia in Norwich, a Fellow of the Royal Pharmaceutical Society of Great Britain, was awarded an MBE in 2010 for services to pharmacy, and awarded the Guild of Healthcare Pharmacists Gold Medal in 2013 for outstanding contributions to pharmacy in the NHS. Until he fully retired from the NHS in 2015, he was a Consultant Pharmacist (GPhC number 2022821) for Norfolk and Suffolk NHS Foundation Trust (having been Chief Pharmacist there from 1986 to 2011). In 2024 he was named by the Guild of Healthcare Pharmacists as one of the 100 top champions of NHS/hospital pharmacy over the past century in its Centenary publication. ",
    specialization: "Clinical Psychiatry",
    education: [
      "Ph.D. in Clinical Psychology",
      "M.Sc. in Pharmacology",
      "B.Sc. in Psychology"
    ]
  },

  // Add more team members here
];
