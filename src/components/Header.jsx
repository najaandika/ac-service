import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { CalendarCheck, Menu, Phone, X } from 'lucide-react';
import { business, navItems } from '../data/site.js';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const drawer = open ? (
    <div className="fixed inset-0 z-[999] bg-white lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div className="flex min-h-screen flex-col">
        <div className="border-b border-slate-200/80 px-5 py-5">
          <div className="mx-auto flex max-w-md items-center justify-between gap-4">
            <a href="/" onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-3">
              <img src="/images/logo.png" alt={business.name} className="h-12 w-12 shrink-0 rounded-[1.15rem] object-contain ring-1 ring-slate-200" />
              <div className="min-w-0 leading-tight">
                <p className="truncate text-base font-extrabold text-slate-950">{business.name}</p>
                <p className="text-xs font-semibold text-slate-500">Service elektronik rumah</p>
              </div>
            </a>
            <button type="button" onClick={() => setOpen(false)} className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 shadow-sm" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <nav className="mx-auto grid w-full max-w-md gap-1 px-5 py-6 text-slate-800">
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="group flex items-center justify-between rounded-2xl px-4 py-3.5 transition hover:bg-slate-50">
              <span className="flex items-center gap-3">
                <span className="text-xs font-extrabold text-slate-300">{String(index + 1).padStart(2, '0')}</span>
                <span className="text-[17px] font-bold tracking-tight">{item.label}</span>
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-200 transition group-hover:bg-teal-600"></span>
            </a>
          ))}
        </nav>

        <div className="mx-auto mt-auto w-full max-w-md px-5 pb-7">
          <div className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-teal-700">Respon cepat</p>
            <p className="mt-2 text-sm font-semibold leading-6 text-slate-600">Kirim detail masalah, area, dan jadwal. Admin akan bantu cek estimasi sebelum teknisi berangkat.</p>
            <a href={`https://wa.me/${business.whatsapp}`} className="btn-primary mt-4 w-full" onClick={() => setOpen(false)}>
              <Phone className="h-4 w-4" />
              WhatsApp cepat
            </a>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/86 backdrop-blur-xl">
        <div className="section-shell flex h-[72px] items-center justify-between gap-4">
          <a href="/" className="flex min-w-0 items-center gap-3" aria-label={`${business.name} home`}>
            <img src="/images/logo.png" alt={business.name} className="h-12 w-12 shrink-0 rounded-[1.15rem] object-contain ring-1 ring-slate-200" />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[15px] font-extrabold text-slate-950">{business.name}</p>
              <p className="hidden truncate text-xs font-semibold text-slate-500 sm:block">Service elektronik rumah</p>
            </div>
          </a>

          <nav className="hidden items-center rounded-full border border-slate-200 bg-white/72 p-1 text-sm font-bold text-slate-500 shadow-sm shadow-slate-950/4 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="rounded-full px-4 py-2.5 transition hover:bg-slate-950 hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <a href={`https://wa.me/${business.whatsapp}`} className="btn-secondary h-11 px-4">
              <Phone className="h-4 w-4" />
              WhatsApp
            </a>
            <a href="/booking" className="btn-primary h-11 px-5">
              <CalendarCheck className="h-4 w-4" />
              Order Sekarang
            </a>
          </div>

          <button type="button" onClick={() => setOpen(true)} className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-sm lg:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>
      {mounted && drawer ? createPortal(drawer, document.body) : null}
    </>
  );
}