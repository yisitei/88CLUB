import type { LucideIcon } from "lucide-react";
import { Clock, Coffee, Instagram, MapPin, MessageCircle, Share2, Store } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type ContactDetail = {
  label: string;
  value: string;
  icon: LucideIcon;
  href?: string;
};

export const cafeInfo = {
  handle: "88clubcoffee",
  name: "88Club",
  open: "04 pm - 01 am",
  closed: "Thursday : OFF",
  by: "@kedaisrirejeki888",
  area: "Bangsri, Sukodono, Sidoarjo",
  priceRange: "Mulai 5K",
  instagramLabel: "@88clubcoffee",
  instagramUrl: "https://www.instagram.com/88clubcoffee/",
  mapsLabel: "Google Maps",
  mapsUrl:
    "https://www.google.com/maps?q=JM67%2BHJM,+Bangsri,+Kec.+Sukodono,+Kabupaten+Sidoarjo,+Jawa+Timur,+Indonesia&ftid=0x2dd7e2fdc9745aa3:0x408c50358bf0d761&g_mp=CiVnb29nbGUubWFwcy5wbGFjZXMudjEuUGxhY2VzLkdldFBsYWNlEAMYASAF&hl=en-US&source=embed"
};

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Contact", href: "/contact" },
  { label: "Gallery", href: "/gallery" }
];

export const contactDetails: ContactDetail[] = [
  {
    label: "Open",
    value: cafeInfo.open,
    icon: Clock
  },
  {
    label: "Closed",
    value: cafeInfo.closed,
    icon: Store
  },
  {
    label: "By",
    value: cafeInfo.by,
    icon: Share2
  },
  {
    label: "Maps",
    value: cafeInfo.mapsLabel,
    icon: MapPin,
    href: cafeInfo.mapsUrl
  },
  {
    label: "Instagram",
    value: cafeInfo.instagramLabel,
    icon: Instagram,
    href: cafeInfo.instagramUrl
  }
];

export const footerLinks = [
  { label: "Buka Maps", href: cafeInfo.mapsUrl },
  { label: "Instagram", href: cafeInfo.instagramUrl },
  { label: "Menu", href: "/menu" }
];

export const homeStats = [
  { label: "Buka setiap hari kecuali Kamis", value: "04 pm - 01 am" },
  { label: "Lokasi", value: "Sukodono" },
  { label: "Harga menu", value: "5K - 30K" },
  { label: "Cocok buat", value: "Nongkrong malam" }
];

export const craftHighlights = [
  {
    title: "Buka Sampai Malam",
    body: "Datang sore sampai tengah malam buat kopi, teh, atau cari tempat duduk santai.",
    icon: Coffee
  },
  {
    title: "Menu Ringan",
    body: "Pilihan kopi susu, teh, non kopi, Indomie, dan kudapan dengan harga ramah.",
    icon: MessageCircle
  },
  {
    title: "Tinggal Buka Maps",
    body: "Lokasi sudah disiapkan di Google Maps biar gampang langsung berangkat.",
    icon: MapPin
  }
];
