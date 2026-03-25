"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  const { scrollY } = useScroll();

  // leve parallax
  const y = useTransform(scrollY, [0, 300], [0, 80]);

  return (
    <section className="relative overflow-hidden bg-[#050816] text-white">

      {/* GRID */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* GLOW */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-600/20 blur-[140px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 pt-40 pb-32 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl md:text-7xl font-semibold leading-tight"
          >
            Revenue
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Operating System
            </span>
          </motion.h1>

          <p className="mt-6 text-lg text-white/60 max-w-xl">
            Designed for businesses that want to scale faster, close more deals and operate with clarity.
          </p>

          <div className="mt-10 flex gap-4 flex-wrap">

            <Link href="https://lead-flow-crm-1c63.onrender.com" target="_blank">
              <button className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 font-medium shadow-lg shadow-blue-500/20 hover:opacity-90 transition">
                Get Access
              </button>
            </Link>

            <Link href="https://lead-flow-crm-1c63.onrender.com" target="_blank">
              <button className="px-8 py-4 rounded-xl border border-white/20 hover:bg-white/10 transition">
                See Live Demo
              </button>
            </Link>

          </div>

        </div>

        {/* RIGHT MOCKUP COM ANIMAÇÃO */}
        <motion.div
          style={{ y }}
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >

          {/* FLOAT ANIMATION */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >

            {/* SHADOW */}
            <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-3xl" />

            {/* CARD */}
            <div className="relative bg-[#0b1020] border border-white/10 rounded-2xl p-3 shadow-2xl">

              {/* TOP BAR */}
              <div className="flex gap-2 mb-3 px-2">
                <div className="w-3 h-3 bg-red-400 rounded-full" />
                <div className="w-3 h-3 bg-yellow-400 rounded-full" />
                <div className="w-3 h-3 bg-green-400 rounded-full" />
              </div>

              {/* IMAGE */}
              <div className="rounded-xl overflow-hidden">
                <Image
                  src="/crm-dashboard.png"
                  alt="CRM Preview"
                  width={1200}
                  height={800}
                  className="w-full h-auto object-contain"
                  priority
                />
              </div>

            </div>

          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}