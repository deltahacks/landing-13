import Image, { type StaticImageData } from "next/image";
import { Fragment } from "react";

import accenture from "~/assets/sponsors/current/accenture.png";
import adaption from "~/assets/sponsors/current/adaption.png";
import backboard from "~/assets/sponsors/current/backboard.png";
import dotcv from "~/assets/sponsors/current/dotcv.svg";
import genesys from "~/assets/sponsors/current/genesys.png";
import incogni from "~/assets/sponsors/current/incogni.png";
import jamesDyson from "~/assets/sponsors/current/jamesdyson.png";
import johnnysCafe from "~/assets/sponsors/current/johnnyscafe.svg";
import manulife from "~/assets/sponsors/current/manulife.svg";
import nordpass from "~/assets/sponsors/current/nordpass.png";
import nordvpn from "~/assets/sponsors/current/nordvpn.png";
import otpp from "~/assets/sponsors/current/otpp.png";
import prune from "~/assets/sponsors/current/prune.png";
import saily from "~/assets/sponsors/current/saily.png";
import tailscale from "~/assets/sponsors/current/tailscale.svg";
import teaHut from "~/assets/sponsors/current/teahut.svg";
import tenstorrent from "~/assets/sponsors/current/tenstorrent.svg";
import tinkered from "~/assets/sponsors/current/tinkered.svg";
import wsp from "~/assets/sponsors/current/wsp.png";
import mcmaster from "~/assets/sponsors/current/mcmaster.svg";
import mes from "~/assets/sponsors/current/mes.svg";
import carDino from "~/assets/sponsors/car-dino.svg";
import windowBottom from "~/assets/sponsors/window-bottom.svg";
import windowTop from "~/assets/sponsors/window-top.svg";
import gearDino from "~/assets/sponsors/yellow-gear-dino.svg";

type Size = "xlarge" | "large" | "medium" | "small";

/** `null` is an unsold slot. */
type Slot = { name: string; href?: string; logo?: StaticImageData } | null;

type Mascot = { src: StaticImageData; className: string };

type Shelf = { size: Size; slots: Slot[]; mascot?: Mascot };

const GEAR_DINO: Mascot = {
  src: gearDino,
  className: "mr-[10%] ml-auto w-[45%] translate-y-[1.2vw]",
};
const CAR_DINO: Mascot = {
  src: carDino,
  className: "mx-auto w-[95%] translate-y-[0.5vw]",
};

const GOLD: Slot[] = [
  {
    name: "McMaster Engineering Society",
    href: "https://www.macengsociety.ca/",
    logo: mes,
  },
  {
    name: "McMaster Engineering",
    href: "https://www.eng.mcmaster.ca/",
    logo: mcmaster,
  },
];

const SILVER: Slot[] = [
  {
    name: "Manulife | John Hancock",
    href: "https://www.manulife.ca/",
    logo: manulife,
  },
  { name: "Tailscale", href: "https://tailscale.com/", logo: tailscale },
];

const BRONZE: Slot[] = [
  { name: "Accenture", href: "https://www.accenture.com/", logo: accenture },
  {
    name: "James Dyson Foundation",
    href: "https://www.jamesdysonaward.org/",
    logo: jamesDyson,
  },
  { name: "Genesys", href: "https://www.genesys.com/", logo: genesys },
  {
    name: "Ontario Teachers' Pension Plan",
    href: "https://www.otpp.com/",
    logo: otpp,
  },
  { name: "Tenstorrent", href: "https://tenstorrent.com/", logo: tenstorrent },
  { name: "WSP", href: "https://www.wsp.com/", logo: wsp },
];

const IN_KIND: Slot[] = [
  { name: "Backboard.io", href: "https://backboard.io/", logo: backboard },
  { name: "Tinkered", href: "https://tinkered.ai/", logo: tinkered },
  { name: "NordVPN", href: "https://nordvpn.com/hackathons", logo: nordvpn },
  { name: "NordPass", href: "https://nordpass.com/", logo: nordpass },
  { name: "Saily", href: "https://saily.com/", logo: saily },
  { name: "Incogni", href: "https://incogni.com/", logo: incogni },
  { name: "Prune", href: "https://www.withprune.com/", logo: prune },
  { name: "Adaption", href: "https://adaptionlabs.ai/", logo: adaption },
  { name: ".cv domains", href: "https://ola.cv/", logo: dotcv },
  { name: "Johnny's Cafe", logo: johnnysCafe },
  { name: "Tea Hut", logo: teaHut },
];

const COLUMNS: Shelf[][] = [
  [
    { size: "large", slots: SILVER, mascot: GEAR_DINO },
    { size: "small", slots: IN_KIND },
  ],
  [
    { size: "xlarge", slots: GOLD },
    { size: "medium", slots: BRONZE, mascot: CAR_DINO },
  ],
];

const MOBILE: Shelf[] = [
  { size: "xlarge", slots: GOLD },
  { size: "large", slots: SILVER },
  { size: "medium", slots: BRONZE },
  { size: "small", slots: IN_KIND },
];

const SHELF_STACK: Record<Size, string> = {
  xlarge: "text-[min(22vw,5.5rem)] md:text-[max(1.375rem,8vw)]",
  large: "text-[min(16vw,4rem)] md:text-[max(1.25rem,5vw)]",
  medium: "text-[min(13.5vw,3.375rem)] md:text-[max(1.125rem,4.6vw)]",
  small: "text-[min(11vw,2.75rem)] md:text-[max(1rem,4.2vw)]",
};

// Anchored in vw (the old 1440/1684 frame) so they stay put when the shelves grow.
const WINDOWS: { src: StaticImageData; className: string }[] = [
  { src: windowTop, className: "top-[18vw] -left-[4vw]" },
  { src: windowTop, className: "top-[8.5vw] -right-[3.5vw]" },
  { src: windowBottom, className: "top-[63.5vw] -left-[2vw]" },
  { src: windowBottom, className: "top-[63.5vw] -right-[3.3vw]" },
];

// Constant area per logo so wide and squat marks carry equal weight.
const LOGO_AREA = 2.4;

function logoBox({ width, height }: StaticImageData) {
  const aspect = width / height;
  return {
    width: `${Math.sqrt(LOGO_AREA * aspect).toFixed(2)}em`,
    height: `${Math.sqrt(LOGO_AREA / aspect).toFixed(2)}em`,
  };
}

function PlaceholderMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className="h-[0.9em] w-[0.9em]"
    >
      <path d="M10 3h11l-7 8.5H3z" />
      <path d="M10 12.5h11L14 21H3z" />
    </svg>
  );
}

function Logo({ slot }: { slot: Slot }) {
  const className = "flex items-center gap-[0.3em] font-bold italic";
  const content = slot?.logo ? (
    <Image
      src={slot.logo}
      alt={slot.name}
      style={logoBox(slot.logo)}
      className="max-w-full object-contain brightness-0 invert"
      sizes="25vw"
    />
  ) : slot ? (
    <span className="text-[0.6em] whitespace-nowrap">{slot.name}</span>
  ) : (
    <>
      <PlaceholderMark />
      logo
    </>
  );

  return slot?.href ? (
    <a
      className={className}
      href={slot.href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

function Column({ shelves }: { shelves: Shelf[] }) {
  return (
    <div className="relative isolate flex flex-1 flex-col items-center text-white">
      {["left-[3%] md:left-[5%]", "right-[3%] md:right-[5%]"].map((side) => (
        <span
          key={side}
          aria-hidden
          className={`absolute -inset-y-[100vw] -z-10 w-[max(2px,0.15vw)] bg-[repeating-linear-gradient(165deg,#2f2d2b_0_3px,#6b625a_3px_4px)] [mask-image:linear-gradient(to_bottom,rgb(0_0_0/0.3)_calc(100vw-12vw),black_100vw)] opacity-70 blur-[0.5px] ${side}`}
        />
      ))}
      {shelves.map(({ size, slots, mascot }, shelfIndex) => (
        <Fragment key={shelfIndex}>
          <div
            className={`flex flex-col items-center gap-[0.75em] leading-none ${SHELF_STACK[size]}`}
          >
            {slots.map((slot, slotIndex) => (
              <Logo key={slotIndex} slot={slot} />
            ))}
          </div>
          <div className="mt-[6vw] mb-[4.85vw] w-full">
            {mascot && (
              <Image
                src={mascot.src}
                alt=""
                className={`h-auto select-none ${mascot.className}`}
                sizes="25vw"
              />
            )}
            <div className="h-[3.6vw] w-full bg-[#3E332D] md:h-[2.1vw]" />
          </div>
        </Fragment>
      ))}
    </div>
  );
}

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="relative w-full scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#3C2520_0%,#7C5A4A_50%,#8F6E5E_calc(100%-max(18vw,8rem)),#F3F2F1_100%)] px-[11vw] pt-[13vw] pb-28 md:min-h-[116.94vw] md:pt-[7vw] md:pb-[6vw]"
    >
      {/* Shadow under the Speakers wood panel so the seam fades instead of cutting. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[6vw] bg-gradient-to-b from-black/45 to-transparent"
      />
      <h2
        id="sponsors-heading"
        className="font-display relative z-30 text-center text-[max(1.75rem,3.2vw)] text-white"
      >
        Our Sponsors
      </h2>
      <div className="relative z-20 mt-[13.5vw] hidden items-start justify-center gap-[1.85vw] md:flex">
        {COLUMNS.map((shelves, columnIndex) => (
          <Column key={columnIndex} shelves={shelves} />
        ))}
      </div>
      <div className="relative z-20 mt-[13.5vw] flex md:hidden">
        <Column shelves={MOBILE} />
      </div>
      {WINDOWS.map(({ src, className }, index) => (
        <Image
          key={index}
          src={src}
          alt=""
          className={`absolute z-10 h-auto w-[19.5vw] max-md:hidden ${className}`}
          sizes="20vw"
        />
      ))}
    </section>
  );
}
