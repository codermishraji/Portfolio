import React from 'react'
import abhishek from "../assets/abhimishra.png";

const Home = () => {
  return (
    <div className="text-white flex w-full justify-between items-start p-10 md:p-20 gap-100">
        <div className="md:w-2/4 md:pt-10 ">
        <h1 className="text-3xl md:text-5xl font-bold flex leading-normal tracking-tighter">Hello' I am Abhishek Mishra </h1>
        <p className="text-5m md:text-2xl tracking-tight"></p>
        <button className='mt-5 md:md-10 text-white py02 px-3 text-5m md:text-lg md:px-4 hover:opacity-85
         duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697]'>Contact Me</button>
        </div>
        <div>
            <img className='w-2/4' src={abhishek} alt="abhishekmishra" />
        </div>
        </div>
  )
}
 
export default Home;
