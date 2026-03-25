"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function CTA() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleWhatsApp = () => {
    const message = `Hello, I'm interested in LeadFlow CRM.%0AEmail: ${email}%0APhone: ${phone}`;
    const whatsappUrl = `https://wa.me/258856669284?text=${message}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <>
      <section
        id="contact"
        className="relative bg-[#050816] text-white py-28 text-center scroll-mt-24"
      >
        {/* GLOW */}
        <div className="absolute inset-0 flex justify-center pointer-events-none">
          <div className="w-[500px] h-[500px] bg-blue-600/20 blur-[120px] rounded-full" />
        </div>

        <div className="relative max-w-4xl mx-auto px-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-semibold"
          >
            Stop losing leads.
            <br />
            Start generating revenue.
          </motion.h2>

          <p className="mt-6 text-white/60">
            Experience the system that transforms your sales pipeline into profit.
          </p>

          <div className="mt-12 flex justify-center gap-4 flex-wrap">
            <Link href="https://lead-flow-crm-1c63.onrender.com" target="_blank">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl font-medium shadow-lg shadow-blue-500/20 hover:opacity-90 transition">
                See Live Demo
              </button>
            </Link>

            <button
              onClick={() => setOpen(true)}
              className="px-8 py-4 border border-white/20 rounded-xl hover:bg-white/10 transition"
            >
              Contact
            </button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md px-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b1020] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-white">Contact us</h3>
                  <p className="mt-2 text-sm text-white/60">
                    Leave your details and continue on WhatsApp.
                  </p>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  className="text-white/50 hover:text-white transition text-xl"
                >
                  ×
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-cyan-400"
                />

                <input
                  type="text"
                  placeholder="Your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none focus:border-cyan-400"
                />

                <button
                  onClick={handleWhatsApp}
                  className="mt-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-4 font-medium text-white hover:opacity-90 transition"
                >
                  Confirm and open WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}