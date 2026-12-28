import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, CheckCircle2 } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../utils/api';
import ProjectCard from '../component/ProjectCard';

// Assets
import hb2 from '../assets/homebizz2.jpeg';
import hb3 from '../assets/homebizz3.jpeg';
import hb4 from '../assets/homebizz4.jpeg';
import hb5 from '../assets/homebizz5.jpeg';
import hb6 from '../assets/homebizz6.jpeg';
import hb7 from '../assets/homebizz7.jpeg';

const staticProjects = [
    {
        _id: "s1",
        title: "The Vertex Villa",
        location: "Balkumari, Kathmandu",
        category: "Residential",
        image: hb2,
        area: "4,500 Sq. Ft.",
        status: "Completed",
        description: "A masterclass in modern residential architecture. This villa features high-performance seismic dampers and a cantilevered structural design that pushes the boundaries of private living. Homebizz oversaw every aspect, from the reinforced concrete foundations to the premium glass-metal finish.",
        specs: ["Seismic-Resistant Structure", "Smart Climate Control", "Custom Steel Framework"]
    },
    {
        _id: "s2",
        title: "Skyline Corporate Hub",
        location: "Minbhawan, Kathmandu",
        category: "Commercial",
        image: hb3,
        area: "25,000 Sq. Ft.",
        status: "Completed",
        description: "A flagship commercial landmark designed for the next generation of business. This high-rise utilizes a progressive glass-curtain wall system and a high-load bearing structural core. It serves as a gold standard for urban engineering in Nepal.",
        specs: ["Advanced Facade Engineering", "Fire-Safe Infrastructure", "High-Load Foundation"]
    },
    {
        _id: "s3",
        title: "Zenith Hillside Resort",
        location: "Nagarkot, Bhaktapur",
        category: "Hospitality",
        image: hb4,
        area: "12,000 Sq. Ft.",
        status: "In Progress",
        description: "Integrating luxury with the rugged landscape. This project required complex hillside stabilization and site-specific structural adaptations to ensure safety without compromising the breathtaking Himalayan views.",
        specs: ["Terrain Stabilization", "Heritage-Infused Finish", "Eco-Friendly Construction"]
    },
    {
        _id: "s4",
        title: "Urban Housing Block",
        location: "Thimi, Bhaktapur",
        category: "Residential",
        image: hb5,
        area: "15,000 Sq. Ft.",
        status: "Completed",
        description: "An optimized multi-unit development focused on sustainable lighting and ventilation. This project focuses on high-density urban living with localized engineering solutions.",
        specs: ["Thermal Insulation", "Rainwater Harvesting", "Modular Design"]
    },
    {
        _id: "s5",
        title: "Industrial Storage Hub",
        location: "Imadol, Lalitpur",
        category: "Industrial",
        image: hb6,
        area: "35,000 Sq. Ft.",
        status: "Completed",
        description: "Large-span steel structure designed for heavy-duty logistics and operational efficiency. Features advanced structural steel trusses and high-durability flooring systems.",
        specs: ["Steel Frame Precision", "Heavy-Duty Flooring", "Optimized Logistics Flow"]
    },
    {
        _id: "s6",
        title: "Heritage Restoration",
        location: "Patan, Lalitpur",
        category: "Cultural",
        image: hb7,
        area: "8,000 Sq. Ft.",
        status: "Completed",
        description: "Seismic retrofitting and restoration of a traditional landmark. We used innovative carbon-fiber reinforcement techniques to preserve the heritage aesthetic while ensuring 21st-century safety.",
        specs: ["FRP Reinforcement", "Traditional Craftsmanship", "Seismic Retrofitting"]
    }
];

const findProject = (projects, id) => {
    if (!id) return undefined;

    const matchingProject = projects.find(
        project => String(project._id) === String(id) || String(project.id) === String(id)
    );
    if (matchingProject) return matchingProject;

    const legacyId = /^(?:s)?([1-6])$/.exec(id);
    if (!legacyId) return undefined;

    // Preserve old numeric routes by matching their position in the project list.
    const projectIndex = Number(legacyId[1]) - 1;
    return projects[projectIndex] || staticProjects[projectIndex];
};

const Portfolio = ({ id: staticId, compact = false }) => {
    const navigate = useNavigate();
    const { id: paramId } = useParams();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    // Find project by ID
    const currentId = paramId || staticId;

    useEffect(() => {
        window.scrollTo(0, 0);
        setLoading(true);
        fetchProjects();
    }, [currentId]);

    const fetchProjects = async () => {
        try {
            const { data } = await api.get('/projects');
            if (data && data.length > 0) {
                setProjects(data);
            } else {
                setProjects(staticProjects);
            }
        } catch (err) {
            console.error(err);
            setProjects(staticProjects);
        } finally {
            setLoading(false);
        }
    };

    const project = findProject(projects, currentId);

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (currentId && !project) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6">
                <h2 className="text-2xl font-black mb-4">Project Not Found</h2>
                <button onClick={() => navigate('/')} className="btn-cyan-elegant">Return Home</button>
            </div>
        );
    }

    return (
        <div className={`min-h-screen bg-white pb-20 ${compact ? '' : 'pt-[120px]'}`}>
            <div className="mx-auto max-w-[1600px] px-5 md:px-8 xl:px-12">
                <button
                    onClick={() => navigate('/')}
                    className="mb-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-cyan-800"
                >
                    <ArrowLeft className="w-4 h-4" /> Back to Home
                </button>

                {project ? (
                    // Single Project View
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16"
                    >
                        {/* Image Section */}
                        <div className="relative w-full overflow-hidden bg-slate-100">
                            <div className="overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="aspect-[4/3] w-full object-cover"
                                />
                            </div>
                            <div className="absolute left-4 top-4 border border-white/70 bg-white/95 px-4 py-2">
                                <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-800">{project.category}</p>
                            </div>
                        </div>

                        {/* Info Section */}
                        <div className="w-full pt-2 lg:pt-6">
                            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-cyan-800">
                                <MapPin className="w-4 h-4" />
                                {project.location || "Kathmandu, Nepal"}
                            </div>

                            <h1 className="section-heading mb-6">{project.title}</h1>

                            <p className="mb-8 border-l-2 border-cyan-700 pl-5 text-base leading-7 text-slate-700 md:text-lg md:leading-8">
                                {project.description}
                            </p>

                            {/* Specs Grid */}
                            <div className="mb-10 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                {(project.specs || ["Seismic-Resistant Structure", "High-Performance Foundation"]).map((spec, i) => (
                                    <div key={i} className="flex items-start gap-3 border border-slate-200 bg-slate-50 p-4">
                                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-700" />
                                        <span className="text-sm font-medium leading-5 text-slate-700">{spec}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-slate-200 py-6">
                                <div>
                                    <h5 className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Project Status</h5>
                                    <p className="text-base font-semibold text-slate-900">{project.status || "Completed"}</p>
                                </div>
                                <div>
                                    <h5 className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Construction Scale</h5>
                                    <p className="text-base font-semibold text-slate-900">{project.area || "Project scale varies"}</p>
                                </div>
                            </div>

                            <div className="mt-4">
                                <button
                                    onClick={() => navigate('/#contact')}
                                    className="btn-cyan-elegant !px-7 uppercase tracking-wide"
                                >
                                    Inquire About Similar Works
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    // Default All Projects View
                    <div>
                        <div className="mb-12 max-w-3xl border-l-2 border-cyan-700 pl-6 md:mb-14">
                            <h4 className="section-eyebrow mb-4">Our Portfolio</h4>
                            <h1 className="section-heading">
                                Projects built around
                                <span className="block text-cyan-800">real needs.</span>
                            </h1>
                        </div>
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {projects.map(p => (
                                <ProjectCard key={p._id || p.id} project={p} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Portfolio;
