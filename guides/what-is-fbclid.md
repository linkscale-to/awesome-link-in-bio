# What is fbclid, and is it safe to remove?

**Short answer:** `fbclid` is the Facebook click identifier. Meta adds it to outbound links so that a later purchase or sign-up can be tied back to the click. It does not change what the page shows. As a visitor, you can delete it before sharing a link. As a site owner who runs Meta ads, you should let it through, because removing it costs you attribution.

## What it looks like

```
https://example.com/shoes?color=red&fbclid=IwAR0abc...
```

Everything after `fbclid=` is an opaque value. It is not readable, and it is case sensitive.

## What Meta does with it

If the Meta Pixel is on the page, the value is stored in a first-party cookie called `_fbc`. If you send events from your server with the Conversions API, you pass the same value in the `fbc` field. Meta's documentation gives [the format](https://developers.facebook.com/documentation/ads-commerce/conversions-api/parameters/fbp-and-fbc):

```
fb.<subdomainIndex>.<creationTime>.<fbclid>
```

| Part | Meaning |
| --- | --- |
| `fb` | Fixed prefix |
| `subdomainIndex` | Where the cookie is set: 1 for `example.com`, 2 for `www.example.com`. Use 1 when a server builds the value. |
| `creationTime` | Unix time in milliseconds when you first saw the click |
| `fbclid` | The parameter from the URL, unchanged |

Two mistakes come up all the time: turning the value into lowercase, and hashing it. Meta says to do neither.

## Should you remove it?

| You are | Do this |
| --- | --- |
| Sharing a link with a friend | Remove it. The page is the same without it. |
| Running Meta ads to your site | Keep it on the landing page and through every redirect |
| Running a site with no Meta ads | It is harmless. Tell your cache to ignore it. |
| Reading page reports | Exclude it, so one page does not appear as hundreds of URLs |

## Three problems it causes, and the fix

### Your cache stops working

Each click has its own value, so a cache that uses the full URL as its key treats every visit as a new page. Remove `fbclid` from the cache key at the CDN, not from the URL.

### Your analytics split one page into hundreds

Exclude the parameter in your analytics tool's URL settings. In search results a canonical tag without parameters does the same job.

### The redirect drops it

A click that goes `bio link → shortener → store` loses the identifier as soon as one step does not forward the query string. Test it: add `?fbclid=test123` to your first link and read the URL you land on. The same test covers `utm_` parameters, `gclid` and `ttclid`.

## Removing it by hand

Delete from `fbclid=` to the next `&`, or to the end of the URL. If nothing is left after the `?`, delete that too. In JavaScript:

```js
const url = new URL(location.href)
url.searchParams.delete('fbclid')
history.replaceState(null, '', url)
```

If you use the Pixel, run this only after it has loaded, otherwise it never sees the value. For one link at a time, our free [URL Cleaner](https://linkscale.to/tools/url-cleaner) does it in the browser.

## Questions

**Does fbclid contain my name?** The value is opaque to the site that receives it. Meta can link it to the click on its side, which is its purpose.

**Is it only for ads?** No. It also shows up on links in ordinary posts and messages.

**What is the difference with `gclid` and `ttclid`?** Same idea, other platforms: [Google Ads](gclid-gbraid-wbraid-msclkid.md) and [TikTok](what-is-ttclid.md).
