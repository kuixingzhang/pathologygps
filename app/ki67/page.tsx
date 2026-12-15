import type { Metadata } from "next";
import Ki67Counter from "@/components/ki67/Ki67Counter";

export const metadata: Metadata = {
  title: "Ki-67 Index | Pathology GPS",
  description:
    "Upload a Ki-67 immunohistochemistry image, let AI outline positive and negative tumor nuclei, correct the result, and read the labeling index. For academic use only.",
};

export default function Ki67Page() {
  return (
    <main className="min-h-screen bg-[#F7F9FC] text-[#243B5A]">
      <section className="bg-[#E9EEF5] px-5 pb-8 pt-9 md:px-8 md:pb-10 md:pt-12">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#425873]">
            Quantitative Tools
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#172B4D] md:text-4xl">
            Ki-67 Index
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[#526780] md:text-base">
            Upload a Ki-67 immunohistochemistry image. AI outlines the nuclei
            and marks brown (positive) and blue (negative) ones in different
            colors; you review and correct them, and the labeling index updates
            as you go.
          </p>
          <p className="mt-4 max-w-3xl rounded-lg border border-[#F2C9A0] bg-[#FFF7ED] px-3 py-2.5 text-sm leading-6 text-[#9A3412]">
            <strong>For academic research and teaching only.</strong> Not for
            clinical diagnosis or commercial use. Results must be reviewed by a
            pathologist. Do not upload images that contain patient identifiers.
            This tool processes images in memory on the analysis server and does
            not save them.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-10">
        <Ki67Counter />
      </section>
    </main>
  );
}
