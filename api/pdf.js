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

    const forwardedProto = request.headers["x-forwarded-proto"];
    const protocol = Array.isArray(forwardedProto)
      ? forwardedProto[0]
      : forwardedProto || "https";

    const host = request.headers.host;

    if (!host) {
      return response.status(400).json({
        message: "Alamat website tidak ditemukan.",
      });
    }

    const websiteUrl = `${protocol}://${host}/?pdf=true`;

    console.log("Membuka website:", websiteUrl);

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

    page.on("requestfailed", (request) => {
      console.error(
        "REQUEST GAGAL:",
        request.url(),
        request.failure()?.errorText
      );
    });

    await page.goto(websiteUrl, {
      waitUntil: "domcontentloaded",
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
        "#music-control",
        "#falling-petals",
        ".falling-petals",
        "#sparkle-canvas",
        "#download-pdf-btn",
        "#replay-btn",
        ".scroll-indicator",
      ];

      selectorsToHide.forEach((selector) => {
        document.querySelectorAll(selector).forEach((element) => {
          element.style.display = "none";
        });
      });

      document.querySelectorAll("[data-anim]").forEach((element) => {
        element.classList.add("is-visible");
        element.style.opacity = "1";
        element.style.visibility = "visible";
        element.style.transform = "none";
        element.style.transition = "none";
        element.style.animation = "none";
      });

      document.querySelectorAll("section").forEach((section) => {
        section.style.opacity = "1";
        section.style.visibility = "visible";
        section.style.transform = "none";
      });

      document.querySelectorAll("img").forEach((image) => {
        image.loading = "eager";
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

      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((resolve) => setTimeout(resolve, 800));

      window.scrollTo(0, 0);
      await new Promise((resolve) => setTimeout(resolve, 300));
    });

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: false,
      margin: {
        top: "8mm",
        right: "8mm",
        bottom: "8mm",
        left: "8mm",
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
    });
  } finally {
    if (browser) {
      await browser.close().catch((error) => {
        console.error("Gagal menutup browser:", error);
      });
    }
  }
}