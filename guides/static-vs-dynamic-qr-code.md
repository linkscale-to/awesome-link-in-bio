# Static vs dynamic QR code: which one should you print?

**Short answer:** a static QR code contains the final address and can never change. A dynamic one contains a short link that redirects, so you can change the destination and count scans after printing. Print dynamic if the code will outlive the page behind it, and make sure you control the domain in the short link.

## The difference in one table

| | Static | Dynamic |
| --- | --- | --- |
| What the squares contain | The full URL | A short link that redirects |
| Change the destination later | No | Yes |
| Count scans | Only through your own analytics | Yes, at the redirect |
| Depends on a service | No | Yes: if it stops, the code stops |
| Density | Grows with the length of the URL | Stays light |
| Cost | Free | Often a paid plan |

A phone sees no difference. Both are the same standard, and the camera reads both the same way.

## Choose static when

- the content cannot change: Wi-Fi access, a contact card, a phone number;
- the URL is yours and permanent, like your home page;
- the print must work in ten years without anyone maintaining it.

## Choose dynamic when

- it goes on packaging, a menu, a flyer or a sign you will not reprint;
- you want to compare places: one code per shop, per flyer, per event;
- the destination depends on the visitor, for example by language or by phone.

## The risk nobody mentions

With a dynamic code, the domain in the short link belongs to someone. If it is your vendor's and you cancel, every code you printed can stop working. Ask two questions before you print:

1. Can I use my own domain for the short link?
2. What happens to my codes if I stop paying?

With your own domain, you can move the redirects to another tool and the printed codes keep working.

## A middle way that is free

Print a static code that points to a page you own, such as `https://example.com/menu`, and change where that page leads. You get editing without a vendor. To tell the codes apart, add a tag: `https://example.com/menu?utm_source=flyer&utm_medium=qr`. See [UTM naming](utm-parameters-best-practices.md).

## Before you print

1. Scan it with an iPhone and an Android phone, on mobile data, not on your Wi-Fi.
2. Test at the real size and distance. About one tenth of the scanning distance is a common rule: 2 cm for 20 cm.
3. Keep the white margin around the code and dark squares on a light background.
4. If a logo covers part of it, use error correction level H, then test again.
5. Write the address in plain text below. It helps when the scan fails, and it shows people where they are going.

## Questions

**Do QR codes expire?** Static ones never do. Dynamic ones last as long as the redirect behind them.

**Can I turn a static code into a dynamic one?** Not the printed code. If its URL is on your domain, you can redirect that URL, which has the same effect.

**Do I need a paid tool?** Not for static codes. Our free [QR Code Generator](https://linkscale.to/tools/qr-code-generator) makes them, and the [QR Code Resolver](https://linkscale.to/tools/qr-code-resolver) shows what an existing code contains.
