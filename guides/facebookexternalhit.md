# facebookexternalhit: what this crawler is, and why your link preview is broken

**Short answer:** `facebookexternalhit` is the Meta crawler that builds link previews. When someone shares your URL, it fetches the page and reads the title, description and image. If your firewall blocks it, the card shows up empty. Keep it allowed, and exclude it from your click counts.

## What appears in your logs

```
facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)
facebookexternalhit/1.1
```

It comes when a link is posted, pasted in a message, or when a cached preview expires. A burst after a share is normal.

## It is not Meta's AI crawler

Meta runs several crawlers with different jobs, all described in [its documentation](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers). Blocking one does not block the others.

| Token | Job | If you block it |
| --- | --- | --- |
| `facebookexternalhit` | Previews of shared links | Cards lose their title and image |
| `meta-externalagent` | AI training and content indexing | No effect on previews |
| `meta-webindexer` | Meta AI search results | Meta AI may stop citing you |
| `meta-externalads` | Advertising and business products | Ad features may be affected |
| `meta-externalfetcher` | Fetches a link a user asks for | May ignore `robots.txt`, since a person made the request |

To refuse AI training and keep your previews:

```
User-agent: meta-externalagent
Disallow: /

User-agent: facebookexternalhit
Allow: /
```

One detail in the same documentation surprises people: `facebookexternalhit` might also bypass `robots.txt` when it runs security or integrity checks. For a hard block you need a rule on the server.

## Debug a missing preview in five checks

1. **Fetch the page as the crawler does:**

   ```
   curl -sL --compressed -A "facebookexternalhit/1.1" https://example.com/page | grep -i "og:"
   ```

   No output means the tags are missing, or JavaScript adds them after the page loads.
2. **Compare with a normal request.** If the first answers 403 and the second 200, a bot rule at your CDN is the cause.
3. **Open the image URL on its own.** It must be absolute, on `https`, and load without a login.
4. **Check where the tags are.** Meta cuts the page at the first 1 MB, so Open Graph tags belong at the top of the `<head>`. The server must support gzip or deflate.
5. **Refresh the cache** in the [Sharing Debugger](https://developers.facebook.com/tools/debug/). Until you do, a fixed page keeps its old card.

## Stop counting it as a click

Every share creates at least one crawler visit, so a link sent to a few friends can show more clicks than people. Match on the user agent:

```js
const PREVIEW_BOTS = /facebookexternalhit|meta-external|meta-webindexer|Twitterbot|LinkedInBot|TelegramBot|Discordbot|Slackbot|WhatsApp\//i
if (PREVIEW_BOTS.test(req.headers['user-agent'] ?? '')) return servePageWithoutCounting()
```

The string is easy to copy, so this is good enough for statistics and not for access control. When it matters, check the IP address too: Meta calls that the more secure option.

## Questions

**Is facebookexternalhit dangerous?** No. It reads public pages. If the volume hurts your server, cache the page.

**Is it a real visitor?** Never. A person tapping the link inside the app has a phone user agent containing `Instagram` or `FBAN`. Those are [in-app browsers](../README.md#detect-an-in-app-browser), and they are the visits you want.

**Which image size should I use?** 1200 x 630 pixels is the common choice for a large card. You can see the result in our free [Link Preview Checker](https://linkscale.to/tools/link-preview-checker).
