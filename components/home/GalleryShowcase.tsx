"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

const galleryImages = [
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/e3f74e0eb_Track_1.jpeg",
    title: "Professional Track Assembly",
    category: "On-Site Work",
    description: "State-of-the-art track assembly performed by our expert technicians",
  },
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/e6c8ea310_Track_2.jpg",
    title: "Track Repair in Progress",
    category: "Workshop Service",
    description: "High-precision repair work in our fully equipped workshop facility",
  },
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/50d87c275_Excavator-Track-Chain-Assembly-ITR-KMF-CH.jpg",
    title: "Complete Track Assembly",
    category: "New Installation",
    description: "Professional installation of premium track components",
  },
  {
    url: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/694abbca9cb4f430f4ed6abe/bcea48109_TRACK-CHAIN-REPLACEMENT-USES-TIPS-AND-COMMON-PROBLEMS.png",
    title: "Track Chain Components",
    category: "Spare Parts",
    description: "Comprehensive range of quality spare parts available",
  },
  {
  url: "/hydraulic-press-machine.webp",
  title: "Track Chain Components",
  category: "Spare Parts",
  description: "Comprehensive range of quality spare parts available",
},
{
  url: "/disassembling-mould.webp",
  title: "Track Chain Components",
  category: "Spare Parts",
  description: "Comprehensive range of quality spare parts available",
},
]

export default function GalleryShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedIndex, setSelectedIndex] = useState(0)

  const handlePrevious = () => {
    const currentIndex = galleryImages.findIndex((img) => img.url === selectedImage?.url)
    const previousIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1
    setSelectedIndex(previousIndex)
    setSelectedImage(galleryImages[previousIndex])
  }

  const handleNext = () => {
    const currentIndex = galleryImages.findIndex((img) => img.url === selectedImage?.url)
    const nextIndex = currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1
    setSelectedIndex(nextIndex)
    setSelectedImage(galleryImages[nextIndex])
  }

  return (
    <>
      <section
        id="gallery"
        className="py-24 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse" />
          <div
            className="absolute bottom-1/4 -right-32 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: "1.5s" }}
          />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `radial-gradient(circle at 20% 50%, rgba(217, 119, 6, 0.05) 0%, transparent 50%),
                                          radial-gradient(circle at 80% 80%, rgba(217, 119, 6, 0.05) 0%, transparent 50%)`,
            }}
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
              <span className="text-amber-500 font-semibold text-sm uppercase tracking-widest">
                Showcasing Excellence
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 mb-6 leading-tight">
              Portfolio of
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
                {" "}
                Professional Work
              </span>
            </h2>
            <p className="text-slate-400 max-w-3xl mx-auto text-lg leading-relaxed">
              Explore our gallery of professional track repair work and quality spare parts installations from across
              the industry.
            </p>
          </motion.div>

          {/* Gallery Grid with Staggered Animation */}
          <div className="grid md:grid-cols-2 gap-8">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.url}
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => {
                  setSelectedImage(image)
                  setSelectedIndex(index)
                }}
                className="group relative rounded-2xl overflow-hidden cursor-pointer h-96 bg-slate-900 shadow-2xl hover:shadow-amber-500/20"
              >
                <img
                  src={image.url || "/placeholder.svg"}
                  alt={image.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-120"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-70 group-hover:opacity-90 transition-all duration-300" />

                {/* Content with Animation */}
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 p-6"
                >
                  <motion.span
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1 }}
                    className="inline-block px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-xs font-bold rounded-full mb-3 shadow-lg"
                  >
                    {image.category}
                  </motion.span>
                  <h3 className="text-2xl font-bold text-white mb-1">{image.title}</h3>
                  <p className="text-slate-300 text-sm">{image.description}</p>
                </motion.div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              </motion.div>
            ))}
          </div>

          {/* View All CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="text-slate-400 mb-4">Impressed? We have more in our portfolio</p>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-xl flex items-center justify-center p-4"
          >
            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-full transition-all duration-300 shadow-lg z-20"
            >
              <X className="w-6 h-6 text-white" />
            </motion.button>

            {/* Navigation Buttons */}
            <motion.button
              whileHover={{ scale: 1.1, x: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation()
                handlePrevious()
              }}
              className="absolute left-6 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-full transition-all duration-300 shadow-lg"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1, x: 5 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation()
                handleNext()
              }}
              className="absolute right-6 p-3 bg-slate-800/80 hover:bg-slate-700 rounded-full transition-all duration-300 shadow-lg"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </motion.button>

            {/* Image Counter */}
            <div className="absolute top-6 left-1/2 transform -translate-x-1/2 px-4 py-2 bg-slate-800/80 rounded-full">
              <span className="text-white text-sm font-semibold">
                {selectedIndex + 1} / {galleryImages.length}
              </span>
            </div>

            {/* Main Image with Animation */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-5xl w-full"
            >
              <img
                src={selectedImage.url || "/placeholder.svg"}
                alt={selectedImage.title}
                className="w-full h-auto rounded-2xl shadow-2xl"
              />
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-center"
              >
                <span className="inline-block px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 text-sm font-bold rounded-full mb-3">
                  {selectedImage.category}
                </span>
                <h3 className="text-3xl font-bold text-white mb-2">{selectedImage.title}</h3>
                <p className="text-slate-300 text-lg max-w-2xl mx-auto">{selectedImage.description}</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
