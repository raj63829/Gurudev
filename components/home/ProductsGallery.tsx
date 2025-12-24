"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { ZoomIn } from "lucide-react"

const products = [
  {
    name: "Track Chain Assembly",
    category: "Complete Assembly",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/edf5b1238_pr-TRACK-CHAIN.jpg",
    description: "Heavy-duty track chain for excavators",
    specs: "Premium grade steel",
  },
  {
    name: "Master Shoe",
    category: "Track Shoes",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/88aa9ed02_pr-MASTER-SHOE.jpg",
    description: "Durable master track shoes",
    specs: "Reinforced design",
  },
  {
    name: "Front Idler",
    category: "Idlers",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/9b43ede6b_pr-FRONT-IDLER.jpg",
    description: "Precision front idler assembly",
    specs: "Precision engineered",
  },
  {
    name: "Sprocket Segments",
    category: "Sprockets",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/9d34d2676_pr-SEGMENTS.jpg",
    description: "High-quality sprocket segments",
    specs: "OEM compatible",
  },
]

const categories = ["All", "Complete Assembly", "Track Shoes", "Idlers", "Sprockets"]

export default function ProductsGallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProducts =
    selectedCategory === "All" ? products : products.filter((p) => p.category === selectedCategory)

  return (
    <section
      id="products"
      className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-gradient-to-r from-amber-500/20 to-amber-400/20 border border-amber-500/30 rounded-full mb-4">
            <span className="text-amber-500 font-semibold text-sm uppercase tracking-widest">Premium Inventory</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 mb-6 leading-tight">
            High-Quality
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              {" "}
              Spare Parts
            </span>
          </h2>
          <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
            Browse our extensive inventory of premium excavator and poclain track components engineered for maximum
            durability and performance.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/50"
                  : "bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:border-amber-500/50 hover:text-amber-500"
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid with Animation */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.name}
              layout
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15 }}
              className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-slate-700/50 hover:border-amber-500/50 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-amber-500/20"
            >
              {/* Product Image Container */}
              <div className="relative h-72 overflow-hidden bg-white/5">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-120"
                  whileHover={{ rotate: [0, -2, 2, 0] }}
                />
                {/* Premium Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-6">
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl text-slate-950 shadow-lg hover:shadow-amber-500/50"
                  >
                    <ZoomIn className="w-6 h-6" />
                  </motion.button>
                </div>

                {/* Category Badge */}
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-bold rounded-full shadow-lg"
                >
                  {product.category}
                </motion.div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-500 transition-colors">
                  {product.name}
                </h3>
                <p className="text-slate-400 text-sm mb-3">{product.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-amber-500 font-semibold">{product.specs}</span>
                  <motion.div whileHover={{ x: 5 }} className="text-amber-500">
                    →
                  </motion.div>
                </div>
              </div>

              {/* Animated Border Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/10 to-transparent" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-20 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 bg-gradient-to-r from-amber-500/10 via-slate-800/50 to-amber-500/10 backdrop-blur-sm rounded-2xl border border-amber-500/20 shadow-xl">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-2">Need a Specific Part?</h3>
              <p className="text-slate-400">Our team is ready to help with availability and custom orders</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(217, 119, 6, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              className="px-10 py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold rounded-full transition-all duration-300 shadow-lg whitespace-nowrap"
            >
              Contact Us
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(20px); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
            `}</style>
    </section>
  )
}
