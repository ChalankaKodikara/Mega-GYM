import { motion } from "framer-motion";
import { RevealSection, RevealItem } from "./SectionReveal";

const programs = [
  {
    title: "Strength Training",
    text: "Build power, muscle, and total-body performance with focused strength programs.",
  },
  {
    title: "Body Transformation",
    text: "Structured plans created to help improve physique, conditioning, and confidence.",
  },
  {
    title: "Personal Coaching",
    text: "Get guided support, form correction, and a personalized training path.",
  },
];

export default function Programs() {
  return (
    <RevealSection
      id="programs"
      className="scroll-mt-28 relative bg-black px-6 py-24 md:px-10"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,228,0,0.08),transparent_30%)]" />

      <div className="relative mx-auto max-w-7xl">
        <RevealItem className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#F5E400]">
            Programs
          </p>
          <h2 className="mt-4 text-3xl font-black uppercase leading-tight text-white sm:text-4xl md:text-5xl">
            Train with
            <br />
            intensity
          </h2>
        </RevealItem>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {programs.map((item, index) => (
            <RevealItem key={item.title}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -10, scale: 1.01 }}
                className="group h-full rounded-[2rem] border border-[#F5E400]/15 bg-[#111111] p-8 shadow-[0_10px_50px_rgba(0,0,0,0.35)] transition duration-300 hover:border-[#F5E400]/50"
              >
                <div className="mb-6 h-12 w-12 rounded-full border border-[#F5E400]/20 bg-[#F5E400]/10" />

                <h3 className="text-2xl font-bold uppercase text-white">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-[#a8a3aa]">{item.text}</p>

                <motion.div
                  className="mt-8 h-[2px] bg-[#F5E400]"
                  initial={{ width: 64 }}
                  whileHover={{ width: 110 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </RevealItem>
          ))}
        </div>
      </div>
    </RevealSection>
  );
}
