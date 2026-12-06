'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { createClientComponent } from '@/lib/supabase/client';
import { refreshSite } from '@/lib/admin-refresh';
import ProjectForm from '@/components/admin/ProjectForm';
import { PageHead } from '@/components/admin/ui';

export default function NouveauProjetPage() {
  const router = useRouter();
  const supabase = createClientComponent();

  return (
    <div className="motion-safe:animate-slide-up">
      <PageHead label="01 · Projets" title="Nouveau projet" />
      <ProjectForm
        submitLabel="Enregistrer le projet"
        onSubmit={async (values, imageUrl) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const db = supabase as any;
          // Le nouveau projet se place en première position.
          const { data: first } = await db.from('projects').select('position').order('position', { ascending: true }).limit(1);
          const position = (first?.[0]?.position ?? 1) - 1;

          const { error } = await db.from('projects').insert([{ ...values, image_url: imageUrl, position }]);
          if (error) {
            console.error(error);
            return 'L’enregistrement a échoué. Vérifiez que l’adresse de la page n’existe pas déjà.';
          }
          await refreshSite();
          router.push('/admin/projets');
          return null;
        }}
      />
    </div>
  );
}
