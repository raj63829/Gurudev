"use client"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Users, Award, Clock, IndianRupee, ThumbsUp, Zap } from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Skilled Technicians",
    description: "Experienced and trained professionals who understand heavy equipment inside out.",
  },
  {
    icon: Award,
    title: "Quality Workmanship",
    description: "Durable parts and precision work that stands the test of time and tough conditions.",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Quick service delivery to minimize your equipment downtime and maximize productivity.",
  },
  {
    icon: IndianRupee,
    title: "Affordable Pricing",
    description: "Transparent and competitive pricing with no hidden costs or surprise charges.",
  },
  {
    icon: ThumbsUp,
    title: "Trusted by Professionals",
    description: "Relied upon by construction and infrastructure professionals across the region.",
  },
  {
    icon: Zap,
    title: "Operational Efficiency",
    description: "Solutions designed to ensure your machinery runs at peak performance always.",
  },
]

export default function WhyChooseSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="py-32 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      <motion.div
        animate={{ rotate: -360, y: [0, 30, 0] }}
        transition={{ duration: 30, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className="absolute top-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ rotate: 360, y: [0, -30, 0] }}
        transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.span className="text-amber-400 font-bold text-sm uppercase tracking-widest inline-block px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/30">
              Why Choose Us
            </motion.span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 mb-8 leading-tight">
              Powering Construction with
              <motion.span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
                Precision Engineering
              </motion.span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-10">
              We understand the importance of minimizing downtime and ensuring operational efficiency on every project.
              Our commitment to quality and customer satisfaction sets us apart.
            </p>

            {/* Enhanced CTA */}
            <motion.div
              whileHover={{ scale: 1.05, x: 10 }}
              className="flex items-center gap-4 px-6 py-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-2xl border border-green-500/50 shadow-lg shadow-green-500/20"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="w-4 h-4 bg-green-500 rounded-full shadow-lg shadow-green-500"
              />
              <span className="text-white font-semibold">Available 24/7 for Emergencies</span>
            </motion.div>
          </motion.div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="group p-7 bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 hover:border-amber-500/50 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-amber-500/20"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="p-4 bg-gradient-to-br from-amber-500/20 to-amber-600/10 rounded-xl w-fit mb-5 group-hover:bg-amber-500/30 transition-colors"
                >
                  <feature.icon className="w-7 h-7 text-amber-400" />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
