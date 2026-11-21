"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { FiChevronDown } from "react-icons/fi";
import type { Doctor } from "@/lib/data";

export type SpecialtyOption = { value: string; label: string };

type DoctorsGridProps = {
  doctors: Doctor[];
  filterLabel: string;
  allSpecialtiesLabel: string;
  loadMoreLabel: string;
  noResultsLabel: string;
  specialtyOptions: SpecialtyOption[];
};

const ALL = "all";

export default function DoctorsGrid({
  doctors,
  filterLabel,
  allSpecialtiesLabel,
  loadMoreLabel,
  noResultsLabel,
  specialtyOptions,
}: DoctorsGridProps) {
  const [specialty, setSpecialty] = useState(ALL);

  const filteredDoctors = useMemo(
    () => (specialty === ALL ? doctors : doctors.filter((doctor) => doctor.specialty === specialty)),
    [doctors, specialty],
  );

  const selectedLabel =
    specialty === ALL
      ? allSpecialtiesLabel
      : (specialtyOptions.find((option) => option.value === specialty)?.label ?? allSpecialtiesLabel);

  return (
    <>
      <div className="mb-8 flex flex-col gap-4 sm:mb-12 sm:gap-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
          <div className="flex items-center gap-3 text-sm text-gray-500">
            <span className="text-gold">{filterLabel}</span>
            <span className="text-gray-300">|</span>
            <span>{selectedLabel}</span>
          </div>

          <div className="relative w-full max-w-72">
            <select
              aria-label={filterLabel}
              value={specialty}
              onChange={(event) => setSpecialty(event.target.value)}
              className="h-12 w-full appearance-none border border-[#d7dae3] bg-white pl-4 pr-11 text-[15px] font-medium text-[#4f5d75] outline-none transition-colors focus:border-gold"
            >
              <option value={ALL}>{allSpecialtiesLabel}</option>
              {specialtyOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold" />
          </div>
        </div>
      </div>

      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredDoctors.map((doctor) => (
            <div
              key={doctor.id}
              className="group relative overflow-hidden rounded-[22px] bg-black shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
            >
              <div className="relative aspect-[4/5]">
                <Image
                  src={doctor.image}
                  alt={doctor.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top grayscale transition duration-500 group-hover:scale-[1.02] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#c9a54c] sm:text-xs">
                  {doctor.role}
                </p>
                <h3 className="text-sm font-bold leading-tight text-white sm:text-base">
                  {doctor.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-[22px] border border-[#d7dae3] bg-[#faf8f3] px-6 py-10 text-center text-sm font-medium text-[#4f5d75]">
          {noResultsLabel}
        </div>
      )}

      {/* All eight specialists are already shown; the button is kept for future pagination. */}
      <div className="mt-8 flex justify-center sm:mt-12">
        <button
          type="button"
          className="rounded-full border border-[#1a2a4a]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1a2a4a] transition-colors hover:border-gold/60 hover:text-gold sm:px-8"
        >
          {loadMoreLabel}
        </button>
      </div>
    </>
  );
}
