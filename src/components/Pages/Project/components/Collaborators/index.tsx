import TeamMember from "@/components/shared/TeamMember";
import { profiles } from "@/lib/data/profile/profileData";
import type { Collaborator } from "@/lib/model/profile";
import { textFor, type Locale } from "@/lib/i18n";

function Credit({ lang, person }: { lang: Locale; person: Collaborator }) {
  const profile = profiles.find(({ id }) => id === person.id);
  const role = person.roles.map(({ name }) => name).join(" · ");
  if (profile) return <TeamMember lang={lang} person={profile} role={role} />;

  return (
    <div className="flex items-center gap-3">
      <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-full bg-[var(--panel)] font-mono text-sm text-royal dark:text-coral">
        {person.name.split(" ").map((part) => part[0]).join("")}
      </span>
      <p className="text-sm font-medium leading-snug text-[color:var(--ink)]">
        {person.name}
        <span className="mt-0.5 block text-xs font-normal text-[color:var(--muted)]">{role}</span>
      </p>
    </div>
  );
}

export function Collaborators({ lang, collaborators }: { lang: Locale; collaborators: Collaborator[] }) {
  if (!collaborators.length) return null;
  const columns = collaborators.length > 2 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-2";

  return (
    <section aria-labelledby="project-team-title">
      <h2
        id="project-team-title"
        className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-tight tracking-[-0.035em]"
      >
        {textFor(lang, "Zespół projektowy", "Project team", "Projektteam")}
      </h2>
      <ul className={`mt-6 grid gap-7 ${columns}`}>
        {collaborators.map((person) => (
          <li key={person.id ?? person.name} className="flex flex-col gap-3 only:col-span-full sm:only:flex-row sm:only:items-center sm:only:gap-10">
            <Credit lang={lang} person={person} />
            <p className="max-w-[52ch] text-sm leading-relaxed text-[color:var(--muted)]">{person.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
