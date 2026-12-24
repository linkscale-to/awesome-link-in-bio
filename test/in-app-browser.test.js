import test from 'node:test'
import assert from 'node:assert/strict'
import { detectInAppBrowser as d, androidIntentUrl } from '../src/in-app-browser.js'

const IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko)'
const AND = 'Mozilla/5.0 (Linux; Android 15; Pixel 9; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36'

const cases = [
  [`${IOS} Mobile/22B83 Instagram 360.0.0.30.109 (iPhone16,2; iOS 18_1)`, 'instagram', 'ios'],
  [`${AND} Instagram 360.0.0.30.109 Android`, 'instagram', 'android'],
  [`${IOS} Mobile/22B83 Barcelona 360.0.0.30.109`, 'threads', 'ios'],
  [`${AND} [FB_IAB/FB4A;FBAV/490.0.0.0;]`, 'facebook', 'android'],
  [`${IOS} Mobile/22B83 musical_ly_37.0.0 BytedanceWebview/d8a21c6`, 'tiktok', 'ios'],
  [`${IOS} Mobile/15E148 Snapchat/13.10.0.40 (like Safari/8620.1.16)`, 'snapchat', 'ios'],
  [`${IOS} Version/18.1 Mobile/15E148 Safari/604.1 [LinkedInApp]/9.30`, 'linkedin', 'ios'],
  [`${IOS} Mobile/22B83 Twitter for iPhone/10.70`, 'x', 'ios'],
]
for (const [ua, app, os] of cases)
  test(`detects ${app} on ${os}`, () => assert.deepEqual(d(ua), { inApp: true, app, os, confidence: 'high' }))

test('unknown Android webview is in-app without a name', () => assert.deepEqual(d(AND), { inApp: true, app: null, os: 'android', confidence: 'high' }))
test('unknown iOS webview is a low confidence guess', () => assert.equal(d(`${IOS} Mobile/22B83`).confidence, 'low'))
test('Safari on iPhone is not in-app', () => assert.equal(d(`${IOS} Version/18.1 Mobile/15E148 Safari/604.1`).inApp, false))
test('Chrome on Android is not in-app', () => assert.equal(d(AND.replace('; wv', '').replace('Version/4.0 ', '')).inApp, false))
test('desktop Chrome is not in-app', () => assert.equal(d('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36').inApp, false))
test('preview crawlers are not in-app', () => {
  assert.equal(d('facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)').inApp, false)
  assert.equal(d(`${IOS} Version/18.1 Mobile/15E148 Safari/604.1 (compatible; Pinterestbot/1.0)`).inApp, false)
})
test('empty user agent is not in-app', () => assert.equal(d('').inApp, false))

test('intent URL keeps path and query and carries a fallback', () =>
  assert.equal(
    androidIntentUrl('https://example.com/a?b=1&c=2'),
    'intent://example.com/a?b=1&c=2#Intent;scheme=https;action=android.intent.action.VIEW;S.browser_fallback_url=https%3A%2F%2Fexample.com%2Fa%3Fb%3D1%26c%3D2;end',
  ))
test('intent URL refuses other schemes', () => {
  assert.equal(androidIntentUrl('javascript:alert(1)'), null)
  assert.equal(androidIntentUrl('not a url'), null)
})
