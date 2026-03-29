'use client'

interface Props {
  content: string
  onChange: (content: string) => void
}

export default function SummaryForm({ content, onChange }: Props) {
  return (
    <textarea
      value={content}
      onChange={e => onChange(e.target.value)}
      rows={5}
      placeholder="Write a brief professional summary highlighting your key skills and experience…"
      className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
    />
  )
}
