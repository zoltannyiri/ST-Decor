// Teljes méret: /public/galeria/galeriaNN.webp, előnézet: /public/galeria/thumbs/galeriaNN.webp
export const GALLERY_COUNT = 85

export const galleryImages = Array.from({ length: GALLERY_COUNT }, (_, i) => {
  const number = String(i + 1).padStart(2, "0")

  return {
    id: i + 1,
    src: `/galeria/galeria${number}.webp`,
    thumb: `/galeria/thumbs/galeria${number}.webp`,
    alt: `Dekorfal munka – ${i + 1}. kép`,
  }
})
