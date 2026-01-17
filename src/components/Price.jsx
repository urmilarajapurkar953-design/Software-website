import React from "react";
import { CheckCircle2 } from "lucide-react";
import { pricingOptions } from "../constants";

const Price = () => {
  return (
    <div className="mt-20 px-6">
      {/* Heading */}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-8 tracking-wider">
        Pricing
      </h2>

      {/* Cards */}
      <div className="max-w-6xl mx-auto flex flex-wrap justify-center">
        {pricingOptions.map((options, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-4">
            <div
              className="
                p-10 border border-neutral-700 rounded-xl h-full flex flex-col
                transition-all duration-300
                hover:-translate-y-1
                hover:border-orange-500
                hover:shadow-xl hover:shadow-orange-500/20
              "
            >
              {/* Title */}
              <p className="text-4xl mb-6">
                {options.title}
                {options.title === "Pro" && (
                  <span className="block sm:inline bg-linear-to-r from-orange-500 to-orange-800 text-transparent bg-clip-text text-lg ml-2">
                    (Most Popular)
                  </span>
                )}
              </p>

              {/* Price */}
              <p className="mb-8">
                <span className="text-5xl mr-2">{options.price}</span>
                <span className="text-neutral-400 tracking-tight">
                  /Month
                </span>
              </p>

              {/* Features */}
              <ul className="flex-1">
                {options.features.map((feature, index) => (
                  <li key={index} className="mt-6 flex items-center">
                    <CheckCircle2 className="text-green-400" />
                    <span className="ml-3">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Button */}
              <a
                href="#"
                className="
                  inline-flex justify-center items-center w-full mt-10 py-3
                  text-xl tracking-tight rounded-lg
                  border border-orange-900
                  transition-all duration-300
                  hover:bg-orange-900 hover:border-orange-600
                "
              >
                Subscribe
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Price;
