import Image from "next/image";
import Link from "next/link";
import { ArrowDot } from "@/components/ArrowButton";
import {
  getListingBlurb,
  getPestDisplayName,
  getPestHref,
  getPestListingTreatments,
  getServiceHref,
  getServiceListingOptions,
  pestTreatments,
  serviceOptions,
} from "@/data/pest-services";

/** Home preview pest cards use dedicated /home assets (not pest detail images). */
export const HOME_PEST_CARD_MEDIA: Record<
  number,
  { image: string; alt: string }
> = {
  0: {
    image: "/home/red-ant-close-up.webp",
    alt:
      "Macro close-up of a red ant on a green surface showing eyes and mandibles, ant control in Dubai",
  },
  1: {
    image: "/home/american-cockroach-on-leaf.webp",
    alt:
      "American cockroach with long antennae resting on a green leaf, cockroach control Dubai",
  },
  2: {
    image: "/home/bed-bug-on-fabric.webp",
    alt:
      "Close-up of a single bed bug on white woven fabric, bed bug treatment in Dubai",
  },
  3: {
    image: "/home/brown-rat-close-up.webp",
    alt:
      "Side profile close-up of a brown rat with long whiskers, rodent control in Dubai",
  },
};

export default function Services({
  showViewAll = true,
  background = "gray",
  overlapCards = false,
  overlapStyle = "cards",
  limit,
  source = "pests",
  badge = "SERVICES",
  title = "Complete Pest Control Solutions for Every Environment",
  showNumbers = true,
  showTreatmentLabel = true,
  showImages = true,
  viewAllHref = "/pests",
  viewAllLabel = "View All Services",
  imageOverrides,
}: {
  showViewAll?: boolean;
  background?: "gray" | "white";
  overlapCards?: boolean;
  overlapStyle?: "cards" | "dividers";
  limit?: number;
  source?: "pests" | "services";
  badge?: string;
  title?: string;
  showNumbers?: boolean;
  showTreatmentLabel?: boolean;
  showImages?: boolean;
  viewAllHref?: string;
  viewAllLabel?: string;
  imageOverrides?: Record<number, { image: string; alt: string }>;
}) {
  const listingItems =
    source === "services"
      ? getServiceListingOptions()
      : getPestListingTreatments();

  // Home preview keeps slicing the full pest list (first N pests).
  const sourceItems =
    source === "pests" && limit != null
      ? pestTreatments.slice(0, limit)
      : limit != null
        ? listingItems.slice(0, limit)
        : listingItems;

  const services = sourceItems.map((service, index) => {
    const originalIndex =
      source === "services"
        ? serviceOptions.findIndex((item) => item.title === service.title)
        : pestTreatments.findIndex((item) => item.title === service.title);
    const mediaOverride =
      imageOverrides?.[originalIndex >= 0 ? originalIndex : index];

    return {
      ...service,
      image: mediaOverride?.image ?? service.image,
      alt: mediaOverride?.alt ?? service.alt,
      number: `${String(index + 1).padStart(2, "0")}.`,
      href:
        source === "services"
          ? getServiceHref(originalIndex >= 0 ? originalIndex : index)
          : getPestHref(originalIndex >= 0 ? originalIndex : index),
      displayTitle:
        source === "services"
          ? service.title
          : getPestDisplayName(service.title),
      blurb: getListingBlurb(service),
    };
  });
  const useDividers = !overlapCards || overlapStyle === "dividers";
  // Sticky overlap rows need an opaque fill so stacked cards don't show
  // through each other (bg-inherit is transparent if the parent has no fill).
  const rowBg = background === "white" ? "bg-white" : "bg-[#F2F2F2]";

  return (
    <section
      className={`w-full px-16 py-16 max-lg:px-10 max-sm:px-5 max-sm:py-12 ${
        background === "white" ? "bg-white" : "bg-[#F2F2F2]"
      }`}
    >
      <div className="flex flex-col items-center">
        <div
          className="flex h-[41px] w-fit min-w-[123px] items-center justify-center gap-2.5 rounded-[30px] border-[0.5px] border-[#B6B6B6] bg-[#EDEDED] px-[18px] py-[9px] opacity-100"
          data-gsap-badge
        >
          <span className="text-[18px] leading-none font-normal text-[#444444]">
            {badge}
          </span>
        </div>

        <h2
          className="mt-6 max-w-[900px] text-center text-[45px] leading-none font-bold text-[#222222] max-sm:text-[28px]"
          data-gsap-split
        >
          {title}
        </h2>
      </div>

      <div
        className={`mt-14 flex flex-col ${
          overlapCards && overlapStyle === "cards" ? "gap-4" : ""
        }`}
        data-gsap-overlap-cards={overlapCards ? "" : undefined}
      >
        {services.map((service, index) => (
          <div
            key={`${service.displayTitle}-${service.number}`}
            className={`grid grid-cols-1 items-center gap-8 py-10 lg:gap-10 ${
              showImages
                ? "lg:grid-cols-[1fr_minmax(280px,640px)_1fr]"
                : "lg:grid-cols-[1fr_1fr]"
            } ${
              overlapCards
                ? useDividers
                  ? `sticky border-b border-[#D9D9D9] ${rowBg} last:border-b-0 max-sm:!top-3 max-sm:gap-5 max-sm:py-6 motion-reduce:!static motion-reduce:!transform-none`
                  : `sticky rounded-[20px] border border-[#D8D8D8] ${rowBg} px-6 shadow-[0_16px_40px_rgba(0,0,0,0.08)] max-sm:!top-3 max-sm:gap-5 max-sm:py-6 motion-reduce:!static motion-reduce:!transform-none`
                : "border-b border-[#D9D9D9] last:border-b-0"
            }`}
            style={
              overlapCards
                ? {
                    top: `calc(96px + ${index * 12}px)`,
                    zIndex: index + 1,
                  }
                : undefined
            }
            data-gsap-row
          >
            <div className="flex flex-col gap-4">
              {showNumbers ? (
                <span className="text-[28px] leading-none font-bold text-[#111111]">
                  {service.number}
                </span>
              ) : null}
              <div className="max-w-[320px]">
                <h3 className="text-[32px] leading-none font-semibold text-[#111111] max-sm:text-[24px]">
                  {service.displayTitle}
                </h3>
                {showTreatmentLabel ? (
                  <p className="mt-2 text-[18px] leading-none font-normal text-[#666666] max-sm:text-[16px]">
                    Treatment
                  </p>
                ) : null}
              </div>
            </div>

            {showImages ? (
              <div
                className={`image-zoom relative h-[250px] w-full max-w-[640px] justify-self-center rounded-[20px] bg-[#E0E0E0] opacity-100 lg:justify-self-stretch ${
                  overlapCards ? "max-sm:h-[160px]" : ""
                }`}
                data-gsap-reveal
              >
                {service.image ? (
                  <Image
                    src={service.image}
                    alt={service.alt || service.displayTitle}
                    fill
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="object-cover"
                  />
                ) : null}
              </div>
            ) : null}

            <div
              className={`flex flex-col gap-6 ${overlapCards ? "max-sm:gap-4" : ""}`}
            >
              <p className="text-[16px] leading-[var(--line-height-normal)] font-normal text-[#666666]">
                {service.blurb}
              </p>
              <Link
                href={service.href}
                className="text-[16px] leading-none font-normal text-[#666666] underline decoration-solid"
              >
                View More
              </Link>
            </div>
          </div>
        ))}
      </div>

      {showViewAll && (
        <div className="mt-10 flex justify-center">
          <Link
            href={viewAllHref}
            className="btn-green group inline-flex h-[54px] min-w-[218px] shrink-0 items-center justify-between gap-2.5 rounded-[27px] py-3 pr-3 pl-5 text-[18px] leading-none font-normal"
          >
            <span>{viewAllLabel}</span>
            <ArrowDot variant="white" />
          </Link>
        </div>
      )}
    </section>
  );
}
