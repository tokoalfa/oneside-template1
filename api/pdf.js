import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export const maxDuration = 60;

export default async function handler(request, response) {
  let browser;

  try {
    console.log("Function PDF dimulai");

    const executablePath = await chromium.executablePath();

    console.log("Chromium path:", executablePath);

    browser = await puppeteer.launch({
      args: chromium.args,
      executablePath,
      headless: true,
    });

    console.log("Browser berhasil dijalankan");

    const page = await browser.newPage();

    await page.setContent(`
      <!doctype html>
      <html lang="id">
        <head>
          <meta charset="UTF-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              padding: 40px;
            }
          </style>
        </head>
        <body>
          <h1>PDF TokoAlfa berhasil</h1>
          <p>Chromium berhasil berjalan di Vercel.</p>
        </body>
      </html>
    `);

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    response.setHeader("Content-Type", "application/pdf");
    response.setHeader(
      "Content-Disposition",
      'attachment; filename="test.pdf"'
    );

    return response.status(200).send(Buffer.from(pdf));
  } catch (error) {
    console.error("PDF ERROR:", error);

    return response.status(500).json({
      message: "PDF gagal dibuat.",
      error: error instanceof Error ? error.message : String(error),
    });
  } finally {
    if (browser) {
      await browser.close().catch(() => {});
    }
  }
}