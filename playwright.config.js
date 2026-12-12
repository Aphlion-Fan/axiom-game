import { defineConfig } from "@playwright/test";
export default defineConfig({
  use: {
    baseURL: "http://127.0.0.1:4175",
    launchOptions: process.env.CHROMIUM
      ? { executablePath: process.env.CHROMIUM }
      : {},
  },
  webServer: {
    command: "python3 -m http.server 4175 --bind 127.0.0.1 --directory dist",
    port: 4175,
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 810 } } },
    {
      name: "touch",
      use: { viewport: { width: 390, height: 844 }, hasTouch: true },
    },
    {
      name: "landscape",
      use: { viewport: { width: 844, height: 390 }, hasTouch: true },
    },
  ],
});
