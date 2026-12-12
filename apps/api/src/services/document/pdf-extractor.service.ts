import fs from "fs/promises";
import pdfjsLib from "pdfjs-dist/legacy/build/pdf.js";


export interface ExtractedPage {
  pageNumber: number;
  content: string;
}

export interface ExtractedPdf {
  pageCount: number;
  pages: ExtractedPage[];
}

export const extractPdf = async (
  filePath: string
): Promise<ExtractedPdf> => {
  const buffer = await fs.readFile(filePath);

  const signature = buffer.subarray(0, 5).toString("ascii");

  if (signature !== "%PDF-") {
    throw new Error("Invalid PDF file signature");
  }

  const loadingTask = pdfjsLib.getDocument({
    data: new Uint8Array(buffer),
    useSystemFonts: true,
  });

  const pdf = await loadingTask.promise;

  const pages: ExtractedPage[] = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
    const page = await pdf.getPage(pageNumber);

    const textContent = await page.getTextContent();

    const content = textContent.items
      .map((item) => {
        if ("str" in item) {
          return item.str;
        }

        return "";
      })
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();

    pages.push({
      pageNumber,
      content,
    });

    page.cleanup();
  }

  await pdf.destroy();

  return {
    pageCount: pages.length,
    pages,
  };
};
