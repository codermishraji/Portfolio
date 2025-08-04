import React from "react";
import { FaCss3, FaFigma, FaHtml5, FaJs, FaReact } from "react-icons/fa";

const Skills = () => {
  return (
    <div id="Skills" className="p-10 md:p-24">
      <h1 className="text-2xl md:text-4xl text-white font-bold">Skills:-</h1>
      <div className="flex flex-wrap items-center justify-around">
        <div className="flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10">
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaHtml5 color="#E34F26" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaCss3 color="#1572B6" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaJs color="#F7DF1E" size={50} />
          </span>
          <span className="p-3 bg-zinc-950 flex items-center rounded-2xl">
            <FaReact color="#61DAFB" size={50} />
          </span>
        </div>
        <div>
          <div className="bg-black text-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold mb-4">Internship</h2>
            <div>
              <h3 className="text-xl font-semibold">
                Frontend Developer Intern
              </h3>
              <p className="text-sm text-gray-400 italic">
                Infograins Software Solutions · Indore, India
              </p>
              <p className="text-sm text-gray-400">April 2025 – Present</p>

              <ul className="list-disc ml-6 mt-3 space-y-1 text-sm">
                <li>
                  Working on modern web applications using{" "}
                  <strong>React.js</strong>, <strong>HTML5</strong>,{" "}
                  <strong>CSS3</strong>, and <strong>JavaScript</strong>.
                </li>
                <li>
                  Gained hands-on experience in building reusable components and
                  managing state using <strong>React Hooks</strong>.
                </li>
                <li>
                  Collaborated with senior developers and designers to implement
                  responsive UI using <strong>Tailwind CSS</strong>.
                </li>
              </ul>

              <p className="mt-4 text-sm">
                <strong>Key Tools:</strong> React, JavaScript (ES6), Tailwind
                CSS, GitHub, VS Code
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
