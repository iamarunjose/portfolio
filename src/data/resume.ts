import resumeData from './resume.json';

export type ResumeAccent = 'yellow' | 'pink' | 'teal' | 'blue' | 'ink' | 'cream';

export interface ResumeSkillGroup {
  id: string;
  title: string;
  accent: ResumeAccent;
  skills: string[];
}

export interface ResumeExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  accent: ResumeAccent;
  bullets: string[];
}

export interface ResumeProject {
  id: string;
  code: string;
  featured?: boolean;
  title: string;
  meta: string;
  accent: ResumeAccent;
  statusTag: string;
  kpis: string[];
  bullets: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  year: string;
  details: string;
  accent: ResumeAccent;
}

export interface ResumeLanguage {
  name: string;
  level: string;
  accent: ResumeAccent;
}

export interface ResumeDocumentData {
  name: string;
  headline: string;
  location: string;
  email: string;
  linkedinUrl: string;
  linkedinLabel: string;
  profileSummary: string;
  skillGroups: ResumeSkillGroup[];
  experience: ResumeExperience[];
  selectedProjects: ResumeProject[];
  education: ResumeEducation[];
  recognitionAndAdditional: string[];
  languages: ResumeLanguage[];
}

export const RESUME: ResumeDocumentData = resumeData as ResumeDocumentData;
