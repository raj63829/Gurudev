"use client"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Wrench, Settings, Package, Cog, HardHat, Truck } from "lucide-react"

const services = [
  {
    icon: Wrench,
    title: "Track Dismantling & Assembling",
    description: "Expert excavator track dismantling and precision assembling services with professional equipment.",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/e3f74e0eb_Track_1.jpeg",
  },
  {
    icon: Settings,
    title: "Complete Track Repair",
    description: "Comprehensive track repair and maintenance services to restore your machinery to optimal condition.",
    image:"/D11-Chain-Pit-Viper-Chain-banner.webp",
  },
  {
    icon: Package,
    title: "New & Refurbished Tracks",
    description: "High-quality new and refurbished tracks available for all major excavator and poclain models.",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/50d87c275_Excavator-Track-Chain-Assembly-ITR-KMF-CH.jpg",
  },
  {
    icon: Cog,
    title: "Spare Parts Supply",
    description: "Complete inventory of pins, bushes, bolts, links, and rollers for all track systems.",
    image:
      "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/bcea48109_TRACK-CHAIN-REPLACEMENT-USES-TIPS-AND-COMMON-PROBLEMS.png",
  },
  {
    icon: HardHat,
    title: "On-Site Servicing",
    description: "Convenient on-site track servicing to minimize your equipment downtime and transportation costs.",
    image: "/Hydraulic-Chain-Press-Excavator-Crawler-Track-Pin-Chain-Dismantling-Machine-BV.jpg",
  },
  {
    icon: Truck,
    title: "Workshop Services",
    description: "State-of-the-art workshop facilities for comprehensive track repairs and quality testing.",
    image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=600&q=80",
  },
]

export default function ServicesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="py-32 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.span className="text-amber-400 font-bold text-sm uppercase tracking-widest inline-block px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/30">
            Our Services
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 mb-8 leading-tight">
            Expert Track Solutions for
            <motion.span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Heavy Equipment
            </motion.span>
          </h2>
          <p className="text-slate-300 max-w-3xl mx-auto text-lg leading-relaxed">
            We specialize in poclain and excavator track systems, offering complete solutions for all your heavy
            machinery needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -15, scale: 1.03 }}
              className="group relative bg-gradient-to-br from-slate-800/50 to-slate-900 rounded-3xl overflow-hidden border border-slate-700/50 hover:border-amber-500/60 transition-all duration-500 shadow-lg hover:shadow-2xl hover:shadow-amber-500/30"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-slate-800">
                <motion.img
                  whileHover={{ scale: 1.15, rotate: 2 }}
                  transition={{ duration: 0.6 }}
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"
                  animate={{ opacity: [0.6, 0.8, 0.6] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                />

                {/* Icon Badge */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="absolute bottom-5 left-5 p-4 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl shadow-2xl shadow-amber-500/50"
                >
                  <service.icon className="w-7 h-7 text-slate-950 font-bold" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-amber-400 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-slate-400 leading-relaxed text-base">{service.description}</p>
              </div>

              {/* Hover Glow */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                animate={{
                  background: [
                    "radial-gradient(circle at 0% 0%, transparent 0%, transparent 100%)",
                    "radial-gradient(circle at 100% 100%, transparent 0%, transparent 100%)",
                  ],
                }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-amber-500/10 to-transparent" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced Spare Parts Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 relative overflow-hidden rounded-3xl p-12 border border-amber-500/30 shadow-2xl shadow-amber-500/20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/15 via-amber-600/10 to-slate-900 -z-10" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">High-Quality Spare Parts</h3>
              <p className="text-slate-300 text-lg">Premium inventory of essential components</p>
            </div>
            <motion.div className="flex flex-wrap gap-4 justify-center md:justify-end">
              {["Pins", "Bushes", "Bolts", "Links", "Rollers"].map((part) => (
                <motion.span
                  key={part}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="px-6 py-3 bg-gradient-to-r from-amber-600/30 to-amber-500/30 text-amber-300 rounded-full text-sm font-semibold border border-amber-500/50 shadow-lg shadow-amber-500/20"
                >
                  {part}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
