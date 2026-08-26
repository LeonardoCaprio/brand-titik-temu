import type { RoasteryPage } from "@/lib/content/types";

export const roastery: RoasteryPage = {
  hero: {
    eyebrow: "Roastery",
    title: ["Dari biji", "ke"],
    highlight: "cangkir.",
    intro:
      "Roastery .TEMU adalah jantung dari semuanya, tempat biji kopi Nusantara dan dunia dipanggang dengan presisi di bawah arahan Head Roaster bersertifikat Q-Grader.",
    ctaLabel: "Kenali roastery",
    secondaryLabel: "Wholesale",
    image: {
      src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1600&q=80",
      width: 1600,
      height: 1067,
      alt: "Mesin roasting kopi dengan biji kopi",
    },
  },
  story: {
    label: "Cerita",
    title: ["Roastery", "kami"],
    highlight: "",
    body: [
      "Roastery .TEMU adalah langkah kami untuk terhubung dengan petani kopi lokal dan global. Setiap biji dipanggang dengan passion dan integritas untuk menonjolkan karakter unik masing-masing origin.",
      "Dari single-origin Nusantara hingga import dari Colombia dan Costa Rica, setiap cangkir .TEMU adalah perwujudan komitmen kami pada kualitas dan transparansi.",
    ],
  },
  roaster: {
    label: "Head Roaster",
    title: ["Angeline", "Lauwrence"],
    highlight: "",
    profile: {
      name: "Angeline Lauwrence",
      role: "Head Roaster, QC & Green Bean Buyer",
      bio: [
        "Setelah menyelesaikan studi di Melbourne dan bekerja di industri finance, Angeline memutuskan berkarir di kopi specialty. Ia bekerja sebagai barista di beberapa coffee shop di Melbourne sebelum kembali ke Indonesia pada 2014 dan membuka Turning Point Coffee di Gading Serpong.",
        "Angeline bergabung dengan .TEMU group pada 2016 untuk memimpin education, training, dan QC. Saat roastery dimulai, ia mengambil peran Head Roaster, QC, dan green bean buyer.",
      ],
      credentials: [
        "Certified Q-Grader",
        "Certified Sensory Judge, Indonesian Barista Competition",
        "Green Bean Buyer, single-origin sourcing",
      ],
      image: {
        src: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=800&q=80",
        width: 800,
        height: 800,
        alt: "Head Roaster Angeline Lauwrence di roastery .TEMU",
      },
    },
  },
  beans: {
    label: "Biji",
    title: ["Single", "origin"],
    highlight: "roastery.",
    body: "Biji kopi dari petani terbaik Nusantara dan dunia. Tersedia drip bag dan whole bean untuk dinikmati di rumah.",
    origins: [
      {
        name: "Bali Kala Patra",
        origin: "Bali, Indonesia",
        process: "Hybrid Washed",
        notes: "Floral, citrus, clean finish",
      },
      {
        name: "Padmana Singaraja",
        origin: "Bali, Indonesia",
        process: "Natural",
        notes: "Sweet, berry, full body",
      },
      {
        name: "Ruby Espranza Urbano",
        origin: "Colombia",
        process: "Washed",
        notes: "Caramel, chocolate, nutty",
      },
      {
        name: "Mirazu Estate",
        origin: "Costa Rica",
        process: "Red Honey",
        notes: "Stone fruit, honey, smooth",
      },
    ],
  },
  wholesale: {
    label: "Wholesale",
    title: ["Mari", "berkolaborasi"],
    highlight: "",
    body: "Program partnership .TEMU Roastery untuk kafe, restoran, dan bisnis. Kami berbagi pengetahuan, keahlian, dan biji kopi terbaik untuk membantu bisnis Anda tumbuh.",
    email: "temu.roastery@gmail.com",
    phone: "6288297645918",
    phoneDisplay: "+62 882-9764-5918",
    whatsapp: "62811887820",
    ctaLabel: "Hubungi wholesale",
  },
};
