"use client"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Shield, Clock, Award, Users } from "lucide-react"

const stats = [
  { icon: Clock, value: "35+", label: "Years Experience" },
  { icon: Users, value: "500+", label: "Happy Clients" },
  { icon: Award, value: "1000+", label: "Projects Completed" },
  { icon: Shield, value: "100%", label: "Quality Assured" },
]

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-32 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10" />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="relative rounded-3xl overflow-hidden group shadow-2xl">
              <motion.img
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.5 }}
                src="https://itmmining.com.au/wp-content/uploads/2022/07/Track-Chain-Reseals-Repairs.jpg"
                alt="Excavator Track Repair"
                className="w-full h-[550px] object-cover"
              />
              <motion.div
                animate={{ opacity: [0.4, 0.6, 0.4] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"
              />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              whileHover={{ scale: 1.15, rotate: 8 }}
              className="absolute -bottom-8 -right-8 bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 p-8 rounded-3xl shadow-2xl shadow-amber-500/60 border-4 border-slate-900"
            >
              <p className="text-5xl font-black">35+</p>
              <p className="text-sm font-bold mt-1">Years of Excellence</p>
            </motion.div>

            {/* Secondary Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.08, rotate: -5 }}
              className="absolute -left-12 top-1/2 -translate-y-1/2 w-40 h-40 rounded-2xl overflow-hidden border-4 border-slate-900 shadow-2xl hidden lg:block bg-slate-800"
            >
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/50d87c275_Excavator-Track-Chain-Assembly-ITR-KMF-CH.jpg"
                alt="Track Assembly"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <motion.span className="text-amber-400 font-bold text-sm uppercase tracking-widest inline-block px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/30">
              About Us
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 mb-8 leading-tight">
              Excavator Track Specialists You Can
              <motion.span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
                Trust
              </motion.span>
            </h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-slate-300 text-lg leading-relaxed mb-6"
            >
              <strong className="text-white">Gurudev Engineering Works</strong> is a trusted engineering service
              provider specializing in excavator and heavy equipment track repair, maintenance, and spare parts.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="text-slate-400 leading-relaxed mb-10 text-lg"
            >
              With years of hands-on industry experience, we deliver reliable, cost-effective, and timely solutions to
              keep your machinery running at peak performance. We handle all types of track repairing works with
              precision and safety.
            </motion.p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.08, y: -8 }}
                  className="flex items-center gap-4 p-5 bg-gradient-to-br from-slate-800/50 to-slate-900/30 rounded-2xl border border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 shadow-lg hover:shadow-amber-500/20"
                >
                  <div className="p-3 bg-gradient-to-br from-amber-500/20 to-amber-600/10 rounded-lg">
                    <stat.icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-2xl md:text-3xl font-black text-white">{stat.value}</p>
                    <p className="text-xs md:text-sm text-slate-400">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
