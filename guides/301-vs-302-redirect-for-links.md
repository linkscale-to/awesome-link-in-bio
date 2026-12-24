# 301 vs 302 redirect: which one for short links and bio links?

**Short answer:** use 301 when a page has moved for good and you want search engines to follow. Use 302 for a link whose destination may change, or whose clicks you count. Short links, bio links and QR codes are in the second group.

## Why it matters for links you share

Browsers can store a 301 and skip your server the next time. For a moved page that is a benefit. For a link you manage it causes two problems:

- **You lose clicks.** A returning visitor goes straight to the destination, so your counter sees nothing.
- **You lose control.** Change the destination, and people who clicked before may still land on the old one. You cannot clear their cache.

A 302 is not stored unless you ask for it, so each click comes back through you.

## All the codes, briefly

| Code | Meaning | Stored by default | Keeps a POST as a POST | Use it for |
| --- | --- | --- | --- | --- |
| 301 | Moved permanently | Yes | Not reliably | A page or a site that moved |
| 302 | Found, temporary | No | Not reliably | Short links, campaigns, tests |
| 303 | See other | No | No, becomes GET | After a form is sent |
| 307 | Temporary | No | Yes | Temporary move of an API |
| 308 | Permanent | Yes | Yes | Permanent move of an API |

The last two have [their own guide](307-vs-308-redirect.md), including the 307 that Chrome shows by itself.

## And for SEO?

Google follows both. A 301 is a strong sign that the new address should replace the old one in results. A 302 is a weak one. A 302 that stays for a long time can end up treated as permanent. The mistake to avoid is a 302 on a real move, such as a new domain, because it slows the transfer down.

## See which one you have

```
curl -sIL https://example.com/link | grep -iE "^(HTTP|location)"
```

Each hop shows its code and its target. Read three things:

1. **The number of hops.** Each one adds time on a phone. Aim for one.
2. **The parameters.** Add `?utm_source=test&fbclid=test` and check that they reach the last line. See [what happens to fbclid](what-is-fbclid.md).
3. **`https` everywhere.** One `http` hop in the middle is slower and can trigger a warning.

## If you already used a 301 by mistake

Switch to a 302 with `Cache-Control: no-store`. New visitors get the right behaviour at once. For those whose browser kept the 301, only the browser can forget it, so keep the old destination alive or redirect it to the new one.

## What redirects do not do

A redirect does not leave an in-app browser. If someone taps your link in Instagram, a 301 or a 302 changes the page inside the same webview. Leaving it takes [something else](../README.md#detect-an-in-app-browser).

## Questions

**Is a JavaScript or meta refresh redirect the same?** No. The page has to load first, which is slower, and tools that do not run JavaScript stop there. Use a server redirect when you can.

**Do link shorteners use 301 or 302?** It varies, and some let you choose. Run the command above on your own link.
