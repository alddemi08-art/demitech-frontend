import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const trainings = [
  {
    title: "CCTV & VMS Technician Training",
    desc: "Hands-on training covering IP CCTV design, installation, configuration, and troubleshooting.",
  },
  {
    title: "Network Fundamentals",
    desc: "LAN, WAN, VLANs, switching, wireless fundamentals, and real-world network scenarios.",
  },
  {
    title: "Cybersecurity Basics",
    desc: "Security principles, firewall basics, segmentation, and access control concepts.",
  },
  {
    title: "Internal Technician Certification",
    desc: "Competency-based certification aligned with DemiTech engineering standards.",
  },
];

export default function Training() {
  return (
    <section className="bg-black text-gray-200">
      <div className="max-w-7xl mx-auto px-8 py-32">

        {/* INTRO */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-3xl mb-24"
        >
          <p className="uppercase tracking-widest text-sm text-gray-400 mb-6">
            Training & certification
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            Developing practical ICT
            and security professionals
          </h1>

          <p className="text-gray-400 leading-relaxed">
            Our training programs are designed to bridge theory
            and real-world deployment, focusing on hands-on labs,
            field practices, and engineering standards.
          </p>
        </motion.div>

        {/* TRAINING CARDS */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-2 gap-8"
        >
          {trainings.map((t) => (
            <motion.div
              key={t.title}
              variants={fadeUp}
              className="border border-gray-800 p-10 hover:border-purple-500 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-4">
                {t.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {t.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
