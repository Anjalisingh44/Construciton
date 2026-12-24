import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import Feature from "./Feature";
import design from "../assets/D&B.jpeg";
import interior from '../assets/interior.jpeg';
import renovation from '../assets/renovation.jpeg';
import architect from '../assets/renovation.jpeg';
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  {
    id: "Design",
    title: "Design and Build",
    description: "Integrated design and construction services for seamless project delivery. We manage everything from initial concept to the final structure.",
    image: design,
    buttonText: "Explore Design & Build",
  },
  {
    id: "renovation",
    title: "Renovation and Repair",
    description: "Giving new life to existing structures. Our renovation experts handle structural repairs, aesthetic upgrades, and complete modernizations.",
    image: renovation,
    buttonText: "View Renovation Services",
  },
  {
    id: "interior",
    title: "Interior Design",
    description: "Creating functional and beautiful interior spaces. We specialize in custom finishes, spatial planning, and high-end residential interiors.",
    image: interior,
    buttonText: "See Interior Portfolios",
  },
  {
    id: "architect",
    title: "Architectural and Structural Design",
    description: "Precision-driven architectural and structural planning that combines aesthetic beauty with engineering integrity.",
    image: architect,
    buttonText: "Architectural Solutions",
  },
];

const Ourservices = () => {
  const [activeService, setActiveService] = useState(services[0]);
  const navigate = useNavigate();

  return (
    <section id="ourservices" className="bg-white">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 xl:px-12">
        <div className="text-center mb-12">
          <h4 className="text-cyan-700 font-semibold uppercase tracking-[0.16em] mb-3 text-xs">What We Offer</h4>
          <h2 className="text-3xl md:text-5xl font-semibold text-slate-900 mb-4">One team for every phase of <br /><span className="text-cyan-700">your project.</span></h2>
          <div className="w-12 h-px bg-cyan-600 mx-auto"></div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(230px,0.34fr)_minmax(0,0.66fr)] lg:gap-10">
          <div className="grid grid-cols-2 gap-x-5 lg:flex lg:flex-col lg:gap-0 lg:border-y lg:border-slate-200">
            {services.map((service, index) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveService(service)}
                aria-pressed={activeService.id === service.id}
                className={`group flex min-h-[76px] items-center justify-between gap-3 border-b py-4 text-left transition-colors lg:min-h-[86px] ${
                  activeService.id === service.id
                    ? "border-cyan-700 text-slate-950"
                    : "border-slate-200 text-slate-600 hover:text-slate-950"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className={`text-xs font-semibold tracking-wider ${activeService.id === service.id ? "text-cyan-700" : "text-slate-400"}`}>
                    0{index + 1}
                  </span>
                  <span className="text-sm font-semibold leading-snug md:text-base">{service.title}</span>
                </span>
                <ArrowRight className={`h-4 w-4 shrink-0 transition-transform ${activeService.id === service.id ? "translate-x-0 text-cyan-700" : "-translate-x-1 text-slate-300 group-hover:translate-x-0 group-hover:text-cyan-700"}`} />
              </button>
            ))}
          </div>

          <div className="min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="grid overflow-hidden border border-slate-200 bg-slate-50 md:min-h-[430px] md:grid-cols-[1.08fr_0.92fr]"
              >
                <div className="relative min-h-[260px] overflow-hidden md:min-h-[430px]">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-center p-7 md:p-9 lg:p-10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="w-6 h-px bg-cyan-500"></span>
                    <span className="text-cyan-600 font-bold uppercase tracking-widest text-[10px]">Excellence Defined</span>
                  </div>
                  <h3 className="text-2xl font-semibold leading-tight text-slate-900 md:text-3xl">{activeService.title}</h3>
                  <p className="mb-7 mt-4 text-sm leading-7 text-slate-600 md:text-base">
                    {activeService.description}
                  </p>
                  <button
                    onClick={() => navigate(`/portfolio/${activeService.id === 'Design' ? '1' : activeService.id === 'renovation' ? '6' : '3'}`)}
                    className="btn-cyan-elegant w-fit !px-7 !py-3.5 !text-[11px] uppercase tracking-widest shadow-sm"
                  >
                    View Case Study
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-14">
          <Feature />
        </div>
      </div>
    </section>
  );
};

export default Ourservices;
