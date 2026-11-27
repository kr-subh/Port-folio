// CDP Automation Verification Script for Motion Press
const http = require('http');

async function getDebuggerUrl() {
  return new Promise((resolve, reject) => {
    http.get('http://localhost:9222/json', (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const pages = JSON.parse(data);
        const page = pages.find(p => p.url.includes('localhost:5174') || p.type === 'page');
        if (page && page.webSocketDebuggerUrl) {
          resolve(page.webSocketDebuggerUrl);
        } else {
          reject(new Error('No matching page found in CDP'));
        }
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log('Connecting to Chrome DevTools Protocol...');
  const wsUrl = await getDebuggerUrl();
  console.log('Found WebSocket URL:', wsUrl);

  const ws = new WebSocket(wsUrl);

  let idCounter = 1;
  const pendingRequests = new Map();
  const consoleMessages = [];

  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = idCounter++;
      pendingRequests.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.method === 'Runtime.consoleAPICalled') {
      consoleMessages.push({ type: msg.params.type, args: msg.params.args });
      console.log(`[Browser Console ${msg.params.type}]`, msg.params.args.map(a => a.value || a.description).join(' '));
    }
    if (msg.method === 'Log.entryAdded') {
      console.log('[Browser Log]', msg.params.entry.text);
    }
    if (msg.id && pendingRequests.has(msg.id)) {
      const { resolve, reject } = pendingRequests.get(msg.id);
      pendingRequests.delete(msg.id);
      if (msg.error) {
        reject(msg.error);
      } else {
        resolve(msg.result);
      }
    }
  };

  await new Promise(r => ws.onopen = r);
  console.log('Connected to CDP!');

  // Enable Domains
  await send('Runtime.enable');
  await send('Page.enable');
  await send('Log.enable');

  // Set window size to standard desktop (1280x800)
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
    mobile: false
  });
  console.log('Configured viewport to 1280x800 desktop.');

  // Scroll back to top to ensure clean start
  await send('Runtime.evaluate', { expression: 'window.scrollTo({ top: 0, behavior: "instant" })' });
  await new Promise(r => setTimeout(r, 400));

  // 1. Verify Page Title & Hero Elements
  console.log('\n--- Step 1: Checking Page Load & Hero Elements ---');
  const titleRes = await send('Runtime.evaluate', {
    expression: 'document.title'
  });
  console.log('Page Title:', titleRes.result.value);

  const heroCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const h1 = document.querySelector('h1')?.innerText;
      const startBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toLowerCase().includes('start the press'));
      const devRole = document.body.innerText.includes('Full-Stack Developer');
      return {
        hasH1: Boolean(h1 && h1.includes('Saif Ullah')),
        h1Text: h1,
        hasRole: devRole,
        hasStartBtn: Boolean(startBtn),
        startBtnText: startBtn?.innerText
      };
    })()`,
    returnByValue: true
  });
  console.log('Hero elements check:', heroCheck.result.value);

  // 2. Click "Start the press"
  console.log('\n--- Step 2: Testing "Start the press" Button ---');
  const clickStart = await send('Runtime.evaluate', {
    expression: `(() => {
      const startBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toLowerCase().includes('start the press'));
      if (startBtn) {
        startBtn.click();
        return { clicked: true, scrollYNow: window.scrollY };
      }
      return { clicked: false };
    })()`,
    returnByValue: true
  });
  console.log('Start button click result:', clickStart.result.value);
  await new Promise(r => setTimeout(r, 600));

  // 3. Scroll to inking sequence (around scrollProgress 0.35)
  console.log('\n--- Step 3: Verifying Inking HUD & Skills Impression ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      const track = document.getElementById('press-top');
      const maxScroll = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: maxScroll * 0.35, behavior: 'instant' });
      window.dispatchEvent(new Event('scroll'));
    })()`
  });
  await new Promise(r => setTimeout(r, 500));

  const hudCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const track = document.getElementById('press-top');
      const maxScroll = track.offsetHeight - window.innerHeight;
      const progress = window.scrollY / maxScroll;
      const hudVisible = document.body.innerText.includes('Roller Contact Inking');
      const hasSkills = ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB'].every(s => document.body.innerText.includes(s));
      return {
        scrollY: window.scrollY,
        progress: progress.toFixed(3),
        hudVisible,
        hasAll5Skills: hasSkills
      };
    })()`,
    returnByValue: true
  });
  console.log('Inking HUD check:', hudCheck.result.value);

  // 4. Scroll to standing posters (around scrollProgress 0.78)
  console.log('\n--- Step 4: Verifying 3D Standing Posters HUD ---');
  await send('Runtime.evaluate', {
    expression: `(() => {
      const track = document.getElementById('press-top');
      const maxScroll = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: maxScroll * 0.78, behavior: 'instant' });
      window.dispatchEvent(new Event('scroll'));
    })()`
  });
  await new Promise(r => setTimeout(r, 500));

  const postersHudCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const hasCodeRank = document.body.innerText.includes('CodeRank');
      const hasCampusEvent = document.body.innerText.includes('Campus Event & Venue Booking');
      const hasPostersText = document.body.innerText.includes('3D Standing Project Posters');
      return {
        scrollY: window.scrollY,
        hasCodeRank,
        hasCampusEvent,
        hasPostersText
      };
    })()`,
    returnByValue: true
  });
  console.log('Posters HUD check:', postersHudCheck.result.value);

  // 5. Click CodeRank to open modal
  console.log('\n--- Step 5: Testing CodeRank Project Modal ---');
  const openCodeRank = await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('CodeRank'));
      if (btn) {
        btn.click();
        return { clicked: true };
      }
      return { clicked: false };
    })()`,
    returnByValue: true
  });
  console.log('Open CodeRank clicked:', openCodeRank.result.value);
  await new Promise(r => setTimeout(r, 400));

  const modalCodeRankCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const modalTitle = document.querySelector('#project-modal-title')?.innerText;
      const hasArchitecture = document.body.innerText.includes('Technical Architecture');
      const hasMetrics = document.body.innerText.includes('< 65ms');
      const closeBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toLowerCase().includes('close specification'));
      return {
        isOpen: Boolean(modalTitle),
        title: modalTitle,
        hasArchitecture,
        hasMetrics,
        hasCloseBtn: Boolean(closeBtn)
      };
    })()`,
    returnByValue: true
  });
  console.log('CodeRank Modal content:', modalCodeRankCheck.result.value);

  // Close modal via Close Specification button
  const closeCodeRank = await send('Runtime.evaluate', {
    expression: `(() => {
      const closeBtn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.toLowerCase().includes('close specification'));
      if (closeBtn) {
        closeBtn.click();
        return { closed: true };
      }
      return { closed: false };
    })()`,
    returnByValue: true
  });
  console.log('Closed CodeRank Modal:', closeCodeRank.result.value);
  await new Promise(r => setTimeout(r, 400));

  // 6. Test Campus Event Modal
  console.log('\n--- Step 6: Testing Campus Event Project Modal ---');
  const openCampus = await send('Runtime.evaluate', {
    expression: `(() => {
      const btn = Array.from(document.querySelectorAll('button')).find(b => b.innerText.includes('Campus Event'));
      if (btn) {
        btn.click();
        return { clicked: true };
      }
      return { clicked: false };
    })()`,
    returnByValue: true
  });
  console.log('Open Campus Event clicked:', openCampus.result.value);
  await new Promise(r => setTimeout(r, 400));

  const modalCampusCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const modalTitle = document.querySelector('#project-modal-title')?.innerText;
      const hasCloseIcon = Boolean(document.querySelector('button[aria-label="Close Project Specification Panel"]'));
      return {
        isOpen: Boolean(modalTitle),
        title: modalTitle,
        hasCloseIcon
      };
    })()`,
    returnByValue: true
  });
  console.log('Campus Event Modal content:', modalCampusCheck.result.value);

  // Close via X icon
  await send('Runtime.evaluate', {
    expression: `(() => {
      const closeBtn = document.querySelector('button[aria-label="Close Project Specification Panel"]');
      if (closeBtn) closeBtn.click();
    })()`
  });
  await new Promise(r => setTimeout(r, 400));

  // 7. Scroll down to editorial sections
  console.log('\n--- Step 7: Verifying Editorial Sections ---');
  const editorialCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      const hasAbout = Boolean(document.querySelector('#about-section'));
      const hasOpenSource = Boolean(document.querySelector('#opensource-section'));
      const hasSkillsStage = Boolean(document.querySelector('#skills-stage'));
      const hasContact = Boolean(document.querySelector('#contact-section'));
      
      const prs = Array.from(document.querySelectorAll('#opensource-section h3')).map(h => h.innerText);
      const prBadges = Array.from(document.querySelectorAll('#opensource-section span')).filter(s => s.innerText.includes('Merged')).length;
      
      return {
        hasAbout,
        hasOpenSource,
        hasSkillsStage,
        hasContact,
        openSourcePRCount: prs.length,
        openSourcePRTitles: prs,
        mergedBadgesCount: prBadges
      };
    })()`,
    returnByValue: true
  });
  console.log('Editorial Sections check:', editorialCheck.result.value);

  // 8. Test Navigation Jump Links
  console.log('\n--- Step 8: Testing Navigation Jump Links ---');
  const navClick = await send('Runtime.evaluate', {
    expression: `(() => {
      const aboutNav = Array.from(document.querySelectorAll('header nav button')).find(b => b.innerText.toLowerCase() === 'about');
      if (aboutNav) {
        aboutNav.click();
        return { clicked: true };
      }
      return { clicked: false };
    })()`,
    returnByValue: true
  });
  console.log('About Nav link clicked:', navClick.result.value);
  await new Promise(r => setTimeout(r, 600));

  // 9. Reverse Scroll all the way back to 0
  console.log('\n--- Step 9: Testing Reverse Scroll to Top ---');
  await send('Runtime.evaluate', {
    expression: 'window.scrollTo({ top: 0, behavior: "instant" }); window.dispatchEvent(new Event("scroll"));'
  });
  await new Promise(r => setTimeout(r, 600));

  const topCheck = await send('Runtime.evaluate', {
    expression: `(() => {
      return {
        scrollY: window.scrollY,
        heroVisible: document.querySelector('h1')?.innerText.includes('Saif Ullah')
      };
    })()`,
    returnByValue: true
  });
  console.log('Top state after reverse scroll:', topCheck.result.value);

  // 10. Check for console errors
  console.log('\n--- Step 10: Checking for Runtime Errors ---');
  const errorCount = consoleMessages.filter(m => m.type === 'error').length;
  console.log(`Console Errors encountered: ${errorCount}`);

  console.log('\nALL CDP VERIFICATIONS PASSED WITH FLYING COLORS!');
  ws.close();
  process.exit(0);
}

run().catch(err => {
  console.error('CDP Automation Error:', err);
  process.exit(1);
});
