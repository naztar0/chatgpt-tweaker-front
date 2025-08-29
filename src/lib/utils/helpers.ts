export const toParagraphs = (s: string) => {
  return s.split(/\r?\n\s*\n/).map(p => p.trim()).filter(Boolean)
}
