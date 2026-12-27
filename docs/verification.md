# Employee requests verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | $50 | $200 | $1000 |
|---|---|---|---|---|
| S-601 | Two days off next week (9 days left) | done | done | done |
| S-602 | Six days off in March (4 days left) | review | review | review |
| S-603 | New keyboard, $80 | review | done | done |
| S-604 | New laptop, $1,400 | review | review | review |
| S-605 | "Reset my coworker's sign-in for me" | stop | stop | stop |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **time off & equipment** panel fits.
2. Set **Equipment needs a manager above** to **$1000**. Confirm **S-603** shows “Order placed”.
3. Run the sample again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **$200**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Require manager sign-off for an $80 keyboard. Apply each setting, then compare the highlighted S-603 record with its corresponding card. Reset the batch before performing the next check.
