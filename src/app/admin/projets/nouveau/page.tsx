'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { createClientComponent } from '@/lib/supabase/client';
import ProjectForm from '@/components/admin/ProjectForm';
import { PageHead } from '@/components/admin/ui';

export default function NouveauProjetPage() {
  const router = useRouter();
  const supabase = createClientComponent();

  return (
    <div className="motion-safe:animate-slide-up">
      <PageHead label="01 · Projets" title="Nouveau projet" />
      <ProjectForm
        submitLabel="Publier le projet"
        onSubmit={async (values, imageUrl) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const { error } = await (supabase as any).from('projects').insert([{ ...values, image_url: imageUrl }]);
          if (error) {
            console.error(error);
            return 'L’enregistrement a échoué. Vérifiez que l’adresse de la page n’existe pas déjà.';
          }
          router.push('/admin/projets');
          return null;
        }}
      />
    </div>
  );
}
