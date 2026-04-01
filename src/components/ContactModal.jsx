export default function ContactModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-4 py-6 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-[2rem] border border-[#F5E400]/20 bg-[#0f0f0f] p-6 text-white shadow-2xl md:p-10">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-white transition hover:border-[#F5E400]/40 hover:text-[#F5E400]"
        >
          ×
        </button>

        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#F5E400]">
          Contact
        </p>

        <h2 className="mt-4 text-3xl font-black uppercase leading-tight text-white md:text-5xl">
          Start your
          <br />
          transformation
        </h2>

        <div className="mt-6 h-1 w-24 bg-[#F5E400]" />

        <p className="mt-6 max-w-2xl leading-8 text-[#a8a3aa]">
          Join a training environment that pushes you forward. Reach out for
          memberships, coaching, and program details.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="tel:+94 77 354 7070"
            className="inline-flex items-center justify-center rounded-full bg-[#F5E400] px-8 py-4 text-center text-sm font-bold uppercase tracking-[0.18em] text-black transition hover:scale-105"
          >
            Call Now
          </a>

          <a
            href="mailto:info@megagym.com"
            className="inline-flex items-center justify-center rounded-full border border-[#F5E400]/40 px-8 py-4 text-center text-sm font-bold uppercase tracking-[0.18em] text-[#F5E400] transition hover:scale-105 hover:bg-[#F5E400]/10"
          >
            Email Us
          </a>
        </div>

        <div className="mt-8 grid gap-4 text-sm text-white/70 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="font-semibold text-white">Phone</p>
            <p className="mt-2 text-[#a8a3aa]">+94 77 354 7070</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="font-semibold text-white">Email</p>
            <p className="mt-2 text-[#a8a3aa]">amilas@megagym.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
