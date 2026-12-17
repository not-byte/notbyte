"use client";

import React, { useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { useRef, useEffect } from "react";
import DialogContext from "./dialogContext";
import { X } from "lucide-react";
import { useLocale } from "@/lib/providers";
import styles from "./dialog.module.css";

type Props = {
  title: string;
  children: React.ReactNode;
};

export default function Dialog({ title, children }: Props) {
  const lang = useLocale();
  const searchParams = useSearchParams();
  const dialogRef = useRef<null | HTMLDialogElement>(null);
  const showDialog = searchParams.get("showDialog");

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
    const newUrl = new URL(window.location.href);
    newUrl.searchParams.delete("showDialog");
    window.history.replaceState(null, "", newUrl.toString());
  }, []);

  useEffect(() => {
    if (showDialog === "y") {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [showDialog]);

  const dialog =
    showDialog === "y" ? (
      <DialogContext.Provider value={{ closeDialog }}>
        <dialog
          ref={dialogRef}
          aria-labelledby="dialog-title"
          onCancel={closeDialog}
          className={`${styles.dialog} w-[calc(100%-32px)] max-w-lg border border-[var(--line)] bg-[var(--page-bg)] p-4 text-[color:var(--ink)] shadow-xl backdrop:bg-night-900/60 backdrop:backdrop-blur-sm sm:p-8`}
        >
          <div className="mb-2 flex items-center justify-between sm:mb-5">
            <h2 id="dialog-title" className="text-3xl font-medium tracking-tight">
              {title}<span aria-hidden="true" className="text-coral">_</span>
            </h2>
            <button
              type="button"
              onClick={closeDialog}
              aria-label={{ pl: "Zamknij okno", de: "Dialog schließen", en: "Close dialog" }[lang]}
              className="-mr-2 grid size-10 place-items-center transition-colors hover:text-royal dark:hover:text-coral"
            >
              <X size={21} />
            </button>
          </div>
          {children}
        </dialog>
      </DialogContext.Provider>
    ) : null;

  return dialog;
}
