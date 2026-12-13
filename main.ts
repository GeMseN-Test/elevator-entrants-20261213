// Elevator Entrants — meta entry for the daily "bring the most people" board.
// This program does one small, auditable job: it reads the BOUNTY.json that
// ships beside it, checks every listed bounty URL is well formed, and then
// writes a normalized copy to the output directory the runner provides.

const fs = require("node:fs");
const path = require("node:path");

const BOUNTY_URL_PATTERN = /^https:\/\/make\.fun\/bounty\/[A-Za-z0-9][A-Za-z0-9._~-]*$/;

function fail(message: string): never {
  console.error(`elevator-entrants: error: ${message}`);
  process.exit(1);
}

function sourceDirectory(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return path.resolve(fromEnv);
  }
  return __dirname;
}

function outputDirectory(): string {
  const candidates = [process.env.MAKEFUN_OUTPUT_DIR, process.env.OUTPUT_DIR];
  for (const candidate of candidates) {
    if (candidate && candidate.trim().length > 0) {
      return path.resolve(candidate);
    }
  }
  return "/output";
}

function readBountyFile(directory: string): unknown {
  const filePath = path.join(directory, "BOUNTY.json");
  let raw: string;
  try {
    raw = fs.readFileSync(filePath, "utf8");
  } catch (err) {
    fail(`could not read BOUNTY.json at ${filePath}: ${(err as Error).message}`);
  }
  try {
    return JSON.parse(raw as string);
  } catch (err) {
    fail(`BOUNTY.json is not valid JSON: ${(err as Error).message}`);
  }
}

function validateBounties(parsed: unknown): string[] {
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    fail("BOUNTY.json must contain a JSON object");
  }
  const bounties = (parsed as Record<string, unknown>).bounties;
  if (!Array.isArray(bounties)) {
    fail('BOUNTY.json must have a "bounties" array');
  }
  if (bounties.length < 1 || bounties.length > 100) {
    fail(`"bounties" must list between 1 and 100 bounties, got ${bounties.length}`);
  }
  const seen = new Set<string>();
  const cleaned: string[] = [];
  for (const entry of bounties) {
    if (typeof entry !== "string") {
      fail("every entry in \"bounties\" must be a string URL");
    }
    const url = entry.trim();
    if (url !== entry) {
      fail(`bounty URL must not have surrounding whitespace: ${JSON.stringify(entry)}`);
    }
    if (url.includes("?") || url.includes("#")) {
      fail(`bounty URL must not carry a query string or fragment: ${url}`);
    }
    if (!BOUNTY_URL_PATTERN.test(url)) {
      fail(`bounty URL must look like https://make.fun/bounty/<slug>: ${url}`);
    }
    if (seen.has(url)) {
      fail(`duplicate bounty URL: ${url}`);
    }
    seen.add(url);
    cleaned.push(url);
  }
  return cleaned;
}

function main(): void {
  const bounties = validateBounties(readBountyFile(sourceDirectory()));
  const outDir = outputDirectory();
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "BOUNTY.json");
  const payload = JSON.stringify({ bounties }, null, 2) + "\n";
  fs.writeFileSync(outPath, payload, { encoding: "utf8", mode: 0o644 });
  fs.chmodSync(outPath, 0o644);
  for (const bounty of bounties) {
    console.log(`elevator-entrants: bounty ${bounty}`);
  }
  console.log(`elevator-entrants: wrote ${bounties.length} bounty URL(s) to ${outPath}`);
}

main();
