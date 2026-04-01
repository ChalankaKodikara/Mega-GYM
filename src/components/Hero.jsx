import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import heroImg from "../assets/gym-hero.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-28 relative flex min-h-screen items-center justify-center overflow-hidden pt-[88px]"
    >
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundPosition: "center center",
        }}
      />

      <div className="absolute inset-0 bg-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center px-6 text-center text-white">
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl text-4xl font-black uppercase leading-[0.95] sm:text-5xl md:text-7xl lg:text-[6rem]"
        >
          Build <span className="text-[#F5E400]">Your</span> Body{" "}
          <span className="text-[#F5E400]">Strong</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-3xl text-sm leading-7 text-white/85 sm:text-base md:text-lg"
        >
          Train in a high-energy environment designed for strength, endurance,
          and real transformation. Push your body, sharpen your mindset, and
          become stronger every day.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row"
        >
          <HashLink
            smooth
            to="/#contact"
            className="inline-flex items-center justify-center rounded-full border-2 border-[#F5E400] px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-white transition duration-300 hover:bg-[#F5E400] hover:text-black sm:px-10"
          >
            Join With Us
          </HashLink>

          <Link
            to="/trainer"
            className="inline-flex items-center justify-center rounded-full bg-[#F5E400] px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-black transition duration-300 hover:scale-105 sm:px-10"
          >
            Find Trainer
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
