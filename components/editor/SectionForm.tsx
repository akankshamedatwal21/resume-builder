'use client'

import type { ResumeSection, SectionType } from '@/types/resume'
import ExperienceForm from './forms/ExperienceForm'
import EducationForm from './forms/EducationForm'
import SkillsForm from './forms/SkillsForm'
import ProjectsForm from './forms/ProjectsForm'
import CertificationsForm from './forms/CertificationsForm'
import LanguagesForm from './forms/LanguagesForm'
import AwardsForm from './forms/AwardsForm'
import PublicationsForm from './forms/PublicationsForm'
import VolunteerForm from './forms/VolunteerForm'
import CustomForm from './forms/CustomForm'
import SummaryForm from './forms/SummaryForm'

interface Props {
  section: ResumeSection
  onChange: (section: ResumeSection) => void
}

export default function SectionForm({ section, onChange }: Props) {
  function update(content: ResumeSection['content']) {
    onChange({ ...section, content })
  }

  switch (section.section_type as SectionType) {
    case 'summary':
      return <SummaryForm content={section.content as string} onChange={update} />
    case 'experience':
      return <ExperienceForm content={section.content as never} onChange={update} />
    case 'education':
      return <EducationForm content={section.content as never} onChange={update} />
    case 'skills':
      return <SkillsForm content={section.content as never} onChange={update} />
    case 'projects':
      return <ProjectsForm content={section.content as never} onChange={update} />
    case 'certifications':
      return <CertificationsForm content={section.content as never} onChange={update} />
    case 'languages':
      return <LanguagesForm content={section.content as never} onChange={update} />
    case 'awards':
      return <AwardsForm content={section.content as never} onChange={update} />
    case 'publications':
      return <PublicationsForm content={section.content as never} onChange={update} />
    case 'volunteer':
      return <VolunteerForm content={section.content as never} onChange={update} />
    case 'custom':
      return <CustomForm content={section.content as never} onChange={update} />
    default:
      return null
  }
}
