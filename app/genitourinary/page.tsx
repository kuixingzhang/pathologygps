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
              title: "Prostatic Tumors",
              href: "/genitourinary/prostatic-tumors",
              description:
                "Acinar, intraductal, ductal, and other prostatic tumors, with Gleason grading, grade groups, mpMRI, and staging.",
            },
            {
              title: "Seminal Vesicle Tumors",
              href: "/genitourinary/seminal-vesicle-tumors",
              description: "Epithelial and mesenchymal tumors of the seminal vesicle.",
            },
          ],
        },
        {
          title: "Testis and Testicular Adnexa",
          items: [
            {
              title: "Testis Tumors",
              href: "/genitourinary/testis-tumors",
              description: "Germ cell and sex cord-stromal tumors of the testis.",
            },
            {
              title: "Testicular Adnexa Tumors",
              href: "/genitourinary/testicular-adnexa-tumors",
              description: "Tumors of the epididymis, spermatic cord, and paratesticular tissues.",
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
