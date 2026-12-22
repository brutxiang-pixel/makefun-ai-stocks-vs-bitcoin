import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "Bitcoin will outperform AI stocks over the next 12 months, because AI must now earn its valuation every quarter, while Bitcoin only needs liquidity to return.";

const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
