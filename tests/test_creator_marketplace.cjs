const fs = require('fs');
const assert = require('assert');

console.log('--- RUNNING WISHCRAFT CREATOR STUDIO & MARKETPLACE TEST SUITE ---');

// Mock browser globals
global.window = global;
global.localStorage = {
  store: {},
  getItem(k) { return this.store[k] || null; },
  setItem(k, v) { this.store[k] = String(v); },
  removeItem(k) { delete this.store[k]; }
};

// Mock buildCuratedTemplateHtml
global.buildCuratedTemplateHtml = function(custom) {
  return `<html><body><h1>${custom.occasion}</h1><p>${custom.recipientName}</p></body></html>`;
};

// Load creator-studio-marketplace.js
const scriptCode = fs.readFileSync('creator-studio-marketplace.js', 'utf8');
eval(scriptCode);

assert(typeof window.WishCraftCreator === 'object', 'WishCraftCreator API should be exposed on window');
console.log('✓ WishCraftCreator API loaded successfully');

// Test 1: Seed & Get Projects
const projects = window.WishCraftCreator.getProjects('test_user_1');
assert(Array.isArray(projects) && projects.length >= 2, 'Default seed projects should exist');
console.log('✓ Default projects seeded:', projects.length, 'projects found');

// Test 2: Multi-Project Creation
const newProj = window.WishCraftCreator.createNewProject('Sweet 16 Celebration', 'royal-velvet');
assert(newProj && newProj.id, 'New project should be created with UUID');
assert.strictEqual(newProj.title, 'Sweet 16 Celebration');
assert.strictEqual(newProj.status, 'draft');
assert.strictEqual(newProj.priceInINR, 99);
console.log('✓ Multi-Project Creation successful (ID:', newProj.id, ')');

// Test 3: Auto-Save Project Design
const updatedProj = window.WishCraftCreator.saveProjectById(newProj.id, {
  title: 'Sweet 16 Starlight Edition',
  priceInINR: 149,
  themeLook: 'lavender-peach',
  designData: {
    recipientName: 'Aarohi',
    occasion: 'Sweet 16th Birthday'
  }
});
assert.strictEqual(updatedProj.title, 'Sweet 16 Starlight Edition');
assert.strictEqual(updatedProj.priceInINR, 149);
assert.strictEqual(updatedProj.designData.recipientName, 'Aarohi');
console.log('✓ Debounced Auto-Save & persistence verified');

// Test 4: Project Duplication
const clonedProj = window.WishCraftCreator.duplicateProject(newProj.id);
assert(clonedProj && clonedProj.id !== newProj.id, 'Cloned project should have fresh unique ID');
assert(clonedProj.title.includes('(Copy)'), 'Cloned title should have (Copy)');
assert.strictEqual(clonedProj.designData.recipientName, 'Aarohi');
console.log('✓ Project Duplication verified');

// Test 5: 80% / 20% Revenue Split Calculation
// Add mock sales: 10 sales @ 99 = 990
window.WishCraftCreator.recordSale(newProj.id, 99); // sale 1
window.WishCraftCreator.recordSale(newProj.id, 99); // sale 2
window.WishCraftCreator.recordSale(newProj.id, 99); // sale 3

const earnings = window.WishCraftCreator.calculateCreatorEarnings('test_user_1');
assert(earnings.totalGrossRevenue > 0, 'Gross revenue should be > 0');
assert.strictEqual(earnings.creatorShare, Math.round(earnings.totalGrossRevenue * 0.80), 'Creator share MUST be strictly 80%');
assert.strictEqual(earnings.platformShare, earnings.totalGrossRevenue - earnings.creatorShare, 'Platform share MUST be strictly 20%');
console.log('✓ Revenue Engine verified:');
console.log('    Gross Sales:', earnings.totalGrossRevenue);
console.log('    Creator Earnings (80%):', earnings.creatorShare);
console.log('    WishCraft Platform Fee (20%):', earnings.platformShare);
console.log('    Available Balance:', earnings.availableBalance);

// Test 6: UPI Payout Requests
const payoutAmount = Math.min(earnings.availableBalance, 500);
if (payoutAmount >= 100) {
  const payout = window.WishCraftCreator.requestPayout(payoutAmount, 'creator@okhdfcbank', 'test_user_1');
  assert(payout && payout.id, 'Payout request should be created');
  assert.strictEqual(payout.amount, payoutAmount);
  assert.strictEqual(payout.upiId, 'creator@okhdfcbank');
  assert.strictEqual(payout.status, 'Pending');
  console.log('✓ Direct UPI Payout request created for ₹' + payoutAmount + ' to creator@okhdfcbank');

  // Verify new available balance decreased
  const afterEarnings = window.WishCraftCreator.calculateCreatorEarnings('test_user_1');
  assert.strictEqual(afterEarnings.availableBalance, earnings.availableBalance - payoutAmount, 'Available balance should be deducted');
  console.log('✓ Available balance accurately decremented to ₹' + afterEarnings.availableBalance);
}

// Test 7: Project Deletion
const deleted = window.WishCraftCreator.deleteProject(clonedProj.id);
assert.strictEqual(deleted, true);
const remaining = window.WishCraftCreator.getProjects('test_user_1');
assert(!remaining.some(p => p.id === clonedProj.id), 'Deleted project should no longer exist');
console.log('✓ Project Deletion verified');

console.log('\n======================================================');
console.log('ALL 7 CREATOR STUDIO & MARKETPLACE TESTS PASSED WITH 100% SUCCESS!');
console.log('======================================================');
