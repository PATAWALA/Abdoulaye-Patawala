'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClientComponent } from '@/lib/supabase/client';
import DataTable from '@/components/admin/DataTable';
import { Loading, PageHead } from '@/components/admin/ui';

interface Project {
  id: number;
  title: string;
  category: string;
  created_at: string;
}

export default function AdminProjetsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClientComponent();

  const fetchProjects = async () => {
    const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    if (data) setProjects(data);
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { fetchProjects(); }, []);

  const handleDelete = async (project: Project) => {
    if (!confirm(`Supprimer « ${project.title} » ?`)) return;
    await supabase.from('projects').delete().eq('id', project.id);
    fetchProjects();
  };

  if (loading) return <Loading />;

  return (
    <div className="motion-safe:animate-slide-up">
      <PageHead
        label="01 · Projets"
        title="Projets"
        action={
          <Link href="/admin/projets/nouveau" className="btn-primary">
            Nouveau projet <span className="arrow" aria-hidden="true">→</span>
          </Link>
        }
      />
      <DataTable
        columns={[
          { key: 'title', header: 'Titre' },
          { key: 'category', header: 'Catégorie' },
          {
            key: 'created_at',
            header: 'Date',
            render: (p: Project) => new Date(p.created_at).toLocaleDateString('fr-FR'),
          },
        ]}
        data={projects}
        onEdit={(p) => router.push(`/admin/projets/${p.id}`)}
        onDelete={handleDelete}
      />
    </div>
  );
}
