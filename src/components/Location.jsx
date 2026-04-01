import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { HashLink } from "react-router-hash-link";
import locationMap from "../assets/location-map.png";

export default function Location() {
  const mapLink = "https://maps.app.goo.gl/XXZDkwcq6ye7p3tUA";
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const { scrollYProgress } = useScroll();
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -120]);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const showCard = isMobile || isHovered;

  return (
    <section
      id="location"
      className="scroll-mt-28 relative w-full overflow-hidden bg-black"
    >
      <div
        className="group relative min-h-[380px] w-full sm:min-h-[520px] md:min-h-[560px] lg:min-h-[700px]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <motion.img
          src={locationMap}
          alt="Mega Power Fitness Center location map"
          style={{ scale: imageScale, y: imageY }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/20" />

        <div className="absolute inset-0 z-10 flex items-center justify-center px-4 sm:px-6">
          <AnimatePresence>
            {showCard && (
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-2xl rounded-[1.75rem] border border-[#F5E400]/25 bg-black/70 p-6 text-center shadow-[0_25px_80px_rgba(0,0,0,0.45)] backdrop-blur-md sm:p-8 md:p-10"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#F5E400] sm:text-sm">
                  Where We Are
                </p>

                <h2 className="mt-3 text-2xl font-black uppercase leading-tight text-white sm:text-4xl md:text-5xl">
                  Mega Power
                  <br />
                  Fitness Center
                </h2>

                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: 96 }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="mx-auto mt-5 h-1 bg-[#F5E400]"
                />

                <p className="mt-5 text-sm leading-7 text-[#d0d0d0] sm:text-base sm:leading-8">
                  2nd Floor, NDB Bank Building, Homagama
                </p>

                <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <motion.a
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    href={mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center rounded-full bg-[#F5E400] px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-black sm:w-auto sm:px-8 sm:py-4"
                  >
                    Get Directions
                  </motion.a>

                  <HashLink
                    smooth
                    to="/#contact"
                    className="inline-flex w-full items-center justify-center rounded-full border border-[#F5E400]/50 bg-black/20 px-6 py-3 text-sm font-bold uppercase tracking-[0.18em] text-[#F5E400] backdrop-blur-sm transition duration-300 hover:bg-[#F5E400]/10 sm:w-auto sm:px-8 sm:py-4"
                  >
                    Contact Us
                  </HashLink>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
