export interface Faq {
  id: string;
  question: string;
  answer: string;
  example?: { href: `#${string}` | `/${string}`; label: string };
}
