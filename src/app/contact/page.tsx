
import { getContactSettings } from "@/lib/data";
import ContactClient from "./ContactClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with North Maritime to register your interest, ask about IMU CET preparation, or join our free online seminars.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const settings = await getContactSettings();

  return <ContactClient settings={settings} />;
}
