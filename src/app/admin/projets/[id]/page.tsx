'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClientComponent } from '@/lib/supabase/client';
import { refreshSite } from '@/lib/admin-refresh';
import ProjectForm, { type ProjectFormValues } from '@/components/admin/ProjectForm';
import { Loading, PageHead } from '@/components/admin/ui';

interface ProjectData extends ProjectFormValues {
  image_url: string;
}

export default function EditProjetPage() {
  const router = useRouter();
  const params = useParams();
  const supabase = createClientComponent();
  const [project, setProject] = useState<ProjectData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('projects').select('*').eq('id', String(params.id)).single();
      setProject((data as ProjectData | null) ?? null);
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  if (loading) return <Loading />;
  if (!project) return <p className="border-t border-ink py-12 text-ink-2">Ce projet n’existe plus.</p>;

  return (
    <div className="motion-safe:animate-slide-up">
      <PageHead label="01 · Projets" title="Modifier le projet" />
      <ProjectForm
        submitLabel="Enregistrer"
        initialImage={project.image_url || ''}
        initial={{
          title: project.title || '',
          category: project.category || '',
          type: project.type || 'site-web',
          description: project.description || '',
          result: project.result || '',
          link: project.link || '',
          slug: project.slug || '',
          content: project.content || '',
          published: project.published ?? true,
          featured: project.featured ?? false,
        }}
        onSubmit={async (values, imageUrl) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const { error } = await (supabase as any)
            .from('projects')
            .update({ ...values, image_url: imageUrl })
            .eq('id', String(params.id));
          if (error) {
            console.error(error);
            return 'L’enregistrement a échoué. Réessayez.';
          }
          await refreshSite();
          router.push('/admin/projets');
          return null;
        }}
      />
    </div>
  );
}
