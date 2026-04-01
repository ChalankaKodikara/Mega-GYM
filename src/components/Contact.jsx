import { motion } from "framer-motion";
import { RevealSection, RevealItem } from "./SectionReveal";

export default function Contact() {
  return (
    <RevealSection
      id="contact"
      className="scroll-mt-28 relative bg-zinc-950 px-6 py-24 md:px-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(245,228,0,0.09),transparent_28%)]" />

      <div className="relative mx-auto max-w-7xl">
        <RevealItem>
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-sm md:p-12"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#F5E400]">
              Contact
            </p>

            <h2 className="mt-4 text-3xl font-black uppercase leading-tight sm:text-4xl md:text-5xl">
              Start your
              <br />
              transformation
            </h2>

            <p className="mt-6 max-w-2xl leading-8 text-white/70">
              Join a training environment that pushes you forward. Reach out for
              memberships, coaching, and program details.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="tel:+94 77 354 7070"
                className="rounded-full bg-white px-8 py-4 text-center text-sm font-bold uppercase tracking-[0.18em] text-black transition"
              >
                Call Now
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:info@megagym.com"
                className="rounded-full border border-white/30 px-8 py-4 text-center text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:bg-white/10"
              >
                Email Us
              </motion.a>
            </div>
          </motion.div>
        </RevealItem>
      </div>
    </RevealSection>
  );
}
