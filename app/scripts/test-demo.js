// Tests for the guided walkthrough's state machine.
//
// Run with `npm run test:demo`, which compiles lib/demo.ts to .test-build first.
// No browser, no network, no chain: the reducer is pure, which is the reason it
// was written as a reducer.

const d = require("../.test-build/demo.js");

let passed = 0;
let failed = 0;

function check(name, cond, detail) {
  if (cond) {
    passed += 1;
    console.log(`  ok   ${name}`);
  } else {
    failed += 1;
    console.log(`  FAIL ${name}${detail ? ` (${detail})` : ""}`);
  }
}

function run(state, actions) {
  let s = state;
  let last = null;
  for (const a of actions) {
    last = d.reduce(s, a);
    s = last.state;
  }
  return { state: s, refused: last ? last.refused : undefined };
}

console.log("Initial state");
{
  const s = d.initialState();
  check("starts at the commit stage", s.stage === "commit");
  check("baseline capital is committed", d.committedEUR(s) === 1_200_000);
  check("nothing is allocated", d.allocatedEUR(s) === 0);
  check("two synthetic cases", s.cases.length === 2);
  check("no credentials", s.credentials.length === 0);
  check("no homes secured", d.securedHomes(s) === 0);
}

console.log("Commitment");
{
  const r = d.reduce(d.initialState(), { type: "commit", tickets: 100 });
  check("committed total rises by the amount", d.committedEUR(r.state) === 1_300_000);
  check("a commitment credential is issued", r.state.credentials.length === 1);
  check("it is of the commitment kind", r.state.credentials[0].kind === "commitment");
  check(
    "it carries no homes",
    r.state.credentials[0].homes === undefined && d.securedHomes(r.state) === 0,
  );
  const bad = d.reduce(d.initialState(), { type: "commit", tickets: 0 });
  check("a zero-ticket commitment is refused", Boolean(bad.refused));
  check("and changes nothing", d.committedEUR(bad.state) === 1_200_000);
}

console.log("Approval gate");
{
  // SYN-02 has an unmet stewardship condition.
  const r = run(d.initialState(), [
    { type: "commit", tickets: 100 },
    { type: "submit", caseId: "SYN-02" },
    { type: "approve", caseId: "SYN-02" },
  ]);
  check("approval is refused while a condition is unmet", Boolean(r.refused));
  check("the case stays submitted", r.state.cases.find((c) => c.id === "SYN-02").status === "submitted");
  check("the refusal names the condition", /stewardship/i.test(r.refused || ""));

  const direct = run(d.initialState(), [
    { type: "commit", tickets: 100 },
    { type: "allocate", caseId: "SYN-01" },
  ]);
  check("capital cannot be allocated without approval", Boolean(direct.refused));
  check("nothing was allocated", d.allocatedEUR(direct.state) === 0);
}

console.log("Balance conservation");
{
  // SYN-02 asks 2,500,000 against 1,300,000 committed, so it cannot be funded
  // even once its conditions are met.
  let s = d.initialState();
  s = d.reduce(s, { type: "commit", tickets: 100 }).state;
  s = d.reduce(s, { type: "submit", caseId: "SYN-02" }).state;
  // Force the unmet condition to met, to isolate the money check.
  s = {
    ...s,
    cases: s.cases.map((c) =>
      c.id === "SYN-02" ? { ...c, eligibility: c.eligibility.map((e) => ({ ...e, met: true })) } : c,
    ),
  };
  s = d.reduce(s, { type: "approve", caseId: "SYN-02" }).state;
  const r = d.reduce(s, { type: "allocate", caseId: "SYN-02" });
  check("an allocation beyond available capital is refused", Boolean(r.refused));
  check("the refusal states the gap", /gap of 1,200,000/.test(r.refused || ""));
  check("allocated stays zero", d.allocatedEUR(r.state) === 0);
  check("available equals committed while nothing is allocated", d.availableEUR(r.state) === d.committedEUR(r.state));
}

console.log("Verification gate");
{
  const r = run(d.initialState(), [
    { type: "commit", tickets: 100 },
    { type: "submit", caseId: "SYN-01" },
    { type: "approve", caseId: "SYN-01" },
    { type: "allocate", caseId: "SYN-01" },
    { type: "verify", caseId: "SYN-01" },
  ]);
  check("verification before closing is refused", Boolean(r.refused));
  check("the case is not verified", r.state.cases.find((c) => c.id === "SYN-01").verified === false);

  const early = d.reduce(r.state, { type: "issueOutcome", caseId: "SYN-01" });
  check("an outcome credential before verification is refused", Boolean(early.refused));
  check(
    "no outcome credential exists",
    early.state.credentials.filter((c) => c.kind === "outcome").length === 0,
  );
  check("no homes are counted as secured", d.securedHomes(early.state) === 0);
}

console.log("The happy path");
{
  const r = run(d.initialState(), [
    { type: "commit", tickets: 100 },
    { type: "submit", caseId: "SYN-01" },
    { type: "approve", caseId: "SYN-01" },
    { type: "allocate", caseId: "SYN-01" },
    { type: "close", caseId: "SYN-01" },
    { type: "verify", caseId: "SYN-01" },
    { type: "issueOutcome", caseId: "SYN-01" },
  ]);
  const c = r.state.cases.find((x) => x.id === "SYN-01");
  check("no step was refused", !r.refused);
  check("the case is verified", c.status === "verified" && c.verified === true);
  check("930,000 euros is allocated", d.allocatedEUR(r.state) === 930_000);
  check("available fell by the allocation", d.availableEUR(r.state) === 1_300_000 - 930_000);
  check("nine homes are secured", d.securedHomes(r.state) === 9);
  check("612 square metres are secured", d.securedSqm(r.state) === 612);
  const outcome = r.state.credentials.filter((x) => x.kind === "outcome");
  check("one outcome credential", outcome.length === 1);
  check("it names the case", outcome[0].caseId === "SYN-01");
  check("it carries the home count", outcome[0].homes === 9);
  check("it states what it excludes", /no ownership|any ownership/i.test(outcome[0].excludes));
  const again = d.reduce(r.state, { type: "issueOutcome", caseId: "SYN-01" });
  check("a second outcome credential is refused", Boolean(again.refused));
  check("still one outcome credential", again.state.credentials.filter((x) => x.kind === "outcome").length === 1);
}

console.log("Declined and expired paths");
{
  const declined = run(d.initialState(), [
    { type: "commit", tickets: 100 },
    { type: "submit", caseId: "SYN-01" },
    { type: "decline", caseId: "SYN-01", reason: "The assembly wants the resident agreements first." },
  ]);
  check("a declined case allocates nothing", d.allocatedEUR(declined.state) === 0);
  const afterDecline = d.reduce(declined.state, { type: "allocate", caseId: "SYN-01" });
  check("a declined case cannot be allocated to", Boolean(afterDecline.refused));
  const credentialAfterDecline = d.reduce(declined.state, { type: "issueOutcome", caseId: "SYN-01" });
  check("a declined case issues no outcome credential", Boolean(credentialAfterDecline.refused));

  const expired = run(d.initialState(), [
    { type: "commit", tickets: 100 },
    { type: "submit", caseId: "SYN-01" },
    { type: "approve", caseId: "SYN-01" },
    { type: "allocate", caseId: "SYN-01" },
    { type: "expire", caseId: "SYN-01" },
  ]);
  check("expiry releases the allocation", d.allocatedEUR(expired.state) === 0);
  check("available is whole again", d.availableEUR(expired.state) === d.committedEUR(expired.state));
  check("no homes secured on an expired case", d.securedHomes(expired.state) === 0);
}

console.log("Reset");
{
  const r = run(d.initialState(), [
    { type: "commit", tickets: 500 },
    { type: "submit", caseId: "SYN-01" },
    { type: "approve", caseId: "SYN-01" },
    { type: "allocate", caseId: "SYN-01" },
    { type: "reset" },
  ]);
  check("reset returns the opening state", JSON.stringify(r.state) === JSON.stringify(d.initialState()));
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
