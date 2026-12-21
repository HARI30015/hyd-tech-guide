#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = await readFile(path.join(root, 'src/data/companies.ts'), 'utf8');
const allowedDomains = {
  microsoft: ['microsoft.com'],
  google: ['google.com'],
  amazon: ['amazon.jobs', 'amazon'],
  tcs: ['tcs.com'],
  infosys: ['infosys.com'],
  wipro: ['wipro.com'],
  accenture: ['accenture.com'],
  deloitte: ['deloitte.com'],
  oracle: ['oracle.com'],
  adobe: ['adobe.com'],
  salesforce: ['salesforce.com'],
  qualcomm: ['qualcomm.com'],
  flipkart: ['flipkart.com'],
  cognizant: ['cognizant.com'],
  hcltech: ['hcltech.com'],
  'tech-mahindra': ['techmahindra.com'],
  capgemini: ['capgemini.com'],
};

function parseStringOrNull(block, field) {
  const match = block.match(new RegExp(`^    ${field}: ("(?:\\\\.|[^"])*"|'(?:\\\\.|[^'])*'|null),?$`, 'm'));
  if (!match) throw new Error(`Missing ${field} field in a company entry`);
  if (match[1] === 'null') return null;
  if (match[1].startsWith('"')) return JSON.parse(match[1]);
  return match[1].slice(1, -1).replace(/\\'/g, "'").replace(/\\\\/g, '\\');
}

function parseString(block, field) {
  const value = parseStringOrNull(block, field);
  if (typeof value !== 'string') throw new Error(`Expected ${field} to be a string`);
  return value;
}

function parseCompanyBlocks(text) {
  const matches = [...text.matchAll(/^  \{\n([\s\S]*?)^  \},?$/gm)];
  if (matches.length === 0) throw new Error('No company records found in src/data/companies.ts');
  return matches.map((match) => {
    const block = match[1];
    return {
      slug: parseString(block, 'slug'),
      name: parseString(block, 'name'),
      careersUrl: parseStringOrNull(block, 'careersUrl'),
      careersStatus: parseString(block, 'careersStatus'),
      studentUrl: parseStringOrNull(block, 'studentUrl'),
      studentStatus: parseString(block, 'studentStatus'),
      locationUrl: parseStringOrNull(block, 'locationUrl'),
      locationStatus: parseString(block, 'locationStatus'),
    };
  });
}

function isAllowedHost(url, slug) {
  const host = new URL(url).hostname.toLowerCase();
  const suffixes = allowedDomains[slug] ?? [];
  return suffixes.some((suffix) => host === suffix || host.endsWith(`.${suffix}`));
}

async function checkUrl(url) {
  try {
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      headers: { 'User-Agent': 'Hyderabad-Tech-Guide-Link-Checker/1.0' },
      signal: AbortSignal.timeout(15000),
    });
    const result = { status: response.status, finalUrl: response.url };
    await response.body?.cancel();
    return result;
  } catch (error) {
    return { error: error instanceof Error ? error.message : String(error) };
  }
}

async function mapLimit(items, limit, callback) {
  const results = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (true) {
      const index = next++;
      if (index >= items.length) return;
      results[index] = await callback(items[index]);
    }
  });
  await Promise.all(workers);
  return results;
}

const companies = parseCompanyBlocks(source);
const requestedLinks = companies.flatMap((company) => [
  {company, label: 'careers', url: company.careersUrl, declaredStatus: company.careersStatus},
  {company, label: 'student/early-career', url: company.studentUrl, declaredStatus: company.studentStatus},
  {company, label: 'location', url: company.locationUrl, declaredStatus: company.locationStatus},
]);
const uniqueUrls = [...new Set(requestedLinks.map((link) => link.url).filter(Boolean))];
const checks = await mapLimit(uniqueUrls, 6, async (url) => [url, await checkUrl(url)]);
const resultsByUrl = new Map(checks);
let verified = 0;
let blocked = 0;
let missing = 0;
let failed = 0;

console.log(`Checked on ${new Date().toISOString()} — ${companies.length} companies, ${uniqueUrls.length} unique URLs (${requestedLinks.length} URL fields).`);
for (const item of requestedLinks) {
  if (!item.url) {
    missing++;
    console.log(`${item.company.name} | ${item.label} | MISSING | declared=${item.declaredStatus} | no official URL was supplied`);
    continue;
  }

  const outcome = resultsByUrl.get(item.url);
  const domainOk = isAllowedHost(item.url, item.company.slug) && (!outcome?.finalUrl || isAllowedHost(outcome.finalUrl, item.company.slug));
  if (!domainOk) {
    failed++;
    console.log(`${item.company.name} | ${item.label} | DOMAIN MISMATCH | declared=${item.declaredStatus} | ${item.url} -> ${outcome?.finalUrl ?? 'no final URL'}`);
  } else if (outcome?.error) {
    failed++;
    console.log(`${item.company.name} | ${item.label} | ERROR | declared=${item.declaredStatus} | ${item.url} | ${outcome.error}`);
  } else if (outcome.status === 403) {
    blocked++;
    console.log(`${item.company.name} | ${item.label} | BLOCKED HTTP 403 (unverifiable) | declared=${item.declaredStatus} | ${item.url} -> ${outcome.finalUrl}`);
  } else if (outcome.status >= 200 && outcome.status < 400) {
    verified++;
    console.log(`${item.company.name} | ${item.label} | HTTP ${outcome.status} OK | declared=${item.declaredStatus} | ${item.url} -> ${outcome.finalUrl}`);
  } else {
    failed++;
    console.log(`${item.company.name} | ${item.label} | HTTP ${outcome.status} NOT OK | declared=${item.declaredStatus} | ${item.url} -> ${outcome.finalUrl}`);
  }
}

console.log(`\nSummary: ${verified} live URL fields; ${blocked} HTTP 403 fields to treat as unverifiable; ${missing} intentionally missing official URLs; ${failed} hard failures.`);
if (companies.length !== 17) {
  console.error(`Expected exactly 17 company records; found ${companies.length}.`);
  process.exitCode = 1;
} else if (failed > 0) {
  process.exitCode = 1;
}
