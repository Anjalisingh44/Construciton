import React, { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { HashLink } from "react-router-hash-link";
import { motion, useInView } from "framer-motion";
import constructionSite from "../assets/hero-bg-new.png";

const approach = [
  {
    number: "01",
    title: "Understand the brief",
    description: "We begin by listening to your needs, visiting the site, and understanding the practical requirements, priorities, and constraints.",
  },
  {
    number: "02",
    title: "Design with engineering in mind",
    description: "Architectural intent and structural requirements are coordinated early, creating a considered plan for the site and its use.",
  },
  {
    number: "03",
    title: "Set a clear delivery plan",
    description: "We align the work scope, materials, responsibilities, and key milestones so decisions and expectations stay clear.",
  },
  {
    number: "04",
    title: "Build, communicate, hand over",
    description: "Our team stays engaged through construction or renovation, shares progress, and helps bring the completed work to handover.",
  },
];

const Feature = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section className="bg-[#f5f7f6]" ref={ref}>
      <div className="relative overflow-hidden bg-slate-950 text-white">
        <img
          src={constructionSite}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center opacity-30"
          loading="lazy"
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/65" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="relative z-10 mx-auto grid min-h-[290px] max-w-[1600px] items-center gap-6 px-5 py-12 md:min-h-[330px] md:px-8 md:py-16 xl:px-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16"
        >
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">
              <span className="h-px w-8 bg-cyan-400" />
              How we work
            </p>
            <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Clear thinking.
              <span className="block text-cyan-300">Careful building.</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-white/90 md:justify-self-end md:text-lg md:leading-8">
            Homebizz brings design, structural engineering, and construction into one connected process. We guide each project from the first site conversation through planning, delivery, and handover.
          </p>
        </motion.div>
      </div>

      <div className="mx-auto max-w-[1600px] px-5 py-10 md:px-8 md:py-14 xl:px-12">
        <div className="grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-4">
          {approach.map((item, index) => (
            <motion.article
              key={item.number}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.08 + index * 0.07, ease: "easeOut" }}
              className="border-t border-slate-300 pt-5"
            >
              <span className="text-xs font-semibold tracking-[0.12em] text-cyan-800">{item.number}</span>
              <h3 className="mt-4 text-lg font-semibold leading-snug text-slate-900">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-slate-600">{item.description}</p>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="mt-10 flex flex-col gap-4 border-t border-slate-300 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm text-slate-700">Planning a build, renovation, or design project?</p>
          <HashLink
            smooth
            to="/#contact"
            className="inline-flex items-center gap-3 text-sm font-semibold text-cyan-800 transition-colors hover:text-cyan-950"
          >
            Talk to our team <ArrowRight className="h-4 w-4" />
          </HashLink>
        </motion.div>
      </div>
    </section>
  );
};

export default Feature;
