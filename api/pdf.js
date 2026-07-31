import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export const maxDuration = 60;

export default async function handler(request, response) {
  let browser;

  try {
    if (request.method !== "GET") {
      return response.status(405).json({
        message: "Metode request tidak didukung.",
      });
    }

    const protocolHeader = request.headers["x-forwarded-proto"];
    const protocol = Array.isArray(protocolHeader)
      ? protocolHeader[0]
      : protocolHeader || "https";

    const host = request.headers.host;

    if (!host) {
      return response.status(400).json({
        message: "Alamat website tidak ditemukan.",
      });
    }

    const websiteUrl = `${protocol}://${host}/?pdf=true`;

    console.log("Membuka halaman:", websiteUrl);

    const executablePath = await chromium.executablePath();

    console.log("Chromium path:", executablePath);

    browser = await puppeteer.launch({
      args: chromium.args,
      executablePath,
      headless: true,
      defaultViewport: {
        width: 1440,
        height: 900,
        deviceScaleFactor: 1,
      },
    });

    const page = await browser.newPage();

    page.on("console", (message) => {
      console.log("PAGE LOG:", message.text());
    });

    page.on("pageerror", (error) => {
      console.error("PAGE ERROR:", error);
    });

    await page.goto(websiteUrl, {
      waitUntil: "networkidle2",
      timeout: 45000,
    });

    await page.emulateMediaType("screen");

    await page.evaluate(async () => {
      document.body.classList.remove("is-locked");
      document.body.classList.add("pdf-mode");

      const selectorsToHide = [
        "#loading-screen",
        "#opening",
        ".loading-screen",
        ".opening",
        ".navbar",
        ".journey-nav",
        ".music-control",
        "#falling-petals",
        "#sparkle-canvas",
        "#download-pdf-btn",
        "#replay-btn",
      ];

      selectorsToHide.forEach((selector) => {
        document.querySelectorAll(selector).forEach((element) => {
          element.style.display = "none";
        });
      });

      document.querySelectorAll("[data-anim]").forEach((element) => {
        element.classList.add("is-visible");
        element.style.opacity = "1";
        element.style.transform = "none";
      });

      if (document.fonts?.ready) {
        await document.fonts.ready;
      }

      await Promise.all(
        Array.from(document.images).map((image) => {
          if (image.complete) {
            return Promise.resolve();
          }

          return new Promise((resolve) => {
            image.addEventListener("load", resolve, { once: true });
            image.addEventListener("error", resolve, { once: true });
          });
        })
      );
    });

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      margin: {
        top: "0mm",
        right: "0mm",
        bottom: "0mm",
        left: "0mm",
      },
    });

    response.setHeader("Content-Type", "application/pdf");
    response.setHeader(
      "Content-Disposition",
      'attachment; filename="bloom-birthday.pdf"'
    );
    response.setHeader("Content-Length", pdf.byteLength);

    return response.status(200).send(Buffer.from(pdf));
  } catch (error) {
    console.error("PDF ERROR:", error);

    return response.status(500).json({
      message: "PDF gagal dibuat.",
      error: error instanceof Error ? error.message : String(error),
      stack:
        process.env.NODE_ENV === "development"
          ? error?.stack
          : undefined,
    });
  } finally {
    if (browser) {
      await browser.close().catch((error) => {
        console.error("Gagal menutup browser:", error);
      });
    }
  }
}