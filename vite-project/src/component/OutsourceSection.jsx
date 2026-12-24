import React, { useRef } from "react";
import { useSelector } from "react-redux";
import { selectFeatures } from "../redux/features/featureSlice";
import { motion, useInView } from "framer-motion";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";

const OutsourceSection = () => {
  const teamMembers = useSelector(selectFeatures);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="Team" className="bg-white overflow-hidden" ref={ref}>
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 xl:px-12">

        {/* Section Header */}
        <div className="text-center mb-14">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-cyan-600 font-bold uppercase tracking-[0.25em] mb-4 text-[10px]"
          >
            The Visionaries
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight"
          >
            Meet the people behind our projects.
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 80 } : {}}
            className="h-px bg-cyan-600 mx-auto"
          ></motion.div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15 + 0.2, duration: 0.6 }}
              className="group relative"
            >
              <div className="h-full border border-slate-200 bg-white transition-colors duration-300 hover:border-cyan-600">
                <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center px-6 text-center text-sm font-medium text-slate-500">
                      {member.description || "Engineering team"}
                    </div>
                  )}
                </div>
                <div className="px-6 py-6">
                  <h3 className="mb-1.5 text-xl font-semibold tracking-tight text-slate-900 group-hover:text-cyan-700">
                    {member.name}
                  </h3>
                  <p className="mb-4 border-l-2 border-cyan-600 pl-3 text-[11px] font-bold uppercase tracking-[0.12em] text-cyan-700">
                    {member.title}
                  </p>
                  <p className="mb-3 text-sm leading-6 text-slate-600">
                    {member.description}
                  </p>
                  <div className="flex items-center gap-3 border-t border-slate-100 pt-3">
                    <a href="#" aria-label={`LinkedIn profile for ${member.name}`} className="flex h-9 w-9 items-center justify-center border border-slate-200 text-slate-500 transition-colors hover:border-cyan-600 hover:text-cyan-700">
                      <FaLinkedin className="w-4 h-4" />
                    </a>
                    <a href={`mailto:${member.name.toLowerCase().replace(' ', '.')}@homebizz.com`} aria-label={`Email ${member.name}`} className="flex h-9 w-9 items-center justify-center border border-slate-200 text-slate-500 transition-colors hover:border-slate-900 hover:text-slate-900">
                      <FaEnvelope className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Join or Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-12 border-t border-slate-200 pt-8 text-center"
        >
          <p className="text-sm text-slate-600">
            Interested in joining our mission? <a href="#contact" className="ml-2 font-semibold text-cyan-700 hover:underline">Get in touch →</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default OutsourceSection;
