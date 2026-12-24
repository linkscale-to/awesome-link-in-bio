# What is dark social, and how do you measure it?

**Short answer:** dark social is traffic from links people share in private: WhatsApp, Telegram, email, SMS, direct messages. The visit arrives with no source, so analytics files it under "direct". You cannot see who shared what, but you can give each place its own link and shrink the unknown part.

## Where the name comes from

Alexis Madrigal used it in [The Atlantic in October 2012](https://socialmediahub.mit.edu/blog/what-%E2%80%9Cdark-social%E2%80%9D), after noticing that many readers landed on long article addresses that nobody types by hand. It has nothing to do with the dark web.

## Why the source disappears

A browser tells the next site where the visitor came from with a `Referer` header. Analytics reads that header, or a tag in the URL. When both are missing, the visit becomes `(direct) / (none)`.

| How the link was opened | Referrer sent? |
| --- | --- |
| From a public web page | Usually, at least the domain |
| From a chat app or an SMS | Usually not |
| From a desktop mail program or a PDF | No |
| Copied and pasted in the address bar | No |
| Inside a social app's own browser | Depends on the app |
| After "Open in Safari" or "Open in Chrome" | Usually lost |

Google lists [missing UTM tags, typed addresses, offline documents and ad blockers](https://support.google.com/analytics/answer/15258820?hl=en) among the causes of direct traffic.

## Estimate your share in five minutes

Nobody types `example.com/blog/how-to-choose-running-shoes-for-winter`. So:

1. In your analytics, keep only direct traffic.
2. Remove the home page and the short addresses people can remember.
3. What is left, on long URLs and with new visitors, is mostly shared links.

It is an estimate. Bookmarks, bots and broken tags end up there too.

## Shrink the unknown part

### Give each place its own link

The link in your Telegram channel, the one in your email signature and the one in your Instagram bio should be three links. Either tag them:

```
https://example.com/offer?utm_source=telegram&utm_medium=chat&utm_campaign=launch
```

or use one short link per place, and count the clicks there. The [naming rules](utm-parameters-best-practices.md) keep the reports readable.

### Tag your share buttons

A "Share on WhatsApp" button on your own page can add its tag without anyone noticing:

```
https://wa.me/?text=https%3A%2F%2Fexample.com%2Fpage%3Futm_source%3Dwhatsapp%26utm_medium%3Dshare
```

Add a "Copy link" button too, with `utm_source=copy`. It is often the most used one.

### Ask

A "How did you hear about us?" field at sign-up catches what no tag can: a voice note, a screenshot, a friend. Leave it as free text for the first month, then turn the common answers into choices.

## What not to do

- **Do not tag internal links.** A UTM on a link inside your own site erases the real source of the visit.
- **Do not count previews as people.** A link dropped in a group is read by a crawler first. See [more clicks than visits](more-clicks-than-visits.md).
- **Do not chase 100%.** Some private sharing will stay private, which is the point of private messages.

## Questions

**Is dark social the same as direct traffic?** It is a part of it. Direct also holds typed addresses, bookmarks and visits whose tag was lost.

**Is Instagram traffic dark?** Partly. Clicks from the app may show as Instagram or as direct, depending on how the page was opened. A dedicated link in the bio settles it.

**Is it bad?** No. A link that people forward by themselves is a good sign. The only problem is giving the credit to the wrong channel.
