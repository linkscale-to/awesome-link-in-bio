# Error 403: disallowed_useragent, why Google sign-in fails inside Instagram and TikTok

**Short answer:** Google refuses sign-in requests that come from an embedded webview. When someone taps your link in Instagram, TikTok or Facebook, your site opens in exactly that kind of browser, so "Sign in with Google" answers `Error 403: disallowed_useragent`. You cannot switch this off from your side. You can detect the webview, hide the button, offer another way in, and help the visitor open the page in a real browser.

## What the error means

Google calls the rule its secure browser policy. An app that shows a login page in its own webview could read what the user types, so Google stopped accepting OAuth requests from Android WebView and from WKWebView on iOS. The block has applied to all embedded webviews [since 30 September 2021](https://developers.googleblog.com/2021/06/upcoming-security-changes-to-googles-oauth-2.0-authorization-endpoint.html).

Most answers online are written for app developers, who control the webview and can replace it with Custom Tabs or `ASWebAuthenticationSession`. If you own the website, that advice does not help: the webview belongs to Instagram.

## How to confirm that this is your problem

1. Send your login page to yourself in an Instagram message and open it from the app.
2. Tap Google sign-in. If you get the 403 there and not in Safari or Chrome, you have found it.
3. Compare sign-up rates by browser in your analytics. A webview segment close to zero, next to a normal Safari segment, is the usual signature.

## What to do on the website

### 1. Detect the webview

```js
import { detectInAppBrowser } from './in-app-browser.js'
const { inApp, os } = detectInAppBrowser()
```

The file is [in this repository](../src/in-app-browser.js), with no dependency. It relies on the user agent, which is enough to choose what to display. It is not a security control.

### 2. Never show a button that cannot work

Hide Google sign-in when `inApp` is true and put email first. A one-time code typed on the page works better than a magic link here: the link opens in the default browser, while the half-finished session stays in the webview.

### 3. Offer the way out

| Platform | What works |
| --- | --- |
| Android | An [`intent://` link](https://developer.chrome.com/docs/android/intents) on a visible button. The app decides whether to honour it, so test it in each one. |
| iOS | No documented method for a web page. Tell the visitor to open the app's menu and pick the option that opens the browser. |

Keep the sentence concrete: "Google sign-in does not work inside Instagram. Tap the three dots, then Open in browser." Say it before the visitor hits the error.

### 4. Keep the context

The browser starts with a clean session. Put what matters in the URL (plan, coupon, campaign parameters) so the visitor does not start over.

## What does not work

- **Changing your OAuth settings.** The request is refused because of where it comes from, not because of your client ID.
- **An iframe or a popup.** Both stay inside the same webview.
- **Faking the user agent.** A page cannot change the one its host app sends, and doing it in your own app breaks Google's policy.

## If the traffic comes from a bio link

The page can also be opened in the right browser from the start, before your site loads. Several link in bio tools do this. The [comparison table](../README.md#which-tools-open-links-outside-the-in-app-browser) lists the ones that name the apps they cover. We make one of them, [LinkScale](https://linkscale.to/features/deeplinks).

## Questions

**Does it affect Sign in with Apple or Facebook Login?** The error code is Google's. Other providers have their own rules, so test each button inside each app.

**Do passkeys solve it?** Not reliably inside webviews: support depends on the host app. Keep an email code as a fallback.

**Why does it work for some visitors?** Some users set the app to open links externally, and some links leave the app on their own.
