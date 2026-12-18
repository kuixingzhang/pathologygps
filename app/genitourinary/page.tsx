import DirectoryPage from "@/components/DirectoryPage";

export default function GenitourinaryDirectoryPage() {
  return (
    <DirectoryPage
      title="Genitourinary Pathology"
      subtitle="Renal, Urinary Tract, Prostate & Male Genital Pathology"
      intro="An organ-based diagnostic directory covering renal tumors, urinary tract neoplasms, prostate, testis and adnexa, seminal vesicle, penis and scrotum, and hereditary genitourinary tumor syndromes."
      groups={[
        {
          title: "Kidney",
          items: [
            {
              title: "Renal Tumors",
              href: "/genitourinary/renal-tumors",
              description:
                "Renal cell, other adult, and pediatric renal tumors, with IHC and molecular comparison tables.",
            },
          ],
        },
        {
          title: "Urinary Tract",
          items: [
            {
              title: "Urinary Tract Tumors",
              href: "/genitourinary/urinary-tract-tumors",
              description:
                "Urothelial and non-urothelial tumors of the renal pelvis, ureter, bladder, and urethra, including urothelial histologic subtypes.",
            },
          ],
        },
        {
          title: "Prostate and Seminal Vesicle",
          items: [
            {
              title: "Prostate and Seminal Vesicle Tumors",
              href: "/genitourinary/prostate-seminal-vesicle",
              description:
                "Prostatic epithelial and stromal tumors with Gleason grading, mpMRI, and staging, plus primary seminal vesicle tumors.",
            },
          ],
        },
        {
          title: "Testis and Testicular Adnexa",
          items: [
            {
              title: "Testis and Testicular Adnexa Tumors",
              href: "/genitourinary/testis-adnexa-tumors",
              description:
                "Germ cell and sex cord-stromal tumors of the testis, plus tumors of the rete testis, epididymis, and tunica vaginalis, with staging and reporting points.",
            },
          ],
        },
        {
          title: "Penis and Scrotum",
          items: [
            {
              title: "Penis and Scrotum Tumors",
              href: "/genitourinary/penis-scrotum-tumors",
              description: "Squamous precursor lesions, penile carcinoma subtypes, and scrotal tumors.",
            },
          ],
        },
        {
          title: "Cross-Organ Categories",
          items: [
            {
              title: "Genitourinary Genetic Tumor Syndromes",
              href: "/genitourinary/gu-genetic-tumor-syndromes",
              description:
                "Hereditary renal, urinary tract, adrenal, and male genital tumor predisposition syndromes.",
            },
          ],
        },
      ]}
    />
  );
}
