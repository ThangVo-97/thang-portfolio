/** Renders copy where `*words*` are the accented part of a heading, e.g. "Selected *work*". */
export function Accent({ text }: { text: string }) {
  return text.split(/\*(.+?)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part));
}
