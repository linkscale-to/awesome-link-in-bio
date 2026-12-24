# GPTBot, ClaudeBot, meta-externalagent: which AI crawlers to allow

**Short answer:** AI companies run separate crawlers for three jobs: training, search, and opening a page a user asked for. You can refuse the first and accept the other two. Blocking everything also removes you from AI answers, so decide by job, not by company.

## Who does what

| Company | Training | Search index | Page asked for by a user |
| --- | --- | --- | --- |
| [OpenAI](https://platform.openai.com/docs/bots) | `GPTBot` | `OAI-SearchBot` | `ChatGPT-User` |
| [Anthropic](https://support.claude.com/en/articles/8896518) | `ClaudeBot` | `Claude-SearchBot` | `Claude-User` |
| [Meta](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers) | `meta-externalagent` | `meta-webindexer` | `meta-externalfetcher` |
| [Perplexity](https://docs.perplexity.ai/guides/bots) | | `PerplexityBot` | `Perplexity-User` |

Three more names to know:

- **`Google-Extended`** and **`Applebot-Extended`** are not crawlers and never appear in your logs. They are switches you write in `robots.txt` to refuse AI use of pages that Googlebot and Applebot already read. They do not affect normal search.
- **`CCBot`** belongs to Common Crawl, a public archive that many AI projects use.

## Three ready-made policies

### Be found in AI answers, refuse training

The usual choice for a business site.

```
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: meta-externalagent
User-agent: Google-Extended
User-agent: Applebot-Extended
User-agent: CCBot
Disallow: /

User-agent: *
Allow: /
```

### Allow everything

You need no rule at all. This is a fair choice for a product page: a model that has read it can describe it.

### Refuse everything

Add the search and user names to the first list. You disappear from the sources these assistants quote, and people who paste your link in a chat may get no answer about it.

## What robots.txt does not do

- **It is a request, not a lock.** Large companies say they follow it for training and search. For pages asked for by a person, some do not: Meta says `meta-externalfetcher` may bypass it. For a real block, use a rule at your server or CDN.
- **It does not work backwards.** What was collected before stays collected.
- **It works per host.** `go.example.com` needs its own file.
- **It does not hide private pages.** It even lists them. Use a login.

A change is not read at once. Allow a day or more.

## Do not block the link previews by accident

Many ready-made "block AI bots" lists include `facebookexternalhit`, `Twitterbot` or `LinkedInBot`. These build the card that appears when someone shares your link. If your previews vanished after you installed a list or switched on a bot rule at your CDN, look there first. See [facebookexternalhit](facebookexternalhit.md).

## For bio pages and short links

- **A bio page** has every reason to be readable by search crawlers: name, activity, official links. That is how an assistant finds the right account for a person.
- **A short link domain** has nothing to index. Whatever you allow, do not count these visits as clicks. See [more clicks than visits](more-clicks-than-visits.md).

## Check who comes

```
grep -oiE "GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-User|Claude-SearchBot|meta-externalagent|meta-webindexer|PerplexityBot|CCBot|Bytespider" access.log | sort | uniq -c | sort -rn
```

Names can be faked. Before you trust one, compare its address with the ranges its operator publishes.

## Questions

**Does blocking GPTBot remove me from ChatGPT?** Not from its search results, which use `OAI-SearchBot`. It asks OpenAI not to use your pages for training.

**Does blocking Google-Extended hurt my ranking?** No. Search uses Googlebot.

**What about `llms.txt`?** It is a proposal for a file that describes your site to AI tools. It is optional, and it does not control crawling.
