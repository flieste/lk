export interface CompressImageOptions {
  maxWidth: number;
  maxHeight: number;
  quality?: number;
  mimeType?: "image/jpeg" | "image/webp" | "image/png";
}

/**
 * Comprime y redimensiona una imagen en el navegador usando <canvas>
 * para guardarla como Data URL (base64) sin saturar localStorage.
 */
export async function compressImageToBase64(
  file: File,
  options: CompressImageOptions
): Promise<string> {
  const { maxWidth, maxHeight, quality = 0.82, mimeType = "image/jpeg" } =
    options;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () =>
      reject(new Error("No se pudo leer el archivo de imagen."));

    reader.onload = () => {
      const img = new Image();
      img.onerror = () =>
        reject(new Error("El archivo seleccionado no es una imagen válida."));

      img.onload = () => {
        let { width, height } = img;

        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.max(1, Math.round(width * ratio));
          height = Math.max(1, Math.round(height * ratio));
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("No se pudo inicializar el lienzo de compresión."));
          return;
        }

        // Fondo blanco para evitar fondos negros al convertir PNG transparente a JPEG
        if (mimeType === "image/jpeg") {
          ctx.fillStyle = "#FFFFFF";
          ctx.fillRect(0, 0, width, height);
        }

        ctx.drawImage(img, 0, 0, width, height);

        try {
          const dataUrl = canvas.toDataURL(mimeType, quality);
          resolve(dataUrl);
        } catch {
          reject(new Error("No se pudo comprimir la imagen."));
        }
      };

      img.src = String(reader.result);
    };

    reader.readAsDataURL(file);
  });
}

export function getInitials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "IN";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
