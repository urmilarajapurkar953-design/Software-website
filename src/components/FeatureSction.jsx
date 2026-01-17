import React from "react";
import { features } from "../constants";

const FeatureSction = () => {
  return (
    <div className="relative mt-20 border-b border-neutral-800 min-h-screen">
      <div className="text-center">
        <span className="bg-neutral-900 text-orange-500 rounded-full h-6 text-sm font-medium px-3 py-1 uppercase">
          Feature
        </span>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide">
          Easily build
          <span className="bg-linear-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text">
            {" "}your code
          </span>
        </h2>
      </div>

      <div className="flex justify-center mt-10 lg:mt-20">
        <div className="flex flex-wrap max-w-5xl">
          {features.map((feature, index) => (
            <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-4">
              <div
                className="
                  flex items-start gap-4 p-5 lg:p-7 lg:min-h-[220px]
                  rounded-lg border border-orange-700
                  shadow-md shadow-orange-400
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-xl hover:shadow-orange-500/30
                  hover:border-orange-500
                  cursor-pointer
                "
              >
                {/* ICON */}
                <div
                  className="
                    flex h-10 w-10 shrink-0
                    bg-neutral-900 text-orange-700
                    justify-center items-center rounded-full
                    transition-colors duration-300
                    group-hover:text-orange-500
                  "
                >
                  {feature.icon}
                </div>

                {/* TEXT */}
                <div>
                  <h5 className="mb-2 text-xl transition-colors duration-300">
                    {feature.text}
                  </h5>
                  <p className="text-sm text-neutral-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeatureSction;
