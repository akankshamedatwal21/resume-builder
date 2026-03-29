import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import ResumePreview from '@/components/preview/ResumePreview'
import type { Resume, ResumeSection } from '@/types/resume'
import type { Metadata } from 'next'
import Link from 'next/link'

interface Props { params: Promise<{ slug: string }>; searchParams: Promise<{ print?: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()
  const { data } = await supabase.from('resumes').select('title, personal_info').eq('slug', slug).eq('is_public', true).single()
  if (!data) return { title: 'Resume not found' }
  const p = data.personal_info as Resume['personal_info']
  return {
    title: `${p.full_name || data.title} — Resume`,
    description: p.summary_headline || undefined,
  }
}

export default async function PublicResumePage({ params, searchParams }: Props) {
  const { slug } = await params
  const { print } = await searchParams
  const isPrint = print === '1'

  const supabase = await createClient()
  const { data: resume } = await supabase
    .from('resumes')
    .select('*')
    .eq('slug', slug)
    .eq('is_public', true)
    .single()

  if (!resume) notFound()

  const { data: sections } = await supabase
    .from('resume_sections')
    .select('*')
    .eq('resume_id', resume.id)
    .order('order_index', { ascending: true })

  return (
    <div className={isPrint ? '' : 'min-h-screen bg-gray-100 py-8'}>
      {!isPrint && (
        <div className="max-w-[850px] mx-auto px-4 mb-4 flex items-center justify-between">
          <div />
          <div className="flex items-center gap-3">
            <Link
              href="/signup"
              className="text-sm bg-blue-600 text-white rounded-lg px-4 py-2 hover:bg-blue-700 transition-colors"
            >
              Build your own resume
            </Link>
          </div>
        </div>
      )}
      <div className={isPrint ? '' : 'max-w-[850px] mx-auto px-4'}>
        <ResumePreview
          resume={resume as Resume}
          sections={(sections ?? []) as ResumeSection[]}
          printMode={isPrint}
        />
      </div>
      {!isPrint && (
        <div className="max-w-[850px] mx-auto px-4 mt-4 text-center">
          <p className="text-xs text-gray-400">
            Built with <Link href="/" className="hover:underline">ResumeBuilder</Link>
          </p>
        </div>
      )}
    </div>
  )
}
