"use client";

import { motion } from "framer-motion";

export default function Trusted() {
  const logos = [
    "Fintech",
    "Ecommerce",
    "Real Estate",
    "Agencies",
    "Startups",
  ];

  return (
    <section className="bg-[#050816] text-white py-20 border-t border-white/10 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-white/40 text-sm tracking-widest uppercase"
        >
          Trusted by teams across industries
        </motion.p>

        <div className="mt-10 flex flex-wrap justify-center gap-8 text-white/60">
          {logos.map((item, i) => (
            <div
              key={i}
              className="px-4 py-2 border border-white/10 rounded-lg text-sm"
            >
              {item}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}