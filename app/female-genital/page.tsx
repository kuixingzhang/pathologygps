import DirectoryPage from "@/components/DirectoryPage";

export default function FemaleGenitalDirectoryPage() {
  return (
    <DirectoryPage
      title="Female Genital"
      subtitle="Gynecologic Pathology"
      intro="Organ-based directory covering the uterine corpus, cervix, ovary, fallopian tube, vagina, vulva, and related tumor syndromes."
      groups={[
        {
          title: "Uterus",
          items: [
            {
              title: "Uterine Corpus Epithelial Tumors",
              href: "/female-genital/uterine-corpus/epithelial-tumors",
            },
            {
              title: "Uterine Cervix Epithelial Tumors",
              href: "/female-genital/uterine-cervix/epithelial-tumors",
            },
            {
              title: "Mesenchymal and Uterine Ligament Tumors",
              href: "/female-genital/mesenchymal-ligament",
            },
          ],
        },
        {
          title: "Ovary and Fallopian Tube",
          items: [
            {
              title: "Ovary and Fallopian Tube Epithelial Tumors",
              href: "/female-genital/ovary-fallopian-tube/epithelial-tumors",
            },
            {
              title: "Ovarian Non-epithelial Tumors",
              href: "/female-genital/ovary-fallopian-tube/non-epithelial-tumors",
            },
          ],
        },
        {
          title: "Lower Genital Tract and Other Topics",
          items: [
            {
              title: "Vulva and Vaginal Tumors",
              href: "/female-genital/vulva-vagina",
            },
            {
              title: "Gestational Trophoblastic Disease",
              href: "/female-genital/gestational-trophoblastic-disease",
            },
            {
              title: "Female Genital Genetic Tumor Syndromes",
              href: "/female-genital/genetic-tumor-syndromes",
            },
          ],
        },
      ]}
    />
  );
}
