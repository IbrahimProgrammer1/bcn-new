"use client";

import { motion } from "framer-motion";

const features = [
  "High-fidelity simulation wards",
  "Bedside mentorship from day one",
  "14 affiliated teaching hospitals",
  "98.4% licensure pass rate",
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Us"
      className="relative w-full overflow-hidden bg-deep-charcoal py-24 text-ivory-background sm:py-32"
    >
      {/* animated grid background */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        animate={{ backgroundPosition: ["0px 0px", "48px 48px"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      {/* glowing orbs */}
      <motion.div
        className="pointer-events-none absolute left-1/4 top-1/3 h-64 w-64 rounded-full bg-royal-purple/40 blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 6, repeat: Infinity }}
      />
      <motion.div
        className="pointer-events-none absolute right-1/4 bottom-1/4 h-72 w-72 rounded-full bg-sky-blue/40 blur-3xl"
        animate={{ scale: [1.1, 0.9, 1.1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-8">
        <div className="mb-16 flex flex-col items-start gap-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-[0.3em] text-champagne-gold"
          >
            About British College of Nursing
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="max-w-3xl font-display text-4xl leading-tight sm:text-6xl"
          >
            We Dare To Care —{" "}
            <span className="italic text-champagne-gold">where quiet rigor meets human care.</span>
          </motion.h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: story card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md sm:p-12">
              <p className="text-lg leading-relaxed text-ivory-background/90 sm:text-xl">
                Guided by our motto{" "}
                <span className="font-semibold text-champagne-gold">&ldquo;We Dare To Care,&rdquo;</span>{" "}
                British College of Nursing was built on a simple conviction: great
                healthcare begins with unhurried mentorship. Inside our sunlit
                simulation wards and community clinics, students learn to pair
                diagnostic precision with steady empathy — graduating ready to lead
                hospital units, maternal health clinics, and rural wellness programs.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {features.map((f, i) => (
                  <motion.span
                    key={f}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="rounded-full border border-champagne-gold/40 bg-champagne-gold/10 px-4 py-1.5 text-sm text-champagne-gold"
                  >
                    {f}
                  </motion.span>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <motion.a
                  whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(214,173,104,0.4)" }}
                  whileTap={{ scale: 0.97 }}
                  href="#courses"
                  className="inline-flex items-center gap-2 rounded-full bg-champagne-gold px-7 py-3 font-semibold text-deep-charcoal"
                >
                  Explore Programs
                  <span className="material-symbols-outlined">arrow_forward</span>
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  href="#faculty"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3 font-semibold text-ivory-background backdrop-blur"
                >
                  Meet Faculty
                </motion.a>
              </div>
            </div>
          </motion.div>

          {/* Right: floating image cards */}
          <div className="relative lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative"
            >
              <motion.img
                src="/stitch/british_college_of_nursing/images/image_2.png"
                alt="Nursing students in simulation ward"
                className="h-[460px] w-full rounded-3xl object-cover shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              />
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -bottom-6 -left-6 max-w-xs rounded-2xl border border-white/10 bg-deep-charcoal/90 p-5 shadow-xl backdrop-blur"
              >
                <p className="text-sm font-medium text-ivory-background">
                  &ldquo;Great healthcare begins with unhurried mentorship.&rdquo;
                </p>
                <p className="mt-2 text-xs text-champagne-gold">— BCN Founding Principle</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="absolute -top-6 -right-6 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"
              >
                <div className="text-2xl font-bold text-champagne-gold">12:1</div>
                <div className="text-xs text-ivory-background/70">Faculty-to-Student</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
