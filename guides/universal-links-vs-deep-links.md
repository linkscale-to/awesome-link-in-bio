# Universal links vs deep links: which one opens the app?

**Short answer:** a deep link is any link that opens a precise screen in an app. A universal link is one way to build it: a normal `https` address that iOS trusts because your domain confirms it belongs to your app. Android has the same thing under the name App Links. For your own app, use those. Keep custom schemes such as `myapp://` for special cases.

## The three kinds

| | Custom scheme | Universal Link (iOS) | App Link (Android) |
| --- | --- | --- | --- |
| Looks like | `myapp://product/42` | `https://example.com/product/42` | `https://example.com/product/42` |
| App not installed | Error, or nothing | Opens the website | Opens the website |
| Proof of ownership | None: two apps can claim the same scheme | File on your domain | File on your domain |
| File to host | None | `/.well-known/apple-app-site-association` | `/.well-known/assetlinks.json` |

Apple told developers in 2020 to [migrate from custom schemes](https://developer.apple.com/wwdc20/10098) to universal links as soon as possible.

## Why the link opens the website instead of the app

Check in this order, or use the full [setup and debug checklist](apple-app-site-association.md):

1. **The file is served wrong.** It needs `https`, a valid certificate, no redirect, and for Apple no `.json` extension.
2. **A crawler rule blocks it.** Google lists a [`robots.txt` block on `/.well-known/`](https://support.google.com/google-ads/answer/16434983) among the common setup errors.
3. **The subdomain is missing.** `example.com` and `www.example.com` count as two domains, and [each needs its own entry and its own file](https://developer.apple.com/documentation/xcode/supporting-associated-domains).
4. **A redirect gets in the way.** If the link goes through a shortener first, the address tapped is the shortener's, not yours.
5. **You typed it.** Pasting the address in the browser bar loads the website. Test by tapping the link in Notes or Messages.
6. **It was tapped inside another app.** See below.

## The in-app browser exception

Instagram, TikTok and Facebook open links in their own embedded browser. There, the app decides what happens to a tap, and a link that works everywhere else can stay on the website. For traffic from social apps, plan for three outcomes:

- the app opens;
- the page opens in Safari or Chrome;
- the page stays in the webview, and has to work there.

Test the third one on purpose. It is the one where [Google sign-in fails](error-403-disallowed-useragent.md).

## When you do not own the app

A creator who links to a Telegram channel or a WhatsApp chat cannot add a file to those domains, and does not need to: the platforms did it. Use their public `https` forms, such as `https://t.me/<username>` and `https://wa.me/<number>`, and avoid `tg://` or `whatsapp://` in a bio. The [cheatsheet](../README.md#deep-link-cheatsheet) has the full list.

## What people mean by "deep link" in link in bio tools

Something else. In that market a "deep link" is a link that leaves the in-app browser and opens the page in Safari, Chrome or the destination's app. It is useful and it is not a universal link. Ask a vendor which apps it covers, on iOS and on Android. The answers we found are [in this table](../README.md#which-tools-open-links-outside-the-in-app-browser).

## Questions

**Can I use a universal link and a custom scheme together?** Yes. Put the `https` link everywhere people tap, and keep the scheme for app-to-app calls you control.

**Do they carry UTM parameters?** The app receives the full URL. Your app code has to read the parameters and send them to analytics.

**What is a deferred deep link?** One that remembers the target while the visitor installs the app, then opens it on first launch. The operating systems do not do that by themselves; you need a service or your own logic.
