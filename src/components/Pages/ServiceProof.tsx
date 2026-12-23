import type { LocalizedService } from "@/lib/data/services";
import type { Locale } from "@/lib/i18n";
import { Operations } from "./Services/Operations";
import { Studio } from "./Services/Studio";
import { Systems } from "./Services/Systems";

export default function ServiceProof({ path, lang }: { path: LocalizedService["path"]; lang: Locale }) {
  switch (path) {
    case "/agenci-ai":
    case "/automatyzacja-procesow":
      return <Operations lang={lang} ai={path === "/agenci-ai"} />;
    case "/integracje-systemow":
    case "/tworzenie-aplikacji":
      return <Systems lang={lang} integration={path === "/integracje-systemow"} />;
    case "/mvp-prototypy":
    case "/tworzenie-stron":
      return <Studio lang={lang} mvp={path === "/mvp-prototypy"} />;
  }
}
