const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

// Ensure screenshots directory exists
const screenshotsDir = path.join(__dirname, 'screenshots');
if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

// List of pages to capture
const pages = [
  { name: 'home', path: '/' },
  // Add more pages as needed
];

// List of viewport sizes to capture
const viewports = [
  { width: 1920, height: 1080, name: 'desktop' },
  { width: 768, height: 1024, name: 'tablet' },
  { width: 375, height: 812, name: 'mobile' },
];

async function captureScreenshots() {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();

  try {
    for (const viewport of viewports) {
      await page.setViewport({
        width: viewport.width,
        height: viewport.height,
        deviceScaleFactor: 1,
      });

      for (const pageInfo of pages) {
        const url = `http://localhost:8080${pageInfo.path}`;
        console.log(`Capturing ${pageInfo.name} (${viewport.name}) at ${url}`);
        
        await page.goto(url, { waitUntil: 'networkidle0' });
        
        // Wait for any animations to complete
        await page.waitForTimeout(1000);
        
        // Capture full page
        const screenshotPath = path.join(screenshotsDir, `${pageInfo.name}-${viewport.name}.png`);
        await page.screenshot({
          path: screenshotPath,
          fullPage: true
        });
        
        console.log(`Saved: ${screenshotPath}`);
      }
    }
  } catch (error) {
    console.error('Error capturing screenshots:', error);
  } finally {
    await browser.close();
  }
}

// Run the capture function
captureScreenshots();
