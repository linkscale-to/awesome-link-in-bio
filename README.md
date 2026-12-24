# Awesome Link in Bio

Link in bio tools compared on facts, plus the technical references you need when a link leaves Instagram, TikTok or Snapchat and something breaks.

Prices and features come from each vendor's own pages, with the date they were read. "Not stated" means we did not find it on the vendor's site. It does not mean the tool lacks it.

> **Who maintains this:** the team behind [LinkScale](https://linkscale.to), which is one of the tools listed. Tools are in alphabetical order, there is no ranking, and corrections from any vendor are welcome through an issue.

## Contents

- [Which type of tool do you need?](#which-type-of-tool-do-you-need)
- [Link in bio pages](#link-in-bio-pages)
- [Smart links for creators and agencies](#smart-links-for-creators-and-agencies)
- [Link shorteners with bio pages](#link-shorteners-with-bio-pages)
- [Open source and self-hosted](#open-source-and-self-hosted)
- [Which tools open links outside the in-app browser?](#which-tools-open-links-outside-the-in-app-browser)
- [Detect an in-app browser](#detect-an-in-app-browser)
- [Deep link cheatsheet](#deep-link-cheatsheet)
- [Crawler user agents](#crawler-user-agents)
- [Link preview debuggers](#link-preview-debuggers)
- [UTM naming that survives a team](#utm-naming-that-survives-a-team)
- [Guides](#guides)
- [Directories](#directories)
- [Contributing](#contributing)

## Which type of tool do you need?

| You want to | Look at |
| --- | --- |
| List your accounts on one free page | [Link in bio pages](#link-in-bio-pages) |
| Sell products or take tips from the page | Beacons, hoo.be, Link.me, Linktree |
| Send Instagram or TikTok traffic to a login or a checkout | [Tools that leave the in-app browser](#which-tools-open-links-outside-the-in-app-browser) |
| Run many creators with a team | [Smart links for creators and agencies](#smart-links-for-creators-and-agencies) |
| Brand short links for campaigns | [Link shorteners](#link-shorteners-with-bio-pages) |
| Own the code and the data | [Self-hosted](#open-source-and-self-hosted) |

## Link in bio pages

<!-- table:tools:link-in-bio -->
| Tool | What it is | Free plan | First paid plan | Own domain from | API | MCP server |
| --- | --- | --- | --- | --- | --- | --- |
| [AllMyLinks](https://allmylinks.com) | Free profile that gathers social accounts, websites and contact links on one page. | yes | not published | not stated | not stated | not stated |
| [Beacons](https://beacons.ai) | Creator platform with a bio page, store, email marketing, media kit and Instagram DM automation. | yes | $10/mo (Creator) | Creator | not stated | not stated |
| [hoo.be](https://hoo.be) | Bio pages with a shop tab, tips, embeds and an agency dashboard. | yes | $9.99/mo (Pro) | Premium | not stated | not stated |
| [Link.me](https://link.me) | Bio page combined with cross posting, DM automation, lead capture and selling. | yes | $9.99/mo (Plus) | not stated | No public API | not stated |
| [Linktree](https://linktr.ee) | One page of links with analytics, selling tools, social scheduling and Instagram auto replies. | yes | €6.75/mo (Starter) | not stated | Partner program only | Official server on Premium |
<!-- /table -->

## Smart links for creators and agencies

Built around the click after the bio: deep links, filtering, routing and several accounts.

<!-- table:tools:creator-links -->
| Tool | What it is | Free plan | First paid plan | Own domain from | API | MCP server |
| --- | --- | --- | --- | --- | --- | --- |
| [GetAllMyLinks](https://getallmylinks.com) | Bio pages and direct links for creators and agencies, with a deep link, link protection and a geo filter. | yes | $9/mo (Creator) | Creator | Analytics API on Agency | Yes, plan not stated |
| [LinkScale](https://linkscale.to) | Landing pages, direct links and deep links for creators and agencies, with bot filtering, routing, pixels and team roles. | no, 14 day trial | $9/mo (Essential) | Creator | From Creator ($39) | Hosted, every plan |
| [OnLynk](https://onlynk.me) | Bio and smart links that open in the native app or default browser, with bot filtering and geo rules. | yes | $9/mo (Creator) | Creator | REST on Agency plans | Hosted, Agency plans |
| [oopsie.bio](https://oopsie.bio) | Bio pages for creators and agencies that open outside in-app browsers. | yes | $10/mo (Plus) | not stated | REST on paid plans | not stated |
| [slt.bio](https://slt.bio) | Bio pages for adult creators and their agencies, with bot filtering. | yes | £4.99/mo (Basic) | Plus | Read-only on Pro and Agency | Yes |
| [Supalink](https://www.supalink.ai) | Bio pages with a deep link and OnlyFans and Fanvue revenue by traffic source. | yes | €9/mo (Creator) | Creator | Agency plan | not stated |
<!-- /table -->

## Link shorteners with bio pages

<!-- table:tools:link-shortener -->
| Tool | What it is | Free plan | First paid plan | Own domain from | API | MCP server |
| --- | --- | --- | --- | --- | --- | --- |
| [Bitly](https://bitly.com) | Short links, QR codes, bio pages and click analytics. | yes | $35/mo (Growth) | Growth | Every plan, monthly request quota | Hosted, no extra subscription |
| [Dub](https://dub.co) | Short links with attribution, conversion tracking and a partner program. Open source core. | yes | $30/mo (Pro) | Free | Every plan, Free included | Remote servers for Links and Partners |
| [Linko](https://linko.me) | Short links, QR codes, bio pages, file sharing and click analytics. | yes | $12/mo (Starter) | Starter | REST on every plan, rate limited | not stated |
| [Rebrandly](https://www.rebrandly.com) | Branded short links on custom domains, QR codes, link galleries and analytics. | yes | $16/mo (Essentials) | Free | Every plan, rate limited | Every plan, API key |
| [Short.io](https://short.io) | Branded short links on custom domains with targeting rules, QR codes and link bundles. | yes | $5/mo (Hobby) | Free | REST on every plan | Yes, API key |
<!-- /table -->

## Open source and self-hosted

| Project | What it is | License |
| --- | --- | --- |
| [LinkStack](https://github.com/LinkStackOrg/LinkStack) | Bio pages with an admin panel, themes and several users. Formerly LittleLink Custom. | AGPL-3.0 |
| [LittleLink](https://github.com/sethcottle/littlelink) | One static page, 100+ branded buttons, no database. | MIT |
| [LittleLink-Server](https://github.com/techno-tim/littlelink-server) | A lightweight self-hosted link page, based on LittleLink. | MIT |
| [Kutt](https://github.com/thedevs-network/kutt) | URL shortener with custom domains and statistics. | MIT |
| [Shlink](https://github.com/shlinkio/shlink) | PHP shortener that serves links under your own domain. | MIT |
| [YOURLS](https://github.com/YOURLS/YOURLS) | Long-running self-hosted PHP shortener. | MIT |
| [Dub](https://github.com/dubinc/dub) | Link attribution platform, open core. | See its license file |

## Which tools open links outside the in-app browser?

Instagram, TikTok, Facebook and others open links in their own embedded browser. Visitors arrive logged out, saved cards are missing, and Google sign-in refuses to run there. Some tools move the visitor to Safari or Chrome. These are the ones that name the apps they handle:

<!-- table:escape -->
| Tool | Apps it names | Bot filtering | Ad pixels |
| --- | --- | --- | --- |
| GetAllMyLinks | Instagram, TikTok, X, Reddit, Facebook, Threads, Snapchat, Telegram | yes | Meta |
| hoo.be | Instagram, TikTok | not stated | Meta, TikTok, Google Analytics |
| Link.me | Instagram, Threads | not stated | Meta, TikTok, Google Analytics |
| Linko | Instagram, Facebook, TikTok, Threads, Messenger | yes | Meta, Google Analytics, Google Ads, TikTok, LinkedIn, Pinterest |
| LinkScale | Instagram, TikTok, X, Snapchat, Threads, Facebook, Reddit, Telegram, Lemon8, Bluesky | yes | Meta, Google Analytics, TikTok, Google Ads, LinkedIn, Pinterest, X, Snapchat |
| OnLynk | Instagram, Threads, Facebook, X, Telegram, LinkedIn, YouTube, TikTok, Snapchat | yes | Meta |
| oopsie.bio | Instagram, TikTok, X | not stated | not stated |
| Short.io | Instagram | not stated | Meta, AdRoll |
| slt.bio | Instagram, Threads, Facebook, TikTok, Snapchat | yes | not stated |
| Supalink | Instagram | not stated | not stated |
<!-- /table -->

The behaviour differs by app and by OS, and platforms change it. Test on a real phone before you send traffic.

## Detect an in-app browser

[`src/in-app-browser.js`](src/in-app-browser.js) is a single file with no dependency. It names the app when the user agent does, and says how sure it is.

```js
import { detectInAppBrowser, androidIntentUrl } from './in-app-browser.js'

const { inApp, app, os } = detectInAppBrowser()
// { inApp: true, app: 'instagram', os: 'ios', confidence: 'high' }

if (inApp) {
  // Google refuses OAuth in embedded webviews: hide the button, offer email.
  document.querySelector('#google-signin').hidden = true

  if (os === 'android') {
    const link = document.querySelector('#open-in-browser')
    link.href = androidIntentUrl(location.href)
    link.hidden = false
  }
}
```

Good to know:

- **Google sign-in** answers `Error 403: disallowed_useragent` in embedded webviews, [by policy since 30 September 2021](https://developers.googleblog.com/2021/06/upcoming-security-changes-to-googles-oauth-2.0-authorization-endpoint.html). There is no client-side fix.
- **Android** accepts an [`intent://` URL](https://developer.chrome.com/docs/android/intents). In Chrome it needs a user gesture, and each app's webview decides whether to honour it. Always keep a visible fallback.
- **iOS** has no documented way for a page to leave a webview. Show the visitor the app's own "Open in browser" menu.
- **User agents are self-declared**, and some apps give no hint at all. Treat the result as a UX signal, never as a security check.

More on the subject: [inapp-spy](https://github.com/shalanah/inapp-spy) and [detect-inapp](https://github.com/f2etw/detect-inapp).

## Deep link cheatsheet

Prefer the `https` form. It opens the app when it is installed and the website when it is not.

| App | https link | App scheme |
| --- | --- | --- |
| Telegram profile or channel | `https://t.me/<username>` | `tg://resolve?domain=<username>` |
| Telegram bot with a parameter | `https://t.me/<bot>?start=<payload>` | `tg://resolve?domain=<bot>&start=<payload>` |
| WhatsApp chat | `https://wa.me/<number>?text=<message>` | `whatsapp://send?phone=<number>&text=<message>` |
| Instagram profile | `https://www.instagram.com/<username>/` | `instagram://user?username=<username>` |
| X profile | `https://x.com/<username>` | `twitter://user?screen_name=<username>` |
| Snapchat profile | `https://www.snapchat.com/add/<username>` | `snapchat://add/<username>` |
| TikTok profile | `https://www.tiktok.com/@<username>` | none we would rely on |
| YouTube video | `https://youtu.be/<id>` | `vnd.youtube://<id>` |
| Phone and email | none | `tel:<number>`, `mailto:<address>` |

- WhatsApp numbers take the country code and digits only: no `+`, spaces or leading zeros.
- App schemes can fail silently when the app is missing, and embedded browsers often block them.
- URL-encode every parameter. An unescaped `&` in a message cuts it short.

**Universal links or custom schemes?** A custom scheme (`myapp://`) can be claimed by any app and has no web fallback. Universal Links (iOS) and App Links (Android) are normal `https` URLs tied to a domain you prove you own, so they are the default choice for your own app.

## Crawler user agents

When you share a link, bots open it before people do. They inflate click counts and decide what the preview looks like. Same list as data: [`data/crawlers.json`](data/crawlers.json).

<!-- table:crawlers -->
| User agent token | Operator | What it does | Docs |
| --- | --- | --- | --- |
| `facebookexternalhit` | Meta | Title, description and image of shared links | [official](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers) |
| `meta-externalagent` | Meta | Training AI models or indexing content for products | [official](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers) |
| `meta-externalads` | Meta | Advertising and other business products | [official](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers) |
| `meta-externalfetcher` | Meta | Single links a user asks for, in AI features | [official](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers) |
| `meta-webindexer` | Meta | Search results of Meta AI | [official](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers) |
| `Twitterbot` | X | Card previews | not stated |
| `LinkedInBot` | LinkedIn | Link previews | not stated |
| `TelegramBot` | Telegram | Link previews | not stated |
| `WhatsApp` | Meta | Link previews fetched by the sender's client | not stated |
| `Discordbot` | Discord | Embeds | not stated |
| `Slackbot-LinkExpanding` | Slack | Link unfurling | [official](https://api.slack.com/robots) |
| `Pinterestbot` | Pinterest | Pin and Rich Pin data | not stated |
| `Snapchat` | Snapchat | In-app browser and previews share this token: check for a mobile OS to tell them apart | not stated |
| `Bytespider` | ByteDance | General crawling | not stated |
| `Applebot` | Apple | Siri, Spotlight and Safari suggestions | [official](https://support.apple.com/en-us/119829) |
| `Googlebot` | Google | Search indexing | [official](https://developers.google.com/search/docs/crawling-indexing/overview-google-crawlers) |
| `bingbot` | Microsoft | Search indexing | [official](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0) |
| `GPTBot` | OpenAI | Model training | [official](https://platform.openai.com/docs/bots) |
| `OAI-SearchBot` | OpenAI | ChatGPT search results | [official](https://platform.openai.com/docs/bots) |
| `ChatGPT-User` | OpenAI | Fetches started by a user | [official](https://platform.openai.com/docs/bots) |
| `ClaudeBot` | Anthropic | Model training | [official](https://support.claude.com/en/articles/8896518) |
| `Claude-User` | Anthropic | Fetches started by a user | [official](https://support.claude.com/en/articles/8896518) |
| `Claude-SearchBot` | Anthropic | Search index of Claude | [official](https://support.claude.com/en/articles/8896518) |
| `PerplexityBot` | Perplexity | Search results | [official](https://docs.perplexity.ai/guides/bots) |
| `AhrefsBot` | Ahrefs | Link index of the Ahrefs SEO tools | [official](https://ahrefs.com/robot/site-audit) |
<!-- /table -->

Anyone can copy a user agent string. To trust a crawler, check its IP range or reverse DNS as its operator documents. For a much longer list, see [crawler-user-agents](https://github.com/monperrus/crawler-user-agents) and [isbot](https://github.com/omrilotan/isbot).

## Link preview debuggers

| Platform | Tool |
| --- | --- |
| Facebook and Meta apps | [Sharing Debugger](https://developers.facebook.com/tools/debug/) |
| LinkedIn | [Post Inspector](https://www.linkedin.com/post-inspector/) |
| Telegram | [@WebpageBot](https://t.me/WebpageBot), send it the URL |
| Google | [Rich Results Test](https://search.google.com/test/rich-results) |
| Any page | [Link Preview Checker](https://linkscale.to/tools/link-preview-checker), ours, free |

When the image does not show, check in this order: `og:image` is an absolute `https` URL, it answers 200 without cookies, `facebookexternalhit` is not blocked in `robots.txt` or by a firewall, the tags sit in the [first 1 MB of HTML](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers), then refresh the cache with the tools above.

## UTM naming that survives a team

| Parameter | Rule | Example |
| --- | --- | --- |
| `utm_source` | The platform, always the same word | `instagram` |
| `utm_medium` | The type of placement | `bio`, `story`, `dm`, `cpc` |
| `utm_campaign` | What, then when | `spring-drop-2027-03` |
| `utm_content` | The variant, for tests | `video-a` |

Lowercase only, hyphens instead of spaces, no personal data, and never on links between your own pages: they overwrite the real source. Free helpers: [UTM Builder](https://linkscale.to/tools/utm-builder) and [URL Cleaner](https://linkscale.to/tools/url-cleaner), both ours.

## Guides

- [Error 403: disallowed_useragent, why Google sign-in fails inside Instagram and TikTok](guides/error-403-disallowed-useragent.md)
- [What is fbclid, and is it safe to remove?](guides/what-is-fbclid.md)
- [facebookexternalhit: what this crawler is, and why your link preview is broken](guides/facebookexternalhit.md)
- [UTM parameters: best practices that hold up with a team](guides/utm-parameters-best-practices.md)
- [Universal links vs deep links: which one opens the app?](guides/universal-links-vs-deep-links.md)
- [Static vs dynamic QR code: which one should you print?](guides/static-vs-dynamic-qr-code.md)
- [301 vs 302 redirect: which one for short links and bio links?](guides/301-vs-302-redirect-for-links.md)
- [Why your link shows more clicks than your site shows visits](guides/more-clicks-than-visits.md)
- [What is ttclid, and what happens when it goes missing?](guides/what-is-ttclid.md)
- [gclid, gbraid, wbraid and msclkid: what each click ID means](guides/gclid-gbraid-wbraid-msclkid.md)
- [What is igsh in an Instagram link?](guides/what-is-igsh.md)
- [What is dark social, and how do you measure it?](guides/dark-social.md)
- [OG image size: the one format that works everywhere](guides/og-image-size.md)
- [apple-app-site-association and assetlinks.json: setup and debug checklist](guides/apple-app-site-association.md)
- [307 and 308 redirects: when to use them, and why Chrome shows a 307 you never set](guides/307-vs-308-redirect.md)
- [AhrefsBot: what it is, and should you block it?](guides/ahrefsbot.md)
- [GPTBot, ClaudeBot, meta-externalagent: which AI crawlers to allow](guides/ai-crawlers-robots-txt.md)
- [Facebook Sharing Debugger: how to read it and clear an old preview](guides/facebook-sharing-debugger.md)
- [noreferrer, noopener and strict-origin-when-cross-origin, in plain words](guides/noreferrer-noopener-referrer-policy.md)

## Directories

- [TrustOFM](https://trustofm.com/tools): tools and services for creator management agencies, sorted by category. Run by the same team as this list.
- [AlternativeTo: Linktree](https://alternativeto.net/software/linktree/): user-voted alternatives.

## Contributing

Corrections matter more than additions. Edit `data/tools.json` or `data/crawlers.json`, run `npm run readme`, and link the official page that states the fact. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

Code and data are under the [MIT license](LICENSE). Product names belong to their owners.
