export interface StudentProfile {
  personal: {
    firstName: string;
    lastName: string;
    email: string;
    country: string;
    city: string;
  };
  education?: {
    level?: string;
    field?: string;
    school?: string;
    diplomas?: string;
    strongSubjects?: string;
  };
  skills?: {
    technical?: string;
    languages?: string;
    softSkills?: string;
    tools?: string;
  };
}
