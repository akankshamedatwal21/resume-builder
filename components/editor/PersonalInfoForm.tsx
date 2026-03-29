'use client'

import type { PersonalInfo } from '@/types/resume'

interface Props {
  info: PersonalInfo
  onChange: (info: PersonalInfo) => void
}

const fields: { key: keyof PersonalInfo; label: string; placeholder: string; type?: string }[] = [
  { key: 'full_name', label: 'Full Name', placeholder: 'Jane Smith' },
  { key: 'summary_headline', label: 'Headline', placeholder: 'Senior Software Engineer' },
  { key: 'email', label: 'Email', placeholder: 'jane@example.com', type: 'email' },
  { key: 'phone', label: 'Phone', placeholder: '+1 (555) 000-0000', type: 'tel' },
  { key: 'location', label: 'Location', placeholder: 'San Francisco, CA' },
  { key: 'website', label: 'Website', placeholder: 'https://janesmith.dev', type: 'url' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/janesmith', type: 'url' },
]

export default function PersonalInfoForm({ info, onChange }: Props) {
  function handleChange(key: keyof PersonalInfo, value: string) {
    onChange({ ...info, [key]: value })
  }

  return (
    <div className="p-5 space-y-4">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Contact Details</h3>
      {fields.map(f => (
        <div key={f.key}>
          <label className="block text-xs font-medium text-gray-600 mb-1">{f.label}</label>
          <input
            type={f.type ?? 'text'}
            value={info[f.key] ?? ''}
            onChange={e => handleChange(f.key, e.target.value)}
            placeholder={f.placeholder}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      ))}
    </div>
  )
}
