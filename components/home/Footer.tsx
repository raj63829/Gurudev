"use client"

import { motion } from "framer-motion"
import { Phone, MapPin, ArrowUp, MessageCircle } from "lucide-react"
import Image from "next/image"

/* Explicit mapping: label → section id */
const footerLinks = [
  { label: "About Us", id: "about" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      {/* ================= FOOTER ================= */}
      <footer className="bg-slate-950 border-t border-slate-800/50 relative overflow-hidden">
        {/* Background Glow */}
        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            {/* BRAND */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-6">
                <motion.div whileHover={{ scale: 1.1 }} className="relative w-40 h-20">
                  <Image
                    src="/Gurudev_log.png"
                    alt="Gurudev Engineering Works"
                    fill
                    priority
                    className="object-contain"
                  />
                </motion.div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed">
                Reliable Track Repair Solutions for Heavy Machinery. Keeping your
                excavators moving with precision and expertise.
              </p>
            </motion.div>

            {/* QUICK LINKS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
              <ul className="space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.id}>
                    <motion.button
                      whileHover={{ x: 6 }}
                      onClick={() => scrollToSection(link.id)}
                      className="text-slate-400 hover:text-amber-400 transition-colors text-sm font-medium"
                    >
                      {link.label}
                    </motion.button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* CONTACT INFO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-white font-bold mb-6 text-lg">Contact Info</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-slate-400 text-sm">
                  <div className="p-2 bg-amber-500/10 rounded-lg">
                    <Phone className="w-4 h-4 text-amber-400" />
                  </div>
                  <a
                    href="tel:+919989846382"
                    className="hover:text-amber-400 transition-colors font-medium"
                  >
                    +91 99898 46382
                  </a>
                </li>

                <li className="flex items-start gap-3 text-slate-400 text-sm">
                  <div className="p-2 bg-amber-500/10 rounded-lg mt-1">
                    <MapPin className="w-4 h-4 text-amber-400" />
                  </div>
                  <span>Vijayawada, Andhra Pradesh</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* BOTTOM BAR */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-12 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-6"
          >
            <p className="text-slate-500 text-sm">
              © {currentYear} Gurudev Engineering Works. All rights reserved.
            </p>

            <p className="text-slate-500 text-sm">
              Expert Excavator Track Works You Can Trust
            </p>

            <motion.button
              whileHover={{ scale: 1.1, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={scrollToTop}
              className="p-3 bg-amber-500/10 hover:bg-amber-500/20 rounded-full transition-colors border border-amber-500/30"
            >
              <ArrowUp className="w-5 h-5 text-amber-400" />
            </motion.button>
          </motion.div>
        </div>
      </footer>

      {/* ================= FLOATING ACTION BUTTONS ================= */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        {/* WhatsApp */}
<motion.a
  href="https://wa.me/919989846382?text=Hello%20I%20visited%20your%20website"
  target="_blank"
  rel="noopener noreferrer"
  whileHover={{ scale: 1.1 }}
  whileTap={{ scale: 0.95 }}
  className="p-4 bg-green-500 rounded-full shadow-2xl flex items-center justify-center"
>
  <img
    src="/whatsapp-brands-solid-full.svg"
    alt="WhatsApp"
    className="w-6 h-6 invert"
  />
</motion.a>


        {/* Call */}
        <motion.a
          href="tel:+919989846382"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="p-4 bg-amber-500 rounded-full shadow-2xl"
        >
          <Phone className="w-6 h-6 text-slate-950" />
        </motion.a>
      </div>
    </>
  )
}
