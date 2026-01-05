import { motion } from "framer-motion";
import CapabilityGrid from "../components/CapabilityGrid";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Home() {
  return (
    <section className="bg-black text-gray-200">
      <div className="max-w-7xl mx-auto px-8 py-40">

        {/* HERO */}
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          className="max-w-4xl"
        >
          <p className="uppercase tracking-widest text-sm text-gray-400 mb-6">
            DemiTech ICT & Security Solutions
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mb-10 leading-tight">
            Engineering secure,
            scalable digital
            infrastructure
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
            We design, implement, and manage enterprise-grade
            ICT and security systems for organizations
            that demand reliability and long-term value.
          </p>
        </motion.div>
      </div>

      {/* CAPABILITIES */}
      <CapabilityGrid />
    </section>
  );
}
