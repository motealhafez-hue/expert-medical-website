"use server";

import { redirect } from "next/navigation";
import nodemailer from "nodemailer";

type BookingRequest = {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  birthDate: string;
  notes: string;
};

function getMailConfig() {
  const {
    BOOKING_FORM_SMTP_HOST,
    BOOKING_FORM_SMTP_PORT,
    BOOKING_FORM_SMTP_SECURE,
    BOOKING_FORM_SMTP_USER,
    BOOKING_FORM_SMTP_PASS,
    BOOKING_FORM_RECIPIENT_EMAIL,
  } = process.env;

  if (!BOOKING_FORM_SMTP_HOST || !BOOKING_FORM_RECIPIENT_EMAIL) {
    throw new Error("Booking form email settings are missing. See .env.example.");
  }

  return {
    transport: {
      host: BOOKING_FORM_SMTP_HOST,
      port: Number(BOOKING_FORM_SMTP_PORT ?? 465),
      secure: (BOOKING_FORM_SMTP_SECURE ?? "true") === "true",
      auth: {
        user: BOOKING_FORM_SMTP_USER,
        pass: BOOKING_FORM_SMTP_PASS,
      },
    },
    recipient: BOOKING_FORM_RECIPIENT_EMAIL,
  };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function sendBookingEmail(booking: BookingRequest) {
  const { transport, recipient } = getMailConfig();
  const transporter = nodemailer.createTransport(transport);

  const phone = `${booking.countryCode} ${booking.phone}`.trim();
  const sender = `"${booking.fullName}" <${booking.email}>`;

  const text = [
    "New booking request\n",
    `Full name: ${booking.fullName}`,
    `Email: ${booking.email}`,
    `Phone: ${phone}`,
    `Birth date: ${booking.birthDate || "-"}`,
    "\nNotes:",
    booking.notes || "-",
  ].join("\n");

  const html = `
    <h2>New booking request</h2>
    <p><strong>Full name:</strong> ${escapeHtml(booking.fullName)}</p>
    <p><strong>Email:</strong> ${escapeHtml(booking.email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
    <p><strong>Birth date:</strong> ${escapeHtml(booking.birthDate || "-")}</p>
    <p><strong>Notes:</strong></p>
    <p>${escapeHtml(booking.notes || "-").replace(/\n/g, "<br />")}</p>
  `;

  await transporter.sendMail({
    from: transport.auth.user,
    to: recipient,
    replyTo: sender,
    subject: `New booking request from ${booking.fullName}`,
    text,
    html,
  });
}

function field(formData: FormData, name: string, fallback = "") {
  return String(formData.get(name) ?? fallback).trim();
}

/**
 * Handles the /book form. The outcome is passed back through the URL
 * (?status=success | ?status=error) and shown as a toast on the page.
 */
export async function submitBookingForm(formData: FormData) {
  if (process.env.BOOKING_FORM_ENABLED !== "true") {
    redirect("/book");
  }

  const booking: BookingRequest = {
    fullName: field(formData, "fullName"),
    email: field(formData, "email"),
    countryCode: field(formData, "countryCode", "+971"),
    phone: field(formData, "phone"),
    birthDate: field(formData, "birthDate"),
    notes: field(formData, "notes"),
  };

  if (!booking.fullName || !booking.email || !booking.phone) {
    redirect("/book?status=error");
  }

  try {
    await sendBookingEmail(booking);
  } catch (error) {
    console.error("Failed to send booking email", error);
    redirect("/book?status=error");
  }

  redirect("/book?status=success");
}
