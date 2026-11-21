"use client";

import { Toaster } from "sonner";

export default function AppToaster({ dir = "ltr" }: { dir?: "ltr" | "rtl" }) {
  return (
    <Toaster
      position={dir === "rtl" ? "top-left" : "top-right"}
      richColors
      closeButton
      dir={dir}
      toastOptions={{ style: { borderRadius: "16px" } }}
    />
  );
}
