import { SkillKey } from '@/lib/types';

export interface Skill {
    name: string;
    iconKey: SkillKey;
}

export const languages: Skill[] = [
    { name: 'TypeScript', iconKey: 'typescript' },
    { name: 'JavaScript', iconKey: 'javascript' },
    { name: 'Java', iconKey: 'java' },
    { name: 'C++', iconKey: 'cpp' },
    { name: 'Python', iconKey: 'python' },
    { name: 'HTML', iconKey: 'html5' },
    { name: 'CSS', iconKey: 'css3' }
];

export const frameworks: Skill[] = [
    { name: 'React', iconKey: 'react' },
    { name: 'Tailwind CSS', iconKey: 'tailwind' },
    { name: 'Next.js', iconKey: 'nextjs' },
    { name: 'Node.js', iconKey: 'nodejs' }
];
//GitHub_Invertocat_White_Clearspace
export const tools: Skill[] = [
    { name: 'Git', iconKey: 'git' },
    { name: 'GitHub', iconKey: 'github' },
    { name: 'MongoDB', iconKey: 'mongodb' }
]