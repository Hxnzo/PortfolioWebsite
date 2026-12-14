import React from 'react';
import Section from './Section';

const HIGHLIGHTS = [
  { value: 'TTC', label: 'Currently an Associate IT Analyst' },
  { value: '3', label: 'Internships & Co-ops' },
  { value: '20+', label: 'Technologies Used' },
  { value: 'B.Eng', label: 'Software Engineering' },
];

const About = () => {
  return (
    <Section id="about" eyebrow="Get to know me" title="About Me">
      <div className="grid gap-10 md:grid-cols-5">
        <div className="md:col-span-3">
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            I'm an <span className="font-semibold text-white">Associate IT Analyst</span> at the{' '}
            <span className="font-semibold text-white">Toronto Transit Commission</span> and a <span className="font-semibold text-white">Software Engineering </span>
            graduate from <span className="font-semibold text-white">Ontario Tech University</span>. I've been
            programming since high school, and what started as curiosity turned into a career I really enjoy.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Right now, I'm the lead developer rebuilding the TTC's subway track access system with React, .NET Core,
            and SQL Server. I'm also helping set up an AI scheduling agent on Azure that helps users avoid booking
            conflicts.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Before the TTC, I interned at <span className="font-semibold text-white">Ontario Power Generation</span>,
            where I automated data pipelines, built Power BI dashboards, and created a desktop app for managing
            outsourced work. At <span className="font-semibold text-white">Canadian Nuclear Laboratories</span>, I
            helped develop a machine learning model that predicts work package statuses and built internal web tools
            for managers. I also worked as a research assistant at <span className="font-semibold text-white">Ontario Tech University</span>, 
            building a full-stack app that helps students learn Math/Physics.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            I'm a curious person who likes to learn fast and understand how things work. I'm happiest taking a messy,
            manual process and turning it into something simple that people actually want to use. I care about clean
            interfaces, and I enjoy working closely with the people I'm building for.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            The areas that excite me most are <span className="font-semibold text-accent">Artificial Intelligence</span>{' '}
            and <span className="font-semibold text-accent">Web Development</span>, and I'm always looking for ways to
            bring the two together.
          </p>
        </div>

        <div className="grid content-start gap-4 md:col-span-2">
          {HIGHLIGHTS.map(({ value, label }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-xl border border-edge bg-surface p-5 transition-colors duration-300 hover:border-accent/50"
            >
              <span className="font-display text-3xl font-bold text-accent">{value}</span>
              <span className="text-sm font-medium text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default About;
