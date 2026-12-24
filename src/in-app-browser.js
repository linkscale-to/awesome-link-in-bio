// Detects whether a page is open inside an app's embedded browser (webview).
// No dependency, no network. Works in the browser and on a server that has the
// request's User-Agent header.

const APPS = [
  // Threads is tested before Instagram: some versions carry both tokens.
  ['threads', /\bBarcelona\b/],
  ['instagram', /\bInstagram\b/],
  ['messenger', /\bMessenger|MessengerForiOS|Orca-Android/],
  ['facebook', /\bFBAN\b|\bFBAV\b|\bFB_IAB\b/],
  ['tiktok', /musical_ly|BytedanceWebview|\bTikTok\b|\btrill_/i],
  ['snapchat', /\bSnapchat\b/],
  ['x', /Twitter for (iPhone|iPad)|TwitterAndroid/],
  ['linkedin', /\bLinkedInApp\b/],
  ['pinterest', /\[Pinterest\/|\bPinterest\//],
  ['reddit', /\bReddit\/(Version|\d)/],
  ['telegram', /Telegram-Android/],
  ['line', /\bLine\//],
  ['wechat', /\bMicroMessenger\b/],
]

const isIOS = (ua) => /iPhone|iPad|iPod/.test(ua)
const isAndroid = (ua) => /Android/.test(ua)
const isCrawler = (ua) => /bot\b|crawler|spider|externalhit|meta-external|meta-webindexer/i.test(ua)

/**
 * @param {string} [ua] User-Agent string. Defaults to navigator.userAgent.
 * @returns {{ inApp: boolean, app: string|null, os: 'ios'|'android'|'other', confidence: 'high'|'low'|null }}
 */
export function detectInAppBrowser(ua = globalThis.navigator?.userAgent ?? '') {
  const os = isIOS(ua) ? 'ios' : isAndroid(ua) ? 'android' : 'other'
  const none = { inApp: false, app: null, os, confidence: null }
  // Embedded browsers of social apps live on phones. A desktop or crawler
  // string that contains "Snapchat" or "Pinterest" is a preview bot.
  if (os === 'other' || isCrawler(ua)) return none

  for (const [app, re] of APPS) if (re.test(ua)) return { inApp: true, app, os, confidence: 'high' }

  // Android WebView announces itself with "; wv)".
  if (os === 'android' && /;\s?wv\)/.test(ua)) return { inApp: true, app: null, os, confidence: 'high' }
  // On iOS, WKWebView leaves out "Safari/" unless the app adds it back.
  if (os === 'ios' && /AppleWebKit/.test(ua) && !/Safari\//.test(ua)) return { inApp: true, app: null, os, confidence: 'low' }
  return none
}

/**
 * Android only: an intent URL that asks the system to open the page in the
 * default browser. Documented by Chrome. Returns null for non http(s) URLs.
 */
export function androidIntentUrl(href) {
  let u
  try {
    u = new URL(href)
  } catch {
    return null
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return null
  const scheme = u.protocol.slice(0, -1)
  const rest = u.host + u.pathname + u.search
  return `intent://${rest}#Intent;scheme=${scheme};action=android.intent.action.VIEW;S.browser_fallback_url=${encodeURIComponent(u.href)};end`
}
