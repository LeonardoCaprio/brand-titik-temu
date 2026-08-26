import type { LocationsPage } from "@/lib/content/types";

export const locations: LocationsPage = {
  label: "Locations",
  title: ["Find your", "space"],
  highlight: "",
  intro:
    "10 outlets across Bali, Jakarta, and Medan. Each .TEMU has its own character, find the one that fits you.",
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
          blurb:
            "A meeting point in the heart of the city, the iconic Sarinah building.",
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
          blurb: "A meeting point in the Senayan business district.",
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
          blurb: "A gathering space for creators in Senopati.",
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
          blurb: "Coffee in the M Bloc creative district.",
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
          blurb: "A meeting point in West Jakarta.",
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
          blurb: "Coffee in the new PIK2 development.",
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
          blurb: "A collaboration of flavors in Tebet.",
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
          blurb: "A meeting point on the island of gods.",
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
          blurb: "Coffee in the heart of Balinese culture.",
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
          blurb: "A meeting point in North Sumatra.",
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
