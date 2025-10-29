import React from "react";
import { education } from "../../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[10vw] md:px-[7vw] lg:px-[14vw] font-sans bg-skills-gradient clip-path-custom-3"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4 rounded-full"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          My education has been a journey of continuous learning and development.
          Here are the highlights of my academic path.
        </p>
      </div>

      {/* Timeline Container */}
      <div className="relative">
        {/* Center vertical line */}
        <div className="hidden sm:block absolute left-1/2 top-0 transform -translate-x-1/2 w-[2px] bg-gray-300 h-full z-0"></div>

        {/* Education Entries */}
        {education.map((edu, index) => {
          const isLeft = index % 2 === 0;

          return (
            <div
              key={edu.id}
              className="relative w-full mb-20 flex flex-col sm:flex-row sm:items-center"
            >
              {/* Card Container */}
              <div
                className={`w-full sm:w-[45%] p-4 sm:p-8 transition-transform duration-300 hover:scale-[1.02] ${
                  isLeft
                    ? "sm:mr-auto sm:text-right sm:pr-12"
                    : "sm:ml-auto sm:text-left sm:pl-12"
                }`}
              >
                <div className="rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] p-6 relative z-10">
                  {/* Mobile logo */}
                  <div className="sm:hidden mb-4 flex justify-center">
                    <div className="w-16 h-16 bg-white rounded-full overflow-hidden border-4 border-[#8245ec]">
                      <img
                        src={edu.img}
                        alt={edu.school}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex items-center space-x-4">
                    <div className="hidden sm:flex w-20 h-16 bg-white rounded-md overflow-hidden">
                      <img
                        src={edu.img}
                        alt={edu.school}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-white">
                        {edu.degree}
                      </h3>
                      <h4 className="text-sm text-gray-300">{edu.school}</h4>
                      <p className="text-xs text-gray-500 mt-1">{edu.date}</p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-gray-400">{edu.desc}</p>
                </div>
              </div>

              {/* Centered Logo (Desktop only) */}
              <div
                className="hidden sm:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <div className="w-16 h-16 rounded-full border-4 border-[#8245ec] bg-white overflow-hidden shadow-md">
                  <img
                    src={edu.img}
                    alt={edu.school}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Education;
