const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = '/home/user/PidashFlayer/captured';

async function main() {
  // Create output directories
  fs.mkdirSync(path.join(OUTPUT_DIR, 'screenshots'), { recursive: true });
  fs.mkdirSync(path.join(OUTPUT_DIR, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(OUTPUT_DIR, 'css'), { recursive: true });
  fs.mkdirSync(path.join(OUTPUT_DIR, 'html'), { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  });

  // Set cookies
  await context.addCookies([
    {
      name: '_proxy_session',
      value: 'hVQqTdgyaB2XTSZ0e0CRWA8yDQ%2BGyqUc%2BqogexxvUz7Hyshn%2BkEyH18dzzxbk4uMtx%2Bqe8VwbwMfL597lOAbyFqWfZ1JSYPhtqA6CIIUHWT4sLjreGBvXyuxkwdz9QvOlsL4RioNxkWtOffVU2VSksXYvkdlRd05vA7Nw%2BaICUDOAcZFhebK5UieUNINV1yUyQVrDP2GigF1Ugv%2FJ3pCg%2BgCFHZgw2IbK%2BL%2FAld%2BeYSCKGBcIQ%2BWgQzeZkQ8iInyHaXk4oG4DFNmaC3ZBEgPQJ7ZAATzp7vH3MoXhE8FNVWA1etoLAbeBz%2FRt1HWOF6jvOCweJwFV3Hk50NfmZ0ZRo7luLwBuILXJXSlQUTfLDZReOQTbtG8WuOIx1z0S%2BN7yncJR8bOjBZovBYSRK4gp7mWbd69uRxn6N2KGVFOXTb3fGcYFRJGcKQMwhye6d5vN9ti4dgCL%2Bj3NjIWkxofXyb5nzeNkHYjLtfEs9RurxNMfPWvd%2BmtLRKP7B4jU1YD%2Bhhp0eO%2B0WQ0IV40XN9VuoOpVQpQ4relPn4LLFrnXmIcOSYlO30SKfYIzQNA74Y4NzEuk6uDbMeh0pHBfUE3unovhHTrEiEmQxFwSRDTu%2FNAxcXko5vhiC82iRSsv3sdqoQUFZmnzWZhIoVgVWaHrRYdUeXh9uAcgKMaZGWbaoeKWIkQUMSqojJL%2FXZe%2F9rJomfYaLgN2xENMu%2BNDVqz8SkjgRAKlfM4fFiiG2xi3V3spgnfis2KtSXEwPVkgl4bbypQFrJitynRJa4M%2FL%2FPOjW0Ad%2Bml0UQL0tJer7NIoa2ITYvomSkpd51Qna0qPM6c3vYAEgFZfBpYtc54%2FgelXNHqFbAmg2I89qhZEQpz08dXJ%2FGIn5j5v8LkmAW3MIBy2UryQdIQIdyxP2r0TDQEwjACf7D8d85FDXDnI3vPALf4nKmgNtG6verAyRhjh%2FzlFPO8AL84YnIpu4Slvz2pn1V%2FuV10JgAIr%2BLILQyekZ7UizJCkESfZTXZMQLvtMYhm36d6KmYHB525vWsEKYLzIIBrxdJuPpXIVXwilC%2FYhi1RTlgoIFVOnt4Hqnj0wrahLngy2xz3vrk24n1Jh6yyjO6lll8pRJqhxyuqVaqEjqfYjGssGNJLfych7tIXmxf3R4%2BkBAXSICCy2%2F2v4ENle%2BZ0rlarNb8wcfGz5YYfJZ%2FIRhBfp0FbqQBgM5oReDountDKSBXG4hZjdPc8bAOJ5UWtRWswPMnhQ9Cgu9%2BVzIHku%2FdmhlECPBKSZPFqCNj7J%2FnTxnazDxL0tPwu%2BdDRIroWZ%2FXFI%2FiblOo3iPVIofDowtiT8et%2B23k9dxbVOXw2LokK6oeDZmbkvJWIcpDAQHestibekN2O7vI6FH6l5ELExxuwQ%3D--qPd8wp8sIALCWp4v--z8xb02zKZsLL%2FYt%2BbbZUnA%3D%3D',
      domain: 'pidash.cornell.edu',
      path: '/'
    }
  ]);

  const page = await context.newPage();

  // Track all resources
  const cssFiles = new Set();
  const imageFiles = new Set();
  const fontFiles = new Set();
  const jsFiles = new Set();

  page.on('response', async (response) => {
    const url = response.url();
    const contentType = response.headers()['content-type'] || '';

    if (contentType.includes('css') || url.endsWith('.css')) {
      cssFiles.add(url);
    }
    if (contentType.includes('image') || /\.(png|jpg|jpeg|gif|svg|ico|webp)(\?|$)/i.test(url)) {
      imageFiles.add(url);
    }
    if (contentType.includes('font') || /\.(woff|woff2|ttf|eot|otf)(\?|$)/i.test(url)) {
      fontFiles.add(url);
    }
    if (contentType.includes('javascript') || url.endsWith('.js')) {
      jsFiles.add(url);
    }
  });

  console.log('Navigating to PIDash...');

  try {
    await page.goto('https://pidash.cornell.edu', { waitUntil: 'networkidle', timeout: 30000 });
    console.log('Page loaded:', page.url());
    console.log('Page title:', await page.title());

    // Take screenshot of initial page
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'screenshots', '01-home.png'), fullPage: true });
    console.log('Screenshot: 01-home.png');

    // Save the HTML
    const html = await page.content();
    fs.writeFileSync(path.join(OUTPUT_DIR, 'html', 'home.html'), html);

    // Extract all links to navigate
    const links = await page.evaluate(() => {
      const anchors = Array.from(document.querySelectorAll('a[href]'));
      return anchors
        .map(a => ({ href: a.href, text: a.textContent.trim() }))
        .filter(l => l.href.includes('pidash.cornell.edu') && !l.href.includes('#'));
    });
    console.log('Found links:', links.length);

    // Extract navigation items
    const navItems = await page.evaluate(() => {
      const navs = Array.from(document.querySelectorAll('nav a, .nav a, .navbar a, .sidebar a, [class*="menu"] a, [class*="nav"] a'));
      return navs.map(a => ({ href: a.href, text: a.textContent.trim() }));
    });
    console.log('Navigation items:', JSON.stringify(navItems, null, 2));

    // Get computed styles for key elements
    const designTokens = await page.evaluate(() => {
      const getStyles = (selector) => {
        const el = document.querySelector(selector);
        if (!el) return null;
        const styles = window.getComputedStyle(el);
        return {
          color: styles.color,
          backgroundColor: styles.backgroundColor,
          fontFamily: styles.fontFamily,
          fontSize: styles.fontSize,
          fontWeight: styles.fontWeight,
          lineHeight: styles.lineHeight,
          padding: styles.padding,
          margin: styles.margin,
          borderRadius: styles.borderRadius,
        };
      };

      return {
        body: getStyles('body'),
        h1: getStyles('h1'),
        h2: getStyles('h2'),
        h3: getStyles('h3'),
        p: getStyles('p'),
        a: getStyles('a'),
        button: getStyles('button'),
        input: getStyles('input'),
        nav: getStyles('nav'),
        header: getStyles('header'),
        main: getStyles('main'),
        table: getStyles('table'),
        th: getStyles('th'),
        td: getStyles('td'),
      };
    });

    // Get all unique colors used
    const allColors = await page.evaluate(() => {
      const colors = new Set();
      const elements = document.querySelectorAll('*');
      elements.forEach(el => {
        const styles = window.getComputedStyle(el);
        colors.add(styles.color);
        colors.add(styles.backgroundColor);
        colors.add(styles.borderColor);
      });
      return Array.from(colors).filter(c => c && c !== 'transparent' && c !== 'rgba(0, 0, 0, 0)');
    });

    // Get font families
    const fontFamilies = await page.evaluate(() => {
      const fonts = new Set();
      const elements = document.querySelectorAll('*');
      elements.forEach(el => {
        const styles = window.getComputedStyle(el);
        fonts.add(styles.fontFamily);
      });
      return Array.from(fonts);
    });

    // Get all classes used (for understanding component patterns)
    const allClasses = await page.evaluate(() => {
      const classes = new Set();
      const elements = document.querySelectorAll('*');
      elements.forEach(el => {
        el.classList.forEach(c => classes.add(c));
      });
      return Array.from(classes);
    });

    // Detect framework
    const techStack = await page.evaluate(() => {
      const stack = [];

      // React
      if (window.React || document.querySelector('[data-reactroot]') || document.querySelector('[data-react-root]')) {
        stack.push('React');
      }

      // Vue
      if (window.Vue || document.querySelector('[data-v-]')) {
        stack.push('Vue');
      }

      // Angular
      if (window.ng || document.querySelector('[ng-app]') || document.querySelector('[ng-controller]')) {
        stack.push('Angular');
      }

      // jQuery
      if (window.jQuery || window.$) {
        stack.push('jQuery');
      }

      // Bootstrap
      if (document.querySelector('.container') && document.querySelector('.row') && document.querySelector('[class*="col-"]')) {
        stack.push('Bootstrap');
      }

      // Tailwind
      if (document.querySelector('[class*="flex"]') && document.querySelector('[class*="px-"]') && document.querySelector('[class*="py-"]')) {
        stack.push('Possibly Tailwind CSS');
      }

      // Rails
      const metaCsrf = document.querySelector('meta[name="csrf-token"]');
      if (metaCsrf) {
        stack.push('Ruby on Rails');
      }

      // Turbo/Hotwire
      if (document.querySelector('[data-turbo]') || document.querySelector('[data-turbo-frame]') || window.Turbo) {
        stack.push('Hotwire/Turbo');
      }

      // Stimulus
      if (document.querySelector('[data-controller]')) {
        stack.push('Stimulus');
      }

      return stack;
    });

    // Find all unique pages/routes from links
    const uniqueRoutes = [...new Set(links.map(l => new URL(l.href).pathname))];
    console.log('Unique routes:', uniqueRoutes);

    // Navigate to each unique route and take screenshots
    let screenshotIndex = 2;
    const visitedRoutes = new Set(['/']);

    for (const route of uniqueRoutes.slice(0, 15)) { // Limit to 15 pages
      if (visitedRoutes.has(route)) continue;
      visitedRoutes.add(route);

      try {
        console.log(`Navigating to: ${route}`);
        await page.goto(`https://pidash.cornell.edu${route}`, { waitUntil: 'networkidle', timeout: 15000 });

        const safeName = route.replace(/\//g, '_').replace(/^_/, '') || 'index';
        const screenshotName = `${String(screenshotIndex).padStart(2, '0')}-${safeName}.png`;
        await page.screenshot({ path: path.join(OUTPUT_DIR, 'screenshots', screenshotName), fullPage: true });
        console.log(`Screenshot: ${screenshotName}`);

        // Save HTML
        const pageHtml = await page.content();
        fs.writeFileSync(path.join(OUTPUT_DIR, 'html', `${safeName}.html`), pageHtml);

        screenshotIndex++;
      } catch (err) {
        console.log(`Error navigating to ${route}:`, err.message);
      }
    }

    // Save analysis results
    const analysis = {
      url: 'https://pidash.cornell.edu',
      techStack,
      designTokens,
      colors: allColors,
      fontFamilies,
      cssFiles: Array.from(cssFiles),
      jsFiles: Array.from(jsFiles),
      imageFiles: Array.from(imageFiles),
      fontFiles: Array.from(fontFiles),
      routes: uniqueRoutes,
      navItems,
      cssClasses: allClasses.slice(0, 200), // Limit for readability
    };

    fs.writeFileSync(path.join(OUTPUT_DIR, 'analysis.json'), JSON.stringify(analysis, null, 2));
    console.log('Analysis saved to analysis.json');

    // Download CSS files
    for (const cssUrl of cssFiles) {
      try {
        const response = await page.goto(cssUrl);
        const content = await response.text();
        const filename = path.basename(new URL(cssUrl).pathname) || 'style.css';
        fs.writeFileSync(path.join(OUTPUT_DIR, 'css', filename), content);
        console.log(`Downloaded CSS: ${filename}`);
      } catch (err) {
        console.log(`Error downloading CSS ${cssUrl}:`, err.message);
      }
    }

    // Download images/assets
    for (const imgUrl of imageFiles) {
      try {
        const response = await page.goto(imgUrl);
        const buffer = await response.body();
        const filename = path.basename(new URL(imgUrl).pathname);
        if (filename && !filename.includes('?')) {
          fs.writeFileSync(path.join(OUTPUT_DIR, 'assets', filename), buffer);
          console.log(`Downloaded asset: ${filename}`);
        }
      } catch (err) {
        console.log(`Error downloading asset ${imgUrl}:`, err.message);
      }
    }

    console.log('\n=== SUMMARY ===');
    console.log('Tech Stack:', techStack.join(', ') || 'Unknown');
    console.log('CSS Files:', cssFiles.size);
    console.log('Image Files:', imageFiles.size);
    console.log('Font Files:', fontFiles.size);
    console.log('JS Files:', jsFiles.size);
    console.log('Routes found:', uniqueRoutes.length);
    console.log('Screenshots taken:', screenshotIndex - 1);

  } catch (error) {
    console.error('Error:', error.message);
    await page.screenshot({ path: path.join(OUTPUT_DIR, 'screenshots', 'error.png') });
  }

  await browser.close();
  console.log('\nDone! Check the captured/ directory for results.');
}

main().catch(console.error);
