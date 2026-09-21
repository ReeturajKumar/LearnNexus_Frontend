// A stored image/video URL can be a non-empty string that's neither a
// root-relative path nor a valid absolute URL (e.g. corrupted upload data) --
// passing that straight into next/image or a <video src> either throws
// (`new URL()` inside the image loader) or makes the browser resolve it as a
// relative path against the current page, navigating away from it. Only pass
// through strings that are actually safe to use as a src.
export const isValidMediaUrl = (src?: string): boolean => {
  if (!src) return false;
  if (src.startsWith("/")) return true;
  try {
    new URL(src);
    return true;
  } catch {
    return false;
  }
};
