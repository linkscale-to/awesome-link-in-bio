# apple-app-site-association and assetlinks.json: setup and debug checklist

**Short answer:** these two files prove that a website and an app belong together, so a normal `https` link can open the app. iOS reads `apple-app-site-association`, Android reads `assetlinks.json`. Both go in `/.well-known/`, over `https`, with no redirect. When links keep opening the browser, the cause is usually a redirect, a wrong ID or Apple's cache.

New to the subject? Start with [universal links vs deep links](universal-links-vs-deep-links.md).

## The iOS file

Address: `https://example.com/.well-known/apple-app-site-association`, with no `.json` at the end.

```json
{
  "applinks": {
    "details": [
      {
        "appIDs": ["TEAMID1234.com.example.app"],
        "components": [
          { "/": "/help/*", "exclude": true, "comment": "Stays in the browser" },
          { "/": "/product/*", "comment": "Opens in the app" }
        ]
      }
    ]
  }
}
```

- `appIDs` is your Team ID, a dot, then the bundle ID.
- Rules are read from top to bottom and the first match wins, so exclusions go first.
- In the app, add the Associated Domains entitlement: `applinks:example.com`. [Each subdomain](https://developer.apple.com/documentation/xcode/supporting-associated-domains) needs its own entry and its own file.

## The Android file

Address: `https://example.com/.well-known/assetlinks.json`

```json
[
  {
    "relation": ["delegate_permission/common.handle_all_urls"],
    "target": {
      "namespace": "android_app",
      "package_name": "com.example.app",
      "sha256_cert_fingerprints": ["14:6D:E9:83:..."]
    }
  }
]
```

- The manifest needs an intent filter with `android:autoVerify="true"` for the same host.
- **The fingerprint trap:** if Google Play signs your app, use the fingerprint shown in the Play Console, not the one from your own key. Android's documentation says [where to find it](https://developer.android.com/training/app-links/configure-assetlinks). To test local builds, list both.

## Check the files

```
curl -sI https://example.com/.well-known/apple-app-site-association
curl -s https://example.com/.well-known/assetlinks.json | python3 -m json.tool
```

You want `200` on the first line, no `location`, and valid JSON.

| What you see | Fix |
| --- | --- |
| 301 or 302 | Serve the file directly on that exact host. A redirect from `example.com` to `www` is enough to break it. |
| 403 | A firewall or a country block stops the robot. Allow `/.well-known/`. |
| 404 on one host only | Add the file to each subdomain you declared |
| HTML instead of JSON | Your framework catches the path. Add a static route. |

## iOS: remember Apple's cache

Since iOS 14, devices do not read your server. They ask [an Apple server that keeps a copy](https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.associated-domains). See what it has:

```
curl -s https://app-site-association.cdn-apple.com/a/v1/example.com
```

If your file is right and this one is old, wait. On its forum, Apple says devices look for an update [about once a week](https://developer.apple.com/forums/thread/699401). While you develop, use `applinks:example.com?mode=developer` in the entitlement to skip the cache, turn on Associated Domains Development in the developer settings of the phone, and remove the suffix before release.

## Android: ask the device

```
adb shell pm verify-app-links --re-verify com.example.app
adb shell pm get-app-links com.example.app
```

Wait a few seconds between the two. `verified` is what you want. Any other word means the file was not found or did not match. The states are explained in the [Android guide](https://developer.android.com/training/app-links/verify-applinks).

## It is all correct and the browser still opens

1. You typed or pasted the address. Tap the link from Notes or Messages instead.
2. You tapped it on the same domain. On iOS, a link from `example.com` to `example.com` stays in Safari.
3. You once chose to open the site in the browser, and iOS remembered. Long press the link and pick the app.
4. The link goes through a shortener. The address tapped is the shortener's, and it has no file for your app.
5. The link was opened inside Instagram, TikTok or Facebook, whose browser makes its own rules. See the [detector](../README.md#detect-an-in-app-browser).

## Questions

**Do I need these files for a bio link to Instagram or Telegram?** No. Those companies publish their own. You only need them for an app you own.

**Can one file serve several apps?** Yes, on both systems. Add an entry per app.

**Which content type?** Serve both as `application/json`.
