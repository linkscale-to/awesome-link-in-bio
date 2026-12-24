# noreferrer, noopener and strict-origin-when-cross-origin, in plain words

**Short answer:** `noopener` protects your page and costs nothing. `noreferrer` hides where the visitor came from, so the site you link to sees "direct" traffic. `strict-origin-when-cross-origin` is the browser's default: other sites see your domain, not the exact page. Keep the default, and add `noreferrer` only when the address is a secret.

## What each one does

| You write | Your page is protected | The other site sees |
| --- | --- | --- |
| Nothing | Yes, in current browsers | `https://yoursite.com/` |
| `rel="noopener"` | Yes | `https://yoursite.com/` |
| `rel="noreferrer"` | Yes | Nothing |
| `rel="noopener noreferrer"` | Yes | Nothing. The first word is redundant. |

"Protected" means that the new tab cannot control the one that opened it. Browsers now do this for every link with `target="_blank"`, so `noopener` is mostly there for old ones.

`nofollow` and `sponsored` are another subject: they speak to search engines and change nothing for visitors or statistics.

## The default policy, step by step

`strict-origin-when-cross-origin` means:

| From | To | What is sent |
| --- | --- | --- |
| `https://shop.com/cart?id=42` | Another page of `shop.com` | The full address |
| `https://shop.com/cart?id=42` | `https://other.com` | `https://shop.com/` only |
| `https://shop.com` | An `http` site | Nothing |

That is why your analytics shows `instagram.com` or `google.com`, never the post or the search. No setting on your side changes what other sites send. The full list of policies is on [MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Referrer-Policy).

## Why it matters for tracking

If your site, your bio page or your newsletter adds `noreferrer` to its links, your partners receive visits with no source. They will tell you that you send nothing. WordPress and several page builders used to add it to links that open in a new tab, so check yours:

```js
[...document.querySelectorAll('a[rel~="noreferrer"]')].map(a => a.href)
```

Paste it in the browser console on your page. It lists the links that hide you.

The reverse is true too. When people reach you through links like these, the only reliable source is a tag in the address. See [UTM parameters](utm-parameters-best-practices.md) and [dark social](dark-social.md).

## What a redirect does to it

| Redirect | What the destination sees |
| --- | --- |
| 301, 302, 307, 308 | The page where the link was tapped, not the shortener |
| JavaScript or meta refresh | The page that redirects, or nothing |

A server can also change the policy on the way with its own `Referrer-Policy` header.

## When to hide the referrer on purpose

- Your address contains something private, such as a token or a client name. Better still, take it out of the address.
- An internal tool that must not reveal its name.
- A link to a site you quote as a bad example.

For a whole site, one header is enough:

```
Referrer-Policy: strict-origin-when-cross-origin
```

Use `no-referrer` instead to send nothing at all. Avoid `unsafe-url`: it sends the full address everywhere, private parts included.

## Questions

**Does noreferrer hurt SEO?** No. It does not stop search engines from following the link.

**Should affiliate links use it?** Usually not. The program reads its own ID in the address, but some also check where the click came from. `rel="sponsored"` is the one to add.

**Why "referer" with one r?** The HTTP header was misspelled in the 1990s and kept that way. The newer policy uses the correct spelling.
