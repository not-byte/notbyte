import { getImageProps } from "next/image";
import { FaLinkedinIn } from "react-icons/fa";
import { GlitchSweep } from "@/UI/Glitch/GlitchSweep";
import type { Profile } from "@/lib/model/profile";
import { textFor, type Locale } from "@/lib/i18n";

type Props = {
  lang: Locale;
  person: Pick<Profile, "name" | "image" | "socials">;
  role?: string;
};

export default function TeamMember({ person, role, lang }: Props) {
  const { name, image, socials } = person;
  const linkedin = socials.find(({ icon }) => icon === "LinkedIn");
  const surnameStart = name.lastIndexOf(" ") + 1;
  const { props } = getImageProps({ src: image, alt: "", sizes: "48px", fill: true, className: "object-cover" });
  return (
    <a
      href={linkedin?.url}
      className="group inline-flex w-fit max-w-full items-center gap-3 text-left outline-offset-4"
    >
      <span className="relative size-12 shrink-0 overflow-hidden rounded-full grayscale transition-[filter] group-hover:grayscale-0 group-focus-visible:grayscale-0 motion-reduce:transition-none">
        <img {...props} alt="" />
        {linkedin && <GlitchSweep surface="portrait" />}
      </span>
      <span>
        <span className="text-sm font-medium leading-snug text-[color:var(--ink)] underline-offset-4 group-hover:underline group-focus-visible:underline">
          {name.slice(0, surnameStart)}
          <span className="whitespace-nowrap">
            {name.slice(surnameStart)}
            {linkedin && <FaLinkedinIn size={13} className="ml-2 inline" aria-hidden="true" />}
          </span>
        </span>
        {role && <span className="mt-0.5 block text-xs leading-snug text-[color:var(--muted)]">{role}</span>}
        {linkedin && <span className="sr-only"> {textFor(lang, "na LinkedIn", "on LinkedIn", "auf LinkedIn")}</span>}
      </span>
    </a>
  );
}
