import { hurwitzZeta } from "./mod.ts"

import { assert, assertAlmostEquals } from "https://esm.sh/jsr/@std/assert@1.0.19"

Deno.test("zeta", () => {
    assertAlmostEquals(
        hurwitzZeta(2, 1),
        Math.PI**2/6,
    )
    assertAlmostEquals(
        hurwitzZeta(2, 0.5),
        (2**2-1)*(Math.PI**2/6),
    )
    assert(hurwitzZeta(3, 2) > 0)
})
