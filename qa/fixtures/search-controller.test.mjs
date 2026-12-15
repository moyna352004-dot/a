import test from 'node:test';
import assert from 'node:assert/strict';
import { createSearchController } from './search-controller.mjs';

function deferred() {
  let resolve;
  const promise = new Promise(r => { resolve = r; });
  return { promise, resolve };
}

test('older slow response cannot overwrite newer search result', async () => {
  const controller = createSearchController();
  const oldRequest = deferred();
  const newRequest = deferred();
  const oldRun = controller.search('old', () => oldRequest.promise);
  const newRun = controller.search('new', () => newRequest.promise);
  newRequest.resolve('new result');
  await newRun;
  oldRequest.resolve('old result');
  await oldRun;
  assert.equal(controller.value, 'new result');
});
