"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";

type BookingStatusToastProps = {
  status?: string;
  successMessage: string;
  errorMessage: string;
};

/** Shows a toast for the ?status=… value the booking action redirects back with. */
export function BookingStatusToast({ status, successMessage, errorMessage }: BookingStatusToastProps) {
  const shownStatus = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (!status || status === shownStatus.current) return;

    if (status === "success") toast.success(successMessage);
    if (status === "error") toast.error(errorMessage);
    shownStatus.current = status;
  }, [errorMessage, status, successMessage]);

  return null;
}
