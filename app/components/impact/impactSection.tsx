import React from "react";
import { BsArrowRight } from "react-icons/bs";
import LoopVideo from "../media/loopVideo";
// Right-sized copies of the project photos (see /images/thumbs).
const teamInstalling = { src: "/images/thumbs/about-team-installing.jpg" };
const finishedArray = { src: "/images/thumbs/about-finished-array.jpg" };

const ImpactSection = ({ id }: { id?: string }) => {
  return (
    <section id={id}>
    <div className="px-4 py-16 bg-white">
      <div className="max-w-[1570px] mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          {/* Text Content */}
          <div className="md:w-1/2 space-y-4">
            <p className="text-yellow text-lg">WHAT WE DO</p>

            <h2 className="text-3xl w-3/4 font-bold text-gray-800 mb-6">
              From a family home to a factory roof
            </h2>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              SolarHope Africa is a solar installation company based in Kigali.
              We work at every size: a family home, a bar or factory tired of
              high power bills, a boarding school, a clinic, a large commercial
              roof, or a rural building the grid has never reached. We look at
              the site, design the system, supply and install it, show your
              people how it works, and stay with you for the warranty and
              remote monitoring.
            </p>

            <a
              href="/solutions/businesses"
              className="flex items-end gap-4 w-fit hover:underline"
            >
              <span className="text-yellow text-sm">Solar for businesses</span>
              <BsArrowRight className="text-yellow text-xl" />
            </a>

                        <p className="text-sm text-gray-500 pt-2">
              We also work with{" "}
              <a href="/solutions/institutions#schools" className="font-semibold text-gray-800 hover:text-yellow">schools</a>,{" "}
              <a href="/solutions/institutions#health" className="font-semibold text-gray-800 hover:text-yellow">health facilities</a>{" "}
              and{" "}
              <a href="/solutions/repairs" className="font-semibold text-gray-800 hover:text-yellow">repairs of existing systems</a>.
            </p>
          </div>

          <div className="md:w-1/2 rounded-lg flex items-center gap-2 justify-center">
            <div className="flex flex-col items-center  gap-8 w-full h-full">
              <img
                src={teamInstalling.src}
                alt="Three SolarHope technicians installing a hybrid inverter and battery"
                className="w-56 h-60 object-cover rounded-lg "
              />
              <img
                src={finishedArray.src}
                alt="A finished SolarHope rooftop solar array"
                className="w-56 h-72 object-cover rounded-lg shadow-2xl shadow-gray-500"
              />
            </div>
            {/* Our real showroom in Kigali: a short silent loop */}
            <div className="relative flex w-full h-full">
              <LoopVideo
                src="/videos/showroom-walkthrough.mp4"
                poster="/videos/showroom-walkthrough-poster.jpg"
                label="A walk through the SolarHope office and showroom in Kigali"
                className="w-full h-full min-h-[420px] shadow-lg shadow-gray-500 object-cover rounded-lg"
              />
              <span className="absolute left-3 bottom-3 rounded-full bg-dark-blue/85 text-white text-xs font-semibold px-3 py-1.5">
                Our showroom, Kigali
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
};

export default ImpactSection;
