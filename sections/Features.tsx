"use client";

import { motion } from "framer-motion";
import { BarChart3, Users, Zap } from "lucide-react";

export default function Features() {
  const items = [
    {
      icon: <Users size={30} />,
      title: "Lead Pipeline",
      desc: "Visualize and manage your entire sales pipeline in real-time.",
    },
    {
      icon: <BarChart3 size={30} />,
      title: "Revenue Analytics",
      desc: "Track performance, conversion rates and revenue growth.",
    },
    {
      icon: <Zap size={30} />,
      title: "Automation",
      desc: "Automate repetitive tasks and focus on closing deals.",
    },
  ];

  return (
   <section id="features" className="bg-[#050816] text-white py-28 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-20">
          <h2 className="text-4xl font-semibold">
            Built for performance
          </h2>
          <p className="text-white/60 mt-4">
            Everything you need to scale your sales operation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl hover:border-white/20 transition"
            >
              <div className="mb-4 text-blue-400">{item.icon}</div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-white/60 mt-2">{item.desc}</p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}