export type ProductType = {
  id: number;
  title: string;
  slug: string;
  image: string;
  description: string;
  categoryId: number;

  expandedDescription?: {
    title: string;
    paragraphs?: string[];
    features?: string[];
  }[];

  specifications?: {
    title: string;
    value: string;
  }[];

  approvals?: string[];

  downloads?: {
    title: string;
    file: string;
    fileType: "PDF" | "DOCX" | "XLSX";
    fileSize?: string;
  }[];
};