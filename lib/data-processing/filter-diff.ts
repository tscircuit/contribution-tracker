function extractDiffFilename(section: string): string {
  const header = section.split(/\r?\n/, 1)[0]
  const quotedMatch = header.match(/^diff --git "a\/.+?" "b\/(.+?)"$/)
  if (quotedMatch) return quotedMatch[1]

  const unquotedMatch = header.match(/^diff --git a\/.+? b\/(.+)$/)
  if (unquotedMatch) return unquotedMatch[1]

  return header.split(" ")[3]?.replace(/^b\//, "") ?? ""
}

export function filterDiff(diff: string): string {
  if (!diff || typeof diff !== "string") return "No diff available"
  const sections = diff
    .split(/(?=^diff --git )/m)
    .filter((section) => section.startsWith("diff --git "))
  const artifacts: string[] = []
  const tests: string[] = []
  const implementation: string[] = []
  const fixtures: string[] = []
  for (const section of sections) {
    const filename = extractDiffFilename(section)
    if (
      /\.lockb?$|(^|\/)(package-lock\.json|yarn\.lock|pnpm-lock\.yaml)$/.test(
        filename,
      )
    )
      continue
    if (/\.(svg|png|jpe?g|webp)$/i.test(filename)) {
      artifacts.push(
        `[Visual artifact changed: ${filename}; content omitted. A path alone is not proof of regression coverage.]`,
      )
    } else if (
      /\.(test|spec|pw)\.[jt]sx?$/.test(filename) ||
      /(^|\/)(tests?|playwright|bun-tests)\/.*\.[jt]sx?$/.test(filename)
    ) {
      tests.push(section)
    } else if (
      section.length > 4000 &&
      /(^|\/)(fixtures?|assets|repros?)\/|\.json$/.test(filename)
    ) {
      fixtures.push(
        section.slice(0, 4000) +
          `\n[Large fixture ${filename} excerpt shortened; refer to its test assertions for the regression.]\n`,
      )
    } else {
      implementation.push(section)
    }
  }
  // Make the test assertions and snapshot paths visible before large data dumps
  // can exhaust the evaluator's normal prompt limit.
  return (
    [...artifacts, ...tests, ...implementation, ...fixtures]
      .join("\n")
      .trim() || "Changes only in lock files or no diff available"
  )
}
