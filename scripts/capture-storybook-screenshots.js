import puppeteer from 'puppeteer';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const storybookUrl = 'http://localhost:6006';
const outputDir = path.resolve(__dirname, '../docs-output/screenshots');

// List of stories to capture - these match the story titles
const storyPaths = [
  // Layout components
  'components-layout-layout--default',
  'components-layout-sidebar--default',
  'components-layout-topbar--default',
  
  // Common components
  'components-common-statuspill--high-priority',
  'components-common-statuspill--medium-priority', 
  'components-common-statuspill--low-priority',
  'components-common-statustag--info',
  'components-common-statustag--warning',
  'components-common-statustag--success',
  'components-common-button--primary',
  'components-common-button--secondary',
  'components-common-card--default',
  'components-common-datacard--default',
  'components-common-loadingspinner--default',
  'components-common-modal--default',
  'components-common-progressbar--default',
  'components-common-searchinput--default',
  'components-common-select--default',
  'components-common-tooltip--default',
  
  // Charts
  'components-charts-linechart--default',
  'components-charts-barchart--default', 
  'components-charts-piechart--default',
  
  // Home components
  'components-home-herosection--default',
  'components-home-newssection--default',
  'components-home-statscards--default',
  'components-home-quickactions--default',
  
  // Maps
  'components-maps-mapview--default',
  
  // Pages
  'pages-dashboard--default',
  'pages-kpisprodutor--default'
];

async function captureScreenshots() {
  console.log('🚀 Starting Storybook screenshot capture...');
  
  // Ensure output directory exists
  try {
    await fs.mkdir(outputDir, { recursive: true });
    console.log(`📁 Created output directory: ${outputDir}`);
  } catch (error) {
    console.log(`📁 Output directory already exists: ${outputDir}`);
  }
  
  const browser = await puppeteer.launch({
    headless: true,
    defaultViewport: {
      width: 1200,
      height: 800
    }
  });

  console.log('🌐 Browser launched');
  
  try {
    const page = await browser.newPage();
    
    // Test if Storybook is accessible
    try {
      await page.goto(storybookUrl, { waitUntil: 'networkidle0', timeout: 10000 });
      console.log('✅ Connected to Storybook');
    } catch (error) {
      console.error('❌ Failed to connect to Storybook. Make sure it\'s running on http://localhost:6006');
      await browser.close();
      return;
    }

    let successCount = 0;
    let errorCount = 0;
    
    for (const storyPath of storyPaths) {
      try {
        console.log(`📸 Capturing: ${storyPath}`);
        
        const storyUrl = `${storybookUrl}/story/${storyPath}`;
        await page.goto(storyUrl, { waitUntil: 'networkidle0', timeout: 15000 });
        
        // Wait for the story content to load
        await page.waitForSelector('#storybook-root > *', { timeout: 5000 });
        
        // Additional wait to ensure all animations/effects are complete
        await page.waitForTimeout(1000);
        
        // Focus on the story content area
        const storyElement = await page.$('#storybook-root');
        if (storyElement) {
          const filename = `${storyPath.replace(/--/g, '-')}.png`;
          const filepath = path.join(outputDir, filename);
          
          await storyElement.screenshot({
            path: filepath,
            captureBeyondViewport: false,
          });
          
          console.log(`✅ Saved: ${filename}`);
          successCount++;
        } else {
          console.log(`⚠️  Story content not found for: ${storyPath}`);
          errorCount++;
        }
        
      } catch (error) {
        console.error(`❌ Error capturing ${storyPath}: ${error.message}`);
        errorCount++;
      }
    }
    
    console.log(`\\n📊 Screenshot capture complete!`);
    console.log(`✅ Success: ${successCount}`);
    console.log(`❌ Errors: ${errorCount}`);
    console.log(`📁 Screenshots saved to: ${outputDir}`);
    
  } catch (error) {
    console.error('❌ Fatal error during capture:', error);
  } finally {
    await browser.close();
    console.log('🌐 Browser closed');
  }
}

// Handle errors gracefully
process.on('unhandledRejection', (error) => {
  console.error('❌ Unhandled rejection:', error);
  process.exit(1);
});

// Run the capture
captureScreenshots().catch(console.error);