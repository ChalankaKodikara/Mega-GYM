import { useState } from "react";
import { Link } from "react-router-dom";
import ContactModal from "../components/ContactModal";
import trainerVideo from "../assets/amila-trainer.mp4";

export default function TrainerPage() {
  const [openContact, setOpenContact] = useState(false);

  return (
    <>
      <ContactModal
        isOpen={openContact}
        onClose={() => setOpenContact(false)}
      />

      <section className="relative min-h-screen overflow-hidden bg-black text-white">
        {/* Background video */}
        <video
          src={trainerVideo}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Overlays */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

        {/* Content */}
        <div className="relative z-10 flex min-h-screen items-center">
          <div className="mx-auto w-full max-w-7xl px-4 pt-24 sm:px-6 md:px-10 lg:px-16">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F5E400] sm:text-sm">
                Founder & Head Trainer
              </p>

              <h1 className="mt-4 text-4xl font-black uppercase leading-[0.95] sm:text-5xl md:text-7xl lg:text-[6rem]">
                Amila
                <br />
                Sagara
              </h1>

              <div className="mt-6 h-1 w-20 bg-[#F5E400] sm:w-24" />

              <p className="mt-6 text-base font-semibold text-white sm:text-lg md:text-xl">
                15 Years of Experience
              </p>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-[#d0d0d0] sm:text-base sm:leading-8 md:text-lg">
                Amila Sagara is the owner and lead trainer of Mega Gym, bringing
                15 years of experience in strength training, body
                transformation, and personal coaching. His approach is built on
                discipline, consistency, and helping every client achieve real
                and lasting results.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <span className="rounded-full border border-[#F5E400]/30 bg-black/20 px-4 py-2 text-xs font-semibold text-[#F5E400] backdrop-blur-sm sm:px-5 sm:text-sm">
                  Strength Training
                </span>
                <span className="rounded-full border border-[#F5E400]/30 bg-black/20 px-4 py-2 text-xs font-semibold text-[#F5E400] backdrop-blur-sm sm:px-5 sm:text-sm">
                  Body Transformation
                </span>
                <span className="rounded-full border border-[#F5E400]/30 bg-black/20 px-4 py-2 text-xs font-semibold text-[#F5E400] backdrop-blur-sm sm:px-5 sm:text-sm">
                  Personal Coaching
                </span>
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => setOpenContact(true)}
                  className="inline-flex items-center justify-center rounded-full bg-[#F5E400] px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-black transition duration-300 hover:scale-105 sm:px-8"
                >
                  Join With Us
                </button>

                <Link
                  to="/"
                  className="inline-flex items-center justify-center rounded-full border border-[#F5E400]/60 bg-black/20 px-6 py-4 text-sm font-bold uppercase tracking-[0.18em] text-[#F5E400] backdrop-blur-sm transition duration-300 hover:bg-[#F5E400]/10 sm:px-8"
                >
                  Back Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
