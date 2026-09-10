/**
 * Prints the Skills block in resume format, straight from the same data the
 * website renders. Run `npm run skills` and paste the output into the resume
 * so the two can never drift apart.
 *
 * Uses Node's built-in TypeScript type stripping (Node 22.6+), so profile.ts
 * is imported directly with no build step.
 */
import { skills } from "../src/content/profile.ts";

const BULLET = "•\t";

for (const group of skills) {
  console.log(`${BULLET}${group.label}: ${group.items.join(", ")}`);
}
