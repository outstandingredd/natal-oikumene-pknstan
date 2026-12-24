"use client";

// Menampilkan elemen bertanda data-reveal dengan efek naik-memudar saat masuk layar.
// Cara pakai di halaman mana pun: <div data-reveal> ... </div>
// Jeda bertahap untuk beberapa kartu: style={{ "--reveal-delay": "120ms" }}
//
// Urutan kerja (supaya tidak ada layar kosong di HP):
// 1. Sebelum JavaScript siap, semua konten tampil biasa.
// 2. Begitu siap, elemen yang SUDAH terlihat di layar langsung ditandai tampil (tanpa animasi).
// 3. Baru setelah itu elemen di bawah layar disembunyikan dan dimunculkan sedikit sebelum terlihat saat di-scroll.
// Tanpa JavaScript atau dengan "kurangi gerakan", konten selalu langsung tampil (lihat app/globals.css).

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

// Sudah pernah dijalankan sekali (halaman pertama selesai dihidupkan)?
let settled = false;

export function RevealObserver() {
  const pathname = usePathname(); // dijalankan ulang setiap pindah halaman

  useLayoutEffect(() => {
    // Saat halaman pertama dibuka, tunggu sebentar sampai React selesai "menghidupkan" halaman.
    // Kalau atribut ditambah terlalu cepat, mode dev menampilkan peringatan hydration.
    // Konten tetap terlihat selama menunggu (lihat urutan kerja di atas), jadi tidak ada layar kosong.
    // Saat pindah halaman berikutnya tidak perlu menunggu.
    if (!settled) {
      let stop: (() => void) | undefined;
      const t = window.setTimeout(() => {
        settled = true;
        stop = start();
      }, 200);
      return () => {
        window.clearTimeout(t);
        stop?.();
      };
    }
    return start();
  }, [pathname]);

  return null;
}

function start(): (() => void) | undefined {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-visible])"));

  // Yang sudah ada di layar sekarang: langsung tampil, tidak diberi efek.
  const vh = window.innerHeight;
  const pending = items.filter((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) {
      el.setAttribute("data-visible", "");
      return false;
    }
    return true;
  });

  document.documentElement.setAttribute("data-reveal-ready", "");

  if (!("IntersectionObserver" in window)) {
    pending.forEach((el) => el.setAttribute("data-visible", ""));
    return undefined;
  }
  // rootMargin positif di bawah: elemen mulai muncul sedikit SEBELUM masuk layar,
  // jadi saat di-scroll cepat di HP kontennya sudah ada, bukan kosong lalu "loading".
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.setAttribute("data-visible", "");
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0, rootMargin: "0px 0px 18% 0px" },
  );
  pending.forEach((el) => io.observe(el));
  return () => io.disconnect();
}