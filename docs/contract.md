# Employee requests contract

[Overview](../README.md) · [Rules](../rules.js)

## Equipment needs a manager above

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| $50 | $200 | $1000 | 50 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "S-603",
  "in": "New keyboard, $80",
  "p": 80
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "S-603",
  "result": "done",
  "out": "Order placed",
  "why": "$80 is within the $200 limit"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
