import React from "react";
import Lottie from "lottie-react";
import HiringImage from "../assects/Hiring.json";

const About = () => {
  return (
    <section id="about" className="relative w-full bg-gradient-to-br from-indigo-50 via-purple-50/50 to-blue-50 dark:from-gray-900 dark:via-slate-900 dark:to-indigo-900 py-12 sm:py-20 overflow-hidden">
      {/* Premium Grid Background */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.1)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,rgba(147,197,253,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(147,197,253,0.1)_1px,transparent_1px)] [background-size:40px_40px]" />

      {/* Premium Glow Effects */}
      <div className="absolute left-10 bottom-10 w-32 h-32 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
      <div className="absolute right-10 top-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl"></div>
      <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl"></div>

      {/* Premium Glass Card - Full Width */}
      <div className="relative z-10 w-full glass shadow-premium p-8 sm:p-12 lg:p-16 border border-white/20 dark:border-white/10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Lottie Animation with responsive size */}
          <div className="flex-shrink-0 w-[250px] h-[300px] sm:w-[320px] sm:h-[400px] lg:w-[400px] lg:h-[500px]">
            <Lottie
              animationData={HiringImage}
              autoplay
              loop
              className="w-full h-full"
            />
          </div>

          {/* Text Section - Full Width */}
          <div className="space-y-8 flex-1 w-full">
            <div>
              <h2 className="text-4xl sm:text-6xl font-extrabold gradient-text uppercase tracking-wide mb-4">
                About Me
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-blue-500 rounded-full mt-2" />
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
              With a strong foundation in backend development and a passion for
              intelligent systems, I transform ideas into impactful software.
              From building OCR models that interpret human-like handwriting to
              developing full-stack platforms and APIs with real-world
              scalability, I approach every project with curiosity and clarity.
            </p>

            <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
              I'm currently pursuing a B.Tech in Electronics & Communication
              Engineering with a Minor in AI & ML at NIT Mizoram, where I've
              worked on projects ranging from deep learning pipelines to web
              apps and backend automation. My experience spans across Java,
              Spring Boot, React, and modern testing methodologies — blending
              development with quality assurance.
            </p>

            <blockquote className="text-indigo-600 dark:text-indigo-400 italic text-lg border-l-4 border-gradient-to-b from-indigo-500 to-purple-500 pl-6 py-2 bg-gradient-to-r from-indigo-50/50 to-purple-50/50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-r-xl">
              "Engineer by logic, creator by passion. I don't just build
              systems, I craft experiences that matter."
            </blockquote>

            {/* Skills */}
            <div className="w-full">
              <h3 className="text-gray-800 dark:text-gray-100 text-2xl font-bold mt-8 mb-6 text-left">
                Skills & Expertise
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
                {[
                  "AI & ML",
                  "REST API Development",
                  "React",
                  "OCR & Deep Learning",
                  "Java",
                  "Web Development",
                  "UI/UX",
                  "Software Testing",
                  "Node.js",
                  "System Design",
                  "Tailwind",
                  "Data Structures",
                  "MongoDB",
                  "Automated Testing",
                  "Spring Boot",
                  "Manual Testing",
                  "Problem Solving",
                ].map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 bg-gradient-to-r from-indigo-100 to-purple-100 dark:from-indigo-900/50 dark:to-purple-900/50 border border-indigo-200/50 dark:border-indigo-700/50 shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-default text-center"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;