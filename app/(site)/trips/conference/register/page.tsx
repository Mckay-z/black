import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getEvent } from "@/lib/cms";
import { NOLA_BOOKING_URL } from "@/lib/trips";

const SLUG = "6th-annual-conference-and-retreat-2027";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Register | Black in Rehab Foundation",
  robots: { index: false },
};

/**
 * Registration for the 6th Annual Black in Rehab Juneteenth Conference &
 * Retreat is open, through TravelJoy. This route used to explain that booking
 * was not open yet; now it sends old links and the site search straight to
 * booking: the event's Registration URL in the dashboard (Content → Events)
 * when one is set, otherwise the TravelJoy form from the NOLA 2027 document.
 */
export default async function ConferenceRegisterPage() {
  const event = await getEvent(SLUG);
  redirect(event.registrationUrl?.trim() || NOLA_BOOKING_URL);
}
