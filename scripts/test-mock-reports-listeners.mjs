// smoke test for report change listeners
globalThis.localStorage = (function () {
  let store = {};
  return {
    getItem(key) { return store[key] || null; },
    setItem(key, value) { store[key] = String(value); },
    clear() { store = {}; }
  };
})();

import { mockDataService } from '../src/services/mockData.js';

let called = false;
let lastReportsRef = null;
const unsub = mockDataService.onReportsChange((reports) => {
  called = true;
  console.log('listener called — reports length:', reports.length);
  if (lastReportsRef && lastReportsRef === reports) {
    console.error('ERROR: reports array reference did NOT change — this can prevent React from re-rendering');
  }
  lastReportsRef = reports;
});

console.log('initial reports length:', mockDataService.getReports().length);
const r1 = mockDataService.addReport({ title: 'Test A', description: 'A', location: 'X', priority: 'low', userId: '99' });
console.log('added:', r1.id, r1.status);
if (!called) console.error('ERROR: listener should have been called after addReport');

called = false;
mockDataService.updateReport(r1.id, { status: 'In Progress' });
if (!called) console.error('ERROR: listener should have been called after updateReport');

// test unsubscribe
unsub();
called = false;
mockDataService.updateReport(r1.id, { status: 'resolved' });
if (called) console.error('ERROR: listener should not be called after unsubscribe');

console.log('done');
