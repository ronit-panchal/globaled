export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-12px_30px_rgba(15,23,42,0.12)] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-3 gap-2">
        <a
          href="tel:+919999999999"
          className="rounded-2xl border border-slate-200 px-3 py-3 text-center text-sm font-semibold text-slate-700"
        >
          Call
        </a>
        <a
          href="https://wa.me/919999999999"
          className="rounded-2xl bg-[var(--brand-green)] px-3 py-3 text-center text-sm font-semibold text-white"
        >
          WhatsApp
        </a>
        <a
          href="/contact"
          className="rounded-2xl bg-[var(--brand-blue)] px-3 py-3 text-center text-sm font-semibold text-white"
        >
          Consult
        </a>
      </div>
    </div>
  );
}
