import React from "react";
import { testimonials } from "../constants";

const Testimonials = () => {
  return (
    <div className="mt-16 px-6 tracking-wide">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl text-center my-10 lg:my-20">
        What people are saying
      </h2>

      <div className="max-w-6xl mx-auto flex flex-wrap justify-center">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="w-full sm:w-1/2 lg:w-1/3 p-4">
            
            {/* CARD */}
            <div
              className="
                bg-neutral-900 
                rounded-xl 
                p-6 
                text-md 
                border-2 border-orange-900
                cursor-pointer
                transition-all duration-300 ease-out
                hover:-translate-y-2
                hover:border-orange-500
                hover:shadow-lg hover:shadow-orange-500/30
              "
            >
              <p className="text-neutral-300">
                {testimonial.text}
              </p>

              <div className="flex mt-8 items-center">
                <img
                  className="w-12 h-12 mr-4 rounded-full border border-orange-500"
                  src={testimonial.image}
                  alt={testimonial.user}
                />

                <div>
                  <h6 className="font-medium">
                    {testimonial.user}
                  </h6>
                  <span className="text-sm text-neutral-400">
                    {testimonial.company}
                  </span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
