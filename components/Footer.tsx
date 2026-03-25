"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050816] text-white border-t border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* BRAND */}
          <div>
            <h3 className="text-xl font-semibold">LeadFlow</h3>
            <p className="text-white/60 mt-4 max-w-sm">
              A modern CRM designed to help businesses capture, manage and
              convert leads into real revenue.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="font-medium mb-4 text-white/80">Product</h4>
            <ul className="space-y-3 text-white/60 text-sm">
              <li><a href="#features" className="hover:text-white">Features</a></li>
              <li><a href="#how" className="hover:text-white">How it works</a></li>
              <li><a href="#demo" className="hover:text-white">Demo</a></li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-medium mb-4 text-white/80">Get started</h4>
            <p className="text-white/60 text-sm mb-4">
              Access the CRM and start managing your leads today.
            </p>

            <Link href="https://lead-flow-crm-1c63.onrender.com" target="_blank">
              <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl text-sm font-medium">
                Get Access
              </button>
            </Link>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="mt-12 pt-6 border-t border-white/10 text-center text-white/40 text-sm">
          © {new Date().getFullYear()} LeadFlow. All rights reserved.
        </div>

      </div>

    </footer>
  );
}