import React from 'react';
import { AiOutlineApi } from 'react-icons/ai';
import { HiOutlineDatabase } from 'react-icons/hi';
import {
  SiAzuredevops,
  SiBootstrap,
  SiDotnet,
  SiFirebase,
  SiIbm,
  SiLinux,
  SiMicrosoftexcel,
  SiMongodb,
  SiNextdotjs,
  SiOracle,
  SiPhp,
  SiSap,
} from 'react-icons/si';
import Section from './Section';
import Reveal from './Reveal';

import pythonPic from '../Pictures/Python.png';
import javaPic from '../Pictures/Java.png';
import javascriptPic from '../Pictures/Javascript.png';
import cSharpPic from '../Pictures/CSharp.png';
import cPlusPlusPic from '../Pictures/C++.png';
import cPic from '../Pictures/C.png';
import kotlinPic from '../Pictures/Kotlin.png';
import htmlPic from '../Pictures/HTML.png';
import cssPic from '../Pictures/CSS3.png';
import reactPic from '../Pictures/React.png';
import tailwindPic from '../Pictures/Tailwind.png';
import expressPic from '../Pictures/Express.png';
import djangoPic from '../Pictures/Django.png';
import aspDotNetPic from '../Pictures/ASP.png';
import mysqlPic from '../Pictures/MySQL.png';
import dockerPic from '../Pictures/Docker.png';
import kubernetesPic from '../Pictures/Kubernetes.png';
import azurePic from '../Pictures/Azure.png';
import gitPic from '../Pictures/Git.png';
import nodePic from '../Pictures/NodeJS.svg';
import electronPic from '../Pictures/Electron.svg';
import sqlServerPic from '../Pictures/SQLServer.svg';
import powerBiPic from '../Pictures/PowerBI.svg';

// Each skill has either an image (`icon`) or a react-icons component (`Icon` + `color`).
const SKILL_GROUPS = [
  {
    heading: 'Languages',
    skills: [
      { name: 'C#', icon: cSharpPic },
      { name: 'SQL', Icon: HiOutlineDatabase, color: '#34D399' },
      { name: 'JavaScript', icon: javascriptPic },
      { name: 'Python', icon: pythonPic },
      { name: 'Java', icon: javaPic },
      { name: 'C++', icon: cPlusPlusPic },
      { name: 'C', icon: cPic },
      { name: 'PHP', Icon: SiPhp, color: '#8892BF' },
      { name: 'VBA', Icon: SiMicrosoftexcel, color: '#21A366' },
      { name: 'Kotlin', icon: kotlinPic },
    ],
  },
  {
    heading: 'Frontend & Backend',
    skills: [
      { name: 'HTML5', icon: htmlPic },
      { name: 'CSS3', icon: cssPic },
      { name: 'React', icon: reactPic },
      { name: 'Next.js', Icon: SiNextdotjs, color: '#FFFFFF' },
      { name: 'React Native', icon: reactPic },
      { name: 'Tailwind', icon: tailwindPic },
      { name: 'Bootstrap', Icon: SiBootstrap, color: '#7952B3' },
      { name: 'Electron', icon: electronPic },
      { name: 'Node.js', icon: nodePic },
      { name: 'Express.js', icon: expressPic },
      { name: 'Django', icon: djangoPic },
      { name: 'ASP.NET', icon: aspDotNetPic },
      { name: '.NET Core', Icon: SiDotnet, color: '#7C5CE0' },
      { name: 'Entity Framework Core', Icon: SiDotnet, color: '#7C5CE0' },
      { name: 'REST APIs', Icon: AiOutlineApi, color: '#34D399' },
    ],
  },
  {
    heading: 'Databases',
    skills: [
      { name: 'SQL Server', icon: sqlServerPic },
      { name: 'MySQL', icon: mysqlPic },
      { name: 'Oracle', Icon: SiOracle, color: '#F80000' },
      { name: 'MongoDB', Icon: SiMongodb, color: '#47A248' },
      { name: 'Firebase', Icon: SiFirebase, color: '#FFCA28' },
    ],
  },
  {
    heading: 'Tools & Cloud',
    skills: [
      { name: 'Azure', icon: azurePic },
      { name: 'Azure DevOps', Icon: SiAzuredevops, color: '#0078D7' },
      { name: 'Azure AI Foundry', icon: azurePic },
      { name: 'Azure Logic Apps', icon: azurePic },
      { name: 'Docker', icon: dockerPic },
      { name: 'Kubernetes', icon: kubernetesPic },
      { name: 'Git', icon: gitPic },
      { name: 'Linux', Icon: SiLinux, color: '#FCC624' },
      { name: 'IBM Maximo', Icon: SiIbm, color: '#4C8DFF' },
      { name: 'Crystal Reports', Icon: SiSap, color: '#0FAAFF' },
      { name: 'Power BI', icon: powerBiPic },
    ],
  },
];

const Skills = () => {
  return (
    <Section id="skills" eyebrow="What I work with" title="Skills">
      <div className="space-y-10">
        {SKILL_GROUPS.map(({ heading, skills }) => (
          <div key={heading}>
            <h3 className="mb-4 font-display text-lg font-semibold text-muted">{heading}</h3>
            <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-7">
              {skills.map(({ name, icon, Icon, color }, index) => (
                <Reveal key={name} delay={index * 60}>
                  <div className="group flex h-full flex-col items-center gap-3 rounded-xl border border-edge bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow">
                    <span className="flex h-12 w-12 items-center justify-center">
                      {Icon ? (
                        <Icon size={44} color={color} aria-hidden="true" />
                      ) : (
                        <img src={icon} alt={name} className="max-h-full max-w-full object-contain" />
                      )}
                    </span>
                    <span className="text-center text-xs font-medium text-muted transition-colors group-hover:text-white sm:text-sm">
                      {name}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
