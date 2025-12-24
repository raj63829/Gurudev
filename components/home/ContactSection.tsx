"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Phone,
  MapPin,
  User,
  Clock,
  Send,
  CheckCircle,
  MessageCircle,
} from "lucide-react"
import { toast } from "sonner"

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 99898 46382", "+91 96181 13710"],
    action: "tel:+919989846382",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    details: ["Chat with us on WhatsApp"],
    action: "https://wa.me/919989846382?text=Hello%20I%20visited%20your%20website",
  },
  {
    icon: MapPin,
    title: "Address",
    details: [
      "Plot No. 125, Block No. B0-7, 7th Road",
      "New Auto Nagar, Kanuru",
      "Vijayawada – 520007, Andhra Pradesh",
    ],
    action: "https://maps.app.goo.gl/EkfpGJaFSKkesvXq6",
  },
  {
    icon: User,
    title: "Contact Person",
    details: ["Ravi Sharma"],
  },
  {
    icon: Clock,
    title: "Working Hours",
    details: ["Mon - Sat: 8:00 AM - 7:00 PM", "Sunday: Emergency Only"],
  },
]

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
    toast.success("Thank you! We'll contact you soon.")

    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({ name: "", phone: "", email: "", message: "" })
    }, 3000)
  }

  return (
    <>
      {/* ================= CONTACT SECTION ================= */}
      <section
        id="contact"
        className="py-32 bg-gradient-to-b from-slate-950 to-slate-900 relative overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80"
            alt="Background"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/95 via-slate-900/85 to-slate-950/95" />
        </div>

        <div className="container mx-auto px-4 relative z-10" ref={ref}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <span className="text-amber-400 font-bold text-sm uppercase tracking-widest inline-block px-4 py-2 bg-amber-500/10 rounded-full border border-amber-500/30">
              Get in Touch
            </span>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-6 mb-8">
              Contact{" "}
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
                Gurudev Engineering
              </span>
            </h2>

            <p className="text-slate-300 max-w-3xl mx-auto text-lg">
              Ready to get your excavator back on track? Reach out to us for quality
              services and expert solutions.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.title}
                  href={info.action || "#"}
                  target={info.action?.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 8, y: -4 }}
                  className="flex gap-5 p-7 bg-slate-900/40 rounded-2xl border border-slate-700/50 hover:border-amber-500/50 cursor-pointer"
                >
                  <div className="p-4 bg-amber-500/10 rounded-xl">
                    <info.icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {info.title}
                    </h3>
                    {info.details.map((d, i) => (
                      <p key={i} className="text-slate-400 text-sm">
                        {d}
                      </p>
                    ))}
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 60 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-slate-900/40 rounded-3xl p-10 border border-slate-700/50"
            >
              <h3 className="text-3xl font-bold text-white mb-8">
                Send us a Message
              </h3>

              {isSubmitted ? (
                <div className="flex flex-col items-center py-16">
                  <div className="p-6 bg-green-500/20 rounded-full mb-6">
                    <CheckCircle className="w-14 h-14 text-green-400" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">
                    Message Sent!
                  </h4>
                  <p className="text-slate-400 mt-2">
                    We'll get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      placeholder="Your name"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                    <Input
                      placeholder="+91 XXXXX XXXXX"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>

                  <Input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />

                  <Textarea
                    rows={5}
                    placeholder="Tell us about your requirements..."
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-amber-400 to-amber-600"
                  >
                    {isSubmitting ? "Sending..." : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= MAP SECTION ================= */}
      <section className="py-24 bg-zinc">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              Visit Our Work Shop
            </h2>
            <p className="text-slate-400">
              Come visit us and see our expert team in action, delivering top-notch
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-xl"
          >
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10599.462547468664!2d80.70069354288968!3d16.50741093850099!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35fb49b5c1ac23%3A0x5f112be417c9a5cb!2sVRL%20Logistics%20Ltd.!5e1!3m2!1sen!2sin!4v1766557836523!5m2!1sen!2sin"
  width="100%"
  height="450"
  style={{ border: 0 }}
  loading="lazy"
  allowFullScreen
  referrerPolicy="no-referrer-when-downgrade"
  className="rounded-3xl grayscale hover:grayscale-0 transition-all duration-500 shadow-xl"
/>

          </motion.div>
        </div>
      </section>
    </>
  )
}
