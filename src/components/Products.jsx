import { motion } from "framer-motion";
import { ShoppingCart, ArrowRight } from "lucide-react";
// import { useStore } from "../store/context"; // Assuming useStore is in this path

// --- Mock Data (to make the component runnable) ---
const useStore = () => ({
  state: {
    products: [
      {
        id: 1,
        name: "Fresh Whole Milk",
        description: "Pure, creamy, and full of natural goodness.",
        images: ["/placeholder.png"],
      },
      {
        id: 2,
        name: "Artisanal Cheese",
        description:
          "Aged to perfection, our cheddar cheese is sharp and tangy.",
        images: ["/placeholder.png"],
      },
      {
        id: 3,
        name: "Greek Yogurt",
        description: "Thick, creamy, and packed with protein. A healthy treat.",
        images: ["/placeholder.png"],
      },
      {
        id: 4,
        name: "Sweet Cream Butter",
        description: "Rich and flavorful, ideal for baking or spreading.",
        images: ["/placeholder.png"],
      },
    ],
  },
});

// --- NEW Re-designed Product Card Component ---
const ProductCard = ({ product, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true }}
    className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl group"
  >
    {/* Background Image */}
    <img
      src={`https://placehold.co/400x500/F0FDF4/16A34A?text=${product.name.replace(
        " ",
        "+"
      )}`}
      alt={`An image of our fresh ${product.name}`}
      className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
    />

    {/* Gradient Overlay for Text Readability */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

    {/* Content that slides up on hover */}
    <div className="absolute inset-0 p-6 flex flex-col justify-end">
      <h3 className="text-2xl font-bold text-white tracking-tight">
        {product.name}
      </h3>
      {/* Description and button are hidden initially and appear on hover */}
      <div className="transition-all duration-300 ease-in-out opacity-0 group-hover:opacity-100 max-h-0 group-hover:max-h-40 mt-0 group-hover:mt-4">
        <p className="text-white/80 text-sm leading-relaxed mb-4">
          {product.description}
        </p>
        <button
          type="button"
          className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white text-zinc-800 font-semibold rounded-lg hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black/50 focus:ring-white transition-colors duration-300"
        >
          <ShoppingCart className="w-5 h-5" />
          Add to Cart
        </button>
      </div>
    </div>
  </motion.div>
);

// --- Main Products Section Component ---
export default function ProductsSection() {
  const { state } = useStore();
  const products = state?.products || [];

  return (
    <section
      id="products"
      className="bg-white py-24 sm:py-32" // Switched to a crisp white background
    >
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-lg font-semibold text-emerald-600 mb-3 uppercase tracking-wider"
          >
            Farm Fresh Goodness
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl font-extrabold text-zinc-900 tracking-tighter"
          >
            Our Featured Products
          </motion.h2>
        </div>

        {/* Products Grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Final call to action */}
        <div className="mt-20 text-center">
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 bg-zinc-900 text-white font-semibold py-4 px-8 rounded-full shadow-lg hover:bg-zinc-800 transition-all duration-300 ease-in-out group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore All Products
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
