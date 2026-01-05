import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

export default function Contact() {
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
            Contact
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-8">
            Let’s discuss your
            infrastructure and
            security requirements
          </h1>

          <p className="text-gray-400 leading-relaxed">
            Whether you’re planning a new deployment, improving
            security posture, or exploring managed services,
            our team is ready to engage.
          </p>
        </motion.div>

        {/* CONTENT */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ show: { transition: { staggerChildren: 0.15 } } }}
          className="grid md:grid-cols-2 gap-16"
        >
          {/* CONTACT DETAILS */}
          <motion.div variants={fadeUp}>
            <h2 className="text-2xl font-semibold mb-6">
              Get in touch
            </h2>

            <div className="space-y-6 text-gray-400">
              <p>
                <span className="block text-gray-300 font-medium">
                  Email
                </span>
                alddemi08@gmail.com
              </p>

              <p>
                <span className="block text-gray-300 font-medium">
                  Service area
                </span>
                Philippines
              </p>

              <p>
                <span className="block text-gray-300 font-medium">
                  Engagement type
                </span>
                Project-based · Managed services · Training
              </p>
            </div>
          </motion.div>

          {/* CONTACT FORM */}
          <motion.div
            variants={fadeUp}
            className="border border-gray-800 p-10"
          >
            <h2 className="text-2xl font-semibold mb-8">
              Send us a message
            </h2>

            <form className="space-y-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full bg-black border border-gray-700 px-4 py-3 text-gray-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full bg-black border border-gray-700 px-4 py-3 text-gray-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  rows="4"
                  className="w-full bg-black border border-gray-700 px-4 py-3 text-gray-200 focus:outline-none focus:border-purple-500"
                />
              </div>

              <button
                type="submit"
                className="inline-block bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 transition-colors"
              >
                Submit inquiry
              </button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
