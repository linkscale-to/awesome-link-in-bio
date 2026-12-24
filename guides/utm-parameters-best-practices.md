# UTM parameters: best practices that hold up with a team

**Short answer:** always set `utm_source`, `utm_medium` and `utm_campaign`, write everything in lowercase with hyphens, take the values from one shared list, and never tag links between your own pages. Most broken campaign reports come from breaking one of these four.

## The parameters

| Parameter | Question it answers | Example |
| --- | --- | --- |
| `utm_source` | Which platform? | `instagram` |
| `utm_medium` | Which kind of placement? | `bio`, `story`, `email`, `cpc` |
| `utm_campaign` | Which operation? | `spring-drop-2027-03` |
| `utm_content` | Which version? | `video-a` |
| `utm_term` | Which paid keyword? | `red-shoes` |
| `utm_id` | Which campaign ID, for cost import? | `sd2703` |

Google asks for the first three [every time](https://support.google.com/analytics/answer/10917952).

## Rule 1: lowercase, always

Values are case sensitive. `Instagram`, `instagram` and `IG` become three sources, and none of them has the real total. No tool merges them for you afterwards.

## Rule 2: one list, not memory

The fix for `ig`, `insta` and `instagram` is not discipline. It is a list people pick from. Keep it this short:

| Source | Mediums allowed |
| --- | --- |
| `instagram` | `bio`, `story`, `dm`, `cpc` |
| `tiktok` | `bio`, `video`, `cpc` |
| `youtube` | `description`, `pinned-comment`, `cpc` |
| `newsletter` | `email` |
| `partner-name` | `referral` |

Keep `cpc` and `email` as they are: analytics tools use them to sort traffic into channels. A home-made medium like `bio` lands in "Unassigned" in Google Analytics 4 unless you create a channel group for it. That is a fair trade if you want to separate bio from story, as long as you know it.

## Rule 3: put the date in the campaign

`promo` tells you nothing in a year. `spring-drop-2027-03` does, and it sorts by itself. What, then year, then month.

## Rule 4: never on internal links

A UTM on a banner between two of your own pages overwrites the source of the visit. The sale that came from Instagram becomes a sale from `homepage-banner`. Use an event for internal clicks.

## Rule 5: no personal data

The URL ends up in logs, in browser history and in every analytics tool on the page. No email, no name, no phone number.

## Check that they survive

Tagging is half the work. The parameters also have to arrive.

1. Open the tagged link on a phone, from inside the app where you will post it.
2. Go through every step: bio page, shortener, shop.
3. Read the final URL. If the `utm_` part is gone, one of the steps does not forward the query string.

Bio pages are the usual place to lose them, because the button has its own URL. Either tag each button, or use a tool that passes parameters through.

## Copy this template

```
https://example.com/page?utm_source=instagram&utm_medium=bio&utm_campaign=spring-drop-2027-03&utm_content=button-1
```

Our free [UTM Builder](https://linkscale.to/tools/utm-builder) fills it in, and any spreadsheet with a dropdown does the job too.

## Questions

**Do UTM parameters hurt SEO?** Not if the page has a canonical tag that points to the clean URL.

**Do I need them with Google Ads?** Auto-tagging already adds `gclid`. Use UTM for everything else.

**Can visitors see them?** Yes. Do not write anything there that you would not say out loud.
