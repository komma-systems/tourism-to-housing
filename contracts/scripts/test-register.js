// Tests for SubscriptionRegister: ticket arithmetic, the certificate, the
// non-transferability, and what a subscription can claim to have funded.
// Run with: npm run test:register
const fs = require("fs");
const path = require("path");
const { ethers } = require("ethers");
const ganache = require("ganache");

const BUILD = path.join(__dirname, "..", "build");
const art = (n) => JSON.parse(fs.readFileSync(path.join(BUILD, `${n}.json`), "utf8"));

let passed = 0,
  failed = 0;
function ok(cond, msg) {
  cond ? (passed++, console.log("  ✓", msg)) : (failed++, console.log("  ✗", msg));
}
async function reverts(p, msg) {
  try {
    await p;
    failed++;
    console.log("  ✗", msg, "(did not revert)");
  } catch {
    passed++;
    console.log("  ✓", msg);
  }
}
async function deploy(signer, name, args = []) {
  const { abi, bytecode } = art(name);
  const c = await new ethers.ContractFactory(abi, bytecode, signer).deploy(...args);
  await c.waitForDeployment();
  return c;
}

const EURC = (n) => ethers.parseUnits(String(n), 6);
const TICKET = EURC(1000);
const COUPON_BPS = 275;
const YEAR = 365 * 24 * 60 * 60;
const TERM = 5 * YEAR;

async function main() {
  const provider = new ethers.BrowserProvider(
    ganache.provider({ logging: { quiet: true }, wallet: { deterministic: true } })
  );
  const gov = await provider.getSigner(0);
  const hotel = await provider.getSigner(1);
  const guesthouse = await provider.getSigner(2);
  const govAddr = await gov.getAddress();
  const hotelAddr = await hotel.getAddress();
  const guesthouseAddr = await guesthouse.getAddress();

  console.log("\nSubscriptionRegister");

  const eurc = await deploy(gov, "MockEURC");
  const certificate = await deploy(gov, "ImpactCertificate", [govAddr]);
  const registry = await deploy(gov, "HousingCommonsRegistry", [govAddr]);
  const proof = await deploy(gov, "ProofOfImpact", [await registry.getAddress()]);
  const pool = await deploy(gov, "TourismImpactPool", [
    await eurc.getAddress(),
    await certificate.getAddress(),
    await registry.getAddress(),
    await proof.getAddress(),
    govAddr,
    300,
  ]);
  const register = await deploy(gov, "SubscriptionRegister", [govAddr, await pool.getAddress()]);
  await (await certificate.setMinter(await pool.getAddress(), true)).wait();

  // Fund the two operators.
  await (await eurc.mint(hotelAddr, EURC(500_000))).wait();
  await (await eurc.mint(guesthouseAddr, EURC(60_000))).wait();

  console.log("\n  series");
  await (await register.openSeries("RETORN-2027-A", TICKET, COUPON_BPS, TERM)).wait();
  const s = await register.series(1);
  ok(s.ref === "RETORN-2027-A", "a series is opened with its reference");
  ok(s.ticketSize === TICKET, "the ticket is 1,000 EURC");
  ok(Number(s.couponBps) === COUPON_BPS, "the coupon is 275 basis points");
  ok(s.open === true, "the series is open");

  console.log("\n  subscribing");
  await (await eurc.connect(hotel).approve(await register.getAddress(), EURC(100_000))).wait();
  await (await register.connect(hotel).subscribe(1, 100)).wait();

  const sub = await register.subscriptions(1);
  ok(sub.operator === hotelAddr, "the certificate records the operator");
  ok(Number(sub.tickets) === 100, "100 tickets");
  ok(sub.principal === EURC(100_000), "100 tickets is 100,000 EURC");
  ok(Number(sub.couponBps) === COUPON_BPS, "the coupon is fixed on the certificate");
  ok(
    Number(sub.maturesAt) - Number(sub.subscribedAt) === TERM,
    "maturity is the subscription date plus the term"
  );
  ok((await register.ownerOf(1)) === hotelAddr, "the certificate is held by the operator");

  const poolShares = await pool.balanceOf(hotelAddr);
  ok(poolShares > 0n, "the pool shares go to the operator, so the register never holds the money");
  ok(
    (await eurc.balanceOf(await register.getAddress())) === 0n,
    "the register holds no EURC after a subscription"
  );
  ok((await eurc.balanceOf(await pool.getAddress())) === EURC(100_000), "the pool holds the subscription");

  const coupon = await register.couponOverTerm(1);
  ok(coupon === EURC(13_750), "2.75% on 100,000 over five years is 13,750 EURC");

  console.log("\n  a second, smaller subscription");
  await (await eurc.connect(guesthouse).approve(await register.getAddress(), EURC(25_000))).wait();
  await (await register.connect(guesthouse).subscribe(1, 25)).wait();
  const sub2 = await register.subscriptions(2);
  ok(sub2.principal === EURC(25_000), "25 tickets is 25,000 EURC");
  ok(
    Number(sub2.couponBps) === Number(sub.couponBps),
    "the small subscriber gets the same coupon as the large one"
  );

  console.log("\n  what a subscription funded");
  await (await register.recordDrawdown(7, EURC(80_000))).wait();
  const funded1 = await register.fundedCommonsOf(1);
  const funded2 = await register.fundedCommonsOf(2);
  ok(funded1.length === 1 && Number(funded1[0]) === 7, "a drawdown after the subscription counts");
  ok(funded2.length === 1, "and counts for the later subscriber too");

  console.log("\n  guards");
  await reverts(
    register.connect(hotel).recordDrawdown(8, EURC(1)),
    "an operator cannot record a drawdown"
  );
  await reverts(register.connect(hotel).subscribe(1, 0), "a subscription of zero tickets reverts");
  await reverts(
    register.connect(hotel).transferFrom(hotelAddr, guesthouseAddr, 1),
    "the certificate cannot be transferred"
  );
  await (await register.closeSeries(1)).wait();
  await reverts(register.connect(hotel).subscribe(1, 1), "a closed series takes no subscriptions");

  console.log(`\n  ${passed} passed, ${failed} failed\n`);
  process.exit(failed ? 1 : 0);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
