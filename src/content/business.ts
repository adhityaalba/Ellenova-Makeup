/**
 * Fakta usaha Ellenova Makeup — satu sumber kebenaran.
 * Sumber: Google Maps (diakses 12 Des 2026), profil Instagram @ellenova_makeup
 * (screenshot klien, 12 Des 2026) dan brief tertulis klien.
 * Jangan menambah harga, ulasan, atau klaim yang tidak terverifikasi.
 */

export const business = {
  name: "Ellenova Makeup",
  artist: "Ellenova R.A.",
  whatsapp: "6281235953379",
  phoneDisplay: "0812-3595-3379",
  address: {
    street: "Jl. Perumahan Mojoroto Indah No. 7 Blok N",
    locality: "Mojoroto, Kota Kediri",
    region: "Jawa Timur",
    postalCode: "64112",
    plusCode: "52V2+92 Mojoroto, Kota Kediri",
  },
  geo: { lat: -7.8065272, lng: 112.0001209 },
  mapsUrl: "https://maps.app.goo.gl/8RCceKyj4RdiM28C6",
  instagram: { handle: "@ellenova_makeup", url: "https://www.instagram.com/ellenova_makeup/" },
  attire: { handle: "@zadabride_official", url: "https://www.instagram.com/zadabride_official/" },
  linktree: "https://linktr.ee/ellenova.makeup",
  hours: { opens: "08:00", closes: "19:00", days: "Mo-Su" },
  proof: {
    rating: "5,0",
    ratingEn: "5.0",
    reviewCount: 6,
    posts: "1.186",
    postsEn: "1,186",
    followers: "18,8K",
    followersEn: "18.8K",
  },
  areas: ["Kediri", "Nganjuk", "Surabaya", "Malang"],
} as const;

/**
 * Foto portofolio. Isi `src` dengan path di /public/images/portfolio/ setelah
 * klien mengirim foto asli. Selama `src` null, tampil placeholder berlabel.
 */
export type PortfolioSlot = {
  id: string;
  src: string | null;
  tone: "maroon" | "ivory" | "gold" | "ink";
};

export const looks = ["solo", "sunda", "modern", "white"] as const;
export type LookId = (typeof looks)[number];

export const lookPhotos: Record<LookId, PortfolioSlot> = {
  solo: { id: "solo", src: null, tone: "maroon" },
  sunda: { id: "sunda", src: null, tone: "gold" },
  modern: { id: "modern", src: null, tone: "ink" },
  white: { id: "white", src: null, tone: "ivory" },
};

export const heroPhoto: PortfolioSlot = { id: "hero", src: null, tone: "maroon" };

export const galleryPhotos: PortfolioSlot[] = [
  { id: "g1", src: null, tone: "ivory" },
  { id: "g2", src: null, tone: "maroon" },
  { id: "g3", src: null, tone: "gold" },
  { id: "g4", src: null, tone: "ink" },
  { id: "g5", src: null, tone: "maroon" },
  { id: "g6", src: null, tone: "ivory" },
  { id: "g7", src: null, tone: "gold" },
];

export const skinPhotos: { before: PortfolioSlot; after: PortfolioSlot } = {
  before: { id: "skin-before", src: null, tone: "ink" },
  after: { id: "skin-after", src: null, tone: "ivory" },
};
