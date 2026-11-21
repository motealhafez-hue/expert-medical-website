import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { FiCalendar, FiHeadphones, FiLock, FiShield } from "react-icons/fi";
import { CONTACT } from "@/lib/site";
import { submitBookingForm } from "./actions";
import { BookingStatusToast } from "./booking-status-toast";
import { SubmitButton } from "./submit-button";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bookingPage");
  return {
    title: t("metadata.title"),
    description: t("metadata.description"),
  };
}

const COUNTRY_CODES = ["+971", "+1", "+44"];

const labelClass = "mb-2 block text-[11px] font-bold uppercase tracking-[0.08em] text-[#4b5563]";
const inputClass =
  "h-12 w-full rounded-xl border border-[#e8edf5] bg-[#f7f9fc] px-4 text-sm text-[#334155] outline-none placeholder:text-[#b5bdc9]";

type BookPageProps = {
  searchParams: Promise<{ status?: string }>;
};

export default async function BookPage({ searchParams }: BookPageProps) {
  const t = await getTranslations("bookingPage");
  if (process.env.BOOKING_FORM_ENABLED !== "true") {
    return (
      <section className="mx-auto min-h-[60vh] max-w-3xl px-6 pb-12 pt-48 text-center">
        <h1 className="text-4xl font-medium md:text-6xl">{t("heading")}</h1>
        <p className="mt-5">{t("phoneBooking.description")}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {CONTACT.phones.map((phone) => (
            <a
              key={phone}
              href={`tel:${phone.replaceAll(" ", "")}`}
              className="rounded-xl border border-current px-5 py-3 font-semibold"
            >
              <bdi>{phone}</bdi>
            </a>
          ))}
        </div>
      </section>
    );
  }

  const { status } = await searchParams;

  return (
    <main className="min-h-screen px-4 pb-10 pt-48 text-slate-900 md:px-8">
      <BookingStatusToast
        status={status}
        successMessage={t("form.notifications.success")}
        errorMessage={t("form.notifications.error")}
      />

      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.42em] text-[#b89463]">
            {t("eyebrow")}
          </p>
          <h1 className="mt-3 text-4xl font-medium tracking-[-0.04em] text-[#1f2b3d] md:text-6xl">
            {t("heading")}
          </h1>
        </header>

        <section className="relative mx-auto mt-10 max-w-5xl">
          {/* Thin gradient frame around the form card */}
          <div
            className="rounded-[2rem] p-[1px] shadow-[0_32px_120px_rgba(255,255,255,0.08)]"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.08) 22%, rgba(255,255,255,0.25) 60%, rgba(255,255,255,0.75))",
            }}
          >
            <div className="rounded-[2rem] p-4 md:p-7">
              <div className="rounded-[1.65rem] bg-[#fcfcfd] px-6 py-8 shadow-[0_18px_40px_rgba(0,0,0,0.35)] md:px-12 md:py-10">
                <div className="mx-auto max-w-3xl">
                  <div>
                    <h2 className="text-3xl font-medium tracking-[-0.03em] text-[#415168]">
                      {t("form.title")}
                    </h2>
                    <p className="mt-2 text-sm text-[#9ab0d6]">{t("form.subtitle")}</p>
                  </div>

                  <form action={submitBookingForm} className="mt-8 space-y-7">
                    <div className="grid gap-5 md:grid-cols-2">
                      <label className="block">
                        <span className={labelClass}>{t("form.fields.fullName.label")}</span>
                        <input
                          name="fullName"
                          type="text"
                          required
                          placeholder={t("form.fields.fullName.placeholder")}
                          className={inputClass}
                        />
                      </label>

                      <label className="block">
                        <span className={labelClass}>{t("form.fields.email.label")}</span>
                        <input
                          name="email"
                          type="email"
                          required
                          placeholder={t("form.fields.email.placeholder")}
                          className={inputClass}
                        />
                      </label>

                      <label className="block">
                        <span className={labelClass}>{t("form.fields.phone.label")}</span>
                        <div className="flex h-12 overflow-hidden rounded-xl border border-[#e8edf5] bg-[#f7f9fc]">
                          <select
                            name="countryCode"
                            defaultValue="+971"
                            className="w-20 border-r border-[#e8edf5] bg-transparent px-3 text-sm text-[#64748b] outline-none"
                          >
                            {COUNTRY_CODES.map((code) => (
                              <option key={code} value={code}>
                                {code}
                              </option>
                            ))}
                          </select>
                          <input
                            name="phone"
                            type="tel"
                            required
                            placeholder={t("form.fields.phone.placeholder")}
                            className="flex-1 bg-transparent px-4 text-sm text-[#334155] outline-none placeholder:text-[#b5bdc9]"
                          />
                        </div>
                      </label>

                      <label className="block">
                        <span className={labelClass}>{t("form.fields.birthDate.label")}</span>
                        <div className="relative">
                          <input
                            name="birthDate"
                            type="date"
                            placeholder={t("form.fields.birthDate.placeholder")}
                            className={`${inputClass} pr-11`}
                          />
                          <FiCalendar className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#b89463]" />
                        </div>
                      </label>
                    </div>

                    <label className="block">
                      <span className={labelClass}>{t("form.fields.notes.label")}</span>
                      <textarea
                        name="notes"
                        rows={4}
                        placeholder={t("form.fields.notes.placeholder")}
                        className="w-full rounded-xl border border-[#e8edf5] bg-[#f7f9fc] px-4 py-3 text-sm text-[#334155] outline-none placeholder:text-[#b5bdc9]"
                      />
                    </label>

                    <SubmitButton
                      idleLabel={t("form.submit")}
                      pendingLabel={t("form.notifications.sending")}
                    />
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto mt-5 flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-3 border-t border-white/10 pt-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#a7adb8]">
          <div className="flex items-center gap-2">
            <FiShield className="text-sm text-[#c7ccd5]" />
            <span>{t("trustBadges.secureBooking")}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiLock className="text-sm text-[#c7ccd5]" />
            <span>{t("trustBadges.privacyProtected")}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiHeadphones className="text-sm text-[#c7ccd5]" />
            <span>{t("trustBadges.concierge")}</span>
          </div>
        </div>
      </div>
    </main>
  );
}
