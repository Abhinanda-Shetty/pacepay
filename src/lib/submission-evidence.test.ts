import { describe, expect, it } from "vitest";
import { MAX_EVIDENCE_FILE_SIZE_BYTES, parseEvidenceUrls, validateEvidenceFiles } from "./submission-evidence";

describe("submission evidence validation", () => {
  it("allows files at the limit and rejects larger files", () => {
    expect(validateEvidenceFiles([{ name: "allowed.zip", size: MAX_EVIDENCE_FILE_SIZE_BYTES }])).toBeNull();
    expect(validateEvidenceFiles([{ name: "large.zip", size: MAX_EVIDENCE_FILE_SIZE_BYTES + 1 }])).toBe(
      "large.zip exceeds the 20 MB file size limit.",
    );
  });

  it("parses valid HTTP and HTTPS evidence links", () => {
    expect(parseEvidenceUrls(" https://example.com/a http://example.org/b ")).toEqual({
      urls: ["https://example.com/a", "http://example.org/b"],
      error: null,
    });
  });

  it("rejects malformed or non-HTTP evidence links", () => {
    expect(parseEvidenceUrls("javascript:alert(1)")).toEqual({
      urls: [],
      error: "Evidence links must be valid HTTP or HTTPS URLs.",
    });
    expect(parseEvidenceUrls("not-a-url")).toEqual({
      urls: [],
      error: "Evidence links must be valid HTTP or HTTPS URLs.",
    });
  });
});
