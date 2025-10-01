import { useState } from "react";
import { Menu, X, ArrowRight } from "lucide-react"; // Using lucide-react for a fresh icon set
import { motion, AnimatePresence } from "framer-motion";

// --- Mock Data (to make the component runnable) ---
// In your actual app, this will come from your useStore hook.
const useStore = () => ({
  state: {
    heroData: {
      title: "Freshness Delivered to Your Doorstep",
      subtitle:
        "Experience the pure taste of farm-fresh milk and dairy products, sourced locally and with the utmost care.",
      imageUrl: "https://placehold.co/600x600/FFFFFF/333333?text=Fresh+Milk",
    },
  },
});

const heroimg = "https://placehold.co/600x600/FFFFFF/333333?text=Fresh+Milk"; // Fallback image

// --- Re-designed UI Sub-components ---

const Logo = () => (
  <div className="flex items-center">
    <span className="text-zinc-900 font-bold text-3xl md:text-4xl tracking-tight">
      Sangli<span className="text-emerald-500">Milk</span>
    </span>
  </div>
);

// This function remains the same as it's for logic, not design.
const handleLinkClick = (e, targetId, callback) => {
  e.preventDefault();
  const targetElement = document.getElementById(targetId);
  if (targetElement) {
    targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (callback) callback();
};

const NavigationLinks = ({ onLinkClick }) => {
  const navLinks = [
    { text: "About Us", targetId: "about" },
    { text: "Products", targetId: "products" },
    { text: "Testimonials", targetId: "testimonials" },
    { text: "Contact Us", targetId: "contact" },
  ];

  return (
    <>
      {navLinks.map((link) => (
        <li key={link.text} className="relative">
          <a
            href={`#${link.targetId}`}
            onClick={(e) => handleLinkClick(e, link.targetId, onLinkClick)}
            className="font-medium text-lg text-zinc-600 hover:text-zinc-900 transition-colors duration-300 group"
          >
            {link.text}
            <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-emerald-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out"></span>
          </a>
        </li>
      ))}
    </>
  );
};

const CallToAction = ({ title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, x: -50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, ease: "easeInOut" }}
    className="w-full lg:w-1/2 text-center lg:text-left z-10"
  >
    <h1 className="font-sans text-4xl md:text-6xl lg:text-7xl font-extrabold text-zinc-900 tracking-tighter leading-tight mb-6">
      {title}
    </h1>
    <p className="text-lg text-zinc-600 max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
      {subtitle}
    </p>
    <motion.a
      href="#products"
      onClick={(e) => handleLinkClick(e, "products")}
      className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-green-600 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ease-in-out group"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      Explore Products
      <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
    </motion.a>
  </motion.div>
);

const HeroImage = ({ imgUrl }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
    className="w-full lg:w-1/2 mt-12 lg:mt-0 z-10 flex justify-center items-center"
  >
    <div className="relative">
      {/* Decorative background shape */}
      <div className="absolute -inset-4 bg-green-100 rounded-full opacity-50 blur-2xl"></div>
      <img
        src={imgUrl || heroimg}
        alt="Fresh dairy products illustration"
        loading="lazy"
        className="relative w-full max-w-sm md:max-w-md lg:max-w-lg object-contain transform hover:scale-105 transition-transform duration-500 ease-in-out drop-shadow-2xl"
      />
    </div>
  </motion.div>
);

// --- Main HeroHeader Component ---

export default function HeroHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Preserving your dynamic data structure
  const { state } = useStore();
  const heroData = state?.heroData || {
    title: "Title",
    subtitle: "Subtitle",
    imageUrl: "",
  };

  return (
    <section
      id="home"
      className="relative bg-[#F7FDF9] min-h-screen flex items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        {/* Decorative background gradients */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-200/50 rounded-full blur-3xl opacity-50 -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-200/50 rounded-full blur-3xl opacity-50 translate-x-1/2 translate-y-1/2"></div>
      </div>

      {/* --- Header Navigation --- */}
      <header className="absolute top-0 left-0 right-0 z-30 py-6">
        <div className="container mx-auto flex justify-between items-center px-6">
          <Logo />
          <nav className="hidden md:flex items-center gap-10">
            <ul className="flex items-center gap-10">
              <NavigationLinks onLinkClick={() => setIsMenuOpen(false)} />
            </ul>
            <motion.a
              href="#contact"
              onClick={(e) => handleLinkClick(e, "contact")}
              className="bg-zinc-900 text-white font-medium py-2 px-5 rounded-full hover:bg-zinc-800 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Order Now
            </motion.a>
          </nav>
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-zinc-900 focus:outline-none z-50"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-7 h-7" />
              ) : (
                <Menu className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* --- Mobile Menu with Animation --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} // Quintic Out ease
            className="md:hidden bg-[#F7FDF9]/95 backdrop-blur-lg fixed top-0 left-0 w-full h-screen z-20 flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center space-y-8">
              <NavigationLinks onLinkClick={() => setIsMenuOpen(false)} />
            </ul>
            <motion.a
              href="#contact"
              onClick={(e) =>
                handleLinkClick(e, "contact", () => setIsMenuOpen(false))
              }
              className="mt-10 bg-zinc-900 text-white font-medium py-3 px-8 rounded-full hover:bg-zinc-800 transition-colors duration-300"
            >
              Order Now
            </motion.a>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* --- Hero Content --- */}
      <div className="container mx-auto flex flex-col lg:flex-row-reverse items-center justify-between gap-10 lg:gap-20 px-6 pt-24 md:pt-32 pb-16">
        <HeroImage
          imgUrl={
            heroData.imageUrl && `http://localhost:5001/${heroData.imageUrl}`
          }
        />
        <CallToAction title={heroData.title} subtitle={heroData.subtitle} />
      </div>
    </section>
  );
}
