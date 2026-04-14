import React, { useState } from 'react';

const skillCategories = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "TypeScript", level: 75 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML & CSS", level: 95 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Express", level: 75 },
      { name: "PostgreSQL", level: 70 },
      { name: "REST APIs", level: 85 },
    ],
  },
  {
    category: "Tools",
    skills: [
      { name: "Git & GitHub", level: 85 },
      { name: "VS Code", level: 95 },
      { name: "Figma", level: 65 },
      { name: "Linux/CLI", level: 70 },
    ],
  },
];

const SkillBar = ({ name, level }: { name: string; level: number }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <span
          className={`text-sm font-semibold transition-colors duration-200 ${
            hovered ? 'text-blue-600' : 'text-gray-400'
          }`}
        >
          {level}%
        </span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
        <div
          className="h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-700"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="skills" className="py-16">
      <h2 className="text-3xl font-bold text-blue-600 mb-2">Skills</h2>
      <div className="w-16 h-1 bg-blue-500 rounded mb-8" />
      <div className="flex gap-2 mb-8 flex-wrap">
        {skillCategories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
              activeTab === i
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-300 hover:text-blue-600'
            }`}
          >
            {cat.category}
          </button>
        ))}
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-5">
        {skillCategories[activeTab].skills.map((skill, i) => (
          <SkillBar key={i} name={skill.name} level={skill.level} />
        ))}
      </div>
    </section>
  );
};

export default Skills;
