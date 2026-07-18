import { ImageResponse } from "next/og";
import { OgImageContent, loadLogoDataUri, ogImageSize } from "@/lib/og-image";

export const alt = "North Maritime - Merchant Navy Coaching in India";
export const size = ogImageSize;
export const contentType = "image/png";

export default async function Image() {
  const logoSrc = await loadLogoDataUri();
  return new ImageResponse(
    <OgImageContent logoSrc={logoSrc} subtitle="Merchant Navy Coaching & IMU CET Preparation" />,
    { ...size }
  );
}
