import DirectoryPage from "@/components/DirectoryPage";

export default function BreastDirectoryPage() {
  return (
    <DirectoryPage
      title="Breast"
      subtitle="Breast Pathology"
      intro="Organ-based directory of epithelial tumors, biphasic and mesenchymal tumors, nipple lesions, and hereditary topics."
      groups={[
        {
          title: "Epithelial Tumors",
          items: [
            {
              title: "Non-invasive Lesions",
              href: "/breast/epithelial/non-invasive-lesions",
            },
            {
              title: "Papillary Lesions",
              href: "/breast/epithelial/papillary-lesions",
            },
            {
              title: "Invasive Carcinomas",
              href: "/breast/epithelial/invasive-carcinomas",
            },
          ],
        },
        {
          title: "Biphasic and Mesenchymal Tumors",
          items: [
            {
              title: "Epithelial-Myoepithelial Tumors",
              href: "/breast/epithelial-myoepithelial-tumors",
            },
            {
              title: "Fibroepithelial Lesions",
              href: "/breast/fibroepithelial-lesions",
            },
            {
              title: "Mesenchymal Tumors",
              href: "/breast/mesenchymal",
            },
          ],
        },
        {
          title: "Other Breast Topics",
          items: [
            {
              title: "Nipple Lesions",
              href: "/breast/nipple-lesions",
            },
            {
              title: "Genetics",
              href: "/breast/genetics",
            },
          ],
        },
      ]}
    />
  );
}
