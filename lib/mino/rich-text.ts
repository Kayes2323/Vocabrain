/** Inline pieces of Mino's replies: **bold**, *italic*, everything else plain text. */
export type InlinePart = { kind: 'text' | 'bold' | 'italic'; text: string };

// **bold** first, then *italic*. An italic must start with a non-space and may not contain `*`, so a list
// bullet ("* item") or a lone asterisk stays plain text.
const INLINE = /(\*\*[^*\n]+\*\*|\*[^*\s][^*\n]*\*)/g;

export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  for (const piece of text.split(INLINE)) {
    if (!piece) continue;
    if (piece.startsWith('**') && piece.endsWith('**') && piece.length > 4) parts.push({ kind: 'bold', text: piece.slice(2, -2) });
    else if (piece.startsWith('*') && piece.endsWith('*') && piece.length > 2) parts.push({ kind: 'italic', text: piece.slice(1, -1) });
    else parts.push({ kind: 'text', text: piece });
  }
  return parts;
}
