import Image from "next/image";
import styles from "./Certifications.module.css";

const certificates = [
  {
    src: "/home/npma-national-pest-management-association-member-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from NPMA National Pest Management Association",
  },
  {
    src: "/home/foodwatch-pest-control-company-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from FoodWatch",
  },
  {
    src: "/home/bpca-british-pest-control-association-observer-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from BPCA British Pest Control Association",
  },
  {
    src: "/home/iaf-multilateral-recognition-arrangement-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from IAF Multilateral Recognition Arrangement",
  },
  {
    src: "/home/haccp-certified-pest-control-company-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from HACCP Certification",
  },
];

function CertCard({
  src,
  alt,
  gsap = false,
}: {
  src: string;
  alt: string;
  gsap?: boolean;
}) {
  return (
    <div
      className={
        gsap
          ? "flex h-[110px] w-full max-w-[260px] items-center justify-center rounded-[15px] border border-[#E7E7E7] bg-[#F2F2F2] px-5 py-4"
          : styles.card
      }
      data-gsap-card={gsap ? true : undefined}
    >
      <Image
        src={src}
        alt={alt}
        width={182}
        height={70}
        unoptimized
        className="h-[70px] w-[182px] object-contain opacity-100"
      />
    </div>
  );
}

function CertTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className={styles.track} aria-hidden={ariaHidden || undefined}>
      {certificates.map((cert) => (
        <CertCard key={`${ariaHidden ? "dup" : "main"}-${cert.src}`} {...cert} />
      ))}
    </div>
  );
}

export default function Certifications() {
  return (
    <section className="w-full px-5 py-12 sm:px-16 sm:py-16">
      <h2
        className="text-center text-[32px] leading-none font-semibold text-[#222222]"
        data-gsap-split
      >
        Recognized, Certified & Approved by UAE Authorities
      </h2>

      {/* Desktop / tablet grid */}
      <div className={styles.desktopGrid}>
        {certificates.map((cert) => (
          <CertCard key={cert.src} {...cert} gsap />
        ))}
      </div>

      {/* Mobile auto-scroll carousel */}
      <div className={styles.viewport}>
        <div className={styles.marquee}>
          <CertTrack />
          <CertTrack ariaHidden />
        </div>
      </div>
    </section>
  );
}
