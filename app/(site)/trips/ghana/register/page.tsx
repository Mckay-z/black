import { redirect } from "next/navigation";
import { getPageContent } from "@/lib/page-content";
import { unlistedMetadata } from "@/lib/seo";

export const metadata = unlistedMetadata({
  title: "Ghana Registration | Black In Rehab Foundation",
});

export const revalidate = 3600;

/**
 * The Ghana application now lives on Cognito Forms, at the client's request.
 * This route used to hold our own application form; it is kept as a redirect
 * so existing links, bookmarks and the search index still land somewhere
 * useful rather than on a form nobody reviews.
 *
 * It follows the Ghana page's application link (dashboard → Page Text &
 * Photos → Ghana → Buttons — Apply link), so changing the link there moves
 * this redirect too. Same key and default as on the Ghana page: one row.
 */
export default async function GhanaRegisterPage() {
  const c = await getPageContent("/trips/ghana", "Ghana");
  redirect(
    c.text(
      "buttons.applyLink",
      "https://www.cognitoforms.com/BlackInRehab1/SANKOFAMISSIONSHEALINGBEYONDBORDERSGHANA",
    ) ||
      "https://www.cognitoforms.com/BlackInRehab1/SANKOFAMISSIONSHEALINGBEYONDBORDERSGHANA",
  );
}
