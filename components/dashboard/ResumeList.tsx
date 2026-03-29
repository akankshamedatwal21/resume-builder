'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { generateSlug } from '@/lib/utils/slug'
import { DEFAULT_SECTIONS, DEFAULT_PERSONAL_INFO, type Resume } from '@/types/resume'
import ResumeCard from './ResumeCard'
import NewResumeDialog from './NewResumeDialog'
import ImportResumeDialog from './ImportResumeDialog'
import { PlusIcon, UploadIcon } from 'lucide-react'

interface Props {
  initialResumes: Resume[]
  userId: string
}

export default function ResumeList({ initialResumes, userId }: Props) {
  const router = useRouter()
  const supabase = createClient()
  const [resumes, setResumes] = useState<Resume[]>(initialResumes)
  const [showNewDialog, setShowNewDialog] = useState(false)
  const [showImportDialog, setShowImportDialog] = useState(false)
  const [creating, setCreating] = useState(false)

  async function handleCreate(title: string) {
    setCreating(true)
    const slug = generateSlug(title)

    const { data: resume, error } = await supabase
      .from('resumes')
      .insert({
        user_id: userId,
        title,
        slug,
        template_id: 'classic',
        personal_info: DEFAULT_PERSONAL_INFO,
      })
      .select()
      .single()

    if (error || !resume) {
      setCreating(false)
      return
    }

    // Insert default sections
    const sections = DEFAULT_SECTIONS.map(s => ({
      resume_id: resume.id,
      section_type: s.section_type,
      title: s.title,
      order_index: s.order_index,
      content: s.content,
    }))

    await supabase.from('resume_sections').insert(sections)

    setCreating(false)
    setShowNewDialog(false)
    router.push(`/editor/${resume.id}`)
  }

  async function handleDelete(id: string) {
    const resume = resumes.find(r => r.id === id)
    const pdfPath = (resume?.personal_info as any)?.pdf_path as string | undefined
    if (pdfPath) {
      await supabase.storage.from('resumes').remove([pdfPath])
    }
    await supabase.from('resumes').delete().eq('id', id)
    setResumes(prev => prev.filter(r => r.id !== id))
  }

  async function handleDuplicate(resume: Resume) {
    const slug = generateSlug(resume.title + ' copy')
    const { data: newResume } = await supabase
      .from('resumes')
      .insert({
        user_id: userId,
        title: resume.title + ' (Copy)',
        slug,
        template_id: resume.template_id,
        personal_info: resume.personal_info,
        is_public: false,
      })
      .select()
      .single()

    if (!newResume) return

    const { data: sections } = await supabase
      .from('resume_sections')
      .select('*')
      .eq('resume_id', resume.id)

    if (sections?.length) {
      await supabase.from('resume_sections').insert(
        sections.map(({ id: _id, resume_id: _rid, ...rest }) => ({
          ...rest,
          resume_id: newResume.id,
        }))
      )
    }

    setResumes(prev => [newResume as Resume, ...prev])
  }

  return (
    <div>
      {/* Action buttons */}
      <div className="flex gap-3 mb-6 flex-wrap">
        <button
          onClick={() => setShowNewDialog(true)}
          className="flex items-center gap-2 bg-blue-600 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          <PlusIcon className="w-4 h-4" />
          New Resume
        </button>
        <button
          onClick={() => setShowImportDialog(true)}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 rounded-lg px-4 py-2 text-sm font-medium hover:bg-gray-50 transition-colors"
        >
          <UploadIcon className="w-4 h-4" />
          Import Resume
        </button>
      </div>

      {/* Resume grid */}
      {resumes.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-gray-200 rounded-xl">
          <p className="text-gray-400 text-sm">No resumes yet. Create your first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {resumes.map(resume => (
            <ResumeCard
              key={resume.id}
              resume={resume}
              onDelete={handleDelete}
              onDuplicate={handleDuplicate}
            />
          ))}
        </div>
      )}

      <NewResumeDialog
        open={showNewDialog}
        onClose={() => setShowNewDialog(false)}
        onCreate={handleCreate}
        loading={creating}
      />

      <ImportResumeDialog
        open={showImportDialog}
        onClose={() => setShowImportDialog(false)}
        userId={userId}
        onImported={(resume) => {
          setResumes(prev => [resume, ...prev])
          setShowImportDialog(false)
          router.push(`/editor/${resume.id}`)
        }}
      />
    </div>
  )
}
