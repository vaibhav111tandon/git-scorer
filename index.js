#!/usr/bin/env node
import yargs from "yargs";
import { extractCommits } from "./git/extract.js";
import { getDiff } from "./git/diff.js";
import { filterDiff } from "./git/filter.js";
import { evaluateDiff } from "./ai/evaluator.js";
import { aggregateResults } from "./scoring/aggregate.js";
import { formatReport } from "./report/formatter.js";

const args = yargs(process.argv.slice(2))
    .option("repo", { type: "string", demandOption: true })
    .option("since", { type: "string", demandOption: true })
    .option("until", { type: "string", demandOption: true })
    .option("ai", { type: "string", default: "openai" })
    .parse();

process.chdir(args.repo);

const commits = extractCommits(args.since, args.until);
const results = [];

for (const commit of commits) {
    
    const SKIP_PATTERNS = [
        /^chore/i,
        /^bump/i,
        /^format/i,
        /^lint/i,
        /^merge/i
    ];

    if (SKIP_PATTERNS.some(r => r.test(commit.message))) {
        continue;
    }
    
    const rawDiff = getDiff(commit.hash);
    const cleanDiff = filterDiff(rawDiff);

    if (!cleanDiff) continue;
    const aiResult = await evaluateDiff(cleanDiff, args.ai);
    results.push({ ...commit, aiResult });
}

const report = aggregateResults(results);
const formatted = formatReport(report);

console.log(JSON.stringify(formatted, null, 2));
