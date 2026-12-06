import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line = "I'm the last pizza slice. Six people said 'you take it' and shut the lid. Cause of death: unanimous consent.";

function validateLine(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 140 || /[\r\n]/u.test(text) || !text.trim() || text !== text.trim()) {
    throw new Error('Entry must contain 1–140 Unicode code points on one nonblank line without surrounding whitespace.');
  }
}

try {
  validateLine(line);
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(join(outputDirectory, 'entry.txt'), line, 'utf8');
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Failed to write pizza entry: ${message}`);
  process.exitCode = 1;
}
