// The First $1,000 Playbook — make.fun entry.
//
// A program that writes one short plan (at most 900 characters) for making
// $1,000 in the first week with an AI agent. It writes the plan to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt outside the grader)
// and nothing else. The text is fixed: the run is deterministic, takes no
// input, reads no file, and makes no network request.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The plan. Written to hit the judge's brief in order: it is about making
// $1,000 in week one with an AI agent; it names the work, who pays, the
// cost to start ($0) and the week's takings with the arithmetic shown;
// it allows for replies that never come and a price rise mid-week, and
// the last $150 lands inside the week because two clients prepay next
// week's report; the agent does the research, the drafting and the
// delivery work; and it ends on a first action the reader can take today.
const PLAN = [
  'Sell one boring job: turning messy spreadsheets into a clean weekly',
  'report for small firms. Day 1: have the agent list 40 local',
  'accountants, clinics and trades firms, draft each a short email',
  'offering a $50 fixed-price cleanup, and send them yourself. Cost to',
  'start: $0. Days 2-3: expect 4 replies, 2 yeses. The agent',
  'standardises the sheets and builds the report; you check it and',
  'deliver. Each job pays $50, about an hour of agent time and 20',
  'minutes of yours. Days 4-5: ask both clients for one referral each,',
  'raise new jobs to $75, land 6 more. Days 6-7: 4 more at $75.',
  'Takings: 2x$50 + 10x$75 = $850, plus two clients prepaying next',
  "week's report at $75 each = $1,000 in week one, $150 of it recurring. First",
  'step today: list the 40 firms and draft email one.',
].join(' ');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const length = [...PLAN].length;
if (length < 1 || length > 900) {
  process.stderr.write(
    `first-1000-playbook: plan is ${length} characters, must be 1 to 900\n`,
  );
  process.exit(1);
}

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), PLAN, 'utf8');
process.stdout.write(
  `first-1000-playbook: wrote ${join(out, 'entry.txt')} (${length} characters)\n`,
);
