"use client";

import { useRowLabel } from "@payloadcms/ui";
import React from "react";

/**
 * Names each row of a Page Text & Photos record by where it sits on the page
 * ("Intro — Heading") instead of Payload's "Item 01".
 */
export function PageContentRowLabel() {
  const { data, rowNumber } = useRowLabel<{ label?: string; kind?: string; hidden?: boolean }>();
  const label = data?.label || `Item ${String((rowNumber ?? 0) + 1).padStart(2, "0")}`;
  return (
    <span>
      {label}
      {data?.kind === "image" ? " (photo)" : ""}
      {data?.hidden ? " — hidden" : ""}
    </span>
  );
}
