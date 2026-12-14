import type { Metadata } from "next";
import { faqJsonLd } from "@/lib/tool-guides";

const TITLE = "PDF to Word Converter Online Free — No Email Required | RizzPDF";
const DESCRIPTION =
  "Convert PDF to an editable Word (.docx) document free in your browser. Text, headings, images and simple tables carry over. No sign-up, no email, no file upload.";
const URL = "https://www.rizzpdf.com/tools/pdf-to-word";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "PDF to Word",
    "convert PDF to Word online free",
    "PDF to docx converter",
    "PDF to Word no email",
    "free PDF to Word converter",
    "convert PDF to editable Word",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "PDF to Word Converter Online Free | RizzPDF",
    description: "Convert PDF to editable Word (.docx) free in your browser. No sign-up, no uploads.",
    url: URL,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "PDF to Word — RizzPDF",
      "applicationCategory": "UtilitiesApplication",
      "operatingSystem": "Any",
      "url": URL,
      "description":
        "Convert a PDF into an editable Word .docx document in your browser. Text, headings, images and simple tables are rebuilt; the file is never uploaded.",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    },
    faqJsonLd("pdf-to-word"),
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.rizzpdf.com" },
        { "@type": "ListItem", "position": 2, "name": "PDF Tools", "item": "https://www.rizzpdf.com/tools" },
        { "@type": "ListItem", "position": 3, "name": "PDF to Word", "item": URL },
      ],
    },
  ],
};

export default function PdfToWordLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
