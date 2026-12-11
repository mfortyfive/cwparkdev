type TagsProps = Readonly<{
  label: string
  items: string[]
}>

// A row of small boxed labels, used for job skills and project technologies.
export function Tags({ label, items }: TagsProps) {
  return (
    <ul className="tags" aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
