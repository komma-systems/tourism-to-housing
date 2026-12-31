// Checks that the published schemas compile and that the rules which matter
// actually bite: an outcome credential cannot exist without a case, a home count
// and a verification; a commitment credential cannot carry a home count.
//
// Run with `npm run test:schemas`.

const fs = require("fs");
const path = require("path");
const Ajv = require("ajv/dist/2020");
const addFormats = require("ajv-formats");

const dir = path.join(__dirname, "..", "public", "schemas");
const ajv = new Ajv({ strict: false, allErrors: true });
addFormats(ajv);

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

const credentialSchema = JSON.parse(
  fs.readFileSync(path.join(dir, "credential-0.1.schema.json"), "utf8"),
);
const caseSchema = JSON.parse(
  fs.readFileSync(path.join(dir, "acquisition-case-0.1.schema.json"), "utf8"),
);

const validateCredential = ajv.compile(credentialSchema);
const validateCase = ajv.compile(caseSchema);

console.log("Credential schema");
{
  const example = JSON.parse(
    fs.readFileSync(path.join(dir, "example-outcome-credential.json"), "utf8"),
  );
  check("the published example validates", validateCredential(example), JSON.stringify(validateCredential.errors));

  const noVerification = { ...example };
  delete noVerification.verification;
  check("an outcome credential without a verification is rejected", !validateCredential(noVerification));

  const noCase = { ...example };
  delete noCase.caseId;
  check("an outcome credential without a case is rejected", !validateCredential(noCase));

  const commitment = {
    id: "RETORN-COM-1",
    kind: "commitment",
    holder: "Hotel Exemple, a fictional operator",
    issuedOn: "2027-05-18",
    amountMinor: 10000000,
    currency: "EUR",
    attests: "that this operator committed the stated amount for the stated period",
    excludes: "any claim that homes have been acquired",
    environment: "local-simulation",
  };
  check("a commitment credential validates", validateCredential(commitment), JSON.stringify(validateCredential.errors));
  check(
    "a commitment credential claiming homes is rejected",
    !validateCredential({ ...commitment, homes: 9 }),
  );
  check(
    "an unknown environment is rejected",
    !validateCredential({ ...commitment, environment: "mainnet-production" }),
  );
}

console.log("Acquisition case schema");
{
  const c = {
    id: "SYN-01",
    jurisdiction: "ES-CT",
    locality: "Sants, Barcelona",
    homes: 9,
    floorAreaSqm: 612,
    currency: "EUR",
    priceMinor: 145000000,
    ownFundsMinor: 52000000,
    requestMinor: 93000000,
    windowClosesOn: "2027-06-28",
    eligibility: [{ id: "tenure", label: "Stewardship recorded on the title", met: true }],
    status: "submitted",
  };
  check("a well-formed case validates", validateCase(c), JSON.stringify(validateCase.errors));
  check("a case with no eligibility list is rejected", !validateCase({ ...c, eligibility: [] }));
  check("an unknown status is rejected", !validateCase({ ...c, status: "nearly" }));
  check(
    "a street address is rejected as an unknown property",
    !validateCase({ ...c, street: "Carrer Example 1" }),
  );
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
