type Dimensions = { width?: number | null; height?: number | null }

/**
 * Default `sizes` of a CMS image whose block does not know its display width. A `fill` image or one
 * of unknown size is sized for the viewport; a large one never asks for more than its own width; a
 * small one (up to 640px) gets no `sizes`, so next/image sends 1x/2x versions of its own size.
 */
export const defaultSizes = ({ width }: Dimensions, fill?: boolean) => {
  if (fill || !width) return fill ? '100vw' : undefined
  return width > 640 ? `(max-width: ${width}px) 100vw, ${width}px` : undefined
}

/**
 * Width (px) an `object-cover` image is drawn at inside a fixed box: wider than the box when the
 * image is proportionally wider than it (the sides are cropped).
 */
export const coverWidth = ({ width, height }: Dimensions, boxWidth: number, boxHeight: number) =>
  width && height ? Math.max(boxWidth, Math.ceil((boxHeight * width) / height)) : boxWidth
