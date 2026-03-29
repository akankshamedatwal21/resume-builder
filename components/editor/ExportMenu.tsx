'use client'

import { useState } from 'react'
import { DownloadIcon, Loader2Icon } from 'lucide-react'

interface Props {
  resumeId: string
  slug: string
  title: string
}

export default function ExportMenu({ resumeId, slug, title }: Props) {
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState<'pdf' | 'docx' | null>(null)

  async function exportPDF() {
    setLoading('pdf')
    setOpen(false)
    try {
      const res = await fetch(`/api/export/pdf?id=${resumeId}`)
      if (!res.ok) throw new Error('Export failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${title}.pdf`
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      alert('PDF export failed. Please try again.')
    } finally {
      setLoading(null)
    }
  }

  async function exportDOCX() {
    setLoading('docx')
    setOpen(false)
    try {
      const res = await fetch(`/api/export/docx?id=${resumeId}`)
      if (!res.ok) throw new Error('Export failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${title}.docx`
      a.click()
      URL.revokeObjectURL(url)
    } catch (e) {
      alert('DOCX export failed. Please try again.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(v => !v)}
        disabled={loading !== null}
        className="flex items-center gap-1.5 bg-blue-600 text-white rounded-lg px-3 py-1.5 text-xs font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
      >
        {loading ? <Loader2Icon className="w-3.5 h-3.5 animate-spin" /> : <DownloadIcon className="w-3.5 h-3.5" />}
        Export
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-xl shadow-lg z-20 py-1.5">
            <button
              onClick={exportPDF}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Export as PDF
            </button>
            <button
              onClick={exportDOCX}
              className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
            >
              Export as DOCX
            </button>
          </div>
        </>
      )}
    </div>
  )
}
