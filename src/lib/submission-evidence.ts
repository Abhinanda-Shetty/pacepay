export const MAX_EVIDENCE_FILE_SIZE_BYTES = 20 * 1024 * 1024;

export function validateEvidenceFiles(files: readonly Pick<File, "name" | "size">[]): string | null {
  const oversized = files.find((file) => file.size > MAX_EVIDENCE_FILE_SIZE_BYTES);
  return oversized ? `${oversized.name} exceeds the 20 MB file size limit.` : null;
}

export function parseEvidenceUrls(value: string): { urls: string[]; error: string | null } {
  const urls = value.trim().split(/\s+/).filter(Boolean);
  for (const url of urls) {
    try {
      const parsed = new URL(url);
      if ((parsed.protocol !== "http:" && parsed.protocol !== "https:") || !parsed.hostname) {
        return { urls: [], error: "Evidence links must be valid HTTP or HTTPS URLs." };
      }
    } catch {
      return { urls: [], error: "Evidence links must be valid HTTP or HTTPS URLs." };
    }
  }
  return { urls, error: null };
}
