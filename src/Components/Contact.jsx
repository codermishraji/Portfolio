import React from 'react';

const Contact = () => {
  return (
    <div className="bg-black text-white py-12 px-6 md:px-20">
      <h2 className="text-2xl md:text-4xl font-bold mb-8 text-center">Contact Me:-</h2>
      
      <form className="max-w-xl mx-auto space-y-6">
        <div>
          <label className="block text-sm mb-2">Name</label>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-md bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">Email</label>
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-md bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">Message</label>
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full p-3 rounded-md bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
