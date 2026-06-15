import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../../constants";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 flex justify-center transition-all duration-500 ${scrolled ? "pt-5" : "pt-0"}`}
    >
      <div
        className={`w-full flex justify-between items-center transition-all duration-500 ${
          scrolled
            ? "max-w-4xl mx-auto px-8 py-3 bg-[rgba(15,10,30,0.85)] backdrop-blur-2xl border border-[rgba(139,92,246,0.3)] shadow-[0_8px_32px_rgba(0,0,0,0.5)] rounded-full"
            : "max-w-7xl mx-auto px-6 sm:px-16 py-6 bg-transparent"
        }`}
      >
        <Link to="/" onClick={() => { setActive(""); window.scrollTo(0, 0); }}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-extrabold text-[14px] shadow-[0_0_15px_rgba(124,58,237,0.4)]" style={{ background: "linear-gradient(135deg, #7c3aed, #e879f9)" }}>
              B
            </div>
            <p className="text-[17px] font-bold tracking-tight text-white hidden sm:block">
              Bushra<span className="font-normal bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">.dev</span>
            </p>
          </motion.div>
        </Link>

        {/* Desktop nav */}
        <ul className="list-none hidden sm:flex flex-row gap-8 items-center">
          {navLinks.map((nav) => (
            <li key={nav.id} className="relative" onClick={() => setActive(nav.title)}>
              <a
                href={`#${nav.id}`}
                className={`text-[14px] font-medium transition-colors duration-200 ${
                  active === nav.title ? "text-white" : "text-white/50 hover:text-white/80"
                }`}
              >
                {nav.title}
              </a>
              {active === nav.title && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400"
                />
              )}
            </li>
          ))}

        </ul>

        {/* Mobile hamburger */}
        <div className="sm:hidden flex flex-1 justify-end items-center">
          <button
            className="text-xl w-8 h-8 flex items-center justify-center text-white/80 hover:text-white transition-colors"
            onClick={() => setToggle(!toggle)}
          >
            {toggle ? "✕" : "☰"}
          </button>

          <AnimatePresence>
            {toggle && (
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="absolute top-16 right-4 min-w-[180px] z-10 rounded-2xl overflow-hidden"
                style={{
                  background: "rgba(15,10,30,0.95)",
                  backdropFilter: "blur(20px)",
                  border: "1px solid rgba(139,92,246,0.2)",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                }}
              >
                <ul className="list-none flex flex-col p-4 gap-1">
                  {navLinks.map((nav) => (
                    <li
                      key={nav.id}
                      className={`text-[14px] cursor-pointer px-3 py-2 rounded-xl transition-all duration-200 ${
                        active === nav.title
                          ? "bg-violet-500/20 text-white font-medium"
                          : "text-white/60 hover:text-white hover:bg-white/5"
                      }`}
                      onClick={() => { setActive(nav.title); setToggle(false); }}
                    >
                      <a href={`#${nav.id}`}>{nav.title}</a>
                    </li>
                  ))}

                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

