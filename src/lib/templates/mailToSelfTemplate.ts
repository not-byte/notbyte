import type { Contact } from "@/lib/validators/contact";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function mailToSelfTemplate({ name, email, message }: Contact) {
  return {
    text: `${name} <${email}>\n\n${message}`,
    html: `
      <p><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p>
      <p>${escapeHtml(message).replace(/\r\n?|\n/g, "<br>")}</p>
    `,
  };
}
