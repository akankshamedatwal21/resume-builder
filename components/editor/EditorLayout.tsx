'use client'

import { useState, useCallback } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useAutoSave } from '@/hooks/useAutoSave'
import EditorPanel from './EditorPanel'
import ResumePreview from '@/components/preview/ResumePreview'
import TemplateSelector from './TemplateSelector'
import ExportMenu from './ExportMenu'
import ShareToggle from './ShareToggle'
import type { Resume, ResumeSection, TemplateId, PersonalInfo } from '@/types/resume'
import { ArrowLeftIcon, CheckIcon, Loader2Icon, EyeIcon, PencilIcon, Trash2Icon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Props {
  resume: Resume
  initialSections: ResumeSection[]
}

type SaveStatus = 'saved' | 'saving' | 'unsaved'

export default function EditorLayout({ resume: initialResume, initialSections }: Props) {
  const supabase = createClient()
  const router = useRouter()
  const [resume, setResume] = useState<Resume>(initialResume)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [sections, setSections] = useState<ResumeSection[]>(initialSections)
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('saved')
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor')

  // Save resume meta + personal info
  const saveResume = useCallback(async (r: Resume) => {
    setSaveStatus('saving')
    await supabase
      .from('resumes')
      .update({
        title: r.title,
        template_id: r.template_id,
        personal_info: r.personal_info,
        is_public: r.is_public,
      })
      .eq('id', r.id)
    setSaveStatus('saved')
  }, [supabase])

  useAutoSave(resume, saveResume, 1000)

  // Save a single section
  const saveSection = useCallback(async (section: ResumeSection) => {
    setSaveStatus('saving')
    await supabase
      .from('resume_sections')
      .update({ title: section.title, content: section.content, order_index: section.order_index })
      .eq('id', section.id)
    setSaveStatus('saved')
  }, [supabase])

  function handlePersonalInfoChange(info: PersonalInfo) {
    setSaveStatus('unsaved')
    setResume(r => ({ ...r, personal_info: info }))
  }

  function handleSectionChange(updated: ResumeSection) {
    setSaveStatus('unsaved')
    setSections(prev => prev.map(s => s.id === updated.id ? updated : s))
    saveSection(updated)
  }

  function handleSectionsReorder(reordered: ResumeSection[]) {
    setSaveStatus('saving')
    setSections(reordered)
    // Batch update order indexes
    Promise.all(
      reordered.map(s =>
        supabase.from('resume_sections').update({ order_index: s.order_index }).eq('id', s.id)
      )
    ).then(() => setSaveStatus('saved'))
  }

  async function handleAddSection(section: Omit<ResumeSection, 'id'>) {
    const { data } = await supabase.from('resume_sections').insert(section).select().single()
    if (data) setSections(prev => [...prev, data as ResumeSection])
  }

  async function handleDeleteSection(id: string) {
    await supabase.from('resume_sections').delete().eq('id', id)
    setSections(prev => prev.filter(s => s.id !== id))
  }

  function handleTemplateChange(templateId: TemplateId) {
    setResume(r => ({ ...r, template_id: templateId }))
    setSaveStatus('unsaved')
  }

  function handleShareToggle(isPublic: boolean) {
    setResume(r => ({ ...r, is_public: isPublic }))
    setSaveStatus('unsaved')
  }

  async function handleDeleteResume() {
    setDeleting(true)
    await supabase.from('resumes').delete().eq('id', resume.id)
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100 overflow-hidden">
      {/* Top bar */}
      <header className="bg-white border-b border-gray-200 flex items-center justify-between px-4 h-14 flex-shrink-0 gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/dashboard" className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0">
            <ArrowLeftIcon className="w-5 h-5" />
          </Link>
          <input
            value={resume.title}
            onChange={e => {
              setSaveStatus('unsaved')
              setResume(r => ({ ...r, title: e.target.value }))
            }}
            className="text-sm font-medium text-gray-900 bg-transparent border-none focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-1 min-w-0 truncate max-w-[200px]"
          />
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Save status */}
          <span className="text-xs text-gray-400 hidden sm:flex items-center gap-1">
            {saveStatus === 'saving' && <><Loader2Icon className="w-3 h-3 animate-spin" /> Saving…</>}
            {saveStatus === 'saved' && <><CheckIcon className="w-3 h-3 text-green-500" /> Saved</>}
          </span>

          <TemplateSelector current={resume.template_id as TemplateId} onChange={handleTemplateChange} />
          <ShareToggle isPublic={resume.is_public} slug={resume.slug} onChange={handleShareToggle} />
          <ExportMenu resumeId={resume.id} slug={resume.slug} title={resume.title} />

          {/* Delete resume */}
          {confirmDelete ? (
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-gray-500 hidden sm:block">Delete resume?</span>
              <button
                onClick={handleDeleteResume}
                disabled={deleting}
                className="text-xs bg-red-600 text-white rounded-lg px-2.5 py-1.5 hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? 'Deleting…' : 'Delete'}
              </button>
              <button
                onClick={() => setConfirmDelete(false)}
                className="text-xs border border-gray-200 rounded-lg px-2.5 py-1.5 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmDelete(true)}
              className="text-gray-400 hover:text-red-500 transition-colors p-1.5 rounded-lg hover:bg-red-50"
              title="Delete resume"
            >
              <Trash2Icon className="w-4 h-4" />
            </button>
          )}

          {/* Mobile toggle */}
          <div className="flex lg:hidden border border-gray-200 rounded-lg overflow-hidden">
            <button
              onClick={() => setMobileView('editor')}
              className={cn('px-2 py-1.5 text-xs flex items-center gap-1', mobileView === 'editor' ? 'bg-gray-100 text-gray-900' : 'text-gray-500')}
            >
              <PencilIcon className="w-3.5 h-3.5" /> Edit
            </button>
            <button
              onClick={() => setMobileView('preview')}
              className={cn('px-2 py-1.5 text-xs flex items-center gap-1', mobileView === 'preview' ? 'bg-gray-100 text-gray-900' : 'text-gray-500')}
            >
              <EyeIcon className="w-3.5 h-3.5" /> Preview
            </button>
          </div>
        </div>
      </header>

      {/* Main editor area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Editor panel */}
        <div className={cn('w-full lg:w-[420px] lg:flex-shrink-0 overflow-y-auto bg-white border-r border-gray-200', mobileView === 'preview' ? 'hidden lg:block' : 'block')}>
          <EditorPanel
            resume={resume}
            sections={sections}
            onPersonalInfoChange={handlePersonalInfoChange}
            onSectionChange={handleSectionChange}
            onSectionsReorder={handleSectionsReorder}
            onAddSection={handleAddSection}
            onDeleteSection={handleDeleteSection}
          />
        </div>

        {/* Preview panel */}
        <div className={cn('flex-1 overflow-y-auto bg-gray-100 p-4 lg:p-8', mobileView === 'editor' ? 'hidden lg:block' : 'block')}>
          <div className="max-w-[850px] mx-auto">
            <ResumePreview resume={resume} sections={sections} />
          </div>
        </div>
      </div>
    </div>
  )
}
