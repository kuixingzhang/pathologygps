import DirectoryPage from "@/components/DirectoryPage";

export default function DigestiveSystemDirectoryPage() {
  return (
    <DirectoryPage
      title="Digestive System"
      subtitle="Gastrointestinal, Hepatobiliary & Pancreatic Pathology"
      intro="Organ-based directory of gastrointestinal, hepatobiliary, and pancreatic tumors, with dedicated sections for mesenchymal tumors, neuroendocrine neoplasms, and hereditary tumor syndromes."
      groups={[
        {
          title: "Gastrointestinal Tract",
          items: [
            {
              title: "Upper GI Tumors (Esophagus, Stomach, Small Intestine)",
              href: "/digestive-system/gi/upper-gi-neoplastic",
            },
            {
              title: "Lower GI Tumors (Colon and Rectum, Appendix, Anal Canal)",
              href: "/digestive-system/gi/lower-gi",
            },
            {
              title:
                "GI Non-Neoplastic (Inflammatory, Injury, Foreign Material)",
              href: "/digestive-system/gi/gi-non-neoplastic",
            },
          ],
        },
        {
          title: "Hepatobiliary System",
          items: [
            { title: "Liver Tumors", href: "/digestive-system/liver-tumors" },
            {
              title: "Liver Non-Neoplastic (Hepatitis, Metabolic, Biliary, Transplant)",
              href: "/digestive-system/liver-non-neoplastic",
            },
            {
              title: "Gallbladder and Extrahepatic Bile Duct Tumors",
              href: "/digestive-system/gallbladder-extrahepatic-bile-duct-tumors",
            },
          ],
        },
        {
          title: "Pancreas",
          items: [
            {
              title: "Pancreatic Lesions",
              href: "/digestive-system/pancreatic-lesions",
            },
          ],
        },
        {
          title: "Cross-Organ Tumor Categories",
          items: [
            {
              title: "Mesenchymal Tumors",
              href: "/digestive-system/mesenchymal-tumors",
            },
            {
              title: "Neuroendocrine Neoplasms",
              href: "/digestive-system/neuroendocrine-neoplasms",
            },
            {
              title: "Genetic Tumor Syndromes",
              href: "/digestive-system/genetic-tumor-syndromes",
            },
          ],
        },
      ]}
    />
  );
}
