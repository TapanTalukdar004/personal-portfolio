// Canvas utility helpers

/**
 * Draw an image onto a canvas with object-fit: cover logic.
 * Keeps the image centered and fills the canvas completely.
 */
export function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number
) {
  if (!img.complete || img.naturalWidth === 0) return;

  const imgW = img.naturalWidth;
  const imgH = img.naturalHeight;
  const scale = Math.max(canvasW / imgW, canvasH / imgH);
  const drawW = imgW * scale;
  const drawH = imgH * scale;
  const offsetX = (canvasW - drawW) / 2;
  const offsetY = (canvasH - drawH) / 2;

  // REMOVED clearRect to prevent "black pop" or flickering between frames.
  // Since drawImage with object-fit cover logic fills the entire canvas,
  // the previous frame's pixels are completely overwritten.
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/**
 * Returns the URL for a loader frame (1-indexed).
 * Folder: /intro-screen/
 */
export function loaderFrameUrl(index: number): string {
  const padded = String(index).padStart(3, "0");
  return `/intro-screen/ezgif-frame-${padded}.webp`;
}

/**
 * Returns the URL for a scroll frame (1-indexed).
 * Folder: /new-scrolling/
 */
export function scrollFrameUrl(index: number): string {
  const padded = String(index).padStart(3, "0");
  return `/new-scrolling/ezgif-frame-${padded}.webp`;
}

/**
 * Pre-load an array of images, returns a promise that resolves
 * when all images are loaded (or failed — we don't block on errors).
 */
export function preloadImages(urls: string[]): Promise<HTMLImageElement[]> {
  return Promise.all(
    urls.map(
      (url) =>
        new Promise<HTMLImageElement>((resolve) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => resolve(img); // resolve anyway
          img.src = url;
        })
    )
  );
}
