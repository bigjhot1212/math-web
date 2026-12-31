import katex from 'katex'

export function Tex({ value, display = false }: { value: string; display?: boolean }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(value, { displayMode: display, throwOnError: false, strict: 'ignore' }) }} />
}

/** Thai text with inline TeX between dollar signs. */
export function Line({ value }: { value: string }) {
  return <>{value.split('$').map((part, i) => i % 2 ? <Tex key={i} value={part} /> : part)}</>
}
