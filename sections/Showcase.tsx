"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Showcase() {
  const items = [
    {
      src: "/crm-dashboard.png",
      title: "Revenue dashboard",
      desc: "Track leads, active deals, conversion rate and revenue in one clean workspace.",
    },
    {
      src: "/crm-leads.png",
      title: "Lead management",
      desc: "Search, filter and manage your pipeline with a focused table built for speed.",
    },
    {
      src: "/crm-settings.png",
      title: "Workspace settings",
      desc: "Manage account, subscription and usage inside a secure admin environment.",
    },
    {
      src: "/crm-login.png",
      title: "Clean authentication",
      desc: "Modern login flow with a polished interface designed for trust and simplicity.",
    },
  ];

  return (
    <section className="relative bg-[#050816] text-white py-32">

      {/* GLOW BACKGROUND */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-blue-600/20 blur-[140px] rounded-full" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-semibold tracking-tight"
          >
            See LeadFlow in action
          </motion.h2>

          <p className="text-white/60 mt-4 text-lg">
            A modern CRM experience built to help teams stay organized,
            move faster and close more deals.
          </p>
        </div>

        {/* GRID */}
        <div className="mt-20 grid md:grid-cols-2 gap-10">

          {items.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-[28px] border border-white/10 bg-gradient-to-b from-white/5 to-white/0 backdrop-blur-xl overflow-hidden hover:border-white/20 transition"
            >

              {/* FAKE MACBAR */}
              <div className="flex items-center gap-2 px-4 py-3 bg-white/5 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
              </div>

              {/* IMAGE */}
              <div className="p-4 bg-[#0b1020]">
                <div className="rounded-xl overflow-hidden bg-black">
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={1200}
                    height={800}
                    className="w-full h-auto object-contain group-hover:scale-[1.02] transition duration-500"
                  />
                </div>
              </div>

              {/* TEXT */}
              <div className="p-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-white/60 mt-2 leading-7">
                  {item.desc}
                </p>
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}