# Facebook Sharing Debugger: how to read it and clear an old preview

**Short answer:** open the [Sharing Debugger](https://developers.facebook.com/tools/debug/) while signed in to Facebook, paste your address, and press **Scrape Again**. Meta reads the page again and replaces its saved copy. If the new preview is still wrong, the page or the server is the cause, and the tool tells you which.

## Clear one page

1. Paste the exact address people share, including `https` and `www` if you use it.
2. Press Debug. You see the copy Meta has now, and its date.
3. Press Scrape Again. Twice, if the image is new: the first read can come before the image is processed.
4. Share the link again. Posts already published may keep the old card.

For several pages, use the [Batch Invalidator](https://developers.facebook.com/tools/debug/sharing/batch/), with one address per line.

## Read the result

| Line | What to look for |
| --- | --- |
| Response code | `200`. Anything else means Meta did not get your page. |
| Fetched URL and canonical URL | The page you expect. If `og:url` points elsewhere, Meta shows that other page. |
| Time scraped | After your last change |
| Redirect path | Short. A long chain is slower and easier to break. |

## What the messages mean

| Message | Meaning | Fix |
| --- | --- | --- |
| Inferred property | A tag is missing and Meta guessed it | Add the tag, usually `og:image` |
| Missing property `fb:app_id` | You did not link a Facebook app | Nothing, unless you use one |
| Could be due to a robots.txt block | Meta got a 403 or an unreadable `robots.txt` | See below |
| Provided `og:image` could not be downloaded | The image is blocked, too heavy or slow | Open its address in a private window. Keep it [under 8 MB](https://developers.facebook.com/docs/sharing/webmasters/images). |
| Response code 0 | Meta could not connect | Check DNS. Meta says it looks for an [IPv6 (AAAA) record](https://developers.facebook.com/docs/sharing/webmasters/faq). |

## A 403 when your page works fine

The page opens for you and not for Meta. In order:

1. **A bot rule at your CDN or host.** "Bot fight" and "block AI bots" options often catch Meta. Allow `facebookexternalhit`.
2. **`robots.txt` itself.** It must answer 200 or 404. If the file returns 403, or an HTML error page, Meta may treat the whole site as closed.
3. **A country or address filter.** Meta's servers are mostly outside your country.
4. **An old answer.** Put the address of your `robots.txt` in the debugger too and scrape it again.

Reproduce it from your computer:

```
curl -sI -A "facebookexternalhit/1.1" https://example.com/page
curl -sI -A "facebookexternalhit/1.1" https://example.com/robots.txt
```

If both answer 200 here and the debugger still says 403, the block is based on Meta's addresses, not on its name. Look in the firewall log of your CDN. Some site owners also [report errors on Meta's side](https://developers.facebook.com/community/threads/1053535300291870/) with a healthy server, so if nothing explains it, try again the next day.

## What it does not fix

- **WhatsApp.** The app keeps previews on the phone. Test with an address it has never seen, for example with `?v=2` at the end.
- **Other networks.** Each has its own cache: [Post Inspector](https://www.linkedin.com/post-inspector/) for LinkedIn, [@WebpageBot](https://t.me/WebpageBot) for Telegram.
- **The image itself.** For the right dimensions, see [OG image size](og-image-size.md).

No Facebook account at hand? Our free [link preview checker](https://linkscale.to/tools/link-preview-checker) reads the tags of any page. It cannot clear Meta's cache: only Meta's tool does that.

## Questions

**How long does Meta keep a preview?** Meta reads pages again from time to time, without a fixed promise. If it matters, scrape by hand.

**Does it work for Instagram?** Instagram messages use the same crawler, so a page fixed here is usually fixed there.

**Can I do it from a script?** Yes, the Graph API accepts a `scrape=true` request with an access token. It is useful after each deployment.
