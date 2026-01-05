import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

const projects = [
  {
    title: "Warehouse CCTV & Network Deployment",
    location: "Private Warehouse · Albay, Philippines",
    scope: [
      "IP CCTV System Design",
      "PoE Switch Deployment",
      "Structured Cabling (Cat6)",
      "NVR & Monitoring Setup",
    ],
    tech: "IP Cameras, PoE Switch, Cat6 Cabling, VLAN",
  },
  {
    title: "Office Network & Firewall Implementation",
    location: "SME Office · Legazpi City",
    scope: [
      "LAN & WiFi Design",
      "Firewall Configuration",
      "Network Segmentation",
    ],
    tech: "pfSense Firewall, UniFi Access Points, VLAN",
  },
];

export default function Projects() {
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
            Projects & portfolio
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            Delivering secure and
            reliable systems in the field
          </h1>

          <p className="text-gray-400 leading-relaxed">
            Below are selected projects that demonstrate
            DemiTech’s experience in ICT infrastructure,
            security systems, and network integration.
          </p>
        </motion.div>

        {/* PROJECT CARDS */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-2 gap-12"
        >
          {projects.map((p) => (
            <motion.div
              key={p.title}
              variants={fadeUp}
              className="border border-gray-800 p-10"
            >
              <h3 className="text-xl font-semibold mb-2">
                {p.title}
              </h3>

              <p className="text-sm text-gray-400 mb-6">
                {p.location}
              </p>

              <h4 className="font-semibold mb-2">
                Scope of work
              </h4>

              <ul className="list-disc list-inside text-gray-400 mb-6 space-y-1">
                {p.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <p className="text-sm text-gray-400">
                <span className="font-semibold text-gray-300">
                  Technologies:
                </span>{" "}
                {p.tech}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
