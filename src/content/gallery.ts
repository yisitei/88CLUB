import { images } from "./assets";

export type GalleryItem = {
  title: string;
  description: string;
  image: string;
  tone: "lokasi" | "menu" | "interior" | "malam";
};

export const galleryItems: GalleryItem[] = [
  {
    title: "Tempat Mampir",
    description: "Suasana 88Club buat duduk santai setelah aktivitas harian.",
    image: images.heroCafe,
    tone: "lokasi"
  },
  {
    title: "Ngopi Bareng",
    description: "Cocok buat ngobrol ringan, kerja sebentar, atau ketemu teman.",
    image: images.workshop,
    tone: "menu"
  },
  {
    title: "Sudut Dalam",
    description: "Area duduk dengan cahaya hangat buat nongkrong lebih lama.",
    image: images.quietInterior,
    tone: "interior"
  },
  {
    title: "Malam di 88Club",
    description: "Buka sampai 01 am untuk yang cari tempat santai malam hari.",
    image: images.event,
    tone: "malam"
  }
];
