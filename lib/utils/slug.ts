import slugify from 'slugify'

export function generateSlug(name: string): string {
  const base = slugify(name, { lower: true, strict: true, trim: true })
  const suffix = Math.random().toString(36).substring(2, 7)
  return `${base || 'resume'}-${suffix}`
}
