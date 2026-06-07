export type SkillDomain = {
  id: string;
  eyebrow: string;
  title: string;
  skills: string[];
};

export const skillDomains: SkillDomain[] = [
  {
    id: 'frontend',
    eyebrow: 'Client Side',
    title: 'Frontend Development',
    skills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Responsive Design', 'UI/UX Implementation'],
  },
  {
    id: 'backend',
    eyebrow: 'Server Side',
    title: 'Backend Development',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'Authentication Systems', 'Database Integration'],
  },
];
