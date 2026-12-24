# Contributing

Thanks for helping keep this list right.

## Add or fix a tool

1. Edit `data/tools.json`. Tools stay in alphabetical order.
2. Use the vendor's own site as the source and put the URL in `sources`. Review sites and comparison articles do not count.
3. Leave a value `null` when the vendor does not state it. Do not infer that a feature is missing.
4. Set `verifiedAt` to the day you read the page.
5. Run `npm run readme`, then `npm test`.

A tool belongs here if it is live, has a public site, and someone can sign up today.

## Add an in-app browser

Open an issue with the full user agent string, the app version and the phone, or send a pull request with a test case in `test/in-app-browser.test.js`.

## What we refuse

Affiliate links, rankings, and claims without an official source. This applies to LinkScale too.
