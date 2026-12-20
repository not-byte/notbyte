import { notFound } from "next/navigation";

// Reach the localized not-found boundary for nested URLs without a matching page.
export default function MissingPage() {
  notFound();
}
