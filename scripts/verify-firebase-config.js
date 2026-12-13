/**
 * Firebase Configuration Verification Script
 * 
 * Run this to verify your Firebase configuration is correct:
 *   node scripts/verify-firebase-config.js
 * 
 * This checks:
 * 1. All required environment variables are set
 * 2. Firebase config values have correct format
 * 3. Service account JSON is valid
 */

const fs = require('fs');
const path = require('path');

// Load .env.local
require('dotenv').config({ path: path.resolve(__dirname, '../.env.local') });

const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
  bold: '\x1b[1m'
};

function log(status, message) {
  const prefix = status === 'ok' ? `${colors.green}✓${colors.reset}` : 
                 status === 'warn' ? `${colors.yellow}⚠${colors.reset}` : 
                 `${colors.red}✗${colors.reset}`;
  console.log(`${prefix} ${message}`);
}

function checkRequired(name, value, validator) {
  if (!value || value.includes('your_') || value.includes('xxx')) {
    log('fail', `${name}: NOT SET (placeholder detected)`);
    return false;
  }
  if (validator && !validator(value)) {
    log('fail', `${name}: INVALID FORMAT`);
    return false;
  }
  log('ok', `${name}: SET`);
  return true;
}

console.log(`${colors.bold}🔥 Firebase Configuration Verification${colors.reset}\n`);

let allOk = true;

// Client config checks
console.log(`${colors.blue}📱 Client Configuration:${colors.reset}`);
allOk &= checkRequired('NEXT_PUBLIC_FIREBASE_API_KEY', process.env.NEXT_PUBLIC_FIREBASE_API_KEY, v => v.startsWith('AIza'));
allOk &= checkRequired('NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN', process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN, v => v.endsWith('.firebaseapp.com'));
allOk &= checkRequired('NEXT_PUBLIC_FIREBASE_PROJECT_ID', process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID, v => v.length > 0);
allOk &= checkRequired('NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET', process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET, v => v.endsWith('.appspot.com'));
allOk &= checkRequired('NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID', process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID, v => /^\d+$/.test(v));
allOk &= checkRequired('NEXT_PUBLIC_FIREBASE_APP_ID', process.env.NEXT_PUBLIC_FIREBASE_APP_ID, v => v.includes(':web:'));

// Admin config checks
console.log(`\n${colors.blue}👑 Admin Configuration:${colors.reset}`);
allOk &= checkRequired('ADMIN_EMAIL', process.env.ADMIN_EMAIL, v => v.includes('@'));
allOk &= checkRequired('NEXT_PUBLIC_ADMIN_EMAIL', process.env.NEXT_PUBLIC_ADMIN_EMAIL, v => v.includes('@'));

// Service account check
console.log(`\n${colors.blue}🔐 Service Account:${colors.reset}`);
const saJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
if (!saJson || saJson.includes('your_') || saJson.includes('xxx')) {
  log('fail', 'FIREBASE_SERVICE_ACCOUNT_JSON: NOT SET (placeholder detected)');
  allOk = false;
} else {
  try {
    const sa = JSON.parse(saJson);
    const required = ['type', 'project_id', 'private_key', 'client_email'];
    const missing = required.filter(f => !sa[f]);
    if (missing.length > 0) {
      log('fail', `FIREBASE_SERVICE_ACCOUNT_JSON: MISSING FIELDS - ${missing.join(', ')}`);
      allOk = false;
    } else if (sa.type !== 'service_account') {
      log('fail', 'FIREBASE_SERVICE_ACCOUNT_JSON: INVALID TYPE (must be "service_account")');
      allOk = false;
    } else {
      log('ok', 'FIREBASE_SERVICE_ACCOUNT_JSON: VALID');
      log('ok', `  Project ID: ${sa.project_id}`);
      log('ok', `  Client Email: ${sa.client_email}`);
    }
  } catch (e) {
    log('fail', `FIREBASE_SERVICE_ACCOUNT_JSON: INVALID JSON - ${e.message}`);
    allOk = false;
  }
}

// Database URL
console.log(`\n${colors.blue}🗄️ Database:${colors.reset}`);
allOk &= checkRequired('FIREBASE_DATABASE_URL', process.env.FIREBASE_DATABASE_URL, v => v.startsWith('https://') && v.includes('.firebasedatabase.app'));
allOk &= checkRequired('FIREBASE_PROJECT_ID', process.env.FIREBASE_PROJECT_ID);

// Summary
console.log(`\n${colors.bold}═══════════════════════════════════════${colors.reset}`);
if (allOk) {
  console.log(`${colors.green}${colors.bold}✅ ALL CHECKS PASSED!${colors.reset}`);
  console.log(`\nNext steps:`);
  console.log(`  1. Run: ${colors.blue}npm run dev${colors.reset}`);
  console.log(`  2. Visit: ${colors.blue}http://localhost:3000/login${colors.reset}`);
  console.log(`  3. Test Google login`);
  console.log(`  4. Test admin login at: ${colors.blue}http://localhost:3000/admin/login${colors.reset}`);
} else {
  console.log(`${colors.red}${colors.bold}❌ CONFIGURATION INCOMPLETE${colors.reset}`);
  console.log(`\nPlease fix the items marked with ✗ above.`);
  console.log(`\nGet values from: ${colors.blue}Firebase Console → Project Settings → General${colors.reset}`);
  console.log(`Service account from: ${colors.blue}Firebase Console → Project Settings → Service accounts${colors.reset}`);
}

process.exit(allOk ? 0 : 1);