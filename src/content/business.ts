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
 * Gambar website. Saat ini ilustrasi yang dibuat dengan mcp-image (Gemini) untuk
 * presentasi; ganti dengan foto portofolio asli Ellenova sebelum go-live.
 * Sumber resolusi penuh: assets/source/ (lihat docs/asset-manifest.json).
 */
export const looks = ["solo", "sunda", "modern", "white"] as const;
export type LookId = (typeof looks)[number];

export const images = {
  hero: "/images/hero.jpg",
  looks: {
    solo: "/images/look-solo.jpg",
    sunda: "/images/look-sunda.jpg",
    modern: "/images/look-modern.jpg",
    white: "/images/look-white.jpg",
  } satisfies Record<LookId, string>,
  services: {
    engagement: "/images/svc-engagement.jpg",
    prewedding: "/images/svc-prewedding.jpg",
    graduation: "/images/svc-graduation.jpg",
    party: "/images/svc-party.jpg",
  } as Record<string, string>,
  skin: "/images/skin.jpg",
  attire: "/images/attire.jpg",
  portfolio: [
    "/images/pf-pelaminan.jpg",
    "/images/pf-bts.jpg",
    "/images/pf-eye.jpg",
    "/images/pf-garden.jpg",
    "/images/look-white.jpg",
    "/images/svc-prewedding.jpg",
  ],
};
