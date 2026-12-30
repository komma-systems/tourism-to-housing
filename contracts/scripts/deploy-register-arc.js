// Deploy SubscriptionRegister to Arc testnet against the pool already deployed
// in deployed.arc.json, open the first series, and write the address back.
//
//   node scripts/deploy-register-arc.js
//
// Needs DEPLOYER_PRIVATE_KEY in .env, the same key that owns the pool. Nothing
// else in the stack is redeployed, so the existing registry, certificate and
// proof-of-impact addresses stay as they are.
const fs = require("fs");
const path = require("path");
const { ethers } = require("ethers");
require("dotenv").config({ path: path.join(__dirname, "..", ".env") });

const ROOT = path.join(__dirname, "..");
const art = (name) => JSON.parse(fs.readFileSync(path.join(ROOT, "build", `${name}.json`), "utf8"));
const DEPLOYED = path.join(ROOT, "deployed.arc.json");

// Terms, mirroring app/lib/terms.ts. Change them here and there together.
const TICKET_EURC = 1_000;
const EURC_DECIMALS = 6;
const COUPON_BPS = 275;
const TERM_SECONDS = 5 * 365 * 24 * 60 * 60;
const SERIES_REF = "RETORN-2027-A";

async function main() {
  const deployed = JSON.parse(fs.readFileSync(DEPLOYED, "utf8"));
  const provider = new ethers.JsonRpcProvider(process.env.ARC_RPC_URL || "https://rpc.testnet.arc.io");
  const wallet = new ethers.Wallet(process.env.DEPLOYER_PRIVATE_KEY, provider);

  console.log("Deployer:", wallet.address);
  console.log("Balance :", ethers.formatEther(await provider.getBalance(wallet.address)), "USDC (gas)");
  console.log("Pool    :", deployed.pool);

  const { abi, bytecode } = art("SubscriptionRegister");
  const register = await new ethers.ContractFactory(abi, bytecode, wallet).deploy(
    wallet.address,
    deployed.pool
  );
  await register.waitForDeployment();
  const address = await register.getAddress();
  console.log("  SubscriptionRegister:", address);

  const ticketSize = ethers.parseUnits(String(TICKET_EURC), EURC_DECIMALS);
  console.log(`Opening series ${SERIES_REF}: ${TICKET_EURC} EURC tickets, ${COUPON_BPS} bps, 5 years`);
  await (await register.openSeries(SERIES_REF, ticketSize, COUPON_BPS, TERM_SECONDS)).wait();

  // The governor records drawdowns so certificates can show what they funded.
  await (await register.setRecorder(wallet.address, true)).wait();

  deployed.register = address;
  deployed.series = { ref: SERIES_REF, ticketEURC: TICKET_EURC, couponBps: COUPON_BPS, termYears: 5 };
  fs.writeFileSync(DEPLOYED, JSON.stringify(deployed, null, 2) + "\n");
  console.log("Written to deployed.arc.json");
  console.log("\nNext: put the address in app/lib/contracts.ts and switch app/lib/retorn.ts to the live adapter.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
