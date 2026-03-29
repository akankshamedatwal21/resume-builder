import type { Resume, ResumeSection } from '@/types/resume'
import ClassicTemplate from './templates/Classic'
import ModernTemplate from './templates/Modern'
import MinimalTemplate from './templates/Minimal'
import ExecutiveTemplate from './templates/Executive'
import CreativeTemplate from './templates/Creative'

interface Props {
  resume: Resume
  sections: ResumeSection[]
  printMode?: boolean
}

export default function ResumePreview({ resume, sections, printMode }: Props) {
  const props = { resume, sections, printMode }

  switch (resume.template_id) {
    case 'modern':     return <ModernTemplate {...props} />
    case 'minimal':    return <MinimalTemplate {...props} />
    case 'executive':  return <ExecutiveTemplate {...props} />
    case 'creative':   return <CreativeTemplate {...props} />
    default:           return <ClassicTemplate {...props} />
  }
}
