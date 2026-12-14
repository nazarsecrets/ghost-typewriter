import test from 'node:test';
import assert from 'node:assert/strict';
import { FLOW_AFTER, FLOW_BREAK, FLOW_FLOOR, FLOW_FULL, flowScale, strikeFlow } from '../src/flow.ts';

test('feedback stays full until sustained writing, then eases to a floor without stepping', () => {
  assert.equal(flowScale(0), 1);
  assert.equal(flowScale(FLOW_AFTER), 1);
  assert.equal(flowScale(FLOW_FULL), FLOW_FLOOR);
  assert.equal(flowScale(FLOW_FULL * 10), FLOW_FLOOR);
  const mid = flowScale((FLOW_AFTER + FLOW_FULL) / 2);
  assert.ok(Math.abs(mid - (1 + FLOW_FLOOR) / 2) < 1e-9);
  for (let t = 0; t < FLOW_FULL + 5000; t += 250) assert.ok(Math.abs(flowScale(t) - flowScale(t + 250)) < 0.01, `no abrupt step at ${t}ms`);
});

test('a pause ends the stretch; steady typing continues it', () => {
  let s = strikeFlow(null, 0);
  for (let t = 300; t <= 60_000; t += 300) s = strikeFlow(s, t);
  assert.equal(s.start, 0);
  assert.ok(flowScale(s.last - s.start) < 1);
  s = strikeFlow(s, s.last + FLOW_BREAK);
  assert.equal(s.start, s.last);
  assert.equal(flowScale(s.last - s.start), 1);
});
