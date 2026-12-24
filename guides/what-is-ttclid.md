# What is ttclid, and what happens when it goes missing?

**Short answer:** `ttclid` is the TikTok click identifier. TikTok adds it to your landing page address when someone taps your ad, so a later purchase or sign-up can be matched to that tap. If a redirect or a bio link drops it, the sale still happens, but TikTok has less to match it with.

## What it looks like

```
https://example.com/offer?color=red&ttclid=E.C.P.abc123...
```

The value is opaque. Do not split it, decode it, shorten it or change its case. Store it and send it back as it came.

## What TikTok does with it

Two things need to happen for the click to count:

1. The visitor lands with `ttclid` in the URL.
2. An event, such as a purchase, comes back to TikTok with the same value, through the Pixel in the browser or the Events API from your server.

TikTok says it uses matched events for [attribution, audiences, delivery and measurement](https://ads.tiktok.com/help/article/tiktok-click-id?lang=en). The click ID follows the attribution window you set in Attribution Manager, so a sale outside that window is not credited, even when the ID is right.

## Where it is stored

| Name | Set on | Lifetime published by TikTok |
| --- | --- | --- |
| `ttclid` | Your domain | 13 months from the last use |
| `_ttp` | Your domain, and `.tiktok.com` | 13 months from the last use |

Source: [TikTok's cookie table](https://ads.tiktok.com/help/article/using-cookies-with-tiktok-pixel?lang=en). Browsers can shorten that. Safari in particular limits cookies set by a script, which is one reason to keep a copy on your server.

## The three places where it gets lost

### 1. A redirect that drops the query string

`ad → short link → store` works only if every step passes the parameters on. Test it: add `?ttclid=test123` to the address in your ad and read the final URL in the browser.

```
curl -sIL "https://example.com/link?ttclid=test123" | grep -i "^location"
```

### 2. A bio page in the middle

The ID arrives on the bio page. The button on that page is a new link, so it carries nothing unless the page adds the parameters to its outgoing links. Tap a button after landing with `?ttclid=test123` and check the store's address.

### 3. Leaving the TikTok browser

If the visitor goes from TikTok's browser to Safari or Chrome, the cookies stay behind. The URL is the only thing that travels. As long as the parameter is still in the address when the browser changes, nothing is lost.

## Keep it on the server

Read it on the first page and save it next to the visitor's session or order:

```js
const params = new URL(req.url, 'https://example.com').searchParams
const ttclid = params.get('ttclid')
if (ttclid) session.ttclid = ttclid
```

When the order is paid, send the event with that value. This works even when the browser blocked the Pixel. In countries where you need consent, wait for it before you store or send anything.

## ttclid and the other click IDs

| Parameter | Platform |
| --- | --- |
| `ttclid` | TikTok |
| [`fbclid`](what-is-fbclid.md) | Meta |
| [`gclid`, `gbraid`, `wbraid`](gclid-gbraid-wbraid-msclkid.md) | Google Ads |
| [`msclkid`](gclid-gbraid-wbraid-msclkid.md) | Microsoft Advertising |

## Questions

**Can I remove it?** As a visitor sharing a link, yes, the page is the same. As an advertiser, no.

**Does it replace UTM parameters?** No. `ttclid` talks to TikTok. [UTM parameters](utm-parameters-best-practices.md) talk to your own analytics. Use both.

**Why do I see it on visits that are not from ads?** Someone probably copied the address after tapping an ad and shared it. Those visits carry an old ID.
