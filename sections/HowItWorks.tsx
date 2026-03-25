"use client";

import { motion } from "framer-motion";

export default function HowItWorks() {
  const steps = [
    {
      title: "Capture Leads",
      desc: "Collect leads from your website, campaigns and funnels.",
    },
    {
      title: "Manage Pipeline",
      desc: "Organize deals and track progress in a visual pipeline.",
    },
    {
      title: "Close Deals",
      desc: "Convert leads into paying customers with structured workflows.",
    },
  ];

  return (
   <section id="how" className="... scroll-mt-24">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-semibold">
          How it works
        </h2>

        <p className="text-white/60 mt-4">
          A simple process that turns leads into revenue.
        </p>

        <div className="mt-16 grid md:grid-cols-3 gap-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-2xl border border-white/10 bg-white/5"
            >
              <div className="text-blue-400 text-2xl font-bold mb-4">
                {i + 1}
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="text-white/60 mt-2">{step.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}