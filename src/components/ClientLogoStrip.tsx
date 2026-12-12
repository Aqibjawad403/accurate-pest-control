"use client";

import Image from "next/image";
import styles from "./ClientLogoStrip.module.css";

const clientLogos = [
  {
    file: "department-of-health-abu-dhabi-approved-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from Department of Health Abu Dhabi",
  },
  {
    file: "dubai-municipality-approved-pest-control-company-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from Dubai Municipality",
  },
  {
    file: "abu-dhabi-public-health-centre-approved-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from Abu Dhabi Public Health Centre",
  },
  {
    file: "dubai-municipality-checked-pest-control-company-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from Dubai Municipality Checked",
  },
  {
    file: "ajman-municipality-and-planning-department-approved-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from Ajman Municipality and Planning Department",
  },
  {
    file: "iso-9001-2015-certified-pest-control-company-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from ISO 9001 2015 Certified Company",
  },
  {
    file: "ministry-of-climate-change-and-environment-uae-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from Ministry of Climate Change and Environment",
  },
  {
    file: "ras-al-khaimah-municipality-approved-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from Ras Al Khaimah Municipality",
  },
  {
    file: "sharjah-city-municipality-approved-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from Sharjah City Municipality",
  },
  {
    file: "ukas-management-systems-accreditation-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from UKAS Management Systems",
  },
  {
    file: "umm-al-quwain-municipality-approved-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from Umm Al Quwain Municipality",
  },
  {
    file: "urs-certified-management-systems-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from URS Certified Management Systems",
  },
  {
    file: "urs-iso-9001-united-registrar-of-systems-pest-control-dubai.webp",
    alt: "Accurate Pest Control Services LLC in Dubai approved from URS ISO 9001 United Registrar of Systems",
  },
].map((logo) => ({
  ...logo,
  src: `/home/${logo.file}`,
}));

function LogoTrack({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul className={styles.track} aria-hidden={ariaHidden || undefined}>
      {clientLogos.map((logo) => (
        <li className={styles.card} key={`${ariaHidden ? "dup" : "main"}-${logo.file}`}>
          <div className={styles.logoWrap}>
            <Image
              src={logo.src}
              alt={ariaHidden ? "" : logo.alt}
              width={197}
              height={70}
              unoptimized
              loading="eager"
              className={styles.logo}
              style={{ width: "auto", height: "auto" }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function ClientLogoStrip() {
  return (
    <section className={styles.section} aria-label="Our approvals" data-gsap-logos>
      <hr className={styles.divider} />
      <div className={styles.viewport}>
        <div className={styles.marquee}>
          <LogoTrack />
          <LogoTrack ariaHidden />
        </div>
      </div>
      <hr className={styles.divider} />
    </section>
  );
}
