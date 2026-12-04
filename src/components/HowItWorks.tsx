import Image from "next/image";
import Link from "next/link";
import { ArrowDot } from "@/components/ArrowButton";

const steps = [
  {
    number: "01",
    title: "Inspection & Assessment",
    description:
      "We inspect your property to identify pests and assess the infestation.",
    inverted: false,
  },
  {
    number: "02",
    title: "Customized Pest Treatment",
    description:
      "Our trained team applies effective treatments tailored to your needs.",
    inverted: true,
  },
  {
    number: "03",
    title: "Protection & Prevention",
    description:
      "We provide preventive guidance to help keep your property pest-free.",
    inverted: false,
  },
] as const;

export default function HowItWorks() {
  return (
    <section className="w-full bg-white px-16 py-16 max-lg:px-10 max-sm:px-5 max-sm:py-12">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,640px)_minmax(0,1fr)] lg:gap-16 xl:gap-[100px]">
        <div className="flex min-w-0 flex-col">
          <div
            className="flex h-[41px] w-fit items-center justify-center gap-2.5 rounded-[30px] border-[0.5px] border-[#B6B6B6] bg-[#EDEDED] px-[18px] py-[9px] opacity-100"
            data-gsap-badge
          >
            <span className="text-[18px] leading-none font-normal text-[#444444]">
              HOW IT WORK
            </span>
          </div>

          <h2
            className="mt-6 max-w-[640px] text-[45px] leading-none font-bold text-[#222222] max-sm:text-[28px]"
            data-gsap-split
          >
            Three Simple Steps to a Pest-Free Environment
          </h2>

          <p
            className="mt-5 max-w-[560px] text-[18px] leading-none font-normal text-[#666666] max-sm:text-[16px] max-sm:leading-[1.4]"
            data-gsap-copy
          >
            We make pest control simple with a professional approach and
            effective solutions.
          </p>

          <div
            className="relative mt-10 h-[320px] w-full max-w-[640px] overflow-hidden rounded-[20px] bg-[#E0E0E0] opacity-100 max-sm:mt-8 max-sm:h-[220px]"
            data-gsap-reveal
          >
            <Image
              src="/home/bed-bug-inspection-dubai.webp"
              alt="Gloved hands checking a white mattress with torch and magnifier, bed bug inspection in Dubai"
              fill
              sizes="(max-width: 1024px) 100vw, 640px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="flex w-full flex-col gap-5 lg:pt-2">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className={`flex w-full max-w-[417px] flex-col items-start rounded-[20px] border p-6 opacity-100 max-sm:max-w-none ${
                step.inverted
                  ? "ml-auto border-[#32A849] bg-[#32A849] max-lg:ml-0 lg:translate-x-6 xl:translate-x-10"
                  : "border-[#D8D8D8] bg-[#F7F7F7]"
              } ${index === 0 ? "lg:self-start" : ""} ${
                index === 2 ? "lg:self-start" : ""
              }`}
              data-gsap-card
            >
              <div
                className={`flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full ${
                  step.inverted ? "bg-white" : "bg-[#32A849]"
                }`}
                data-gsap-step-number
              >
                <span
                  className={`text-[22px] leading-none font-semibold ${
                    step.inverted ? "text-[#32A849]" : "text-white"
                  }`}
                >
                  {step.number}
                </span>
              </div>

              <h3
                className={`mt-5 text-[22px] leading-none font-semibold max-sm:text-[20px] ${
                  step.inverted ? "text-white" : "text-[#222222]"
                }`}
              >
                {step.title}
              </h3>
              <p
                className={`mt-3 text-[16px] leading-[1.35] font-normal ${
                  step.inverted ? "text-white/90" : "text-[#666666]"
                }`}
              >
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div
        className="mt-14 flex w-full flex-col items-start justify-between gap-6 rounded-[20px] bg-[#32A849] px-10 py-8 sm:flex-row sm:items-center max-sm:mt-10 max-sm:px-6 max-sm:py-7"
        data-gsap-cta
      >
        <div className="min-w-0 max-w-[720px]">
          <h3 className="text-[32px] leading-none font-bold text-white max-sm:text-[24px]">
            Ready to Protect Your Property?
          </h3>
          <p className="mt-3 text-[18px] leading-[1.35] font-normal text-white/90 max-sm:text-[16px]">
            We make pest control simple with a professional approach and
            effective solutions.
          </p>
        </div>

        <Link
          href="/contact"
          className="btn-white group inline-flex h-[54px] w-fit shrink-0 items-center justify-between gap-2.5 whitespace-nowrap rounded-[27px] py-3 pr-3 pl-5 font-['Inter',var(--font-plus-jakarta),sans-serif] text-[18px] leading-none font-normal"
          data-gsap-action
        >
          <span className="whitespace-nowrap">Book Your Service Today</span>
          <ArrowDot variant="green" />
        </Link>
      </div>
    </section>
  );
}
