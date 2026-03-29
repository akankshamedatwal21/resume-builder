'use client'

import { useState, useRef } from 'react'
import { XIcon, UploadIcon } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { generateSlug } from '@/lib/utils/slug'
import { DEFAULT_PERSONAL_INFO, type Resume } from '@/types/resume'

interface Props {
  open: boolean
  onClose: () => void
  userId: string
  onImported: (resume: Resume) => void
}

export default function ImportResumeDialog({ open, onClose, userId, onImported }: Props) {
  const supabase = createClient()
  const fileRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')

  if (!open) return null

  function handleFile(f: File) {
    setFile(f)
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setPreviewUrl(URL.createObjectURL(f))
    setError('')
  }

  function handleClose() {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
    setFile(null)
    setPreviewUrl(null)
    setError('')
    onClose()
  }

  async function handleUpload() {
    if (!file) return
    setUploading(true)
    setError('')

    try {
      const ext = file.name.split('.').pop()
      const path = `${userId}/${Date.now()}.${ext}`

      const { error: uploadError } = await supabase.storage
        .from('resumes')
        .upload(path, file, { contentType: 'application/pdf' })

      if (uploadError) throw new Error(uploadError.message)

      const { data: { publicUrl } } = supabase.storage.from('resumes').getPublicUrl(path)

      const title = file.name.replace(/\.[^.]+$/, '')
      const slug = generateSlug(title)

      const { data: resume, error: insertError } = await supabase
        .from('resumes')
        .insert({
          user_id: userId,
          title,
          slug,
          template_id: 'classic',
          personal_info: { ...DEFAULT_PERSONAL_INFO, pdf_url: publicUrl, pdf_path: path },
        })
        .select()
        .single()

      if (insertError || !resume) throw new Error(insertError?.message ?? 'Failed to save resume')

      if (previewUrl) URL.revokeObjectURL(previewUrl)
      setFile(null)
      setPreviewUrl(null)
      onImported(resume as Resume)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={handleClose} />
      <div
        className="relative bg-white rounded-xl shadow-xl flex flex-col mx-4"
        style={{ width: previewUrl ? '860px' : '440px', height: previewUrl ? '90vh' : 'auto', maxWidth: '95vw' }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 flex-shrink-0">
          <div>
            <h2 className="text-base font-semibold text-gray-900">Import Resume PDF</h2>
            {file && <p className="text-xs text-gray-400 mt-0.5">{file.name}</p>}
          </div>
          <button onClick={handleClose} className="text-gray-400 hover:text-gray-600">
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col p-4 gap-4 min-h-0">
          {!previewUrl ? (
            <div
              onClick={() => fileRef.current?.click()}
              className="border-2 border-dashed border-gray-200 rounded-lg p-10 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 transition-colors"
            >
              <UploadIcon className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500 font-medium">Click to upload PDF</p>
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,application/pdf"
                className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
              />
            </div>
          ) : (
            <div className="flex-1 flex flex-col gap-3 min-h-0">
              <iframe src={previewUrl} className="flex-1 w-full rounded-lg border border-gray-200 min-h-0" title="Resume PDF" />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <div className="flex items-center justify-between flex-shrink-0">
                <button
                  onClick={() => { if (previewUrl) URL.revokeObjectURL(previewUrl); setFile(null); setPreviewUrl(null) }}
                  className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700"
                >
                  Choose different file
                </button>
                <div className="flex gap-2">
                  <button onClick={handleClose} className="px-3 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50 text-gray-700">
                    Cancel
                  </button>
                  <button
                    onClick={handleUpload}
                    disabled={uploading}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                  >
                    {uploading ? 'Uploading…' : 'Add to dashboard'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
