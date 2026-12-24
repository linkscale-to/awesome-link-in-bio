# What is igsh in an Instagram link?

**Short answer:** `igsh` is a tag Instagram adds when you use its Share or Copy link button. It marks that copy of the link. The post opens the same way without it, so you can delete everything from the `?` before you share.

## What it looks like

```
https://www.instagram.com/reel/ABC123/?igsh=ZXhhbXBsZQ==
https://www.instagram.com/username/?igsh=example&utm_source=qr
```

Older links use `igshid`, which had the same role. You may also see `utm_source=ig_web_copy_link` on links copied from the website.

## What we know, and what we do not

| | |
| --- | --- |
| Known | It is added by the share buttons, not by you |
| Known | It changes from one copy to the next |
| Known | The page loads without it |
| Not published | What exactly the value contains, and how long Instagram keeps it |

We found no Meta page that documents it. Articles that tell you precisely what is inside are guessing.

## Can the person I send it to see who I am?

The value is not readable, and it does not show your name in the address. Instagram, on its side, may be able to connect the tag to the account that pressed the button. If you prefer to avoid that, remove the tag, or copy the address from a browser where you are signed out.

## Remove it

| Before | After |
| --- | --- |
| `instagram.com/reel/ABC123/?igsh=ZXhh...` | `instagram.com/reel/ABC123/` |

By hand: delete from the `?` to the end. Firefox can also copy a link without site tracking from its right-click menu; check the result, since it depends on the version. Our free [URL Cleaner](https://linkscale.to/tools/url-cleaner) does it for any link.

## For creators: use the clean link

When you put your Instagram on your site, in a bio page or in an email signature, type the address yourself:

```
https://www.instagram.com/username/
```

It is shorter, it looks better, and it will not carry a tag from the day you copied it. The tag does not give you any statistics: only Instagram reads it. To count the people you send **to** Instagram, use your own short link or the click count of your bio page.

## For site owners: these are not your campaign tags

`igsh` goes on links to Instagram. It says nothing about visitors coming **from** Instagram to your site. For those, look at:

- your own [UTM parameters](utm-parameters-best-practices.md) on the link in your bio;
- [`fbclid`](what-is-fbclid.md), which Meta adds to outbound links;
- the referrer, when there is one. It is often missing, see [dark social](dark-social.md).

## The same idea on other platforms

| Platform | Tag on shared links |
| --- | --- |
| Instagram | `igsh`, formerly `igshid` |
| YouTube and Spotify | `si` |
| X | `s` and `t` |

All can be removed. One exception to know: on YouTube, `t=90` means "start at 90 seconds". Keep it if you want the video to start there.

## Questions

**Is a link with igsh dangerous?** The tag itself is harmless. Check the domain instead: it must be `instagram.com`, not something that looks like it.

**Does removing it break the link?** No. If the post is private or deleted, it will not open with or without it.
