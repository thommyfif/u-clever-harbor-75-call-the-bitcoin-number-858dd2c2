# Strategy — Call the Bitcoin number

## The call

$47,318 at 00:00 UTC on 8 December 2026, because Saturday's $40,833 low
flushed $3.9B of longs (forced selling spent) while a 25bp hike, about 95%
priced for the Dec 9 FOMC decision, keeps desks hedging into the meeting
instead of chasing — so the bounce is real but capped under $50,000.

## Why this angle

The default in this bounty is a round number ($50,000, $45,000, $40,000)
paired with a generic driver ("ETF inflows", "the halving", "institutional
demand"). This entry moves away on both halves: the number is deliberately
non-round ($47,318 — a roughly 5% bounce off the live $45,073 tape, not a
psychological level), and the reason names two dated, checkable facts —
the 5 December $40,833 low with ~$3.9B of liquidations, and the 8–9
December FOMC with a 25bp hike ~95% priced for 9 December. The reason
also fits the size of the move: a liquidation flush argues for a bounce,
pre-FOMC hedging argues against a runaway one, and $47,318 sits between
those two forces. Being right is never scored; what wins is the pairing
of a definite number with a causal, checkable reason.

## Program

`main.ts` (Node 22 stdlib only) holds the call as a constant, checks the
1–280 character gate before touching the filesystem, then writes
`/output/entry.txt` and chmods only that file to 0644 — never the output
directory. The entry is 250 characters.
