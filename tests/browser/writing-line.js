// Run with the Playwright CLI skill's run-code --filename option.
async (basePage) => {
  const results = [];
  for (const [width, reducedMotion] of [[1440, 'no-preference'], [390, 'no-preference'], [1440, 'reduce'], [390, 'reduce']]) {
    const context = await basePage.context().browser().newContext({ viewport: { width, height: 900 }, reducedMotion });
    const page = await context.newPage();
    const errors = []; page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://127.0.0.1:5173');
    await page.getByRole('button', { name: 'Start with a blank page' }).click();
    await page.getByRole('textbox', { name: 'Manuscript title' }).fill('A long title that wraps and moves the paragraph down the sheet. '.repeat(3));
    const first = page.getByRole('textbox', { name: 'Paragraph 1', exact: true });
    await first.click();
    const sample = async (stage) => {
      const measured = await page.evaluate(async () => {
        const { measureCaret } = await import('/src/caret.ts');
        const caret = measureCaret(document.activeElement);
        return { caret: caret.y, height: caret.height, anchor: innerHeight * (innerWidth <= 760 ? .34 : .5), platen: document.querySelector('.desk-platen').getBoundingClientRect().top };
      });
      if (Math.abs(measured.caret - measured.anchor) > 2 && (reducedMotion === "reduce" || measured.caret + measured.height > measured.platen + 4)) throw new Error(`${stage} at ${width}/${reducedMotion}: ${JSON.stringify(measured)}`);
      // A normal one-line ratchet may still be travelling, but the complete
      // typing line must remain above the platen and settle before 600ms.
      await page.waitForTimeout(300);
      const settled = await page.evaluate(async () => {
        const { measureCaret } = await import('/src/caret.ts');
        return measureCaret(document.activeElement).y;
      });
      if (Math.abs(settled - measured.anchor) > 2) throw new Error(`${stage} did not settle in the ratchet interval at ${width}: ${settled}`);
      results.push({ stage, width, reducedMotion, ...measured, settled });
    };
    await first.pressSequentially('Writing continues without waiting for a pause.', { delay: 35 });
    await sample('continuous typing');
    await first.press('Enter');
    const second = page.getByRole('textbox', { name: 'Paragraph 2', exact: true });
    await second.pressSequentially('Next paragraph stays on the writing line.', { delay: 35 });
    await sample('paragraph return');
    await second.fill('A pasted paragraph with many wrapped lines. '.repeat(35));
    await second.press('End'); await second.pressSequentially(' More typing.', { delay: 35 });
    await sample('paste followed by typing');
    await second.press('Escape');
    await page.getByRole('button', { name: /^Preview/ }).click();
    await second.pressSequentially(' Resumed.', { delay: 35 });
    await sample('preview return');
    await page.screenshot({ path: `output/playwright/writing-line-${width}-${reducedMotion}.png` });
    if (errors.length) throw new Error(errors.join('; '));
    await context.close();
  }
  return results;
}
