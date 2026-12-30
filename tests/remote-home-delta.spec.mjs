import { test, expect } from '@playwright/test';

test.beforeEach(async ({page}) => {
  await page.route('**/*', route => {
    const u = new URL(route.request().url());
    return u.origin === 'http://127.0.0.1:4173' ? route.continue() : route.abort();
  });
});

test('remote home isolated presentation and route contracts', async ({page}, info) => {
  await page.goto('/index.html');
  const home = page.locator('#remote-home');
  const panels = home.locator('.remote-panel');
  await expect(panels).toHaveCount(6);
  // Inspect rendered layout without bypassing authentication or exposing protected UI.
  const layout = await page.evaluate(async () => {
    const css = await fetch('/css/remote-home.css').then(r => r.text());
    const source = document.querySelector('#remote-home .remote-grid');
    const frame = document.createElement('iframe');
    frame.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:600px;visibility:hidden';
    document.body.append(frame);
    const d = frame.contentDocument;
    d.open(); d.write('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>'+css+'</style>'); d.close();
    d.body.append(source.cloneNode(true));
    const grid = d.querySelector('.remote-grid');
    const result = {columns:frame.contentWindow.getComputedStyle(grid).gridTemplateColumns.split(' ').length, widths:[...grid.children].map(e=>e.getBoundingClientRect().width), overflow:grid.scrollWidth>grid.clientWidth};
    frame.remove(); return result;
  });
  expect(layout.columns).toBe(info.project.name === 'pc' ? 3 : 2);
  expect(layout.overflow).toBe(false);
  expect(layout.widths.every(w=>w>=44)).toBe(true);
  const targets = ['guide','script','remote-acquire',null,'remote-check','remote-reflect'];
  for (let i=0;i<targets.length;i++) {
    const action = await panels.nth(i).getAttribute('onclick');
    if (targets[i]) {
      expect(action).toContain("openTab('"+targets[i]+"'");
      await expect(page.locator('#'+targets[i])).toHaveCount(1);
    } else expect(action).toContain("./creative/index.html");
  }
  await expect(page.locator('#remote-home-return button')).toHaveAttribute('onclick', "openTab('remote-home', null)");
  await expect(page.locator('#remote-acquire a[href="https://wayfarer.nianticlabs.com/new/"]')).toHaveAttribute('target','_blank');
  await expect(page.locator('#remote-check button[onclick*="renderPreSubmitCheck"]')).toHaveCount(1);
  await expect(page.locator('#remote-reflect button[onclick*="openGoogleMyMaps"]')).toHaveCount(1);
  for (const id of ['scriptFlowPc','scriptFlowIphone','scriptFlowAndroid']) await expect(page.locator('#'+id)).toHaveCount(1);
  console.log('ISOLATED_LAYOUT_AND_ROUTE_CONTRACTS_PASS', info.project.name, JSON.stringify(layout));
});
