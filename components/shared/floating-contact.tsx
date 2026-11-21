import Image from "next/image";
import Link from "next/link";
import { FiPhone } from "react-icons/fi";
import { CONTACT } from "@/lib/site";

/** Call and WhatsApp shortcuts pinned to the bottom corner of every page. */
export default function FloatingContact() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-center gap-3 sm:bottom-6 sm:right-6">
      <Link
        href={CONTACT.phoneHref}
        aria-label="Call us"
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full border border-white/10 bg-slate-700/85 text-white shadow-[0_12px_30px_rgba(15,23,42,0.28)] backdrop-blur-sm transition-transform duration-200 hover:scale-105"
      >
        <FiPhone size={20} />
      </Link>
      <Link
        href={CONTACT.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contact us on WhatsApp"
        className="transition-transform duration-200 hover:scale-105"
      >
        <Image src="/whatsapp-icon.svg" alt="" width={60} height={60} priority />
      </Link>
    </div>
  );
}
