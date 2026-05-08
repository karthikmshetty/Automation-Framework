// @ts-check
import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  retries: 0,  // Retry on failure once
  workers: 1,   // Parallel test execution
  timeout: 60000 * 1, // 1 minutes default timeout for each test
  // reporter: 'html',


 /*
 1. This config helps us to run the tests on different browsers. If we want to run the tests on a specific browser,
  we can use the --project flag while running the tests.
2. If we add only one browser in the projects array, then the tests will run only on that browser.So No need to give project flag.  
 */

 // Global settings for all projects
  use: {
    headless: false,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
    trace: "retain-on-failure",
    browserName: "chromium" // Default browser
  },

  // projects: [
  //   {
  //     name: 'chromium',
  //     use: { ...devices['Desktop Chrome'] }, // inherits global "use" above
  //   },
  //   {
  //     name: 'firefox',
  //     use: { ...devices['Desktop Firefox'] }, // inherits global "use" above
  //   }
  // ]




});

