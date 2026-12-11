export interface ProfileLink {
  label: string;
  href: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  year?: string;
  note?: string;
}

export interface ExperienceEntry {
  title: string;
  organization: string;
  type: string;
  description?: string;
}

export interface ProfileProject {
  title: string;
  summary: string;
  href: string;
  repoUrl: string;
  technologies: string[];
}

export const profile = {
  name: "Farzana Kader",
  firstName: "Farzana",
  role: "Founder / Lead Engineer",
  location: "Pondicherry, India",
  email: "mkfarzanakader@gmail.com",
  bio: "Enthusiastic and detail-focused student of Digital Forensics seeking an opportunity to gain practical experience in cybersecurity and forensic analysis.",
  tagline:
    "Digital Forensics student, founder of Animephiliac, and builder of practical cybersecurity, AI, and web projects.",
  links: {
    github: {
      label: "github.com/Farzana-Kader",
      href: "https://github.com/Farzana-Kader",
    },
    linkedin: {
      label: "linkedin.com/in/farzana-kader-08a749292",
      href: "https://www.linkedin.com/in/farzana-kader-08a749292",
    },
    email: {
      label: "mkfarzanakader@gmail.com",
      href: "mailto:mkfarzanakader@gmail.com",
    },
  } satisfies Record<string, ProfileLink>,
  education: [
    {
      degree: "B.Sc. Digital and Cyber Forensic Science",
      institution: "CMS College of Science and Commerce",
      year: "2026",
    },
    {
      degree: "M.Sc. Cybersecurity",
      institution: "École Supérieure Internationale de Pondichéry",
    },
  ] satisfies EducationEntry[],
  experience: [
    {
      title: "Cybersecurity Intern",
      organization: "Xenclavis",
      type: "Internship",
    },
    {
      title: "Ethical Hacking Workshop",
      organization: "Ethical Byte",
      type: "Training",
    },
  ] satisfies ExperienceEntry[],
  skillAreas: [
    "Programming languages",
    "Cybersecurity tools",
    "Digital forensics",
    "Web development",
    "AI and automation",
    "Development technologies",
  ],
  projects: [
    {
      title: "Ethical Hacking Bot",
      summary:
        "An automated penetration-testing suite built with Python and Colorama for reconnaissance, web crawling, and SQLi/XSS vulnerability scanning.",
      href: "/projects/ethical-hacking-bot",
      repoUrl: "https://github.com/Farzana-Kader/Ethical-Hacking-Bot",
      technologies: ["Python", "Colorama", "Reconnaissance", "SQLi", "XSS"],
    },
    {
      title: "Emergency ID Card – Smart QR Life Saver",
      summary:
        "A secure QR-based emergency response system that generates unique medical IDs so first responders can retrieve vital information quickly.",
      href: "/projects/emergency-id-card",
      repoUrl: "https://github.com/Farzana-Kader/QR-based-Emergency-Card",
      technologies: ["JavaScript", "QR Codes", "HTML/CSS", "Secure ID design"],
    },
  ] satisfies ProfileProject[],
  lastUpdated: "December 2026",
};

export type Profile = typeof profile;
