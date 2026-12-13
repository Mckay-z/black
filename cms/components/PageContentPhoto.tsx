"use client";

import { useFormFields } from "@payloadcms/ui";
import React from "react";

/**
 * Shows the photo a Page Text & Photos row uses today, above its replacement
 * picker. Reads the original's path from the hidden `defaultImage` field in the
 * same row (this field's path is `items.N.preview`).
 */
export function PageContentPhoto({ path }: { path?: string }) {
  const siblingPath = path ? path.replace(/preview$/, "defaultImage") : "";
  const src = useFormFields(([fields]) => fields[siblingPath]?.value) as string | undefined;

  if (!src || !src.startsWith("/")) return null;

  return (
    <div style={{ marginBottom: "1rem" }}>
      <p style={{ fontWeight: 600, marginBottom: "0.5rem" }}>Original photo</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="The original photo used here"
        style={{
          maxWidth: "18rem",
          width: "100%",
          height: "auto",
          borderRadius: "0.5rem",
          border: "1px solid var(--theme-elevation-150)",
        }}
      />
    </div>
  );
}
