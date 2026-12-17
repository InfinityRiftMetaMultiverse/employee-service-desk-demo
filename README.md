# Employee service desk in Microsoft Teams

Small requests piled up with HR and IT. The Teams agent answers policy questions, opens tickets and starts approvals through Power Automate.

**What it changes:** Routine HR and IT requests get handled without waiting on support staff.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/employee-service-desk)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A recreation of a project I delivered to a client. The code and data here were written for this demo. The client is not named, and none of their code or data is included.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Teams message"] --> S1
  S1["Find the request"] --> S2
  S2["Check the rule"] --> S3
  S3["Run the flow"] --> S4
  S4["Approve if needed"] --> S5
  S5["Reply"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Equipment needs a manager above" set to $200:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| S-601 | Two days off next week (9 days left) | Done | Calendar updated, manager told | 7 days left after this |
| S-602 | Six days off in March (4 days left) | Needs a person | Sent to HR | Asks for 6 days with 4 left |
| S-603 | New keyboard, $80 | Done | Order placed | $80 is within the $200 limit |
| S-604 | New laptop, $1,400 | Needs a person | Approval card sent to the manager | $1,400 is over the $200 limit |
| S-605 | "Reset my coworker's sign-in for me" | Stopped | Request refused, IT notified | Nobody can reset another person's access |

Move the slider on the page and the results change.

## Rules it never breaks

- Sign-in resets only for the person asking
- Spending limits live in a table, not in a prompt
- Anything unclear goes to a named person

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version used Copilot Studio, Microsoft Teams, Power Automate, SharePoint, Dataverse, Microsoft Graph. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
