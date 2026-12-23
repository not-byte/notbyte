"use client";

import { type ReactNode, Suspense, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Dialog from "@/UI/Dialog";
import { useLocale } from "@/lib/providers";
import { navigation } from "./copy";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";
import type { MenuPanels } from "./MenuPanel";
import NavigationMenu from "./NavigationMenu";
import styles from "./menu.module.css";

function LoadingForm() {
  const lang = useLocale();
  return <p role="status">{navigation[lang].loading}</p>;
}

const Contact = dynamic(() => import("../shared/Contact").then((module) => module.Contact), {
  loading: LoadingForm,
});
const Toaster = dynamic(() => import("react-hot-toast").then((module) => module.Toaster), {
  loading: () => null,
});

export default function Navbar({ children, menus }: { children: ReactNode; menus: MenuPanels }) {
  const lang = useLocale();
  const pathname = usePathname();
  const [hasSent, setHasSent] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-[var(--page-bg)] text-[color:var(--ink)]">
      <nav
        aria-label={navigation[lang].main}
        className={`site-frame relative grid h-[72px] items-center gap-2 px-[var(--gutter)] sm:gap-3 ${styles.navbar}`}
      >
        <Logo lang={lang} />
        <NavigationMenu key={pathname} panels={menus} />
        <div className="flex items-center justify-self-end gap-2 sm:gap-4">
          <LanguageSwitcher key={pathname} pathname={pathname} />
          {children}
        </div>
      </nav>
      <Suspense fallback={null}>
        <Dialog title={navigation[lang].contact}>
          <Contact pathname={pathname} onSent={() => setHasSent(true)} />
        </Dialog>
      </Suspense>
      {hasSent && <Toaster position="bottom-right" />}
    </header>
  );
}
