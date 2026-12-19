import DirectoryPage from "@/components/DirectoryPage";

export default function SoftTissueAndBoneDirectoryPage() {
  return (
    <DirectoryPage
      title="Soft Tissue and Bone"
      subtitle="Musculoskeletal Pathology"
      intro="Organ-based directory for bone tumors, soft tissue tumors, and associated genetic tumor syndromes."
      groups={[
        {
          title: "Bone and Cartilage Tumors",
          items: [
            {
              title: "Bone Tumors",
              href: "/soft-tissue-and-bone/bone-and-cartilage-tumors/bone-tumors",
            },
            {
              title: "Chondrogenic Tumors",
              href: "/soft-tissue-and-bone/bone-and-cartilage-tumors/chondrogenic-tumors",
            },
          ],
        },
        {
          title: "Soft Tissue Tumors",
          items: [
            {
              title: "Soft Tissue Tumors",
              href: "/soft-tissue-and-bone/soft-tissue-tumors",
            },
          ],
        },
        {
          title: "Genetic Tumor Syndromes",
          items: [
            {
              title: "Bone and Soft Tissue Genetic Tumor Syndromes",
              href: "/soft-tissue-and-bone/genetic-tumor-syndromes",
            },
          ],
        },
      ]}
    />
  );
}
