import type { LocationsPage } from "@/lib/content/types";

export const locations: LocationsPage = {
  label: "Lokasi",
  title: ["Temukan", "ruang"],
  highlight: "kamu.",
  intro:
    "10 outlet di Bali, Jakarta, dan Medan. Setiap .TEMU punya karakter unik, temukan yang paling pas buat kamu.",
  cities: [
    {
      key: "jakarta",
      name: "Jakarta",
      outlets: [
        {
          slug: "sarinah",
          name: ".TEMU Sarinah",
          city: "Jakarta",
          cityKey: "jakarta",
          blurb: "Pertemuan di jantung kota, gedung ikonik Sarinah.",
          image: {
            src: "https://images.unsplash.com/photo-1494314671902-399b18174975?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior cafe .TEMU Sarinah",
          },
        },
        {
          slug: "scbd",
          name: ".TEMU SCBD",
          city: "Jakarta",
          cityKey: "jakarta",
          blurb: "Titik temu di distrik bisnis Senayan.",
          image: {
            src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior cafe .TEMU SCBD",
          },
        },
        {
          slug: "agora",
          name: ".TEMU Agora",
          city: "Jakarta",
          cityKey: "jakarta",
          blurb: "Ruang berkumpul para kreator di Senopati.",
          image: {
            src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior cafe .TEMU Agora",
          },
        },
        {
          slug: "mbloc",
          name: ".TEMU Mbloc",
          city: "Jakarta",
          cityKey: "jakarta",
          blurb: "Kopi di distrik kreatif M Bloc.",
          image: {
            src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior cafe .TEMU Mbloc",
          },
        },
        {
          slug: "meruya",
          name: ".TEMU ANWA Meruya",
          city: "Jakarta",
          cityKey: "jakarta",
          blurb: "Titik temu Jakarta Barat.",
          image: {
            src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior cafe .TEMU Meruya",
          },
        },
        {
          slug: "idd",
          name: ".TEMU IDD PIK2",
          city: "Jakarta",
          cityKey: "jakarta",
          blurb: "Kopi di kawasan baru PIK2.",
          image: {
            src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior cafe .TEMU IDD",
          },
        },
        {
          slug: "tebet",
          name: "Potluck Tebet",
          city: "Jakarta",
          cityKey: "jakarta",
          blurb: "Kolaborasi rasa di Tebet.",
          image: {
            src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior Potluck Tebet",
          },
        },
      ],
    },
    {
      key: "bali",
      name: "Bali",
      outlets: [
        {
          slug: "seminyak",
          name: ".TEMU Seminyak",
          city: "Bali",
          cityKey: "bali",
          blurb: "Titik temu di pulau dewata.",
          image: {
            src: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior cafe .TEMU Seminyak",
          },
        },
        {
          slug: "ubud",
          name: ".TEMU Ubud",
          city: "Bali",
          cityKey: "bali",
          blurb: "Kopi di jantung budaya Bali.",
          image: {
            src: "https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior cafe .TEMU Ubud",
          },
        },
      ],
    },
    {
      key: "medan",
      name: "Medan",
      outlets: [
        {
          slug: "medan",
          name: ".TEMU Medan",
          city: "Medan",
          cityKey: "medan",
          blurb: "Titik temu di Sumatera Utara.",
          image: {
            src: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80",
            width: 800,
            height: 600,
            alt: "Interior cafe .TEMU Medan",
          },
        },
      ],
    },
  ],
};
