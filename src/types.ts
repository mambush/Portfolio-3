export type SkillCategory = {
  title: string;
  items: string[];
};

export type Project = {
  id: string;
  title: string;
  role: string;
  description: string;
  tech: string[];
  imageAlt: string;
  imageSrc?: string;
  githubUrl: string;
  liveDemoUrl: string;
  tags: string[];
};

export type DesignWork = {
  title: string;
  category: string;
  description: string;
};

export type EducationItem = {
  title: string;
  school: string;
  date: string;
};
