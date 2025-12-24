"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { CheckCircle2, Zap } from "lucide-react"

const brands = [
  {
    name: "TATA Hitachi",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/9dad2a4c7_TATAHitachi.jpg",
  },
  {
    name: "L&T",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/b2b451061_LT.jpg",
  },
  {
    name: "Komatsu",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/bc76b7c5e_Komatsu.jpg",
  },
  {
    name: "D65 Models",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/0483c2686_D65Models.jpg",
  },
]

export default function BrandsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-24 md:py-32 bg-slate-950 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950 opacity-50 -z-10" />
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 md:w-96 h-80 md:h-96 bg-amber-500/5 rounded-full blur-3xl -z-10"
      />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="text-amber-400 font-bold text-sm uppercase tracking-widest inline-block px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/30">
            Brands We Service
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 mb-6">
            Experienced with Leading
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Equipment Brands
            </span>
          </h2>

          <p className="text-slate-300 max-w-3xl mx-auto text-base md:text-lg">
            Our technicians are trained and experienced in working with all major
            heavy equipment manufacturers.
          </p>
        </motion.div>

        {/* Brands Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {brands.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="md:hover:-translate-y-3 transition-transform"
            >
              <div className="relative h-full bg-gradient-to-br from-slate-800/50 to-slate-900 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-amber-500/60 transition-all duration-500 shadow-xl hover:shadow-amber-500/30 flex flex-col">
                
                {/* Image */}
                <div className="relative h-48 sm:h-56 md:h-64 lg:h-72 overflow-hidden bg-slate-800">
                  <motion.img
                    whileHover={{ scale: 1.12 }}
                    transition={{ duration: 0.5 }}
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                  {/* Certified Badge */}
                  <div className="absolute top-4 right-4 p-3 bg-gradient-to-br from-green-400 to-green-600 rounded-full shadow-lg">
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Brand Info */}
                <div className="p-6 text-center flex-1 flex flex-col justify-center">
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 hover:text-amber-400 transition-colors">
                    {brand.name}
                  </h3>

                  <motion.div
                    className="flex items-center justify-center gap-2 text-slate-400 text-sm"
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Zap className="w-4 h-4 text-amber-400" />
                    <span>Certified Partner</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer Text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-slate-500 mt-14 md:mt-16 text-base md:text-lg"
        >
          And many more excavator and poclain models from various manufacturers
        </motion.p>
      </div>
    </section>
  )
}
