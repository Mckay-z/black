import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";

import { PHOTOS } from "@/lib/images";
import { externalProps } from "@/lib/donate";
import { getPageContent } from "@/lib/page-content";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";

/** NSA's sensory room wishlist, supplied by the client. */
export const NSA_WISHLIST_URL =
  "https://www.amazon.com/hz/wishlist/ls/92BW299GGA5Z/ref=hz_ls_biz_ex";

/**
 * "Your Gift Powers the Mission" — the dark closing band from the client's
 * BIR CARES and Get Involved mockups: a photo on the left, the ask and both
 * giving actions on the right.
 *
 * Used on several pages, so its copy is one shared record: Page Text & Photos
 * → "Shared: Gift band". An `image` passed by a page still wins over the
 * shared photo.
 */
export default async function GiftBand({
  image,
}: {
  image?: string;
}) {
  const c = await getPageContent("/shared/gift-band", "Shared: Gift band");
  const photo = image ?? c.image("giftBand.photo", PHOTOS.impactVolunteersKids);
  const eyebrow = c.text("giftBand.eyebrow", "Make a Difference");
  const paragraph = c.text(
    "giftBand.paragraph",
    "Every donation, big or small, supports therapist training in Ghana, NSA’s sensory room, our annual retreat, and student scholarships.",
  );
  const donate = c.text("giftBand.button", "DONATE NOW");
  const donateHref = c.text(
    "giftBand.buttonLink",
    "https://www.zeffy.com/en-US/donation-form/donate-to-change-lives-20883",
  );
  const wishlist = c.text("giftBand.secondaryButton", "SHOP THE NSA WISHLIST");
  const wishlistHref = c.text(
    "giftBand.secondaryButtonLink",
    "https://www.amazon.com/hz/wishlist/ls/92BW299GGA5Z/ref=hz_ls_biz_ex",
  );

  return (
    <PhotoSplitBand image={photo} imageSide="left">
      {eyebrow && <p className="eyebrow eyebrow-on-dark mb-5">{eyebrow}</p>}
      <h2 className="display-2 text-white">
        {c.text("giftBand.heading", "Your Gift Powers the Mission")}
      </h2>
      {paragraph && (
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">{paragraph}</p>
      )}
      {(donate || wishlist) && (
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {donate && (
            <Link href={donateHref} {...externalProps(donateHref)} className="btn btn-primary btn-lg group">
              {donate} <ArrowRight className="btn-arrow h-5 w-5" />
            </Link>
          )}
          {wishlist && (
            <a href={wishlistHref} {...externalProps(wishlistHref)} className="btn btn-on-dark btn-lg">
              <Heart className="h-5 w-5" aria-hidden="true" /> {wishlist}
            </a>
          )}
        </div>
      )}
    </PhotoSplitBand>
  );
}
