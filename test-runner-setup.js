const { screenshot } = require('storycap-testrun');

module.exports = {
  async postVisit(page, context) {
    // Take screenshot after each story is rendered
    await screenshot(page, context, {
      // Output directory for screenshots
      outDir: 'docs-output/screenshots',
      // Wait for page to be stable before taking screenshot
      waitForPageReady: true,
    });
  },
};