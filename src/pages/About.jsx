import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function About() {
  return (
    <section className="bg-black text-gray-200">
      <div className="max-w-7xl mx-auto px-8 py-32">

        {/* ================= INTRO ================= */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-3xl mb-24"
        >
          <p className="uppercase tracking-widest text-sm text-gray-400 mb-6">
            Who we are
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            Engineering secure, scalable, and
            standards-based ICT systems
          </h1>

          <p className="text-gray-400 leading-relaxed">
            DemiTech ICT & Security Solutions is a Philippine-based
            systems integrator specializing in the design,
            implementation, and management of enterprise-grade
            ICT and security solutions.
          </p>
        </motion.div>

        {/* ================= STATEMENT BLOCK ================= */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="grid md:grid-cols-2 gap-16 mb-32"
        >
          {/* Vision */}
          <div className="border border-gray-800 p-10">
            <h3 className="text-xl font-semibold mb-4">
              Our vision
            </h3>
            <p className="text-gray-400 leading-relaxed">
              To become a trusted ICT & Security Systems Integrator,
              enabling organizations to operate securely,
              efficiently, and at scale.
            </p>
          </div>

          {/* Mission */}
          <div className="border border-gray-800 p-10">
            <h3 className="text-xl font-semibold mb-4">
              Our mission
            </h3>
            <p className="text-gray-400 leading-relaxed">
              To design, implement, and maintain reliable
              ICT and security systems using
              engineering best practices,
              industry standards, and continuous improvement.
            </p>
          </div>
        </motion.div>

        {/* ================= DIFFERENTIATORS ================= */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
        >
          <h2 className="text-3xl font-bold mb-12">
            What sets us apart
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Engineering-driven",
                desc: "We approach every project with structured design, documentation, and standards-based execution.",
              },
              {
                title: "Security-first mindset",
                desc: "Security is embedded into our architecture — not added as an afterthought.",
              },
              {
                title: "Long-term partnership",
                desc: "We build systems that are maintainable, scalable, and ready for future growth.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="border border-gray-800 p-8"
              >
                <h3 className="font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
