export async function kompresGambar(file: File, maxSisi = 1600, kualitas = 0.8): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const skala = Math.min(1, maxSisi / Math.max(bitmap.width, bitmap.height));
  const lebar = Math.round(bitmap.width * skala);
  const tinggi = Math.round(bitmap.height * skala);

  const canvas = document.createElement("canvas");
  canvas.width = lebar;
  canvas.height = tinggi;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Browser tidak mendukung canvas");

  ctx.drawImage(bitmap, 0, 0, lebar, tinggi);
  bitmap.close();

  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Gagal mengompres gambar"))),
      "image/webp",
      kualitas
    )
  );
}