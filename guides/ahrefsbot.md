# AhrefsBot: what it is, and should you block it?

**Short answer:** AhrefsBot is the crawler of Ahrefs, an SEO tool. It reads public pages to build an index of links. It is legitimate, it obeys `robots.txt`, and blocking it does not change your Google ranking. Keep it on your website if you use SEO tools, slow it down if it is heavy, and always leave it out of your click counts.

## What appears in your logs

```
Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)
```

There is a second one, `AhrefsSiteAudit`. It comes when someone runs an audit of a site in Ahrefs. Both are described on the [official page](https://ahrefs.com/robot/site-audit).

## Slow it down or block it

To slow it, give the number of seconds between two requests:

```
User-agent: AhrefsBot
Crawl-delay: 10
```

To block it:

```
User-agent: AhrefsBot
Disallow: /
```

Ahrefs says the bot follows both rules, and that a change is read [before the next scheduled crawl](https://help.ahrefs.com/site-explorer/crawling/how-do-i-control-your-bots-crawling-behaviour), so allow some time. Each subdomain needs its own `robots.txt`.

## Should you?

| Your case | Suggestion |
| --- | --- |
| A normal website, no load problem | Leave it |
| A small server that struggles | Use a crawl delay first |
| You do SEO, or work with people who do | Leave it, or your own reports will have holes |
| A short link domain | Your choice. Its visits must not count as clicks. |
| Private pages | Neither. Use a login, since `robots.txt` hides nothing. |

One common mistake: people block AhrefsBot so competitors cannot see their backlinks. It does not work. Those links are on other people's sites, and that is where the bot finds them. You only hide the links that go out from your pages.

## Check that it is the real one

Anyone can write "AhrefsBot" in a user agent. Before you add an exception to a firewall:

1. Compare the address with the IP ranges published on the [Ahrefs page](https://ahrefs.com/robot/site-audit).
2. Do a reverse lookup. The name must end in `ahrefs.com` or `ahrefs.net`.
3. Look that name up again and check that you get the same address.

```
host 203.0.113.10
host name-you-got.ahrefs.com
```

A visitor called AhrefsBot that fails this test is a scraper wearing a mask. Block the address.

## Keep SEO bots out of your click numbers

If you publish a short link on a web page, SEO crawlers will follow it. They come back again and again, from data centers, with no referrer. On a link with few visitors they can be most of the "clicks".

```js
const SEO_BOTS = /AhrefsBot|AhrefsSiteAudit|SemrushBot|MJ12bot|DotBot|DataForSeoBot|Barkrowler/i
const isSeoBot = SEO_BOTS.test(req.headers['user-agent'] ?? '')
```

Answer them with the same redirect as everyone else, and do not record the click. Sending bots to a different page than people is a bad idea: search engines and social networks treat it as deception.

Honest bots like these are the easy part. Those that pretend to be a phone need more than a name check. See [why your link shows more clicks than visits](more-clicks-than-visits.md).

## Questions

**Is it an AI crawler?** Its stated purpose is the Ahrefs index, used in its SEO products. For AI crawlers, see the [table of user agents](../README.md#crawler-user-agents).

**Does Google mind if I block it?** No. Google uses its own crawler and does not know what you tell the others.

**Why does it ask for pages that no longer exist?** Some site still links to them. That is useful: redirect those addresses to the closest page.
