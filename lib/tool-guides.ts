/**
 * Long-form copy for the most-searched tool pages.
 *
 * Tool pages are client components with ~15 words of server-visible text, so
 * Google crawls them and declines to index them ("Crawled, currently not
 * indexed"). This copy is rendered by ToolShell under the workspace and also
 * feeds each page's FAQPage JSON-LD, so the two never drift apart.
 *
 * Keep every claim true of the tool as built: everything runs in the browser,
 * single-file use is free and unlimited, batch processing is the Pro feature.
 */

export interface ToolFaq {
  q: string;
  a: string;
}

export interface ToolGuide {
  slug: string;
  /** Must match the `name` the page passes to ToolShell. */
  name: string;
  heading: string;
  intro: string[];
  stepsHeading: string;
  steps: string[];
  faqs: ToolFaq[];
  related: { name: string; href: string }[];
  guide?: { title: string; href: string };
}

const PRIVACY_FAQ: ToolFaq = {
  q: "Are my files uploaded to a server?",
  a: "No. RizzPDF does the work in your browser with JavaScript and WebAssembly. Your file is never uploaded, stored or seen by anyone, and closing the tab clears it.",
};

const FREE_FAQ: ToolFaq = {
  q: "Is it really free?",
  a: "Yes. Working on one file at a time is free and unlimited, with no sign-up and no watermark. Pro adds batch processing for many files at once.",
};

export const TOOL_GUIDES: Record<string, ToolGuide> = {
  merge: {
    slug: "merge",
    name: "Merge PDF",
    heading: "Merge PDF files into one document",
    intro: [
      "RizzPDF joins two or more PDFs into a single file, in the order you choose. Drag the files to reorder them, or use the arrow buttons on a phone. You can also keep only some pages from each file by typing a range such as 1-3, 5, or by clicking page thumbnails.",
      "Merging happens on your own device, so contracts, bank statements and ID scans never leave your computer. The pages are copied as they are, so text stays sharp and selectable.",
    ],
    stepsHeading: "How to merge PDFs",
    steps: [
      "Drop your PDF files into the box above, or click to browse.",
      "Drag the files into the order you want. Leave the page box empty to keep every page, or type the pages to keep.",
      "Click Merge and the combined PDF downloads straight away.",
    ],
    faqs: [
      PRIVACY_FAQ,
      {
        q: "Can I merge only some pages from each PDF?",
        a: "Yes. Each file has its own page box. Type pages or ranges like 1-3, 5, or click thumbnails to include or skip a page. The pages come out in the order you list them.",
      },
      {
        q: "Will merging reduce the quality of my PDF?",
        a: "No. Pages are copied into the new file without re-rendering, so text, images and fonts look exactly as they did before.",
      },
      {
        q: "Can I merge a password-protected PDF?",
        a: "You will be asked for the password when you add it. If you don't have it, use the Unlock PDF tool first.",
      },
      FREE_FAQ,
    ],
    related: [
      { name: "Split PDF", href: "/tools/split" },
      { name: "Organize PDF", href: "/tools/organize" },
      { name: "Compress PDF", href: "/tools/compress" },
      { name: "JPG to PDF", href: "/tools/jpg-to-pdf" },
    ],
    guide: { title: "How to merge PDF files online free", href: "/blog/merge-pdf-files-online-free" },
  },

  compress: {
    slug: "compress",
    name: "Compress PDF",
    heading: "Compress a PDF to reduce its file size",
    intro: [
      "RizzPDF shrinks a PDF by recompressing the photos, scans and graphics inside it. Text, fonts and vector drawings are left untouched, so text stays selectable and searchable in the smaller file.",
      "Pick a quality level, or set a target size in MB when a form or email has an attachment limit. You see a preview before you download, so you can compare levels side by side.",
    ],
    stepsHeading: "How to compress a PDF",
    steps: [
      "Drop your PDF into the box above.",
      "Choose a level. Recommended suits most files, or pick Target size to aim for an exact size such as under 2 MB.",
      "Check the preview and download the smaller PDF.",
    ],
    faqs: [
      PRIVACY_FAQ,
      {
        q: "How much smaller will my PDF get?",
        a: "It depends on how many images the PDF holds. Scanned documents and photo-heavy files often shrink a lot. A PDF that is mostly text has little to compress, so savings are small.",
      },
      {
        q: "Will the text get blurry?",
        a: "No. Only embedded images are recompressed. Text and vector graphics are kept exactly as they were.",
      },
      {
        q: "How do I get a PDF under a size limit for email or an online form?",
        a: "Choose Target size and enter the limit in MB. RizzPDF lowers image quality step by step to get under it, and tells you if it couldn't get that small.",
      },
      FREE_FAQ,
    ],
    related: [
      { name: "Delete Pages", href: "/tools/delete-pages" },
      { name: "Split PDF", href: "/tools/split" },
      { name: "Merge PDF", href: "/tools/merge" },
      { name: "PDF to JPG", href: "/tools/pdf-to-jpg" },
    ],
    guide: { title: "How to compress a PDF without losing quality", href: "/blog/compress-pdf-without-losing-quality" },
  },

  split: {
    slug: "split",
    name: "Split PDF",
    heading: "Split a PDF into separate files",
    intro: [
      "RizzPDF splits one PDF into several smaller ones. Click the gap between any two pages to add a split point, or type page ranges if you already know where each part starts and ends.",
      "Each part keeps its original quality. When you split into more than one file, they download together in a single ZIP.",
    ],
    stepsHeading: "How to split a PDF",
    steps: [
      "Drop your PDF into the box above.",
      "Click between pages to add split points, or type ranges such as 1-4, 5-9.",
      "Click Split and download your files.",
    ],
    faqs: [
      PRIVACY_FAQ,
      {
        q: "Can I pull out just one page or a few pages?",
        a: "Yes. Type the range you want, or use the Extract Pages tool to save chosen pages as a single new PDF.",
      },
      {
        q: "Does splitting change the quality of the pages?",
        a: "No. Pages are copied as they are, so text stays selectable and images keep their resolution.",
      },
      {
        q: "How do I get the split files?",
        a: "One part downloads as a PDF. Two or more parts download together as a ZIP file.",
      },
      FREE_FAQ,
    ],
    related: [
      { name: "Extract Pages", href: "/tools/extract-pages" },
      { name: "Delete Pages", href: "/tools/delete-pages" },
      { name: "Merge PDF", href: "/tools/merge" },
      { name: "Organize PDF", href: "/tools/organize" },
    ],
    guide: { title: "How to split a PDF online free", href: "/blog/split-pdf-online-free" },
  },

  "pdf-to-word": {
    slug: "pdf-to-word",
    name: "PDF to Word",
    heading: "Convert PDF to an editable Word document",
    intro: [
      "RizzPDF turns a PDF into a Word .docx file you can edit in Microsoft Word, Google Docs or LibreOffice. Text, headings, paragraphs, images and simple tables are rebuilt as real Word content, not pictures of pages.",
      "There is no email to give and no upload. The conversion runs in your browser, so private documents stay on your device. Complex multi-column layouts may still need some tidying in Word.",
    ],
    stepsHeading: "How to convert PDF to Word",
    steps: [
      "Drop your PDF into the box above.",
      "Click Convert and wait a few seconds while the document is rebuilt.",
      "Open the downloaded .docx in Word or Google Docs and edit it.",
    ],
    faqs: [
      PRIVACY_FAQ,
      {
        q: "Will the formatting stay the same?",
        a: "Headings, paragraphs, bold and italic text, images and simple tables carry over. Pages with several columns or text laid over images may need tidying in Word.",
      },
      {
        q: "Can I convert a scanned PDF to Word?",
        a: "A scan is a picture of a page, so it has no text to convert. Run it through OCR PDF first to add a text layer, then convert it to Word.",
      },
      {
        q: "Do I need to give an email address?",
        a: "No. There is no email, no sign-up and no waiting for a download link. The Word file downloads straight from your browser.",
      },
      FREE_FAQ,
    ],
    related: [
      { name: "OCR PDF", href: "/tools/ocr" },
      { name: "Word to PDF", href: "/tools/word-to-pdf" },
      { name: "PDF to Excel", href: "/tools/pdf-to-excel" },
      { name: "Edit PDF Text", href: "/tools/edit-text" },
    ],
    guide: { title: "How to convert a PDF to Word without losing formatting", href: "/blog/pdf-to-word-without-losing-formatting" },
  },

  "jpg-to-pdf": {
    slug: "jpg-to-pdf",
    name: "JPG to PDF",
    heading: "Convert JPG, PNG and HEIC images to PDF",
    intro: [
      "RizzPDF turns photos and images into a single PDF. It takes JPG and PNG files as well as HEIC photos straight from an iPhone, so you don't have to convert them first.",
      "Each image becomes a page, in the order you set by dragging. It's a quick way to send receipts, ID photos or scanned pages as one tidy document, without the images leaving your phone or computer.",
    ],
    stepsHeading: "How to convert images to PDF",
    steps: [
      "Drop your images into the box above, or click to choose them.",
      "Drag the images into the order you want the pages.",
      "Click Convert and the PDF downloads.",
    ],
    faqs: [
      PRIVACY_FAQ,
      {
        q: "Can I convert iPhone photos (HEIC) to PDF?",
        a: "Yes. HEIC and HEIF photos are converted in your browser along with any JPG or PNG files.",
      },
      {
        q: "Can I put several images into one PDF?",
        a: "Yes. Add as many images as you like. Each one becomes a page, in the order you arrange them.",
      },
      {
        q: "The PDF is too big to email. What can I do?",
        a: "Run it through Compress PDF, which recompresses the photos and can aim for a target size in MB.",
      },
      FREE_FAQ,
    ],
    related: [
      { name: "PDF to JPG", href: "/tools/pdf-to-jpg" },
      { name: "Compress PDF", href: "/tools/compress" },
      { name: "Merge PDF", href: "/tools/merge" },
      { name: "OCR PDF", href: "/tools/ocr" },
    ],
    guide: { title: "JPG to PDF online free: convert images in seconds", href: "/blog/jpg-to-pdf-online-free" },
  },

  "pdf-to-jpg": {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    heading: "Convert PDF pages to JPG images",
    intro: [
      "RizzPDF saves the pages of a PDF as JPG images. Convert every page, or click to pick just the ones you need.",
      "Choose the resolution to suit the job: 72 DPI for small files on screen, 150 DPI for most uses, or 300 DPI for sharp prints. Pages are rendered in your browser, so the PDF never leaves your device.",
    ],
    stepsHeading: "How to convert PDF to JPG",
    steps: [
      "Drop your PDF into the box above.",
      "Pick a resolution and click the pages you want, or keep them all.",
      "Click Convert. One page downloads as a JPG, several download together as a ZIP.",
    ],
    faqs: [
      PRIVACY_FAQ,
      {
        q: "What resolution should I pick?",
        a: "150 DPI suits screens, slides and social posts. Pick 300 DPI for printing or when you need to zoom in, and 72 DPI when small file size matters most.",
      },
      {
        q: "Can I convert only certain pages?",
        a: "Yes. Click page thumbnails to select or deselect them before converting.",
      },
      {
        q: "How do I get many pages at once?",
        a: "When you convert more than one page, the images download together in a single ZIP file.",
      },
      FREE_FAQ,
    ],
    related: [
      { name: "JPG to PDF", href: "/tools/jpg-to-pdf" },
      { name: "Extract Pages", href: "/tools/extract-pages" },
      { name: "Compress PDF", href: "/tools/compress" },
      { name: "Crop PDF", href: "/tools/crop" },
    ],
  },

  sign: {
    slug: "sign",
    name: "Sign PDF",
    heading: "Sign a PDF online",
    intro: [
      "RizzPDF lets you add your signature to a PDF without printing or scanning it. Draw it with a mouse or finger, type your name, or upload a photo of your signature and remove its background.",
      "Place the signature anywhere on any page, resize it, and add dates, initials or other text where the document asks for them. Your signature never leaves your device.",
    ],
    stepsHeading: "How to sign a PDF",
    steps: [
      "Drop your PDF into the box above.",
      "Draw, type or upload your signature, then drag it onto the page. Add a date or initials if needed.",
      "Click Sign and Download to save the signed PDF.",
    ],
    faqs: [
      PRIVACY_FAQ,
      {
        q: "Can I use a photo of my handwritten signature?",
        a: "Yes. Upload a PNG, JPG or WEBP image and use Remove background so only the ink shows on the page.",
      },
      {
        q: "Is this a certified digital signature?",
        a: "No. RizzPDF places your signature on the page as an image, the same as signing a printed copy. If someone asks for a certificate-based digital signature, use a dedicated e-signing service.",
      },
      {
        q: "Can I sign a password-protected PDF?",
        a: "Unlock it first with the Unlock PDF tool, then sign it.",
      },
      FREE_FAQ,
    ],
    related: [
      { name: "Fill PDF Form", href: "/tools/fill-form" },
      { name: "Flatten PDF", href: "/tools/flatten" },
      { name: "Protect PDF", href: "/tools/protect" },
      { name: "Edit PDF Text", href: "/tools/edit-text" },
    ],
    guide: { title: "How to sign a PDF online free", href: "/blog/sign-pdf-online-free" },
  },

  "word-to-pdf": {
    slug: "word-to-pdf",
    name: "Word to PDF",
    heading: "Convert Word documents to PDF",
    intro: [
      "RizzPDF converts a Word .docx file into a PDF with real, selectable text. Headings, bold and italic text, lists, tables, images and links are re-created, and you choose A4 or Letter paper.",
      "You don't need Microsoft Word installed. The conversion runs on your device, so nothing is uploaded or stored.",
    ],
    stepsHeading: "How to convert Word to PDF",
    steps: [
      "Drop your .docx file into the box above.",
      "Choose A4 or Letter paper.",
      "Click Convert and the PDF downloads. Long documents take a few seconds.",
    ],
    faqs: [
      PRIVACY_FAQ,
      {
        q: "Can I convert an old .doc file?",
        a: "Not directly. Open it in Word, Google Docs or LibreOffice, save it as .docx, then convert it here.",
      },
      {
        q: "Will the PDF look exactly like my Word document?",
        a: "Text, formatting, lists, tables, images and links carry over. Page breaks may fall in slightly different places than in Word, because the layout is re-created rather than printed from Word.",
      },
      {
        q: "Is the text in the PDF searchable?",
        a: "Yes. The PDF holds real text, so you can search, select and copy it.",
      },
      FREE_FAQ,
    ],
    related: [
      { name: "PDF to Word", href: "/tools/pdf-to-word" },
      { name: "Excel to PDF", href: "/tools/excel-to-pdf" },
      { name: "PowerPoint to PDF", href: "/tools/powerpoint-to-pdf" },
      { name: "Merge PDF", href: "/tools/merge" },
    ],
    guide: { title: "How to convert Word to PDF free", href: "/blog/word-to-pdf-free" },
  },
};

export const TOOL_GUIDE_BY_NAME: Record<string, ToolGuide> = Object.fromEntries(
  Object.values(TOOL_GUIDES).map((g) => [g.name, g]),
);

/** FAQPage node for a tool layout's JSON-LD @graph. */
export function faqJsonLd(slug: string) {
  const guide = TOOL_GUIDES[slug];
  if (!guide) return null;
  return {
    "@type": "FAQPage",
    "mainEntity": guide.faqs.map((f) => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  };
}
