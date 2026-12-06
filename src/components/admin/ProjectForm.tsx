'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import FormField from '@/components/admin/FormField';
import SubmitButton from '@/components/admin/SubmitButton';
import ImageUpload from '@/components/admin/ImageUpload';
import { btnOutline, field } from '@/components/admin/ui';

export const projectTypes = [
  { value: 'site-web', label: 'Site web / Application' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'automatisation', label: 'Automatisation' },
  { value: 'entonnoir', label: 'Tunnel de conversion' },
  { value: 'saas', label: 'SaaS' },
  { value: 'vitrine', label: 'Site vitrine' },
  { value: 'institutionnel', label: 'Site institutionnel' },
  { value: 'evenementiel', label: 'Événementiel' },
];

export interface ProjectFormValues {
  title: string;
  category: string;
  type: string;
  description: string;
  result: string;
  link: string;
  slug: string;
  content: string;
}

export const emptyProject: ProjectFormValues = {
  title: '',
  category: '',
  type: 'site-web',
  description: '',
  result: '',
  link: '',
  slug: '',
  content: '',
};

interface Props {
  initial?: ProjectFormValues;
  initialImage?: string;
  submitLabel: string;
  onSubmit: (values: ProjectFormValues, imageUrl: string) => Promise<string | null>;
}

/** Formulaire partagé : « Nouveau projet » et « Modifier le projet ». */
export default function ProjectForm({ initial = emptyProject, initialImage = '', submitLabel, onSubmit }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<ProjectFormValues>(initial);
  const [imageUrl, setImageUrl] = useState(initialImage);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl) {
      setError('Ajoutez une image avant d’enregistrer.');
      return;
    }
    setError('');
    setLoading(true);
    const failure = await onSubmit(form, imageUrl);
    if (failure) {
      setError(failure);
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6 border-t border-ink pt-8">
      <ImageUpload onUpload={(url) => setImageUrl(url)} currentImage={imageUrl} />

      <FormField label="Titre du projet" name="title" value={form.title} onChange={handleChange} required />

      <div>
        <label htmlFor="type" className="label mb-2 block">Type de projet</label>
        <select id="type" name="type" value={form.type} onChange={handleChange} className={field}>
          {projectTypes.map((t) => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>

      <FormField label="Catégorie" name="category" value={form.category} onChange={handleChange} required />
      <FormField
        label="Adresse de la page"
        name="slug"
        value={form.slug}
        onChange={handleChange}
        required
        hint="Sans espaces, par exemple : apiad-lms"
      />
      <FormField label="Description" name="description" value={form.description} onChange={handleChange} type="textarea" required rows={4} />
      <FormField label="Résultat obtenu" name="result" value={form.result} onChange={handleChange} required />
      <FormField label="Lien du projet (facultatif)" name="link" value={form.link} onChange={handleChange} type="url" />
      <FormField
        label="Étude de cas (HTML)"
        name="content"
        value={form.content}
        onChange={handleChange}
        type="textarea"
        rows={12}
        hint="Chaque titre <h2> devient une section numérotée sur la page."
      />

      {error && <p role="alert" className="border-l-2 border-accent pl-4 text-sm text-accent">{error}</p>}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <SubmitButton loading={loading} label={submitLabel} />
        <button type="button" onClick={() => router.back()} className={btnOutline}>
          Annuler
        </button>
      </div>
    </form>
  );
}
