import React from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Feature from "./Feature";
import design from "../assets/D&B.jpeg";
import interior from "../assets/interior.jpeg";
import renovation from "../assets/renovation.jpeg";
import architecture from "../assets/structureee.jpeg";

const services = [
  {
    title: "Design and Build",
    description: "A coordinated team brings design decisions and construction planning together from the start.",
    image: design,
    projectId: "s1",
  },
  {
    title: "Renovation and Repair",
    description: "Practical upgrades and careful repairs that help existing spaces work better and last longer.",
    image: renovation,
    projectId: "s6",
  },
  {
    title: "Interior Design",
    description: "Thoughtful layouts, finishes, and details shaped around how people use each space.",
    image: interior,
    projectId: "s3",
  },
  {
    title: "Architectural and Structural Design",
    description: "Architectural ideas developed alongside structural planning for a considered, buildable result.",
    image: architecture,
    projectId: "s2",
  },
];

const Ourservices = () => {
  const navigate = useNavigate();

  return (
    <section id="ourservices" className="bg-white">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 xl:px-12">
        <div className="mb-10 grid gap-5 md:mb-12 md:grid-cols-[1fr_0.8fr] md:items-end md:gap-10">
          <div>
            <p className="section-eyebrow mb-3">What We Offer</p>
            <h2 className="section-heading max-w-3xl">
              Expertise for every stage
              <span className="block text-cyan-800">of your build.</span>
            </h2>
          </div>
          <p className="section-copy max-w-2xl md:justify-self-end">
            From early design decisions to construction and renovation, our team brings the skills and coordination to move your project forward.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="group flex h-full flex-col border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-700 hover:shadow-[0_18px_40px_-28px_rgba(15,23,42,0.45)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span className="absolute left-4 top-4 bg-slate-950/85 px-3 py-1.5 text-xs font-semibold tracking-[0.12em] text-white">
                  0{index + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5 md:p-6">
                <h3 className="text-xl font-semibold leading-snug tracking-tight text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() => navigate(`/portfolio/${service.projectId}`)}
                  className="mt-6 inline-flex min-h-11 items-center gap-2 self-start border-t border-slate-200 pt-3 text-sm font-semibold text-cyan-800 transition-colors hover:text-cyan-950"
                >
                  View related project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <Feature />
        </div>
      </div>
    </section>
  );
};

export default Ourservices;
