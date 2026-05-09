"use client";

import {
  BadgePercent,
  Wrench,
  ShieldCheck,
  Clock,
  Users,
  Phone,
  MessageCircle,
  CheckCircle2,
  Paintbrush,
  Sparkles,
  Car,
  MapPin,
  Gauge,
  Hammer,
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";
import { useState } from "react";

export default function Page() {
  const [iletisimAcik, setIletisimAcik] = useState(false);

  const kisiler = [
    {
      isim: "Garage Paint",
      tel: "905346099627",
    },
  ];

  const whatsappMesaj =
    "Merhaba Garage Paint, kaporta boya, mini hasar, far tamiri, tampon tamiri veya sigortalı/kaskolu işlem hakkında bilgi almak istiyorum.";

  const hizmetler = [
    "Kaporta boya",
    "Mini hasar onarım",
    "Boyasız göçük düzeltme",
    "Far tamiri",
    "Tampon tamiri",
    "Sigortalı ve kaskolu işlemler",
  ];

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#090909] text-white">
      {/* ARKA PLAN */}
      <div className="absolute inset-0 z-0">
        <img
          src="/gorsel.jpg"
          alt="Garage Paint oto kaporta boya servisi"
          className="w-full h-full object-cover opacity-35"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(234,179,8,0.22),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.08),transparent_28%)]" />
      </div>

      {/* HERO */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 pt-10 md:pt-20 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* SOL ALAN */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-yellow-500/40 bg-yellow-500/10 px-4 py-2 shadow-lg">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-xs md:text-sm font-bold tracking-wide text-yellow-300">
                KAPORTA • BOYA • MİNİ HASAR • KASKOLU İŞLEMLER
              </span>
            </div>

            <h1 className="mt-6 text-5xl md:text-7xl font-black leading-[0.95] tracking-tight">
              Garage
              <span className="block text-yellow-400">Paint</span>
            </h1>

            <p className="mt-6 max-w-xl text-base md:text-xl text-gray-300 leading-relaxed">
              Sultanbeyli’de kaporta boya, mini hasar, tampon tamiri, far
              tamiri, boyasız hasar onarım ve sigortalı/kaskolu araç işlemleri
              için profesyonel servis desteği.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
              {hizmetler.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-md"
                >
                  <CheckCircle2 className="w-5 h-5 text-yellow-400 shrink-0" />
                  <span className="text-sm font-semibold text-gray-100">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href={`tel:+${kisiler[0].tel}`}
                className="flex items-center justify-center gap-2 rounded-2xl bg-yellow-400 px-6 py-4 font-black text-black shadow-xl hover:bg-yellow-300 transition"
              >
                <Phone className="w-5 h-5" />
                Hemen Ara
              </a>

              <a
                href={`https://wa.me/${kisiler[0].tel}?text=${encodeURIComponent(
                  whatsappMesaj
                )}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-6 py-4 font-black text-white shadow-xl hover:bg-[#1ebe5d] transition"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* SAĞ KART */}
          <div className="relative">
            <div className="absolute -inset-3 rounded-[36px] bg-yellow-400/20 blur-2xl" />

            <div className="relative rounded-[32px] border border-white/10 bg-zinc-950/80 p-5 md:p-7 shadow-2xl backdrop-blur-xl">
              <div className="rounded-[24px] overflow-hidden border border-white/10 bg-black">
                <img
                  src="/gorsel.jpg"
                  alt="Garage Paint araç boya ve hasar onarım"
                  className="w-full h-[280px] md:h-[390px] object-cover opacity-90"
                />
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
                  <Car className="w-6 h-6 mx-auto text-yellow-400" />
                  <p className="mt-2 text-xs font-bold">Mini Hasar</p>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
                  <Paintbrush className="w-6 h-6 mx-auto text-yellow-400" />
                  <p className="mt-2 text-xs font-bold">Kaporta Boya</p>
                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 text-center">
                  <ShieldCheck className="w-6 h-6 mx-auto text-yellow-400" />
                  <p className="mt-2 text-xs font-bold">Kaskolu İşlem</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ÖZELLİK KARTLARI */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              icon: <BadgePercent className="w-6 h-6 text-yellow-400" />,
              title: "Net Teklif",
              desc: "Hızlı fiyat bilgisi",
            },
            {
              icon: <Hammer className="w-6 h-6 text-yellow-400" />,
              title: "Mini Hasar",
              desc: "Pratik onarım",
            },
            {
              icon: <Wrench className="w-6 h-6 text-yellow-400" />,
              title: "Tampon & Far",
              desc: "Tamir desteği",
            },
            {
              icon: <Clock className="w-6 h-6 text-yellow-400" />,
              title: "Hızlı Servis",
              desc: "Zamanında teslim",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-3xl border border-white/10 bg-white/[0.06] p-5 shadow-xl backdrop-blur-md hover:bg-white/[0.09] transition"
            >
              <div className="w-12 h-12 rounded-2xl bg-yellow-400/10 border border-yellow-400/30 flex items-center justify-center">
                {item.icon}
              </div>

              <p className="mt-4 font-black text-white">{item.title}</p>
              <p className="mt-1 text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* SLAYT */}
        <div className="mt-12">
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-yellow-400 text-sm font-bold">
                GARAGE PAINT
              </p>
              <h2 className="text-2xl md:text-4xl font-black">
                Servis ve İşçilik Görselleri
              </h2>
            </div>

            <Gauge className="hidden md:block w-10 h-10 text-yellow-400" />
          </div>

          <div className="relative overflow-hidden rounded-[32px] shadow-2xl border border-white/10 bg-black h-[240px] md:h-[460px]">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((numara) => (
              <img
                key={numara}
                src={`/slayt${numara}.jpg`}
                alt={`Garage Paint oto servis ${numara}`}
                className={`fade-slide fade-slide-${numara}`}
              />
            ))}
          </div>
        </div>

        {/* İLETİŞİM ALANI */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 rounded-[32px] border border-white/10 bg-white/[0.06] p-6 md:p-8 backdrop-blur-md">
            <h2 className="text-2xl md:text-4xl font-black">
              Araç hasarı için hızlı iletişim
            </h2>

            <p className="mt-3 text-gray-300 leading-relaxed">
              Kaporta boya, mini hasar, far ve tampon işlemleri için fotoğraf
              göndererek ön bilgi alabilirsiniz. Sigortalı ve kaskolu işlemler
              için de destek verilir.
            </p>

            <div className="mt-6 rounded-3xl bg-black/60 border border-white/10 p-5">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <p className="text-xl font-black">Garage Paint</p>
                  <p className="text-sm text-gray-400">
                    Kaporta Boya & Hasar Onarım
                  </p>
                </div>

                <div className="flex gap-3">
                  <a
                    href={`tel:+${kisiler[0].tel}`}
                    className="flex items-center justify-center gap-2 rounded-2xl bg-yellow-400 px-5 py-3 font-black text-black"
                  >
                    <Phone className="w-4 h-4" />
                    Ara
                  </a>

                  <a
                    href={`https://wa.me/${kisiler[0].tel}?text=${encodeURIComponent(
                      whatsappMesaj
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3 font-black text-white"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-yellow-400 text-black p-6 md:p-8 shadow-2xl">
            <MapPin className="w-9 h-9" />

            <h3 className="mt-4 text-2xl font-black">Adres</h3>

            <p className="mt-2 text-sm font-semibold leading-relaxed">
              Dereseki Sok. 17A
              <br />
              Sultanbeyli 34000
              <br />
              İstanbul / Türkiye
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Dereseki%20Sok.%2017A%20Sultanbeyli%2034000%20%C4%B0stanbul"
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex items-center justify-center gap-2 rounded-2xl bg-black px-5 py-4 font-black text-white"
            >
              <MapPin className="w-5 h-5" />
              Konuma Git
            </a>

            <a
              href="https://www.instagram.com/garage_paint25/"
              target="_blank"
              rel="noreferrer"
              className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-black text-black"
            >
              <FaInstagram className="w-5 h-5" />
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* YÜZEN İLETİŞİM */}
      <div className="fixed right-3 bottom-4 z-50 flex flex-col items-end gap-3">
        {iletisimAcik && (
          <div className="w-[290px] rounded-3xl bg-zinc-950 border border-yellow-400/30 shadow-2xl p-3 space-y-3">
            {kisiler.map((kisi, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white/5 border border-white/10 p-3"
              >
                <p className="text-sm font-bold text-white mb-2">
                  {kisi.isim}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={`tel:+${kisi.tel}`}
                    className="flex items-center justify-center gap-1 bg-yellow-400 text-black py-2 rounded-xl text-xs font-black"
                  >
                    <Phone className="w-4 h-4" />
                    Ara
                  </a>

                  <a
                    href={`https://wa.me/${kisi.tel}?text=${encodeURIComponent(
                      whatsappMesaj
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1 bg-[#25D366] text-white py-2 rounded-xl text-xs font-black"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => setIletisimAcik(!iletisimAcik)}
          className="flex items-center gap-2 bg-yellow-400 text-black px-4 py-3 rounded-full shadow-2xl border border-black/20 hover:scale-105 transition"
        >
          <span className="w-9 h-9 rounded-full bg-black text-yellow-400 flex items-center justify-center">
            <MessageCircle className="w-5 h-5" />
          </span>

          <span className="font-black text-sm">İletişim</span>
        </button>
      </div>
    </main>
  );
}