# Bun Buddies — Menu Source Audit

Menu source (reference only):
`https://snappfood.ir/restaurant/menu/%D9%81%D8%B3%D8%AA_%D9%81%D9%88%D8%AF_%D8%A8%D8%A7%D9%86_%D8%A8%D8%A7%D8%AF%DB%8C%D8%B2-r-r55869/`

## 1. Verification attempts

| Date | Method | Result |
| --- | --- | --- |
| 2026-12-09 | `curl` with a normal desktop Chrome user-agent | **HTTP 403**, Cloudflare error page (10,858 bytes of markup, no menu content) |

The page cannot be read from this machine. Bot protection blocks it, and the
brief forbids bypassing access controls or using undocumented private APIs.
Therefore **no menu record is verified today.**

## 2. What `structure.md` already records

`structure.md` §1 states that an earlier manual inspection saw burger
products and drinks, that most individual prices were **not** visible in the
page text, and it lists five visible "popular item" prices:

| Product | Price on source page |
| --- | --- |
| همبرگر | ۱٬۱۵۴٬۵۰۰ تومان |
| چیز برگر | ۱٬۱۷۵٬۶۰۰ تومان |
| چیزبرگر سوئیسی با قارچ | ۱٬۲۲۳٬۶۰۰ تومان |
| چیز برگر اوکلاهاما | ۱٬۲۱۶٬۵۰۰ تومان |
| چیز برگر با سس قارچ و خامه | ۱٬۲۱۵٬۵۰۰ تومان |

It also lists 22 burger names and mentions canned soft drinks (Coca-Cola Zero,
Sprite) and small bottled water.

These figures are **second-hand** for this session. I did not see them on a
live page. They stay blocked from the site until the user confirms them.

## 3. What is missing and must come from the user

1. A confirmed price list (numbers, and whether the source shows **toman** or
   **rial**).
2. Descriptions for each product, if any exist. Do not let me invent them.
3. Category structure (e.g. برگرها، نوشیدنی‌ها، …) and the order inside each.
4. Which items are available or sold out today.
5. Product images the restaurant owns, or a written approval to use its
   Snappfood images.
6. Delivery-only items or minimum order rules, if they must be shown.

Easiest path: the user opens the menu and copies the text, or sends
screenshots. I will transcribe them into `features/menu/data/menu.ts` with
`lastVerifiedAt` set to that date.

## 4. Rules for the data layer (Phase 8)

- `MenuItem.price` is `number | null`. `currency` is `"IRT" | "IRR"`. On this
  source the displayed unit is toman, so the stored currency will be `IRT`
  once confirmed. No multiplication or division of stored prices.
- Unverified price → `null` → the UI shows
  «قیمت را در اسنپ‌فود ببینید» and links to the restaurant page. It never
  shows a guessed number.
- One formatter (`formatToman`) for every price, Persian digits, RTL-safe
  thousands separators.
- `sourceUrl` and `lastVerifiedAt` on every record.
- Ordering is a plain external link to the Snappfood restaurant page with
  `target="_blank"` and `rel="noopener noreferrer"`. No fake checkout, no
  "order placed" claims.
