import { motion } from "framer-motion";
import { Leaf, Factory, Truck, Package, Award, Users } from "lucide-react";

// --- Mock Data (to make the component runnable) ---
// In your actual app, this will come from your useStore hook.
const useStore = () => ({
  state: {
    aboutData: {
      subtitle: "Our Journey",
      title: "From Farm to Your Family",
      description:
        "We started with a simple mission: to bring the purest, freshest milk from local farms directly to your table. Follow our journey of quality, care, and commitment.",
      journey: [
        {
          icon: "Leaf",
          title: "Ethical Sourcing",
          desc: "Partnering with local farmers who share our values of animal welfare and sustainable practices.",
        },
        {
          icon: "Factory",
          title: "State-of-the-Art Processing",
          desc: "Utilizing the latest technology to ensure milk is pasteurized and bottled with maximum safety and freshness.",
        },
        {
          icon: "Truck",
          title: "Cold Chain Logistics",
          desc: "Maintaining the perfect temperature from our facility to your doorstep, guaranteeing freshness every time.",
        },
        {
          icon: "Package",
          title: "Eco-Friendly Packaging",
          desc: "Using recyclable and sustainable materials to minimize our environmental impact.",
        },
        {
          icon: "Award",
          title: "Quality Recognition",
          desc: "Awarded for our commitment to purity, taste, and exceptional quality standards in the industry.",
        },
        {
          icon: "Users",
          title: "Happy Customers",
          desc: "Serving thousands of happy families who trust us for their daily dose of freshness and nutrition.",
        },
      ],
    },
  },
});

// Icon mapping from string to component
const iconComponents = {
  Leaf,
  Factory,
  Truck,
  Package,
  Award,
  Users,
  Default: Leaf, // Fallback icon
};

// --- Main AboutUs Component ---

export default function AboutUs() {
  const { state } = useStore();
  const aboutData = state?.aboutData || {};
  const journey = aboutData?.journey || [];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="about" className="relative bg-white py-24 sm:py-32">
      <div className="container mx-auto px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-lg font-semibold text-emerald-600 mb-3 uppercase tracking-wider"
        >
          {aboutData.subtitle}
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tighter mb-6"
        >
          {aboutData.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto text-lg text-zinc-600 mb-20 leading-relaxed"
        >
          {aboutData.description}
        </motion.p>
      </div>

      {/* --- Vertical Timeline --- */}
      <div className="container mx-auto px-6">
        <div className="relative">
          {/* The vertical line */}
          <div
            className="absolute left-1/2 top-0 h-full w-0.5 bg-green-200 hidden md:block"
            aria-hidden="true"
          ></div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-12 md:space-y-0"
          >
            {journey?.map((step, idx) => {
              const Icon = iconComponents[step.icon] || iconComponents.Default;
              const isOdd = idx % 2 !== 0;

              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className={`md:flex items-center w-full ${
                    isOdd ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="md:w-1/2"></div> {/* Spacer */}
                  <div className="md:w-1/2 md:pl-8 lg:pl-16 relative">
                    {/* Circle on the timeline */}
                    <div className="absolute left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 top-1/2 -translate-y-1/2 md:-top-3 md:transform-none">
                      <div className="hidden md:flex absolute -left-8 top-1/2 -translate-y-1/2 w-8 h-0.5 bg-green-200"></div>
                      <div className="bg-white border-2 border-emerald-500 w-6 h-6 rounded-full flex items-center justify-center">
                        <div className="bg-emerald-500 w-3 h-3 rounded-full"></div>
                      </div>
                    </div>

                    {/* Content Card */}
                    <div className="bg-zinc-50/80 backdrop-blur-sm rounded-xl p-6 text-left border border-zinc-200/80 transition-all duration-300 hover:shadow-lg hover:border-zinc-300">
                      <div className="mb-4 inline-flex items-center justify-center p-3 bg-emerald-100 rounded-full">
                        <Icon className="w-6 h-6 text-emerald-600" />
                      </div>
                      <h4 className="text-xl font-semibold text-zinc-900 mb-2">
                        {step.title}
                      </h4>
                      <p className="text-zinc-600">{step.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
