import React from 'react';

const educationData = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "State University",
    year: "2020 – 2024",
    description: "Graduated with honors. Focused on software engineering, data structures, algorithms, and web development.",
  },
  {
    degree: "Associate Degree in Information Technology",
    school: "Community College",
    year: "2018 – 2020",
    description: "Foundation courses in programming, networking, and database management.",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-16">
      <h2 className="text-3xl font-bold text-blue-600 mb-2">Education</h2>
      <div className="w-16 h-1 bg-blue-500 rounded mb-8" />
      <div className="space-y-6">
        {educationData.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="text-xl font-semibold text-gray-900">{item.degree}</h3>
              <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full mt-2 sm:mt-0 self-start sm:self-auto">
                {item.year}
              </span>
            </div>
            <p className="text-blue-500 font-medium mb-2">{item.school}</p>
            <p className="text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
