import React from 'react';

const AboutMe = () => {
  return (
    <section id="about" className="py-16">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-bold text-blue-600 mb-2">About Me</h2>
        <div className="w-16 h-1 bg-blue-500 rounded mb-6" />
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Hi! I'm a passionate web developer with a focus on building efficient, user-friendly
          applications. I enjoy turning complex problems into simple, beautiful, and intuitive designs.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          When I'm not coding, you'll find me exploring new technologies, contributing to open-source
          projects, or enjoying the great outdoors. I'm always eager to learn and grow both personally
          and professionally.
        </p>
      </div>
    </section>
  );
};

export default AboutMe;
