export type Theme = "dark" | "light";
type Preference = Theme | "essential";

const name = "notbyte_preferences";
export const preferenceDays = 180;

// Keep the initial paint in sync with the saved theme on statically rendered pages.
export const initialThemeScript = `try {
  if (document.cookie.split('; ').includes('${name}=light')) {
    document.documentElement.classList.remove('dark');
  }
} catch {}`;

export function readPreference(): Preference | null {
    try {
        const cookie = document.cookie
            .split("; ")
            .find((item) => item.startsWith(name + "="));
        const value = cookie?.slice(name.length + 1);
        if (value === "essential" || value === "dark" || value === "light")
            return value;
    } catch {
        // Some browsers block access to cookies entirely.
    }
    return null;
}

export function savePreference(value: Preference) {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    try {
        document.cookie = `${name}=${value}; Path=/; Max-Age=${preferenceDays * 86400}; SameSite=Lax${secure}`;
    } catch {
        // The choice can still be applied for this visit.
    }
}

export function allowMetrics() {
    try {
        return document.cookie.split("; ").includes("notbyte_metrics=yes");
    } catch {
        return false;
    }
}

export function setMetricsConsent(allowed: boolean) {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    try {
        document.cookie = `notbyte_metrics=${allowed ? "yes" : ""}; Path=/; Max-Age=${allowed ? preferenceDays * 86400 : 0}; SameSite=Lax${secure}`;
    } catch {
        /* No storage means no optional measurements. */
    }
}
