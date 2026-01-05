import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const services = [
  {
    title: "ICT & Network Infrastructure",
    desc: "Enterprise LAN, WAN, wireless, and structured cabling solutions designed for scalability.",
  },
  {
    title: "CCTV & Video Intelligence",
    desc: "AI-ready surveillance systems with centralized monitoring and analytics.",
  },
  {
    title: "Cybersecurity & System Hardening",
    desc: "Firewalling, segmentation, access control, and security best practices.",
  },
  {
    title: "Managed Services",
    desc: "SLA-driven monitoring, preventive maintenance, and operational support.",
  },
];

export default function Services() {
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
            What we do
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            Delivering integrated ICT
            and security capabilities
          </h1>

          <p className="text-gray-400 leading-relaxed">
            Our services are built around engineering discipline,
            security-first design, and long-term system reliability.
          </p>
        </motion.div>

        {/* SERVICE STATEMENTS */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-2 gap-10"
        >
          {services.map((s) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              className="border border-gray-800 p-10 hover:border-purple-500 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-4">
                {s.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {s.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
