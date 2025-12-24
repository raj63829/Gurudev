"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const navigation = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
]

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("Home")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)

      navigation.forEach((item) => {
        const section = document.querySelector(item.href)
        if (section) {
          const rect = section.getBoundingClientRect()
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(item.name)
          }
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`sticky top-0 z-50 h-20 transition-all duration-300 border-b border-white/5
        ${
          isScrolled
            ? "bg-[rgba(9,9,11,0.85)] backdrop-blur-xl shadow-lg shadow-black/30"
            : "bg-[rgba(9,9,11,0.65)] backdrop-blur-md"
        }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-full">
        <div className="flex items-center justify-between h-full">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-18 h-17 transition-transform duration-300 group-hover:scale-110">
              <Image
                src="/Gurudev_log.png"
                alt="Gurudev Engineering Works"
                fill
                priority
                className="object-contain"
              />
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => {
              const isActive = activeSection === item.name

              return (
<button
  key={item.name}
  onClick={() => scrollToSection(item.href)}
  className={`relative font-medium transition-colors group
    ${
      isActive
        ? "text-amber-400"
        : "text-white hover:text-amber-400"
    }`}
>
  {item.name}

<span
  className={`absolute -bottom-1 left-0 h-0.5 bg-amber-400 transition-all duration-300
    ${
      isActive
        ? "w-full group-hover:scale-x-110 origin-left"
        : "w-0 group-hover:w-full"
    }`}
/>

</button>
              )
            })}
          </div>

          {/* CTA */}
          <div className="hidden lg:block">
            <a href="tel:+919989846382">
              <Button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 px-6 rounded-xl shadow-lg shadow-amber-500/30">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </a>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-zinc-300 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-zinc-900 border-t border-zinc-800"
          >
            <div className="px-6 py-4 space-y-2">
              {navigation.map((item) => {
                const isActive = activeSection === item.name

                return (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className={`block w-full text-left py-3 px-4 rounded-lg font-medium transition-colors
                      ${
                        isActive
                          ? "bg-amber-500/10 text-amber-400"
                          : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
                      }`}
                  >
                    {item.name}
                  </button>
                )
              })}

              <a href="tel:+919989846382" className="block pt-2">
                <Button className="w-full bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 rounded-xl">
                  Call Now
                </Button>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
