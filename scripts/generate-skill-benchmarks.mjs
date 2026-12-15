import { readdir, readFile, mkdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";

const root = process.cwd();
const skillRoot = join(root, "skills");
const outDir = join(root, "qa", "generated");
const CASES_PER_SKILL = 50;
const skills = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.isFile() && entry.name === "SKILL.md") {
      const content = await readFile(path, "utf8");
      const frontmatter = content.split("---")[1] ?? "";
      const lines = frontmatter.split(/\r?\n/);
      const name = lines.find(line => line.startsWith("name:"))?.slice(5).trim();
      const description = lines.find(line => line.startsWith("description:"))?.slice(12).trim() ?? "";
      if (!name || !/^[a-z0-9-]+$/.test(name)) throw new Error("Missing valid skill name: " + relative(root, path));
      skills.push({ name, description, path: relative(root, path).replaceAll("\\", "/") });
    }
  }
}

const contexts = [
  "a personal learning project",
  "a small business with a limited budget",
  "a creator publishing to multiple platforms",
  "a production application with real users",
  "a school or community organization",
  "a multilingual Bangladesh-based audience",
  "a mobile-first workflow on modest hardware",
  "an inherited project with incomplete documentation",
  "a time-sensitive launch with a fixed deadline",
  "a recovery task after a failed previous attempt"
];
const taskTypes = [
  "Create a complete deliverable from a short brief.",
  "Audit an existing deliverable and produce a prioritized correction plan.",
  "Diagnose a reproducible failure and verify the proposed root cause.",
  "Compare at least two approaches and recommend one with explicit trade-offs.",
  "Turn an ambiguous request into acceptance criteria, then produce the artifact."
];
const constraints = [
  "Keep dependencies minimal and free-first; disclose any unavoidable cost.",
  "Include accessibility, privacy, and security considerations where relevant.",
  "Preserve existing behavior and avoid destructive changes.",
  "Include edge cases, failure states, and a rollback or recovery path.",
  "Make the result maintainable and explain how another person can verify it."
];
const acceptance = [
  "Inputs, assumptions, and scope are explicit.",
  "The output follows this skill's documented output contract.",
  "The requested artifact or a concrete reproducible plan is provided.",
  "Risks, edge cases, and limitations are disclosed.",
  "Verification steps are measurable; no unperformed test is claimed."
];

const skillChecks = {
  "web/creative-direction": ["Translate the brief into a coherent visual concept and reference rationale.", "Keep art direction consistent across every deliverable and state what must not change."],
  "web/ux-structure": ["Map user goals to information architecture and clear navigation.", "Verify hierarchy, task flow, empty states, and error states."],
  "web/frontend-design": ["Specify responsive visual composition, typography, spacing, and component states.", "Check semantic markup, implementation feasibility, and visual consistency."],
  "web/responsive-layout": ["Define breakpoints from content constraints rather than device labels.", "Verify overflow, touch targets, and layout behavior at narrow and wide widths."],
  "web/design-system-implementation": ["Map design tokens and component variants to reusable implementation.", "Verify token consistency, theming, and documented component states."],
  "web/typography": ["Define type scale, font roles, line lengths, and hierarchy.", "Check readability, fallback fonts, and multilingual text behavior."],
  "web/motion-design": ["Define motion purpose, timing, easing, and state transitions.", "Respect reduced-motion preferences and avoid motion that blocks comprehension."],
  "web/scroll-choreography": ["Define scroll-triggered states and continuous narrative progression.", "Verify sticky behavior, reduced motion, and mobile scroll performance."],
  "web/micro-interactions": ["Specify trigger, feedback, duration, and completion state for each interaction.", "Verify keyboard, touch, loading, success, and failure feedback."],
  "web/3d-web": ["Define scene, camera, lighting, materials, and interaction constraints.", "Check performance budgets, fallbacks, and reduced-motion behavior."],
  "web/accessibility": ["Check semantic structure, keyboard operation, focus order, and accessible names.", "Verify contrast, status announcements, and WCAG-relevant failure cases."],
  "web/browser-qa": ["Define reproducible browser steps and expected observable results.", "Cover viewport differences, console/network failures, and regression evidence."],
  "video/creative-brief": ["Define audience, message, platform, duration, tone, and deliverable specs.", "Make the brief measurable with explicit creative constraints and success criteria."],
  "video/creative-strategy": ["Connect audience insight, hook, narrative arc, and distribution strategy.", "Explain creative trade-offs and platform-specific adaptations."],
  "video/script-storyboard": ["Align narration, visuals, shot sequence, and timing.", "Check continuity, pacing, scene transitions, and production feasibility."],
  "video/source-rights": ["Identify source ownership, license scope, attribution, and permitted uses.", "Flag unresolved rights and avoid treating availability as permission."],
  "video/ffmpeg": ["Specify reproducible FFmpeg inputs, filters, codecs, and output parameters.", "Verify stream metadata, duration, dimensions, audio sync, and decode success."],
  "video/remotion": ["Define deterministic composition, frame timing, props, and render settings.", "Verify runtime/package compatibility and licensing before claiming executable readiness."],
  "video/moviepy": ["Specify clip operations, timing, audio handling, and export settings.", "Verify output metadata, frame integrity, and resource cleanup."],
  "video/editing-pipeline": ["Define source ingest, clip selection, timeline, captions, audio, and export stages.", "Make every stage resumable with explicit intermediate artifacts and failure handling."],
  "video/captions-audio": ["Verify transcript accuracy, caption timing, language/script support, and speaker clarity.", "Check clipping, loudness, sync, and require human listening where intelligibility is material."],
  "video/voiceover": ["Specify voice, language, delivery, pacing, and pronunciation guidance.", "Check script alignment, audio quality, consent, and usage rights."],
  "video/platform-export": ["Match aspect ratio, resolution, frame rate, codec, and bitrate to the target platform.", "Verify export metadata, safe areas, file size, and playback."],
  "video/render-qa": ["Probe codec, dimensions, frame rate, duration, and audio streams.", "Verify decode/playback, sync, black frames, and artifact integrity."],
  "engineering/requirements": ["Convert user goals into testable functional and non-functional requirements.", "Record assumptions, exclusions, priorities, and acceptance criteria."],
  "engineering/architecture": ["Define components, boundaries, data flows, and failure domains.", "Explain scalability, security, operational cost, and migration trade-offs."],
  "engineering/frontend-implementation": ["Implement accessible, responsive UI states from the defined contract.", "Verify loading, empty, error, success, and keyboard/touch behavior."],
  "engineering/backend-api": ["Specify routes, schemas, validation, auth, and consistent error responses.", "Cover idempotency, rate limits, observability, and negative tests."],
  "engineering/database-design": ["Define entities, keys, constraints, indexes, and migration strategy.", "Check data integrity, query patterns, access control, and rollback."],
  "engineering/authentication": ["Define identity, session lifecycle, callback validation, and token storage.", "Check authorization boundaries, CSRF/state, refresh, revocation, and failure recovery."],
  "engineering/api-integration": ["Validate external API contracts, authentication, retries, and rate limits.", "Use safe fixtures or mocks and distinguish simulated tests from live integration."],
  "engineering/tdd": ["Write a failing test that expresses the expected behavior before implementation.", "Demonstrate red-green-refactor with regression and edge-case coverage."],
  "engineering/debugging": ["Reproduce the failure and isolate a falsifiable root cause.", "Verify the fix with a regression test and report remaining uncertainty."],
  "engineering/code-review": ["Identify correctness, security, reliability, and maintainability risks with locations.", "Prioritize findings by severity and provide actionable fixes."],
  "engineering/security-review": ["Threat-model trust boundaries, inputs, secrets, and authorization.", "Check SSRF, injection, access control, data exposure, and mitigation evidence."],
  "engineering/cicd-deployment": ["Define deterministic build, test, deploy, and rollback stages.", "Verify secrets handling, environment parity, artifact provenance, and health checks."],
  "engineering/fullstack": ["Trace a user workflow across UI, API, persistence, and authentication.", "Verify contracts and error handling end-to-end with reproducible evidence."],
  "design/brand-discovery": ["Extract audience, positioning, differentiation, personality, and proof points.", "Translate discovery into a usable brand direction and decision rationale."],
  "design/color-system": ["Define semantic color roles, scales, and light/dark mappings.", "Verify contrast and states across backgrounds and components."],
  "design/palette-generation": ["Generate a balanced palette with primary, secondary, neutral, and accent roles.", "Explain harmony choices and test accessibility for text and controls."],
  "design/contrast": ["Calculate contrast ratios for text, icons, borders, and states.", "Compare results with applicable WCAG thresholds and propose compliant alternatives."],
  "design/theme-system": ["Define theme tokens and consistent component mappings.", "Verify theme switching, contrast, and fallback behavior."],
  "design/typography-system": ["Build a type scale with roles, weights, line heights, and responsive rules.", "Check hierarchy, readability, and language/font fallback behavior."],
  "design/spacing-layout": ["Define spacing scale, grid, alignment, and responsive constraints.", "Verify consistency, density, and content-driven breakpoints."],
  "design/component-tokens": ["Define reusable component tokens and semantic aliases.", "Show how tokens cover variants, states, and theme overrides."],
  "design/gradients-surfaces": ["Specify gradient stops, direction, layering, and surface hierarchy.", "Check text legibility, visual noise, and rendering consistency."],
  "design/visual-hierarchy": ["Establish priority through scale, contrast, spacing, and grouping.", "Verify the primary action and reading path are immediately clear."],
  "design/visual-audit": ["Audit alignment, spacing, typography, contrast, and component consistency.", "Rank defects by user impact and provide verifiable corrections."],
  "design/design-handoff": ["Deliver dimensions, tokens, states, assets, and implementation notes.", "Resolve ambiguities and define developer acceptance checks."],
  "knowledge/capture-ingestion": ["Define capture sources, normalization, deduplication, and provenance.", "Preserve source links and handle malformed or partial inputs."],
  "knowledge/markdown-authoring": ["Produce a structured Markdown document with useful headings and links.", "Check portable syntax, readability, and metadata consistency."],
  "knowledge/metadata-taxonomy": ["Define controlled vocabulary, required properties, and naming rules.", "Check discoverability, ambiguity, and migration of existing metadata."],
  "knowledge/knowledge-graph": ["Model entities and typed relationships with provenance.", "Check orphan nodes, duplicate concepts, and useful query paths."],
  "knowledge/canvas-mapping": ["Map concepts and relationships into a legible spatial canvas.", "Use consistent grouping, link direction, and a clear visual legend."],
  "knowledge/bases-views": ["Define typed properties, filters, sorting, and useful saved views.", "Verify view logic against representative records and empty states."],
  "knowledge/semantic-retrieval": ["Design queries, chunking, ranking, and relevance evaluation.", "Preserve source attribution and test false positives and missed results."],
  "knowledge/research-synthesis": ["Separate source facts, inference, disagreement, and unknowns.", "Cite claims and produce a traceable synthesis with limitations."],
  "knowledge/memory-governance": ["Define what may be retained, purpose, provenance, and expiry.", "Respect user control, sensitive-data boundaries, and deletion workflows."],
  "knowledge/project-operations": ["Define owners, milestones, dependencies, risks, and decision records.", "Keep status auditable and provide next actions with completion criteria."],
  "knowledge/vault-hygiene": ["Detect duplicate, orphaned, stale, and malformed notes or links.", "Propose safe cleanup with backups and no destructive unreviewed changes."],
  "knowledge/knowledge-management": ["Connect capture, organization, retrieval, review, and lifecycle.", "Measure findability and keep maintenance overhead sustainable."],
  "shared/research": ["Use relevant primary sources and record publication dates.", "Distinguish verified facts from estimates and reconcile conflicting evidence."],
  "shared/task-planning": ["Break the goal into ordered tasks, dependencies, and checkpoints.", "Define completion criteria, risks, and a resumable next step."],
  "shared/documentation": ["Document purpose, setup, usage, configuration, and troubleshooting.", "Verify instructions against actual repository behavior and keep examples current."],
  "shared/independent-review": ["Evaluate output against explicit criteria without relying on the creator's self-rating.", "Record reviewer identity, findings, evidence, and pass/fail rationale."],
  "shared/release-qa": ["Verify release scope, build artifacts, smoke tests, and critical workflows.", "Check rollback readiness, known issues, and release evidence."],
  "shared/cost-license-audit": ["Identify recurring costs, quotas, license terms, and commercial-use restrictions.", "Separate free tiers from trial credits and flag unverified terms."]
};

await walk(skillRoot);
skills.sort((a, b) => a.name.localeCompare(b.name));
if (skills.length !== 67) throw new Error("Expected 67 skills, found " + skills.length);
if (new Set(skills.map(skill => skill.name)).size !== skills.length) throw new Error("Duplicate skill names found");

const cases = [];
for (const skill of skills) {
  for (let i = 0; i < CASES_PER_SKILL; i++) {
    const level = i < 15 ? "foundation" : i < 35 ? "applied" : "advanced";
    const context = contexts[i % contexts.length];
    const taskType = taskTypes[Math.floor(i / contexts.length)];
    const constraint = constraints[(i * 3 + Math.floor(i / 5)) % constraints.length];
    const skillPath = skill.path.replace(/^skills\//, "").replace(/\/SKILL\.md$/, "");
    const specificChecks = skillChecks[skillPath];
    if (!specificChecks) throw new Error("Missing skill-specific acceptance checks: " + skillPath);
    cases.push({
      id: skill.name + "-" + String(i + 1).padStart(2, "0"),
      skill: skill.name,
      skill_path: skillPath,
      skill_file_path: skill.path,
      description: skill.description,
      attempt: i + 1,
      level,
      context,
      skill_focus: skill.description,
      skill_specific_checks: specificChecks,
      task: "Apply this capability: " + skill.description + " For the " + skill.name + " skill, in the context of " + context + ": " + taskType + " " + constraint + " Use a concrete input/example relevant to the capability, produce the requested artifact, and define measurable acceptance checks. Skill-specific checks: " + specificChecks.join(" ") + " This is challenge " + (i + 1) + " of " + CASES_PER_SKILL + ".",
      acceptance_criteria: [...acceptance, ...specificChecks],
      execution_status: "NOT_RUN",
      evidence: null
    });
  }
}

await mkdir(outDir, { recursive: true });
const uniqueTaskCount = new Set(cases.map(item => item.task)).size;
if (uniqueTaskCount !== cases.length) throw new Error("Challenge tasks are not unique");
const levelCounts = Object.fromEntries(["foundation", "applied", "advanced"].map(level => [level, cases.filter(item => item.level === level).length]));
const manifest = {
  title: "Super Brain Skill Benchmark Challenge Pack",
  generated_at: new Date().toISOString(),
  skill_count: skills.length,
  cases_per_skill: CASES_PER_SKILL,
  total_cases: cases.length,
  unique_task_count: uniqueTaskCount,
  level_counts: levelCounts,
  important_note: "These are distinct challenge specifications, not completed practice runs. Every case begins NOT_RUN and needs execution evidence before it can pass.",
  skills: skills.map(skill => ({ name: skill.name, skill_path: skill.path.startsWith("skills/") ? skill.path.slice(7).replace("/SKILL.md", "") : skill.path, skill_file_path: skill.path, case_count: CASES_PER_SKILL })),
  cases
};
await writeFile(join(outDir, "skill-challenges.json"), JSON.stringify(manifest, null, 2) + "\n");
await writeFile(join(outDir, "README.md"), [
  "# Generated Skill Challenge Pack",
  "",
  "- Skills: " + skills.length,
  "- Distinct challenge specifications per skill: " + CASES_PER_SKILL,
  "- Total challenge specifications: " + cases.length,
  "- Unique task prompts: " + uniqueTaskCount,
  "- Levels: foundation " + levelCounts.foundation + ", applied " + levelCounts.applied + ", advanced " + levelCounts.advanced,
  "- Every prompt includes the skill capability description to improve domain relevance.",
  "- Initial execution status: NOT_RUN for every case.",
  "",
  "These are test specifications, not evidence of practice or mastery. Record agent/model, date, input, output artifact, checks, and evidence for every execution.",
  ""
].join("\n"));
console.log("Generated " + cases.length + " distinct challenge specifications across " + skills.length + " skills. All execution statuses remain NOT_RUN.");
