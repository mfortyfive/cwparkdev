// A short, stable, git-style hash (7 hex characters) for a string, so each job in the
// experience timeline gets a commit id that doesn't change between builds.
export function shortHash(text: string): string {
  let hash = 0x811c9dc5 // FNV-1a
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193)
  }
  return (hash >>> 0).toString(16).padStart(8, '0').slice(0, 7)
}
