# Employee requests architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Small requests piled up with HR and IT. The Teams agent answers policy questions, opens tickets and starts approvals through Power Automate.

```mermaid
flowchart LR
  S0["Teams message"] --> S1
  S1["Find the request"] --> S2
  S2["Check the rule"] --> S3
  S3["Run the flow"] --> S4
  S4["Approve if needed"] --> S5
  S5["Reply"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **time off & equipment** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- Sign-in resets only for the person asking
- Spending limits live in a table, not in a prompt
- Anything unclear goes to a named person

## Integration boundary

The broader architecture involves Copilot Studio, Microsoft Teams, Power Automate, SharePoint, Dataverse, Microsoft Graph. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
