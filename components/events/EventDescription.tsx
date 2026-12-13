import { RichText } from "@payloadcms/richtext-lexical/react";

import type { Event } from "@/payload-types";

/**
 * An event's Description field (dashboard → Content → Events), rendered with
 * the same typography as blog posts. Pass the value from `eventDescription()`
 * in lib/events.ts, which returns null for an empty field.
 */
export default function EventDescription({
  data,
  className = "",
}: {
  data: NonNullable<Event["description"]>;
  className?: string;
}) {
  return (
    <div className={`prose-article ${className}`}>
      <RichText data={data} />
    </div>
  );
}
