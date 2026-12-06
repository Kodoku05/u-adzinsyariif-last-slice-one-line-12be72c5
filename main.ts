import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "I'm the last pizza slice. Six people said 'you take it' and shut the lid. Cause of death: unanimous consent.";

try {
  const count = [...line].length;
  if (count < 1 || count > 140 || /[\r\n]/u.test(line) || !line.trim()) {
    throw new Error('Entry must be one nonblank line of 1–140 code points');
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write entry.txt: ${message}`);
  process.exitCode = 1;
}
