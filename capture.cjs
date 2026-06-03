const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    const picsDir = 'd:/minorproject/pics';
    if (!fs.existsSync(picsDir)){
        fs.mkdirSync(picsDir);
    }

    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    try {
        console.log('Navigating to landing page...');
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' });
        await new Promise(r => setTimeout(r, 2000));
        await page.screenshot({ path: `${picsDir}/01_landing.png` });

        console.log('Logging into demo dashboard...');
        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const demoBtn = btns.find(b => b.innerText && (b.innerText.includes('Demo Sandbox') || b.innerText.includes('Sandbox Demo')));
            if (demoBtn) demoBtn.click();
        });

        await new Promise(r => setTimeout(r, 2000));
        await page.screenshot({ path: `${picsDir}/02_dashboard.png` });

        const tabs = [
            { text: 'Resume & ATS Parser', file: '03_resume.png' },
            { text: 'Face Registration', file: '04_face_registration.png' },
            { text: 'Pre-Verification Check', file: '05_pre_verify.png' },
            { text: 'AI Interview Arena', file: '06_interview.png' },
            { text: 'Biometric Diagnostics', file: '07_biometric_diagnostics.png' },
            { text: 'Integrity Logs', file: '08_integrity.png' },
            { text: 'Performance Audit', file: '09_analytics.png' }
        ];

        for (const tab of tabs) {
            console.log(`Capturing ${tab.text}...`);
            await page.evaluate((text) => {
                const spans = Array.from(document.querySelectorAll('span'));
                const targetSpan = spans.find(s => s.innerText === text);
                if (targetSpan) {
                    targetSpan.click();
                    if (targetSpan.parentElement && targetSpan.parentElement.tagName === 'BUTTON') {
                        targetSpan.parentElement.click();
                    }
                }
            }, tab.text);
            
            await new Promise(r => setTimeout(r, 1500));
            await page.screenshot({ path: `${picsDir}/${tab.file}` });
        }
    } catch (e) {
        console.error("Critical error:", e);
    } finally {
        await browser.close();
        console.log('All screenshots captured and saved to pics/ directory.');
    }
})();
