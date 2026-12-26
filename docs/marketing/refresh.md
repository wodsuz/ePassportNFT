# Refresh old pages every quarter

Draft for the owner. The guides came online on 25 and 26 December 2026, so there
is no page that lost visitors yet. This is the routine and the first check list.

## Dates

| Round | Day | Compare |
| --- | --- | --- |
| Starting point | 26 January 2027 | First full month. Only write the numbers down. |
| 1 | 26 April 2027 | Last 90 days with the starting point |
| 2 | 26 July 2027 | Last 90 days with the 90 days before |
| 3 | 26 October 2027 | Same |
| 4 | 26 January 2028 | Same, and with a year ago |

Also in November 2027: move the end date in `public/.well-known/security.txt`.

## The round, about two hours

1. In Google Search Console, compare the clicks for each page over the two
   periods. In the visit counter, do the same for visits.
2. Take the three pages that lost the most clicks. Ignore pages with fewer than
   20 clicks in both periods, because there chance decides.
3. Find the cause:

| What you see | Likely cause | What to do |
| --- | --- | --- |
| Shown as often, clicked less | Title or description | Rewrite the title with the words people searched for |
| Shown less, lower position | Others answer better | Add what is missing: a step, an example, a picture |
| Shown less, same position | Fewer people search for it | Leave it |
| Visitors leave at once | The answer comes too late | Put the answer in the first two sentences |

4. Change the English and the Turkish page together. The tests check that both
   have the same number of parts.
5. Write what you changed in the log, so the next round shows if it helped.
6. When the site is online, run `npm run indexnow`.

Do not change only the date of a page. Change it when the content is really new.

## What gets old on our pages

| Page | Check every round |
| --- | --- |
| / and /help | Is minting still "not open yet"? |
| /press | Team, stage and pictures |
| /resources/what-does-an-nft-cost | Do marketplaces still take fees and royalties this way? |
| /nft-cost-calculator | Are the example numbers still reasonable? |
| /how-to/find-your-nft-in-your-wallet | Do wallets still have an import option? |
| /how-to/collect-digital-travel-stamps | Has the stamp stage moved? |
| /resources/keep-your-wallet-safe | Is there a new kind of scam? Look at Discord. |
| llms.txt | Does it name the new pages? |

## Log

| Date | Page | Clicks before | What changed | Clicks after 90 days |
| --- | --- | --- | --- | --- |
| | | | | |
