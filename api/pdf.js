import puppeteer from "puppeteer-core";
import chromium from "@sparticuz/chromium";

export const config = {
  runtime: "nodejs",
  maxDuration: 60,
};

export default async function handler(request, response) {
  let browser;

  try {
    const protocol = request.headers["x-forwarded-proto"] || "https";
    const host = request.headers.host;

    if (!host) {
      return response.status(400).json({
        message: "Alamat website tidak ditemukan.",
      });
    }

    const websiteUrl = `${protocol}://${host}/?pdf=true`;

    browser = await puppeteer.launch({
      args: chromium.args,
      defaultViewport: {
        width: 1440,
        height: 900,
        deviceScaleFactor: 1,
      },
      executablePath: await chromium.executablePath(),
      headless: chromium.headless,
    });

    const page = await browser.newPage();

    await page.goto(websiteUrl, {
      waitUntil: "networkidle0",
      timeout: 45000,
    });

    await page.emulateMediaType("screen");

    await page.waitForFunction(
      () => document.fonts?.status === "loaded",
      { timeout: 10000 }
    ).catch(() => {});

    await page.evaluate(async () => {
      document.body.classList.remove("is-locked");
      document.body.classList.add("pdf-mode");

      const loadingScreen = document.querySelector("#loading-screen");
      const opening = document.querySelector("#opening");

      loadingScreen?.classList.add("is-hidden");
      opening?.classList.add("is-hidden");

      document
        .querySelectorAll("[data-anim]")
        .forEach((element) => element.classList.add("is-visible"));

      const images = Array.from(document.images);

      await Promise.all(
        images.map((image) => {
          if (image.complete) return Promise.resolve();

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

    return response.status(200).send(pdf);
  } catch (error) {
    console.error("Gagal membuat PDF:", error);

    return response.status(500).json({
      message: "PDF gagal dibuat. Silakan coba kembali.",
    });
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}