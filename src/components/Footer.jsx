import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-8 py-16 grid md:grid-cols-4 gap-10">

        <div>
          <h3 className="text-white font-semibold mb-4">DemiTech</h3>
          <p className="text-sm text-gray-400">
            ICT & Security Systems Integrator delivering
            secure and scalable enterprise solutions.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">What we do</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/services">Network & ICT</Link></li>
            <li><Link to="/services">CCTV & VMS</Link></li>
            <li><Link to="/managed-services">Managed Services</Link></li>
            <li><Link to="/services">Cybersecurity</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link to="/about">Who we are</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/training">Training</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <p className="text-sm text-gray-400">alddemi08@gmail.com</p>
          <p className="text-sm text-gray-400">Philippines</p>
        </div>
      </div>

      <div className="text-center text-xs text-gray-500 py-6">
        © {new Date().getFullYear()} DemiTech ICT & Security Solutions
      </div>
    </footer>
  );
}
