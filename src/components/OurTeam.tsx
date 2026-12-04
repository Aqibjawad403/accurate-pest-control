import Image from "next/image";

type ContactAction = {
  type: "whatsapp" | "call" | "email";
  href: string;
  label: string;
  icon: string;
};

const team: {
  name: string;
  role: string;
  image: string;
  alt: string;
  contacts: ContactAction[];
}[] = [
  {
    name: "Catherine Li",
    role: "Customer Service Executive / Admin",
    image: "/home/catherine-li-customer-service-executive.webp",
    alt:
      "Catherine Li, customer service executive At Accurate pest control services LLC in Dubai",
    contacts: [
      {
        type: "whatsapp",
        href: "https://wa.me/971521528725",
        label: "WhatsApp +971 52 152 8725",
        icon: "/whastapp.svg",
      },
      {
        type: "call",
        href: "tel:8008725",
        label: "Call 800 8725",
        icon: "/call.svg",
      },
    ],
  },
  {
    name: "Sathya Murugan",
    role: "Assistant Operations Manager",
    image: "/home/sathya-murugan-assistant-operations-manager.webp",
    alt:
      "Sathya Murugan , Assistant Operations Manager At Accurate pest control services LLC in Dubai",
    contacts: [
      {
        type: "email",
        href: "mailto:info@accuratepestcontrol.ae",
        label: "Email info@accuratepestcontrol.ae",
        icon: "/email.svg",
      },
    ],
  },
  {
    name: "Malik Numan",
    role: "Operations Manager",
    image: "/home/malik-numan-operations-manager.webp",
    alt:
      "Malik Numan, Operations Manager at Accurate pest control services LLC in Dubai",
    contacts: [
      {
        type: "email",
        href: "mailto:operations@accuratepestcontrol.ae",
        label: "Email operations@accuratepestcontrol.ae",
        icon: "/email.svg",
      },
    ],
  },
];

type OurTeamProps = {
  background?: "white" | "gray";
  description?: string;
};

export default function OurTeam({
  background = "gray",
  description,
}: OurTeamProps = {}) {
  return (
    <section
      className={`w-full px-16 py-16 max-lg:px-10 max-sm:px-5 max-sm:py-12 ${
        background === "white" ? "bg-white" : "bg-[#F2F2F2]"
      }`}
    >
      <div className="flex flex-col items-center">
        <div
          className="flex h-[41px] items-center justify-center gap-2.5 rounded-[30px] border-[0.5px] border-[#B6B6B6] bg-[#EDEDED] px-[18px] py-[9px] opacity-100"
          data-gsap-badge
        >
          <span className="text-[18px] leading-none font-normal text-[#444444]">
            OUR TEAM
          </span>
        </div>

        <h2
          className="mt-6 max-w-[900px] text-center text-[45px] leading-none font-bold text-[#222222] max-sm:text-[28px]"
          data-gsap-split
        >
          Get help from our team
        </h2>
        {description && (
          <p
            className="mt-4 max-w-[700px] text-center text-[18px] leading-[1.4] text-[#666666] max-sm:text-[16px]"
            data-gsap-copy
          >
            {description}
          </p>
        )}
      </div>

      <div className="mt-14 grid grid-cols-1 justify-items-center gap-6 md:grid-cols-2 xl:grid-cols-3">
        {team.map((member, index) => (
          <article
            key={`${member.name}-${index}`}
            className="group relative flex aspect-[21/20] w-full max-w-[420px] flex-col justify-end gap-2 overflow-hidden rounded-[20px] bg-[#D9D9D9] px-6 pb-6 opacity-100"
            data-gsap-card
          >
            <Image
              src={member.image}
              alt={member.alt}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div
              className="pointer-events-none absolute inset-0 rounded-[20px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0, 0, 0, 0) 42%, rgba(0, 0, 0, 0.22) 68%, rgba(0, 0, 0, 0.92) 100%)",
              }}
              aria-hidden
            />

            <div className="relative z-10 flex flex-col">
              <h3 className="text-[32px] leading-none font-semibold tracking-[0.2px] text-white max-sm:text-[24px]">
                {member.name}
              </h3>
              <p className="mt-2 text-[16px] leading-none font-normal tracking-[0.2px] text-white">
                {member.role}
              </p>
              <div className="mt-3 flex h-9 items-center gap-2.5 opacity-100 transition-all duration-300 lg:mt-0 lg:h-0 lg:overflow-hidden lg:opacity-0 lg:group-hover:mt-3 lg:group-hover:h-9 lg:group-hover:opacity-100 lg:group-focus-within:mt-3 lg:group-focus-within:h-9 lg:group-focus-within:opacity-100">
                {member.contacts.map((contact) => (
                  <a
                    key={contact.href}
                    href={contact.href}
                    target={
                      contact.type === "whatsapp" ? "_blank" : undefined
                    }
                    rel={
                      contact.type === "whatsapp"
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={contact.label}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#32A849] transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Image
                      src={contact.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 object-contain brightness-0 invert"
                    />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
