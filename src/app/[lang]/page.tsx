import { notFound } from "next/navigation";
import { business } from "@/content/business";
import { getDictionary, hasLocale } from "@/content/dictionaries";
import { MotionLayer } from "@/components/motion/MotionLayer";
import { Areas } from "@/components/sections/Areas";
import { Attire } from "@/components/sections/Attire";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { FloatingWa } from "@/components/sections/FloatingWa";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Looks } from "@/components/sections/Looks";
import { Marquee } from "@/components/sections/Marquee";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { Proof } from "@/components/sections/Proof";
import { Services } from "@/components/sections/Services";
import { Skin } from "@/components/sections/Skin";

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);

  // LocalBusiness hanya dari fakta terverifikasi (tanpa rating buatan).
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: business.name,
    description: dict.meta.description,
    telephone: "+62 812-3595-3379",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: "Kota Kediri",
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: "ID",
    },
    geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: business.hours.opens,
      closes: business.hours.closes,
    },
    areaServed: business.areas,
    sameAs: [business.instagram.url, business.linktree],
  };

  return (
    <>
      <a className="skip-link" href="#main">{dict.nav.skip}</a>
      <Header dict={dict} locale={lang} />
      <main id="main">
        <Hero dict={dict} />
        <Marquee dict={dict} />
        <Proof dict={dict} locale={lang} />
        <Looks dict={dict} />
        <Services dict={dict} />
        <Skin dict={dict} />
        <Portfolio dict={dict} />
        <Attire dict={dict} />
        <Process dict={dict} />
        <Areas dict={dict} />
        <Faq dict={dict} />
      </main>
      <Contact dict={dict} />
      <FloatingWa message={dict.wa.general} label={dict.cta.floating} />
      <MotionLayer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
