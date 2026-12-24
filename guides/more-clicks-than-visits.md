# Why your link shows more clicks than your site shows visits

**Short answer:** a click counter and a site analytics tool do not measure the same thing. The counter records each request to the link, including preview bots, security scanners and double taps. Analytics records a page that loaded and ran its script. A gap is normal. A gap that grows overnight usually means bots.

## Where the difference comes from

| Cause | Counted as a click | Counted as a visit |
| --- | --- | --- |
| Preview bot after a share | Yes, unless filtered | No |
| Email security scanner that opens every link | Yes | Rarely |
| Someone taps twice, or goes back and taps again | Two or more | One session |
| Someone closes the page before it loads | Yes | No |
| Ad blocker, or consent refused | Yes | Often no |
| Search engine crawler | Yes, unless filtered | No |

Compare unique visitors with unique visitors. Comparing clicks with sessions always gives a gap, even with perfect data.

## Signs that bots are the reason

- Clicks arrive within seconds of a post or an email, before anyone could have read it.
- One country or city you never target takes a large share.
- The network belongs to a hosting company and not to a mobile or home provider.
- The user agent is empty, very old, or [names itself as a crawler](../README.md#crawler-user-agents).
- Clicks spread evenly through the night, or land on every link of the page in order.

One sign alone proves nothing. A person can use a VPN hosted in a data centre. Look for two or three together.

## Clean the count in four steps

1. **Remove the bots that say so.** Match the user agent against a maintained list such as [isbot](https://github.com/omrilotan/isbot) or [crawler-user-agents](https://github.com/monperrus/crawler-user-agents). This is the easiest part of the work.
2. **Ignore `HEAD` requests.** Checkers use them to test a link without opening it.
3. **Group repeats.** Count one click per visitor, per link, in a window you choose, and write that window down. Without it, two reports cannot be compared.
4. **Flag the rest, do not delete it.** Keep suspicious clicks in a separate column. If the rule turns out to be wrong, you can put them back.

Do not block preview bots. If you do, [your links lose their image and title](facebookexternalhit.md).

## Which number to use

| Question | Number |
| --- | --- |
| Did the post make people act? | Unique clicks, bots removed |
| Is the page doing its job? | Conversions divided by visits that loaded |
| Did I get what I paid for? | Conversions. Clicks are the easiest number to inflate. |

If you pay per click and the gap is large, ask the seller how it filters invalid traffic, then compare conversions per hundred clicks between sources. A source that sends many clicks and no action is your answer, whatever its user agents say.

## Questions

**What gap is acceptable?** There is no universal figure. Measure yours on a quiet week and watch for a change.

**Does a captcha fix it?** It stops part of the bots and some of the people too. On a bio link, that costs more than it saves.

**How do link tools handle it?** Some separate bots from people in their statistics. The [comparison table](../README.md#which-tools-open-links-outside-the-in-app-browser) shows the ones that state it, including ours.
