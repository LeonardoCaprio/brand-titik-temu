import type { RoasteryPage } from "@/lib/content/types";

export const roastery: RoasteryPage = {
  hero: {
    eyebrow: "Roastery",
    title: ["From bean", "to"],
    highlight: "cup.",
    intro:
      "The .TEMU Roastery is the heart of everything, where Nusantara and world coffee beans are roasted with precision under the direction of a certified Q-Grader Head Roaster.",
    ctaLabel: "Meet the roastery",
    secondaryLabel: "Wholesale",
    image: {
      src: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1600&q=80",
      width: 1600,
      height: 1067,
      alt: "Coffee roasting machine with coffee beans",
    },
  },
  story: {
    label: "Story",
    title: ["Our", "roastery"],
    highlight: "",
    body: [
      "The .TEMU Roastery is our step to connect with coffee farmers locally and globally. Every bean is roasted with care and integrity to highlight each origin's unique character.",
      "From single-origin Nusantara to imports from Colombia and Costa Rica, every .TEMU cup is a manifestation of our commitment to quality and transparency.",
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
        "After completing her studies in Melbourne and working in the finance industry, Angeline decided to pursue a career in specialty coffee. She worked as a barista at several coffee shops in Melbourne before returning to Indonesia in 2014 and opening Turning Point Coffee in Gading Serpong.",
        "Angeline joined the .TEMU group in 2016 to lead education, training, and QC. When the roastery started, she took on the role of Head Roaster, QC, and green bean buyer.",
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
        alt: "Head Roaster Angeline Lauwrence at .TEMU roastery",
      },
    },
  },
  beans: {
    label: "Beans",
    title: ["Single", "origin"],
    highlight: "roastery.",
    body: "Coffee beans from the best farmers in Nusantara and beyond. Available as drip bags and whole bean for home brewing.",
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
    title: ["Let's", "collaborate"],
    highlight: "",
    body: "The .TEMU Roastery partnership program for cafes, restaurants, and businesses. We share knowledge, expertise, and the best coffee beans to help your business grow.",
    email: "temu.roastery@gmail.com",
    phone: "6288297645918",
    phoneDisplay: "+62 882-9764-5918",
    whatsapp: "62811887820",
    ctaLabel: "Contact wholesale",
  },
};
