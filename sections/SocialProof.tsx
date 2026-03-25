"use client";

import { motion } from "framer-motion";

export default function SocialProof() {
  const stats = [
    { value: "+32%", label: "Conversion increase" },
    { value: "2.5x", label: "Faster deal closing" },
    { value: "+120", label: "Businesses using" },
  ];

  return (
    <section className="bg-[#050816] text-white py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-3xl font-semibold"
        >
          Built for results
        </motion.h2>

        <div className="mt-12 grid md:grid-cols-3 gap-10">
          {stats.map((item, i) => (
            <div key={i}>
              <p className="text-4xl font-bold text-blue-400">
                {item.value}
              </p>
              <p className="text-white/60 mt-2">{item.label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}