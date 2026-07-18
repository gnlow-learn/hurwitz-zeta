const BERNOULLI = [1, -1/2, 1/6, 0, -1/30, 0, 1/42, 0, -1/30, 0, 5/66]
const FACTORIALS = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880, 3628800]

export const hurwitzZeta =
(s: number, a: number, N = 1000, M = 5) => {
    let sSum = 0
    for (let k = 0; k < N; k++) sSum += (k + a) ** -s

    const integralTerm = (N + a) ** (1 - s) / (s - 1)
    let correction = 0.5 / ((N + a) ** s)

    let rising = s
    for (let k = 1; k <= M; k++) {
        if (k > 1) {
            rising *= (s + 2 * k - 3) * (s + 2 * k - 2)
        }
        correction += (BERNOULLI[2 * k] / FACTORIALS[2 * k]) * (rising / ((N + a) ** (s + 2 * k - 1)))
    }

    return sSum + integralTerm + correction
}
