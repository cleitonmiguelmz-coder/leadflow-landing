"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="bg-[#050816] text-white py-28">
      <div className="max-w-5xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-semibold"
        >
          Built for modern businesses
        </motion.h2>

        <p className="mt-6 text-white/60 text-lg leading-relaxed">
          LeadFlow was created to solve a simple problem: businesses lose revenue
          because they don’t manage leads properly. We built a clean, powerful CRM
          system designed to help teams stay organized, move faster and close more deals.
        </p>

      </div>
    </section>
  );
}