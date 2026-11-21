import { getTranslations } from "next-intl/server";
import { DOCTORS } from "@/lib/data";
import DoctorsGrid, { type SpecialtyOption } from "./doctors-grid";

export default async function DoctorsGridSection() {
  const t = await getTranslations("doctorsGrid");

  const specialtyOptions: SpecialtyOption[] = [
    { value: "general-dentistry", label: t("specialties.generalDentistry") },
    { value: "orthodontics", label: t("specialties.orthodontics") },
    { value: "prosthodontics", label: t("specialties.prosthodontics") },
    { value: "endodontics", label: t("specialties.endodontics") },
    { value: "oral-surgery", label: t("specialties.oralSurgery") },
    { value: "neurology", label: t("specialties.neurology") },
    { value: "longevity", label: t("specialties.longevity") },
  ];

  return (
    <section className="bg-white py-16 sm:py-24" id="specialists">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-16">
        <DoctorsGrid
          doctors={DOCTORS}
          filterLabel={t("filterLabel")}
          allSpecialtiesLabel={t("allSpecialties")}
          loadMoreLabel={t("loadMore")}
          noResultsLabel={t("noResults")}
          specialtyOptions={specialtyOptions}
        />
      </div>
    </section>
  );
}
