// quick smoke test for report status normalization
globalThis.localStorage = (function () {
  let store = {};
  return {
    getItem(key) { return store[key] || null; },
    setItem(key, value) { store[key] = String(value); },
    clear() { store = {}; }
  };
})();

import { mockDataService } from '../src/services/mockData.js';

console.log('initial reports length:', mockDataService.getReports().length);

const r1 = mockDataService.addReport({ title: 'Pothole', description: 'Big pothole', location: 'Main St', priority: 'high', userId: '42', status: 'Pending' });
console.log('added r1 status:', r1.status);

const r2 = mockDataService.addReport({ title: 'Broken light', description: 'Dark street', location: '2nd St', priority: 'low', userId: '42', status: 'In Progress' });
console.log('added r2 status:', r2.status);

const updated = mockDataService.updateReport(r1.id, { status: 'resolved' });
console.log('updated r1 status:', updated.status);

const updated2 = mockDataService.updateReport(r2.id, { status: 'Closed' });
console.log('updated r2 status:', updated2.status);

console.log('all reports:', mockDataService.getReports());
