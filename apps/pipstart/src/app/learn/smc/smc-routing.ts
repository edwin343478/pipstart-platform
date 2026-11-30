import "server-only";

import { createPathLevelRouting } from "../../../lib/path-level-routing";

// SMC-a: every SMC level uses the generic [level] route tree. While the path is hidden
// (PIPSTART_SMC_ENABLED off), the curriculum has no SMC path, so every resolver returns
// nothing and every route is not found.
export const smcRouting = createPathLevelRouting("smc");
