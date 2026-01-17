import React from "react";
import { Link } from "react-router-dom";
import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";

const HeroSection = () => {
  return (
    <div className="flex flex-col items-center pt-32 lg:pt-24">

      <h1 className="text-4xl sm:text-6xl lg:text-7xl text-center tracking-wide">
        Virtual build tools
      </h1>

      <span className="bg-linear-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text text-4xl sm:text-6xl lg:text-7xl">
        for developers
      </span>

      <p className="mt-10 text-lg text-center text-neutral-500 max-w-4xl px-4">
        Empower your creativity and bring your VR app ideas to life with our intuitive
        development tools.
      </p>

      {/* BUTTONS */}
      <div className="flex justify-center my-10 flex-wrap gap-4">
        <Link
          to="/create-account"
          className="bg-linear-to-r from-orange-500 to-orange-800 py-3 px-6 rounded-md
                     transition-all duration-200
                     hover:brightness-110 hover:-translate-y-[1px]
                     hover:shadow-lg hover:shadow-orange-500/30"
        >
          Start for free
        </Link>

        <Link
          to="/docs"
          className="py-3 px-6 rounded-md border border-neutral-600
                     transition-all duration-200
                     hover:bg-neutral-800 hover:border-neutral-400
                     hover:-translate-y-[1px]"
        >
          Documentation
        </Link>
      </div>

      {/* VIDEOS */}
      <div className="flex flex-wrap justify-center gap-4 mt-10 px-4">
        <video autoPlay loop muted className="w-64 sm:w-80 rounded-lg border border-orange-700 shadow-md shadow-orange-400">
          <source src={video1} type="video/mp4" />
        </video>

        <video autoPlay loop muted className="w-64 sm:w-80 rounded-lg border border-orange-700 shadow-md shadow-orange-400">
          <source src={video2} type="video/mp4" />
        </video>
      </div>
    </div>
  );
};

export default HeroSection;
