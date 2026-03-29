'use client'

import { useState } from 'react'
import Link from 'next/link'
import { formatDistanceToNow } from 'date-fns'
import { FileTextIcon, MoreVerticalIcon, PencilIcon, CopyIcon, TrashIcon, GlobeIcon, LockIcon, ExternalLinkIcon } from 'lucide-react'
import type { Resume } from '@/types/resume'
import { cn } from '@/lib/utils'

const TEMPLATE_COLORS: Record<string, string> = {
  classic: 'bg-slate-100',
  modern: 'bg-blue-50',
  minimal: 'bg-gray-50',
  executive: 'bg-amber-50',
  creative: 'bg-purple-50',
}

interface Props {
  resume: Resume
  onDelete: (id: string) => void
  onDuplicate: (resume: Resume) => void
}

export default function ResumeCard({ resume, onDelete, onDuplicate }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  const pdfUrl = (resume.personal_info as any)?.pdf_url as string | undefined
  const href = pdfUrl ? pdfUrl : `/editor/${resume.id}`
  const target = pdfUrl ? '_blank' : undefined

  return (
    <div className="bg-white border border-gray-200 rounded-xl hover:shadow-md transition-shadow group">
      {/* Thumbnail */}
      <Link href={href} target={target} rel={target ? 'noopener noreferrer' : undefined}>
        <div className={cn('h-36 flex items-center justify-center rounded-t-xl overflow-hidden', TEMPLATE_COLORS[resume.template_id] ?? 'bg-gray-50')}>
          <FileTextIcon className="w-12 h-12 text-gray-300" />
        </div>
      </Link>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <Link href={`/editor/${resume.id}`}>
              <h3 className="font-medium text-gray-900 truncate hover:text-blue-600 transition-colors">
                {resume.title}
              </h3>
            </Link>
            <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
              {resume.is_public ? (
                <><GlobeIcon className="w-3 h-3" /> Public</>
              ) : (
                <><LockIcon className="w-3 h-3" /> Private</>
              )}
              <span className="mx-1">·</span>
              {formatDistanceToNow(new Date(resume.updated_at), { addSuffix: true })}
            </p>
          </div>

          {/* Menu */}
          <div className="relative">
            <button
              onClick={() => setMenuOpen(v => !v)}
              className="p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <MoreVerticalIcon className="w-4 h-4" />
            </button>
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                <div className="absolute right-0 mt-1 w-44 bg-white rounded-lg shadow-lg border border-gray-200 z-20 py-1">
                  <Link
                    href={href}
                    target={target}
                    rel={target ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setMenuOpen(false)}
                  >
                    {pdfUrl ? <ExternalLinkIcon className="w-4 h-4" /> : <PencilIcon className="w-4 h-4" />}
                    {pdfUrl ? 'Open PDF' : 'Edit'}
                  </Link>
                  <button
                    className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 w-full"
                    onClick={() => { onDuplicate(resume); setMenuOpen(false) }}
                  >
                    <CopyIcon className="w-4 h-4" /> Duplicate
                  </button>
                  {resume.is_public && (
                    <Link
                      href={`/resume/${resume.slug}`}
                      target="_blank"
                      className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50"
                      onClick={() => setMenuOpen(false)}
                    >
                      <GlobeIcon className="w-4 h-4" /> View public page
                    </Link>
                  )}
                  <div className="border-t border-gray-100 my-1" />
                  {confirmDelete ? (
                    <div className="px-3 py-2">
                      <p className="text-xs text-gray-500 mb-2">Are you sure?</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => { onDelete(resume.id); setMenuOpen(false) }}
                          className="text-xs bg-red-600 text-white rounded px-2 py-1 hover:bg-red-700"
                        >
                          Delete
                        </button>
                        <button
                          onClick={() => setConfirmDelete(false)}
                          className="text-xs border border-gray-300 rounded px-2 py-1 hover:bg-gray-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 w-full"
                      onClick={() => setConfirmDelete(true)}
                    >
                      <TrashIcon className="w-4 h-4" /> Delete
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
