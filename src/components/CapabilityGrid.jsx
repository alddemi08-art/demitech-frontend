import { motion } from "framer-motion";

const items = [
  {
    title: "ICT & Network Infrastructure",
    desc: "Enterprise LAN, WAN, wireless, and fiber solutions",
    bg: "from-purple-700 to-purple-900",
  },
  {
    title: "CCTV & Video Intelligence",
    desc: "AI-ready surveillance and monitoring platforms",
    bg: "from-indigo-600 to-indigo-900",
  },
  {
    title: "Cybersecurity & Hardening",
    desc: "Firewalling, segmentation, and access control",
    bg: "from-slate-700 to-slate-900",
  },
  {
    title: "Managed Services",
    desc: "SLA-driven monitoring and preventive maintenance",
    bg: "from-purple-800 to-black",
  },
];

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const card = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function CapabilityGrid() {
  return (
    <section className="bg-black py-32">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-3xl font-bold mb-16">
          What we do
        </h2>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {items.map((item) => (
            <motion.div
              key={item.title}
              variants={card}
              className={`bg-gradient-to-br ${item.bg} p-8 h-80 flex flex-col justify-end 
                transition-transform duration-500 hover:-translate-y-2`}
            >
              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>
              <p className="text-sm text-gray-200">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
