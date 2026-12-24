# gclid, gbraid, wbraid and msclkid: what each click ID means

**Short answer:** `gclid` identifies one click on a Google ad. `gbraid` and `wbraid` do a similar job on iOS without identifying a single person. `msclkid` is the Microsoft Advertising version. All four are added by themselves when auto-tagging is on, and all four are useless if a redirect drops them.

## The table

| Parameter | Platform | When you see it | Level |
| --- | --- | --- | --- |
| `gclid` | Google Ads | Most ad clicks, with auto-tagging on | One click |
| `wbraid` | Google Ads | iOS, from an app to a website | Aggregated |
| `gbraid` | Google Ads | iOS, from the web to an app | Aggregated |
| `gad_campaignid` | Google Ads | Google ad URLs | Campaign |
| `msclkid` | Microsoft Advertising | Ad clicks, with click ID auto-tagging on | One click |

Google introduced `wbraid` in March 2021 and `gbraid` in May 2021, [to follow Apple's rules on tracking](https://support.google.com/google-ads/answer/10417364?hl=en). The direction of each one is given in the [Analytics help](https://support.google.com/analytics/answer/11367152?hl=en).

## gclid in practice

[Auto-tagging](https://support.google.com/google-ads/answer/3095550?hl=en) is on by default in new accounts. After the click, the Google tag on your site saves the value in a cookie on your own domain, and conversions are matched with it.

You need the raw value yourself in one case: offline conversions. If the sale happens on the phone or in a CRM, save the `gclid` with the lead, then send it back with the result.

```html
<input type="hidden" name="gclid" id="gclid">
<script>
  const id = new URLSearchParams(location.search).get('gclid')
  if (id) document.getElementById('gclid').value = id
</script>
```

Save `gbraid` and `wbraid` the same way. If you only keep `gclid`, you lose part of your iPhone traffic.

## msclkid in practice

Microsoft adds a 32 character identifier, and its tag stores it in a [first-party cookie on your domain](https://help.ads.microsoft.com/apex/index/3/en/53056). It is a separate setting from the automatic UTM tags, so check that both boxes are ticked if you want both. With an anchor in the URL, the parameter goes [before the `#`](https://help.ads.microsoft.com/apex/index/3/en/60125).

## Test your links in one minute

Add fake values to the address in your ad, open it, and read the final URL:

```
https://example.com/link?gclid=test1&gbraid=test2&wbraid=test3&msclkid=test4
```

| What you see | What it means |
| --- | --- |
| The four values are there | Nothing to do |
| They are all gone | A redirect or a rule removes the query string |
| Only some are gone | Something keeps a list of allowed parameters. Add the missing names. |
| The page returns an error | The server refuses unknown parameters. Google asks sites to [allow them](https://support.google.com/google-ads/answer/10417364?hl=en). |

Short links, bio pages and cookie banners that reload the page are the usual causes.

## Two side effects to handle

- **Cache.** Each click has a new value, so exclude these names from the cache key at your CDN. Keep them in the URL.
- **Reports.** Exclude them from page reports, or one page appears as hundreds of addresses.

## Questions

**Can one URL have both `gclid` and `utm_` parameters?** Yes. In Google Analytics 4, [auto-tagging comes first](https://support.google.com/google-ads/answer/3095550?hl=en) for Google Ads traffic. The UTM values still help every other tool you use.

**What do the letters in gbraid and wbraid stand for?** Google has not published it.

**Is `gclid` personal data?** It identifies a click, and it can be linked to a person once you store it with an email. Treat it as such where privacy law applies to you.

**What about TikTok and Meta?** See [ttclid](what-is-ttclid.md) and [fbclid](what-is-fbclid.md).
