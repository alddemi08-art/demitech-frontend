import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const managed = [
  {
    title: "Managed CCTV Operations",
    desc: "Continuous monitoring, health checks, firmware updates, and system optimization.",
  },
  {
    title: "Managed Network Infrastructure",
    desc: "Proactive monitoring, backups, performance tuning, and issue resolution.",
  },
  {
    title: "Managed Security Services",
    desc: "Firewall management, security hardening, access review, and incident response support.",
  },
];

export default function ManagedServices() {
  return (
    <section className="bg-black text-gray-200">
      <div className="max-w-6xl mx-auto px-8 py-32">

        {/* INTRO */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-3xl mb-24"
        >
          <p className="uppercase tracking-widest text-sm text-gray-400 mb-6">
            Managed services
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            Keeping critical systems
            secure and operational
          </h1>

          <p className="text-gray-400 leading-relaxed">
            Our managed services provide continuous operational
            support, preventive maintenance, and system
            optimization under defined service-level agreements.
          </p>
        </motion.div>

        {/* MANAGED SERVICE STATEMENTS */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-3 gap-10"
        >
          {managed.map((m) => (
            <motion.div
              key={m.title}
              variants={fadeUp}
              className="border border-gray-800 p-10 hover:border-purple-500 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-4">
                {m.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {m.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
