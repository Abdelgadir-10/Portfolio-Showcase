import React from 'react';

const experienceData = [
  {
    title: "Junior Web Developer",
    company: "Tech Solutions Inc.",
    period: "Jan 2024 – Present",
    responsibilities: [
      "Built and maintained responsive web applications using React and Node.js.",
      "Collaborated with designers to implement pixel-perfect UI components.",
      "Improved page load speed by 35% through code splitting and lazy loading.",
    ],
  },
  {
    title: "Frontend Intern",
    company: "Creative Digital Agency",
    period: "Jun 2023 – Dec 2023",
    responsibilities: [
      "Developed interactive UI features using JavaScript and Tailwind CSS.",
      "Participated in code reviews and daily standups with the engineering team.",
      "Assisted in migrating a legacy jQuery codebase to React.",
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-16">
      <h2 className="text-3xl font-bold text-blue-600 mb-2">Experience</h2>
      <div className="w-16 h-1 bg-blue-500 rounded mb-8" />
      <div className="relative border-l-2 border-blue-200 pl-8 space-y-10">
        {experienceData.map((job, index) => (
          <div key={index} className="relative">
            <div className="absolute -left-[2.85rem] top-1 w-5 h-5 rounded-full bg-blue-500 border-4 border-blue-100 shadow" />
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1">
                <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full mt-2 sm:mt-0 self-start sm:self-auto">
                  {job.period}
                </span>
              </div>
              <p className="text-blue-500 font-medium mb-3">{job.company}</p>
              <ul className="space-y-1">
                {job.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-600">
                    <span className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-blue-400" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
