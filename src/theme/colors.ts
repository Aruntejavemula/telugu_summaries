export const colors = {
  cream: "#F5F0E8",
  orange: "#D99058",
  grey: "#4A4A4A",
  mint: "#C5E8D5",
} as const;

export type BrandColor = keyof typeof colors;
