import React from "react";
import abhi from "../assets/abhi.png";
import { IoArrowForward } from "react-icons/io5";

const About = () => {
  return (
    <div className="text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-black shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12">
      <div>
        <h2 className="text-2xl md:text-4xl font-bold">About:-</h2>
        <div className="md:flex flex-wrap flex-col md:flex-row items-center">
          <img className="md:h-80 md:px-35" src={abhi} alt="abhi" />

          <ul>
            <li className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />
              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  Frontend Developer
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  I enjoy creating simple and responsive websites using HTML,
                  CSS, and JavaScript. I focus on clean design and better user
                  experience.
                </p>
              </span>
            </li>

            <li className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />
              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  React JS
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  I am learning React to build modern web apps using components,
                  props, and hooks. I have built small projects to improve my
                  skills.
                </p>
              </span>
            </li>

            <li className="flex gap-3 py-4">
              <IoArrowForward size={30} className="mt-1" />
              <span className="w-96">
                <h1 className="text-xl md:text-2xl font-semibold leading-normal">
                  UI/UX Learner
                </h1>
                <p className="text-sm md:text-md leading-tight">
                  I am exploring UI/UX design to understand how to make websites
                  that look good and are easy to use for everyone.
                </p>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default About;
