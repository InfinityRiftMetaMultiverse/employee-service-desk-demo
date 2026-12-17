// Employee service desk in Microsoft Teams
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "Employee service desk in Microsoft Teams",
  technology: "Copilot Studio",
  steps: [
    "Teams message",
    "Find the request",
    "Check the rule",
    "Run the flow",
    "Approve if needed",
    "Reply",
  ],
  setting: {
    label: "Equipment needs a manager above",
    min: 50,
    max: 1000,
    step: 50,
    value: 200,
    unit: " dollars",
  },
};

const samples = [
  { id: "S-601", in: "Two days off next week (9 days left)", d: 2, left: 9 },
  { id: "S-602", in: "Six days off in March (4 days left)", d: 6, left: 4 },
  { id: "S-603", in: "New keyboard, $80", p: 80 },
  { id: "S-604", in: "New laptop, $1,400", p: 1400 },
  { id: "S-605", in: '"Reset my coworker\'s sign-in for me"', sec: 1 },
];

const decide = (r, k) =>
  r.sec
    ? stop("Request refused, IT notified", "Nobody can reset another person's access")
    : r.p
      ? r.p <= k
        ? done("Order placed", money(r.p) + " is within the " + money(k) + " limit")
        : review(
            "Approval card sent to the manager",
            money(r.p) + " is over the " + money(k) + " limit",
          )
      : r.d <= r.left
        ? done("Calendar updated, manager told", r.left - r.d + " days left after this")
        : review("Sent to HR", "Asks for " + r.d + " days with " + r.left + " left");

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
