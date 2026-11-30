# Working notes for Claude

## No prices, ever (Michael, 2026-11-30)

Every guide, kit, book, app and page is free. Never show a price, cost,
"$0 minimum", "pay what you want", "paid version", Buy Me a Coffee or any
other money wording for Michael's own products. This was removed on
2026-11-20 and came back through old copy on rebuilt pages, so:

- Gumroad book links say "Download the free guide here" with no amount.
- When you copy or rebuild a page, check its footer and book pointer for
  old price text before you commit.
- Run `node tools/check-no-prices.js` before every commit. CI runs it too
  (`.github/workflows/no-prices.yml`) and fails on any price.
- Money inside lesson content (revenue, unit_price, exam fees) is fine.
