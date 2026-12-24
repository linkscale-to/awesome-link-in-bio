# OG image size: the one format that works everywhere

**Short answer:** make it **1200 x 630 pixels**, in JPG or PNG, well under 5 MB, with the text and the logo away from the edges. It suits Facebook, Instagram messages, LinkedIn, X, WhatsApp, Telegram, Discord, Slack and iMessage without a version for each.

## What the platforms ask for

| Platform | Best size | Minimum | File limit |
| --- | --- | --- | --- |
| [Meta](https://developers.facebook.com/docs/sharing/webmasters/images) | 1200 x 630 or more | 200 x 200, and 600 x 315 for a large card | 8 MB |
| X, large card | 2:1 | 300 x 157, up to 4096 x 4096 | 5 MB |
| LinkedIn | 1200 x 627 | not checked by us | 5 MB |
| WhatsApp, Telegram, Discord, Slack, iMessage | 1200 x 630 in practice | no official figure found | no official figure found |

X took its card documentation offline: the old addresses now open its developer home page. The X figures are the last ones it published, [recorded here](https://kb.theseoframework.com/kb/twitter-cards-and-x-sharing/). It listed JPG, PNG, WEBP and GIF, and no SVG.

Below 600 x 315, Meta shows a [small square next to the text](https://developers.facebook.com/docs/sharing/webmasters/faq) instead of a large card. That is the most common reason for a tiny preview.

## Design for the crop

Meta uses about 1.91:1 and X uses 2:1, so X cuts a thin band at the top and the bottom. Some apps show a square in the middle. Keep the important part inside these margins:

| Area | In a 1200 x 630 image |
| --- | --- |
| Safe on Meta and X | Stay 40 pixels away from the top and the bottom |
| Safe in a square crop too | Keep the title inside the central 630 x 630 |

Previews are often seen at 400 pixels wide on a phone. Write six words, not twenty, and look at the image at that size before you publish.

## The tags

```html
<meta property="og:title" content="Page title">
<meta property="og:description" content="One sentence.">
<meta property="og:url" content="https://example.com/page">
<meta property="og:image" content="https://example.com/share/page.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="What the image shows">
<meta name="twitter:card" content="summary_large_image">
```

- The image address must be absolute and start with `https://`.
- `twitter:card` is the only X tag you need. For the rest, X falls back to the `og:` tags.
- Width and height let a platform draw the card before it has downloaded the image.

## The image changed and the old one still shows

Platforms keep a copy. Two ways out:

1. Ask for a new read, with the [Meta Sharing Debugger](https://developers.facebook.com/tools/debug/) or the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).
2. Change the file name, for example `page-v2.jpg`. A new address cannot be in anyone's cache. This also works for apps with no debugger.

## No image at all

The page may be fine and the crawler blocked. Follow the five checks in [facebookexternalhit](facebookexternalhit.md#debug-a-missing-preview-in-five-checks), or paste the address in our free [link preview checker](https://linkscale.to/tools/link-preview-checker).

## Bio pages and short links

A short link shows the preview of its destination, because the crawler follows the redirect. A bio page shows its own. If you share a bio page in messages, give it a real preview: a face and a name do better than a default logo.

## Questions

**Can I use WebP?** X listed it as supported. Not every app says so, and JPG works everywhere, so JPG is the safe choice.

**Can I use a video or a GIF?** Expect a still image. X shows the first frame of a GIF.

**One image per page or one for the whole site?** One per page for what people share: articles, products, tools. One default image is enough for the rest.
