import { motion, useScroll, useTransform } from "framer-motion";
import { RevealSection, RevealItem } from "./SectionReveal";

export default function About() {
  const { scrollYProgress } = useScroll();

  const glowY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <RevealSection
      id="about"
      className="scroll-mt-28 relative overflow-hidden bg-black px-4 py-20 sm:px-6 md:px-10 md:py-24"
    >
      <motion.div
        style={{ y: glowY }}
        className="absolute left-0 top-10 h-40 w-40 rounded-full bg-[#F5E400]/10 blur-3xl sm:h-56 sm:w-56"
      />
      <motion.div
        style={{ y: cardY }}
        className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-white/5 blur-3xl sm:h-64 sm:w-64"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <RevealItem>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F5E400] sm:text-sm">
            About Us
          </p>

          <h2 className="mt-4 text-3xl font-black uppercase leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Built for
            <br />
            real training
          </h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.25 }}
            className="mt-6 h-1 bg-[#F5E400]"
          />

          <div className="mt-8 flex flex-wrap gap-3">
            {["Premium Space", "Real Results", "Strong Energy"].map((item) => (
              <motion.span
                key={item}
                whileHover={{ y: -4, scale: 1.03 }}
                transition={{ duration: 0.25 }}
                className="rounded-full border border-[#F5E400]/25 bg-[#111111] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#F5E400] sm:text-sm"
              >
                {item}
              </motion.span>
            ))}
          </div>
        </RevealItem>

        <RevealItem>
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.35 }}
            className="rounded-[1.75rem] border border-white/10 bg-[#111111] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.45)] sm:p-8 md:p-10"
          >
            <div className="space-y-5 text-sm leading-7 text-[#a8a3aa] sm:text-base sm:leading-8">
              <p>
                Mega Gym is designed for people who want more than a basic
                workout. It is a serious training space with a premium
                atmosphere, strong energy, and modern equipment that supports
                real progress.
              </p>

              <p>
                From strength development to body transformation, every session
                is backed by the right environment to help you stay consistent,
                focused, and driven.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { value: "15+", label: "Years Experience" },
                { value: "100%", label: "Serious Training" },
                { value: "Mega", label: "Fitness Energy" },
              ].map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-white/10 bg-black/40 p-4 text-center backdrop-blur-sm"
                >
                  <h3 className="text-2xl font-black text-[#F5E400] sm:text-3xl">
                    {item.value}
                  </h3>
                  <p className="mt-2 text-xs uppercase tracking-wide text-white/70 sm:text-sm">
                    {item.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </RevealItem>
      </div>
    </RevealSection>
  );
}
