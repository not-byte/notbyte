import { expect, it } from "@jest/globals";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { statSync } from "node:fs";
import Providers from "@/lib/providers";
import { EurekaPreview } from "./EurekaPreview";

it("pairs all five Eureka screens with mobile previews and full-size originals", () => {
  render(<Providers lang="en"><EurekaPreview /></Providers>);
  const tabs = within(screen.getByRole("group", { name: "Eureka page preview" })).getAllByRole("button");
  const gallery = screen.getByRole("figure");
  expect(tabs).toHaveLength(5);
  const files = new Set<string>();
  for (const tab of tabs) {
    fireEvent.click(tab);
    expect(tab.getAttribute("aria-pressed")).toBe("true");
    const links = within(gallery).getAllByRole("link");
    const sources = gallery.querySelectorAll('source[type="image/avif"]');
    expect(sources).toHaveLength(2);
    expect(links).toHaveLength(2);
    links.forEach((link, index) => {
      const href = link.getAttribute("href")!;
      const slug = href.split("/").pop()!.replace(".jpg", "");
      expect(href.endsWith("-phone.jpg")).toBe(index === 1);
      expect(statSync("public" + href).size).toBeGreaterThan(0);
      files.add(href);
      const candidates = sources[index].getAttribute("srcset")!.split(", ");
      expect(candidates).toHaveLength(2);
      for (const candidate of candidates) {
        const [src, width] = candidate.split(" ");
        expect(src).toBe("/projects/eureka/previews/" + slug + "-" + parseInt(width, 10) + ".avif");
        expect(statSync("public" + src).size).toBeGreaterThan(0);
      }
    });
  }
  expect(files.size).toBe(10);
});
