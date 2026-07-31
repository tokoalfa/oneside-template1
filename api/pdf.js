import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium-min";

export const maxDuration = 60;

export default async function handler(request, response) {
  let browser;

  try {
    console.log("1. Function dimulai");

    const chromiumPackUrl =
      "https://github.com/Sparticuz/chromium/releases/download/v147.0.0/chromium-v147.0.0-pack.tar";

    const executablePath =
      await chromium.executablePath(chromiumPackUrl);

    console.log("2. Chromium path:", executablePath);

    browser = await puppeteer.launch({
      args: chromium.args,
      executablePath,
      headless: true,
    });

    console.log("3. Browser berhasil dibuka");

    const page = await browser.newPage();

    await page.setContent(`
      <!doctype html>
      <html>
        <body>
          <h1>PDF TokoAlfa berhasil</h1>
          <p>Chromium berjalan di Vercel.</p>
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