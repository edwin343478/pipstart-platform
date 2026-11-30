// SMC-a: the Smart Money Concepts path stays hidden from learners until every level is written
// (owner decision, 2026-11-30). Off (default): no SMC route, link, sitemap entry, curriculum
// entry, lesson or quiz reaches a public page, whether the site reads code or the store.
// Staff can still write SMC content in the editorial store. On: PIPSTART_SMC_ENABLED=true.
type Env = Record<string, string | undefined>;

export function smcEnabled(env: Env = process.env): boolean {
  return env.PIPSTART_SMC_ENABLED === "true";
}

/** Whether content of this learning path may reach public pages. */
export function learningPathVisible(
  learningPath: string | null,
  env: Env = process.env,
): boolean {
  return learningPath !== "smc" || smcEnabled(env);
}

/** Store rows without hidden-path content; quiz versions follow their quiz item. */
export function visibleStoreRows<T extends { learningPath: string | null }>(
  rows: readonly T[],
  env: Env = process.env,
): T[] {
  return rows.filter((row) => learningPathVisible(row.learningPath, env));
}

export function hiddenStoreIds(
  rows: readonly { id: string; learningPath: string | null }[],
  env: Env = process.env,
): Set<string> {
  return new Set(
    rows
      .filter((row) => !learningPathVisible(row.learningPath, env))
      .map((row) => row.id),
  );
}
