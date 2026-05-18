import { images } from "./assets";

export type MenuItem = {
  name: string;
  description: string;
  price: string;
  tags?: string[];
  image?: string;
};

export type MenuCategory = {
  title: string;
  items: MenuItem[];
};

export const popularMenu: MenuItem[] = [
  {
    name: "Kopi Susu Club",
    description: "Menu kopi susu utama 88Club, bisa hot atau cold buat nemenin nongkrong.",
    price: "Rp 15K",
    tags: ["Favorite"],
    image: images.latte
  },
  {
    name: "Kopi Susu Butterscotch",
    description: "Kopi susu dengan rasa manis butterscotch, salah satu pilihan gampang suka.",
    price: "Rp 15K",
    tags: ["Hot", "Cold"],
    image: images.icedCoffee
  },
  {
    name: "Indomie Telor",
    description: "Kudapan paling aman kalau nongkrongnya lanjut sampai malam.",
    price: "Rp 12K",
    tags: ["Kudapan"],
    image: images.croissant
  }
];

export const menuCategories: MenuCategory[] = [
  {
    title: "Kopi",
    items: [
      {
        name: "Kopi Susu Club",
        description: "Kopi susu khas 88Club untuk hot atau cold.",
        price: "Rp 15K",
        tags: ["Hot", "Cold"]
      },
      {
        name: "Kopi Susu Butterscotch",
        description: "Kopi susu manis dengan rasa butterscotch.",
        price: "Rp 15K",
        tags: ["Hot", "Iced"]
      },
      {
        name: "Kopi Susu Aren",
        description: "Kopi susu gula aren untuk teman ngobrol malam.",
        price: "Rp 15K",
        tags: ["Hot", "Cold"]
      },
      {
        name: "Americano",
        description: "Kopi hitam ringan, tersedia hot atau cold.",
        price: "Rp 12K",
        tags: ["Hot", "Cold"]
      }
    ]
  },
  {
    title: "Kopi Tubruk",
    items: [
      {
        name: "Kopi Hitam",
        description: "Kopi tubruk hitam sederhana.",
        price: "Rp 8K",
        tags: ["Hot"]
      },
      {
        name: "Kopi Susu",
        description: "Kopi tubruk susu buat yang mau lebih creamy.",
        price: "Rp 10K",
        tags: ["Hot"]
      }
    ]
  },
  {
    title: "Non Kopi",
    items: [
      {
        name: "Cokelat Roti",
        description: "Cokelat rasa roti, tersedia hot atau cold.",
        price: "Rp 18K",
        tags: ["Hot", "Cold"]
      },
      {
        name: "Matcha Latte",
        description: "Matcha latte untuk yang cari non kopi.",
        price: "Rp 18K",
        tags: ["Hot", "Iced"]
      },
      {
        name: "Coklat Hazelnut",
        description: "Cokelat dengan rasa hazelnut, hot atau cold.",
        price: "Rp 18K",
        tags: ["Hot", "Cold"]
      }
    ]
  },
  {
    title: "Teh & Seger",
    items: [
      {
        name: "Teh",
        description: "Teh klasik, tersedia hot atau cold.",
        price: "Rp 10K",
        tags: ["Hot", "Cold"]
      },
      {
        name: "Teh Susu",
        description: "Teh susu manis untuk teman ngobrol.",
        price: "Rp 12K",
        tags: ["Hot", "Cold"]
      },
      {
        name: "Blue Ocean",
        description: "Minuman segar dingin.",
        price: "Rp 12K",
        tags: ["Cold"]
      }
    ]
  },
  {
    title: "Kudapan",
    items: [
      {
        name: "Indomie Telor",
        description: "Indomie dengan telur, pas buat nongkrong malam.",
        price: "Rp 12K"
      },
      {
        name: "Indomie Double Telor",
        description: "Porsi Indomie lebih mantap dengan double telur.",
        price: "Rp 17K"
      },
      {
        name: "Mie Secret Club",
        description: "Mie menu khas 88Club.",
        price: "Rp 25K"
      }
    ]
  }
];
