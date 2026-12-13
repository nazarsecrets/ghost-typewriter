// Start Vite with GHOST_LOCAL=1; all reading requests below are intercepted.
async (basePage) => {
  const check = (ok, message) => { if (!ok) throw new Error(message); };
  let context = await basePage.context().browser().newContext({ acceptDownloads: true, reducedMotion: 'reduce' });
  let page = await context.newPage();
  await context.addInitScript(() => { localStorage.setItem('svr-ghostwriter-ghost-setup', '1'); });
  let failed = false;
  const slip = { understanding: 'The team needs a better question.', strength: { quote: 'The chart was right.', note: 'This sets up a concrete contrast.' }, move: { question: 'Who noticed first?', reason: 'A person makes the change concrete.' }, questions: ['What changed?'], mechanics: [] };
  await context.route('**/read', route => route.fulfill({ status: failed ? 502 : 200, contentType: 'application/json', body: JSON.stringify(failed ? { error: 'Fixture failure' } : { slip }) }));
  await page.goto('http://127.0.0.1:5173');
  await page.getByRole('button', { name: /^Drafts/ }).click();
  await page.locator('input[type=file]').setInputFiles('/tmp/typewriter-p1-backup.json');
  await page.getByRole('status').filter({ hasText: 'Restored 1' }).waitFor();
  let draft = await page.evaluate(() => JSON.parse(localStorage.getItem('svr-ghostwriter-drafts')).data[0]);
  check(draft.handoffs.length === 4 && draft.createdAt && draft.firstWordAt, 'Restore lost history');
  await page.getByRole('button', { name: 'Open draft: A title', exact: true }).click();
  await page.getByRole('textbox', { name: 'Paragraph 1', exact: true }).fill('The chart was right. The question was stale.');
  await page.getByRole('button', { name: /^Ghost: anchors/ }).click();
  await page.getByRole('button', { name: /Question my argument/ }).click();
  await page.getByText('The team needs a better question.', { exact: true }).waitFor();
  await page.waitForTimeout(850);
  draft = await page.evaluate(() => JSON.parse(localStorage.getItem('svr-ghostwriter-drafts')).data[0]);
  check(draft.ghostReadings === 1, 'Successful slip was not counted');
  failed = true;
  await page.getByRole('button', { name: '← Anchors and lenses', exact: true }).click();
  await page.getByRole('button', { name: /Question my argument/ }).click();
  await page.getByText(/Ghost couldn't read this just now/).waitFor();
  await page.waitForTimeout(800);
  check(await page.evaluate(() => JSON.parse(localStorage.getItem('svr-ghostwriter-drafts')).data[0].ghostReadings) === 1, 'Failed reading counted');
  await page.getByRole('button', { name: 'Roll up Ghost', exact: true }).click();
  await page.waitForTimeout(100);
  await page.getByRole('button', { name: 'Read through', exact: true }).click();
  await page.waitForTimeout(800);
  // Seed a fresh profile so the outgoing page's pagehide save cannot
  // overwrite the legacy fixture during navigation.
  const seed = await page.evaluate(() => ({
    session: JSON.parse(localStorage.getItem('svr-ghostwriter-session')),
    drafts: JSON.parse(localStorage.getItem('svr-ghostwriter-drafts'))
  }));
  seed.session.data.view = 'review'; seed.session.data.review = 'An earlier private review.';
  seed.session.data.reflectionAnswers = { Memory: 'A private guide note.' };
  await context.close();
  context = await basePage.context().browser().newContext({ acceptDownloads: true, reducedMotion: 'reduce' });
  await context.addInitScript(seed => {
    localStorage.setItem('svr-ghostwriter-session', JSON.stringify(seed.session));
    localStorage.setItem('svr-ghostwriter-drafts', JSON.stringify(seed.drafts));
  }, seed);
  page = await context.newPage();
  await page.goto('http://127.0.0.1:5173');
  await page.getByRole('heading', { name: 'Publish', exact: true }).waitFor();
  await page.getByText('Earlier review', { exact: true }).click();
  await page.getByText('An earlier private review.', { exact: true }).waitFor();
  await page.evaluate(() => {
    window.copied = '';
    Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async text => { window.copied = text; } } });
  });
  await page.getByRole('button', { name: 'Copy for LinkedIn', exact: true }).click();
  await page.getByRole('status').filter({ hasText: 'Plain text copied' }).waitFor();
  check(!await page.evaluate(() => window.copied.includes('private')), 'Publishing leaked private guide/review notes');
  await page.evaluate(() => {
    Storage.prototype.setItem = function () { throw new DOMException('Full', 'QuotaExceededError'); };
  });
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download text', exact: true }).click();
  check((await downloading).suggestedFilename().endsWith('.txt'), 'Storage failure blocked file recovery');
  await context.close();
}
