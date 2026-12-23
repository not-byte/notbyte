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
          className={styles.dialog}
        >
          <div className={styles.top}>
            <h2 id="dialog-title">{title} · notByte</h2>
            <button
              type="button"
              onClick={closeDialog}
              aria-label={{ pl: "Zamknij okno", de: "Dialog schließen", en: "Close dialog" }[lang]}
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
