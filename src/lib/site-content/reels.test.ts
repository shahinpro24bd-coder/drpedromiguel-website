import { describe, expect, it } from "vitest";
import indexHtml from "../../site/index.html?raw";

const REELS = ["DQE8Oe6DIFP", "DhBz9GEz6bA", "DdKYaU5AJSj", "DWhmxtJDrV_", "Dg0N-mwTYF_", "DRCY-grDWyx"];

describe("home Reel gallery", () => {
  it("ships all six of Dr. Pedro Miguel's Reels as local posters linking to Instagram", () => {
    for (const reel of REELS) {
      expect(indexHtml).toContain(`data-reel-play="${reel}"`);
      expect(indexHtml).toContain(`https://www.instagram.com/reel/${reel}/`);
    }
    expect(indexHtml.match(/data-reel-play=/g)).toHaveLength(6);
    expect(indexHtml).not.toMatch(/<iframe[^>]+instagram\.com/i);
    expect(indexHtml).toContain('src="js/reels.js"');
  });
});
