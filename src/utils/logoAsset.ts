export const UNIMEN_LOGO_URL = '/assets/aistudio/Logo_UNIMEN_8a14a1c3.jpeg';

let cachedCleanLogoPromise: Promise<string | null> | null = null;

/**
 * Loads the UNIMEN crest logo from `/public/assets/aistudio/Logo_UNIMEN_8a14a1c3.jpeg`
 * and removes the outer black corner void via edge flood-fill so the emblem sits cleanly
 * on white official report headers (both HTML print preview and jsPDF documents).
 */
export function loadCleanUnimenLogoDataUrl(): Promise<string | null> {
  if (cachedCleanLogoPromise) return cachedCleanLogoPromise;

  cachedCleanLogoPromise = new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      resolve(null);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        if (!w || !h) {
          resolve(null);
          return;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);

        const imageData = ctx.getImageData(0, 0, w, h);
        const data = imageData.data;
        const visited = new Uint8Array(w * h);

        const isDarkBackground = (idx: number): boolean => {
          const offset = idx * 4;
          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          return r < 34 && g < 34 && b < 34;
        };

        // Flood-fill only from image perimeter so internal black text & stars remain intact
        const queue: number[] = [];
        for (let x = 0; x < w; x++) {
          queue.push(x);
          queue.push((h - 1) * w + x);
        }
        for (let y = 1; y < h - 1; y++) {
          queue.push(y * w);
          queue.push(y * w + (w - 1));
        }

        let head = 0;
        while (head < queue.length) {
          const idx = queue[head++];
          if (visited[idx]) continue;
          visited[idx] = 1;
          if (!isDarkBackground(idx)) continue;

          // Turn outer black void transparent (white in JPEG fallback)
          data[idx * 4 + 3] = 0;

          const x = idx % w;
          const y = (idx - x) / w;
          if (x > 0 && !visited[idx - 1]) queue.push(idx - 1);
          if (x < w - 1 && !visited[idx + 1]) queue.push(idx + 1);
          if (y > 0 && !visited[idx - w]) queue.push(idx - w);
          if (y < h - 1 && !visited[idx + w]) queue.push(idx + w);
        }

        ctx.putImageData(imageData, 0, 0);
        resolve(canvas.toDataURL('image/png'));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = UNIMEN_LOGO_URL;
  });

  return cachedCleanLogoPromise;
}
