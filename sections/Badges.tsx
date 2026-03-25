"use client";

export default function Badges() {
  return (
    <section className="bg-[#050816] text-white py-16">
      <div className="max-w-6xl mx-auto px-6 flex flex-wrap justify-center gap-6 text-sm">

        <div className="px-4 py-2 border border-white/10 rounded-full text-white/60">
          Secure infrastructure
        </div>

        <div className="px-4 py-2 border border-white/10 rounded-full text-white/60">
          Real-time analytics
        </div>

        <div className="px-4 py-2 border border-white/10 rounded-full text-white/60">
          Scalable system
        </div>

        <div className="px-4 py-2 border border-white/10 rounded-full text-white/60">
          High-performance backend
        </div>

      </div>
    </section>
  );
}