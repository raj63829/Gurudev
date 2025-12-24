"use client"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Quote, Star } from "lucide-react"

export default function FounderSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-32 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/2 w-full h-full bg-gradient-to-br from-amber-500/20 to-transparent" />
      </div>
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className="absolute -top-20 -right-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span className="text-amber-400 font-bold text-sm uppercase tracking-widest inline-block px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/30">
            Leadership
          </motion.span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 mb-2 leading-tight">
            Meet Our
            <motion.span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
              Founder
            </motion.span>
          </h2>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ y: -10 }}
            className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-slate-700/50 hover:border-amber-500/50 transition-all duration-500 shadow-2xl hover:shadow-2xl hover:shadow-amber-500/20"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Founder Photo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative p-12"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="absolute -inset-8 bg-gradient-to-r from-amber-500/30 via-amber-600/20 to-transparent rounded-full blur-3xl"
                />
                <motion.img
                  whileHover={{ scale: 1.08, rotate: 2 }}
                  transition={{ duration: 0.4 }}
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/9ba3af064_Founder_Ravi_sharma.png"
                  alt="Ravi Sharma - Founder"
                  className="relative rounded-3xl w-full max-w-sm mx-auto shadow-2xl border-4 border-slate-700 hover:border-amber-500 transition-colors"
                />
                <div className="absolute top-8 right-8 flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ delay: i * 0.1, duration: 2, repeat: Number.POSITIVE_INFINITY }}
                    >
                      <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Content */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="p-12"
              >
                <div className="mb-8">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <Quote className="w-16 h-16 text-amber-500 mb-6 opacity-60" />
                  </motion.div>
                  <p className="text-slate-200 text-xl leading-relaxed mb-8 italic font-light">
                    "Our commitment is to keep your heavy machinery running at peak performance. With years of hands-on
                    experience, we understand the critical importance of minimizing downtime and delivering quality
                    workmanship that stands the test of time."
                  </p>
                </div>

                <motion.div
                  className="border-t border-slate-700/50 pt-8"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.6 }}
                >
                  <h3 className="text-3xl font-bold text-white mb-2">Ravi Sharma</h3>
                  <motion.p
                    className="text-amber-400 font-semibold mb-4 text-lg"
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                  >
                    Founder & Managing Director
                  </motion.p>
                  <p className="text-slate-400 leading-relaxed">
                    Leading Gurudev Engineering Works with a vision to provide reliable, cost-effective track repair
                    solutions to construction and infrastructure professionals across the region.
                  </p>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
