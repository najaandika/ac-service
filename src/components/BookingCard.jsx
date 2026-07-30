import { useMemo, useState } from 'react';
import { CalendarDays, MapPin, MessageCircle, Wrench } from 'lucide-react';
import { business, services } from '../data/site.js';

export default function BookingCard({ compact = false }) {
  const [service, setService] = useState(services[0].title);
  const [name, setName] = useState('');
  const [area, setArea] = useState('');
  const [date, setDate] = useState('');

  const waLink = useMemo(() => {
    const text = [
      `Halo ${business.name}, saya mau order service.`,
      `Nama: ${name || '-'}`,
      `Layanan: ${service}`,
      `Area: ${area || '-'}`,
      `Tanggal: ${date || '-'}`,
    ].join('\n');

    return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
  }, [service, name, area, date]);

  const fieldClass = 'h-12 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-300 focus:ring-4 focus:ring-teal-100';

  return (
    <div className={`premium-card rounded-[1.75rem] p-5 ${compact ? '' : 'sm:p-6'}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-teal-700">Booking cepat</p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">Jadwalkan teknisi.</h2>
          <p className="mt-2 text-sm font-medium leading-6 text-slate-500">Detail order langsung tersusun ke WhatsApp.</p>
        </div>
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
          <Wrench className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        <label className="grid gap-1.5 text-sm font-bold text-slate-700">
          Nama
          <input value={name} onChange={(event) => setName(event.target.value)} className={fieldClass} placeholder="Nama kamu" />
        </label>
        <label className="grid gap-1.5 text-sm font-bold text-slate-700">
          Layanan
          <select value={service} onChange={(event) => setService(event.target.value)} className={`${fieldClass} appearance-auto`}>
            {services.map((item) => <option key={item.title}>{item.title}</option>)}
          </select>
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5 text-sm font-bold text-slate-700">
            Area
            <span className="relative">
              <MapPin className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={area} onChange={(event) => setArea(event.target.value)} className={`${fieldClass} w-full pl-10`} placeholder="Sidoarjo" />
            </span>
          </label>
          <label className="grid gap-1.5 text-sm font-bold text-slate-700">
            Tanggal
            <span className="relative">
              <CalendarDays className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input type="date" value={date} onChange={(event) => setDate(event.target.value)} className={`${fieldClass} w-full pl-10`} />
            </span>
          </label>
        </div>
      </div>

      <a href={waLink} className="btn-dark mt-5 w-full">
        <MessageCircle className="h-4 w-4" />
        Kirim ke WhatsApp
      </a>
      <p className="mt-3 text-center text-xs font-medium leading-5 text-slate-500">Estimasi dan jadwal final dikonfirmasi sebelum teknisi berangkat.</p>
    </div>
  );
}