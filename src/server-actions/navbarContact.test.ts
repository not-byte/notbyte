import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { validateContact } from "@/lib/validators/contact";

type Mail = { subject: string; to: string; replyTo: string; html: string; text: string };
const mockSendMail = jest.fn(async (mail: Mail) => ({ accepted: [mail.to] }));

jest.mock("nodemailer", () => ({
  createTransport: () => ({ sendMail: mockSendMail }),
}));

// Load the action after the transport mock, even when imports are hoisted.
const { send } = jest.requireActual<typeof import("./navbarContact")>(
  "./navbarContact",
);

function enquiry() {
  const form = new FormData();
  form.set("name", "  Łukasz O'Connor  ");
  form.set("email", "client@example.com");
  form.set("message", 'Check <img src="x"> & orders\nEvery morning.');
  return form;
}

describe("Contact form", () => {
  beforeEach(() => {
    jest.replaceProperty(process, "env", {
      ...process.env,
      EMAIL_USER: "team@example.com",
    });
    mockSendMail.mockClear();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each(["Paweł Żółć", "Anna Łącka-Żak", "Zoe\u0308 O’Neil", "明 李"])(
    "accepts the name %s",
    (name) => {
      const form = enquiry();
      form.set("name", name);
      expect(validateContact(form).success).toBe(true);
    },
  );

  it.each([20, 400])("accepts a message of %i characters", (length) => {
    const form = enquiry();
    form.set("message", "x".repeat(length));
    expect(validateContact(form).success).toBe(true);
  });

  it.each([
    ["name", "    "],
    ["name", "<img>"],
    ["email", "client"],
    ["message", "  " + "x".repeat(19)],
    ["message", "x".repeat(401)],
  ])("rejects invalid %s before sending", async (field, value) => {
    const form = enquiry();
    form.set(field, value);
    expect((await send(form, "pl")).success).toBe(false);
    expect(mockSendMail).not.toHaveBeenCalled();
  });

  it.each<["de" | "en", string, string]>([
    ["de", "Geben Sie Ihren Namen ein.", "Vielen Dank für Ihre Anfrage bei notByte"],
    ["en", "Enter your name.", "Thank you for contacting notByte"],
  ])("validates fields and sends confirmation in %s", async (locale, invalid, subject) => {
    const form = enquiry();
    form.delete("name");
    expect((await send(form, locale)).message).toBe(invalid);
    expect(mockSendMail).not.toHaveBeenCalled();
    expect((await send(enquiry(), locale)).success).toBe(true);
    const receipt = mockSendMail.mock.calls[1][0];
    expect(receipt.subject).toBe(subject);
    expect(receipt.text).toContain(subject);
    expect(receipt.html).toContain(`lang="${locale}"`);
  });

  it("falls back to English when the locale is missing", async () => {
    expect((await send(new FormData())).message).toBe("Enter your name.");
    expect(mockSendMail).not.toHaveBeenCalled();
  });

  it("explains missing and malformed fields in Polish", async () => {
    const form = enquiry();
    form.delete("name");
    expect((await send(form, "pl")).message).toBe("Podaj imię.");
    form.set("name", "Łukasz");
    form.set("email", "błąd");
    expect((await send(form, "pl")).message).toBe("Podaj poprawny adres e-mail.");
    form.set("email", "client@example.com");
    form.set("message", "Za krótka");
    expect((await send(form, "pl")).message).toContain("co najmniej 20 znaków");
    expect(mockSendMail).not.toHaveBeenCalled();
  });

  it("sends the team a safely formatted enquiry before a separate receipt", async () => {
    expect((await send(enquiry(), "pl")).success).toBe(true);
    expect(mockSendMail).toHaveBeenCalledTimes(2);
    const [[team], [receipt]] = mockSendMail.mock.calls;
    expect(team.to).toBe("team@example.com");
    expect(team.replyTo).toBe("client@example.com");
    expect(team.html).toContain("Łukasz O&#39;Connor");
    expect(team.html).toContain(
      "Check &lt;img src=&quot;x&quot;&gt; &amp; orders<br>Every morning.",
    );
    expect(team.text).toContain('Check <img src="x">');
    expect(receipt.to).toBe("client@example.com");
    expect(receipt.replyTo).toBe("info@notbyte.com");
    for (const body of [receipt.html, receipt.text]) {
      expect(body).toContain("Dziękujemy za kontakt z notByte");
      expect(body).not.toContain("Every morning");
    }
  });

  it("skips the receipt when the enquiry fails and keeps SMTP errors private", async () => {
    mockSendMail.mockRejectedValueOnce(new Error("internal details"));
    const result = await send(enquiry(), "pl");
    expect(result.error).toBe(true);
    expect(result.message).toContain("info@notbyte.com");
    expect(result.message).not.toContain("internal details");
    expect(mockSendMail).toHaveBeenCalledTimes(1);
    expect(mockSendMail.mock.calls[0][0].to).toBe("team@example.com");
  });

  it("reports a delivered enquiry even if the receipt fails", async () => {
    mockSendMail
      .mockResolvedValueOnce({ accepted: ["team@example.com"] })
      .mockRejectedValueOnce(new Error());
    const result = await send(enquiry(), "pl");
    expect(result.success).toBe(true);
    expect(result.error).toBe(false);
    expect(result.message).toContain("Otrzymaliśmy Twoją wiadomość");
    expect(result.message).toContain("potwierdzenia");
    expect(mockSendMail).toHaveBeenCalledTimes(2);
  });
});
