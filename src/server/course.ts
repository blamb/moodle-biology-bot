/**
 * Which course this deployment serves.
 *
 * One codebase serves several courses; each deployment picks one with the
 * COURSE env var (default "1592"). Per-course settings live in
 * `content/courses.json` (shared with the Python ingest scripts) and the
 * course's content lives under `content/<COURSE>/`.
 *
 * Each course runs as its own service with its own database, so nothing in the
 * schema carries a course id.
 */

import 'dotenv/config';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const CONTENT_ROOT = join(ROOT, 'content');

interface CourseConfig {
  /** Display code, e.g. "BIOL 1592". */
  code: string;
  textbook: { slug: string; label: string };
  /** Course-specific question-writing pitfalls, injected into the generator prompt. */
  pitfalls: string[];
}

const id = (process.env.COURSE ?? '').trim() || '1592';
const all = JSON.parse(readFileSync(join(CONTENT_ROOT, 'courses.json'), 'utf8')) as Record<
  string,
  CourseConfig
>;
const cfg = all[id];
if (!cfg) {
  throw new Error(
    `Unknown COURSE "${id}". Known courses: ${Object.keys(all).join(', ')} (see content/courses.json).`
  );
}

const contentDir = join(CONTENT_ROOT, id);
if (!existsSync(join(contentDir, 'units'))) {
  throw new Error(`No unit content for COURSE "${id}" at ${join(contentDir, 'units')}.`);
}

export const course = {
  id,
  code: cfg.code,
  textbookLabel: cfg.textbook.label,
  pitfalls: cfg.pitfalls,
  unitsDir: join(contentDir, 'units'),
  bankDir: join(contentDir, 'question-bank'),
} as const;
