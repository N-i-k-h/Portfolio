import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[8vw] md:px-[6vw] lg:px-[10vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Timeline */}
      <div className="relative">
        {/* Vertical Line (centered only on larger screens) */}
        <div className="hidden sm:block absolute left-1/2 top-0 transform -translate-x-1/2 w-[2px] bg-gray-300 h-full z-0"></div>

        {experiences.map((experience, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div
              key={experience.id}
              className="relative w-full mb-24 flex flex-col sm:flex-row sm:items-center"
            >
              {/* Card */}
              <div
                className={`relative w-full sm:w-[45%] p-4 sm:p-8 transition-transform duration-300 hover:scale-105 ${
                  isEven
                    ? "sm:mr-auto sm:text-right sm:pr-12"
                    : "sm:ml-auto sm:text-left sm:pl-12"
                }`}
              >
                <div className="rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] p-6 relative z-10">
                  {/* Mobile logo */}
                  <div className="sm:hidden mb-4 flex justify-center">
                    <div className="w-16 h-16 bg-white rounded-full overflow-hidden border-4 border-[#8245ec]">
                      <img
                        src={experience.img}
                        alt={experience.company}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Header */}
                  <div className="flex items-center space-x-4">
                    <div className="hidden sm:flex w-14 h-14 bg-white rounded-md overflow-hidden">
                      <img
                        src={experience.img}
                        alt={experience.company}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-semibold text-white">
                        {experience.role}
                      </h3>
                      <h4 className="text-sm text-gray-300">
                        {experience.company}
                      </h4>
                      <p className="text-xs text-gray-500 mt-1">
                        {experience.date}
                      </p>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-4 text-gray-400">{experience.desc}</p>

                  {/* Skills */}
                  <div className="mt-4">
                    <h5 className="font-medium text-center text-white">Skills:</h5>
                    <ul className="flex flex-wrap mt-2">
                      {experience.skills.map((skill, sidx) => (
                        <li
                          key={sidx}
                          className="bg-[#8245ec] text-gray-300 px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Centered Logo */}
              <div
                className="hidden sm:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
              >
                <div className="w-16 h-16 rounded-full border-4 border-[#8245ec] bg-white overflow-hidden shadow-md">
                  <img
                    src={experience.img}
                    alt={experience.company}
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

export default Experience;
