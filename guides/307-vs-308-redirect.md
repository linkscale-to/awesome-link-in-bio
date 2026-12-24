# 307 and 308 redirects: when to use them, and why Chrome shows a 307 you never set

**Short answer:** 307 is a temporary redirect and 308 a permanent one. Unlike 302 and 301, they guarantee that a form or an API call is sent again in the same way, with its data. For ordinary links, 302 and 301 are enough.

## Side by side

| | Temporary | Permanent |
| --- | --- | --- |
| Method may change from POST to GET | 302 | 301 |
| Method and body stay the same | **307** | **308** |

The definitions are in [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110#name-redirection-3xx).

## "307 Internal Redirect" in Chrome

If you see `307 Internal Redirect` in the Network tab and your server never sent one, look at the response headers for `Non-Authoritative-Reason: HSTS`.

Your site once told the browser to always use `https`, with the `Strict-Transport-Security` header. Since then, the browser changes `http://` to `https://` by itself, before any request leaves the computer. It shows that change as a 307. There is nothing to fix.

Two consequences:

- `curl` does not show it, because the change happens in the browser. You will see your real redirect instead, often a 301.
- A first-time visitor does not get it, so keep your own redirect from `http` to `https`.

## When a 307 or a 308 is the right choice

| Situation | Code |
| --- | --- |
| An API moved to a new address, for good | 308 |
| An API or a form is sent to another server for a while | 307 |
| A page moved for good | 301, or 308 |
| A short link, a bio link, a QR code | 302 |
| After a form is sent, show a thank you page | 303 |

The classic bug: a checkout posts to `/pay`, the server answers 301 to `/pay/`, and the order arrives empty. The browser turned the POST into a GET. With a 308, the data follows.

## And for SEO?

Google handles a 308 [like a 301 and a 307 like a 302](https://developers.google.com/search/docs/crawling-indexing/http-network-errors). Changing one for the other brings no ranking. What matters is telling the truth about permanent or temporary. The [301 vs 302 guide](301-vs-302-redirect-for-links.md) covers that choice.

## Why not use them for links people tap

They would work. A tap is a GET, so there is no data to protect, and 302 is the code that every old app, crawler and link checker knows. A 308 also has the drawback of a 301: the browser can remember it, and you lose control of the destination.

## See which one you have

```
curl -sIL https://example.com/link | grep -iE "^(HTTP|location)"
```

To check that a POST survives:

```
curl -sL -d "a=1" -w "%{http_code} %{url_effective}\n" -o /dev/null https://example.com/form
```

Do not add `-X POST`: it forces the method on every hop and hides the problem.

Look at your server log: the last line should say `POST`, not `GET`. Do this on a test address, because it really sends the form.

## Set them up

**Nginx**

```nginx
location = /old-api { return 308 https://example.com/new-api; }
```

**Next.js** uses 308 when you write `permanent: true` in `redirects()`, and 307 when you write `permanent: false`. That surprises people who expected 301 and 302. Both are fine.

## Questions

**Is a 307 cached?** Not by default. A 308 is.

**Do browsers ask before sending the data again?** No, current browsers do it silently, so only redirect a POST to a server you trust.
