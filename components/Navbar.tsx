"use client";

import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">

      {/* BACKDROP */}
      <div className="absolute inset-0 bg-[#050816]/70 backdrop-blur-xl border-b border-white/10" />

      <div className="relative max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="LeadFlow"
            width={140}
            height={40}
          />
        </Link>

        {/* LINKS */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-white/60">
          <a href="#features" className="hover:text-white transition">
            Features
          </a>
          <a href="#how" className="hover:text-white transition">
            How it works
          </a>
          <a href="#contact" className="hover:text-white transition">
            Contact
          </a>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">

          <Link href="https://lead-flow-crm-1c63.onrender.com" target="_blank">
            <button className="px-4 py-2 text-sm rounded-lg border border-white/20 text-white/80 hover:bg-white/10 transition">
              Login
            </button>
          </Link>

          <Link href="https://lead-flow-crm-1c63.onrender.com" target="_blank">
            <button className="px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-medium hover:opacity-90 transition">
              Get Access
            </button>
          </Link>

        </div>

      </div>
    </header>
  );
}