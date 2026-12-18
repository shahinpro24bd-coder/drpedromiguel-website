import { describe, expect, it } from "vitest";
import indexHtml from "../../site/index.html?raw";
import fallback from "./fallback.generated.json?raw";

describe("self-hosted media", () => {
  it("uses bundled local images, never a hosting-specific preview proxy", () => {
    expect(indexHtml).not.toContain("lovable.app");
    expect(fallback).not.toContain("lovable.app");
    expect(indexHtml).toContain('src="/img/hero-doctor.png"');
    expect(indexHtml).toContain('src="/img/reel-1.webp"');
  });
});
