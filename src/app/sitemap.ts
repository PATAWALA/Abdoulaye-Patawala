import { MetadataRoute } from 'next'
import { createServerSupabase } from '@/lib/supabase/server'
import { siteConfig } from '@/lib/metadata'
import { services } from '@/content/serviceList'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const supabase = await createServerSupabase()
  
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: siteConfig.url,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteConfig.url}/portfolio`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/contact`,
      changeFrequency: 'yearly',
      priority: 0.6,
    },
    {
      url: `${siteConfig.url}/commencer`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${siteConfig.url}/offres`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${siteConfig.url}/developpeur-web-cotonou`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
  ]

  const servicePages: MetadataRoute.Sitemap = ['', ...services.map((s) => `/${s.slug}`)].map((p) => ({
    url: `${siteConfig.url}/services${p}`,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const { data: projects } = await supabase
    .from('projects')
    .select('slug, created_at')
    .eq('published', true)
    .order('position', { ascending: true })

  const projectPages: MetadataRoute.Sitemap = (projects || []).map((project) => ({
    url: `${siteConfig.url}/portfolio/${project.slug}`,
    lastModified: new Date(project.created_at),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...staticPages, ...servicePages, ...projectPages]
}